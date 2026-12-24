import 'dart:collection';
import 'package:flutter/material.dart';
import 'edge_models.dart';
import '../diagram/scene/scene_index.dart';

/// Materialized physical strokes shared by painting and label placement.
/// Domain adapters supply relationships; this stage resolves shared junctions.
class EdgeStrokePlan<E> {
  final List<EdgeInfo<E>> edges;
  final List<(List<Offset>, Paint)> sharedStrokes;
  final Map<String, List<Offset>> terminalPoints;
  final Map<List<Offset>, (String, List<EdgeInfo<E>>)> sharedOwners;
  final Map<EdgeInfo<E>, _StrokeFamily<E>> _families;
  final Object? _paintKey;
  EdgeStrokePlan._(
    this.edges,
    this.sharedStrokes,
    this.terminalPoints,
    this.sharedOwners, [
    this._families = const {},
    this._paintKey,
  ]);

  /// Visible physical paths and the relationships that own them. Shared stems
  /// occur once; hidden logical portions are not geometry for collision scoring.
  late final List<({List<Offset> points, Set<String> owners})> physicalPaths = [
    for (final edge in edges)
      (points: terminalPoints[edge.id]!, owners: {edge.relationshipId}),
    for (final entry in sharedOwners.entries)
      (
        points: entry.key,
        owners: {for (final edge in entry.value.$2) edge.relationshipId},
      ),
  ];

  late final _edgeIndex = SceneIndex<int>({
    for (var i = 0; i < edges.length; i++)
      i: SceneIndex.pathBounds(edges[i].points, padding: 24),
  });
  late final _sharedIndex = SceneIndex<int>({
    for (var i = 0; i < sharedStrokes.length; i++)
      i: SceneIndex.pathBounds(sharedStrokes[i].$1, padding: 24),
  });
  int _viewportQueries = 0;

  /// Moving scenes query each plan once, where one scan costs less than building
  /// an index. Camera movement over a settled scene queries repeatedly.
  EdgeStrokePlan<E> inViewport(Rect bounds) {
    final indexed = _viewportQueries++ > 0;
    bool visible(List<Offset> points) =>
        SceneIndex.pathBounds(points, padding: 24).overlaps(bounds);
    return EdgeStrokePlan._(
      indexed
          ? _edgeIndex.query(bounds).map((i) => edges[i]).toList()
          : [
              for (final edge in edges)
                if (visible(edge.points)) edge,
            ],
      indexed
          ? _sharedIndex.query(bounds).map((i) => sharedStrokes[i]).toList()
          : [
              for (final stroke in sharedStrokes)
                if (visible(stroke.$1)) stroke,
            ],
      terminalPoints,
      sharedOwners,
    );
  }

  factory EdgeStrokePlan.build({
    required List<EdgeInfo<E>> geometry,
    required Paint linePaint,
    EdgeStyle Function(EdgeInfo<E>)? style,
    EdgeStrokePlan<E>? previous,
  }) {
    final edges = geometry
        .where(
          (edge) =>
              edge.points.length >= 2 &&
              !edge.baseStyle.merge(style?.call(edge)).isHidden,
        )
        .toList();
    final paintedShared = <(List<Offset>, Paint)>[];
    final physicalOwners = <List<Offset>, (String, List<EdgeInfo<E>>)>{};
    final shared = <String, SharedEdgePath>{};
    final owners = <String, Set<String>>{};
    for (final edge in edges) {
      for (final path in edge.sharedPaths) {
        shared.putIfAbsent(path.id, () => path);
        owners.putIfAbsent(path.id, () => <String>{}).add(edge.id);
      }
    }
    bool related(SharedEdgePath a, SharedEdgePath b) =>
        owners[a.id]!.any(owners[b.id]!.contains);
    final terminalPoints = {
      for (final edge in edges) edge.id: edge.branchPoints ?? edge.points,
    };
    // Strokes only interact through edges they share. Resolve each connected
    // family separately instead of comparing every stroke with the whole scene.
    final physical = <(int, List<Offset>, Paint, String, List<EdgeInfo<E>>)>[];
    final paintKey = _appearance(linePaint);
    final families = HashMap<EdgeInfo<E>, _StrokeFamily<E>>.identity();
    final reusable = style == null && previous?._paintKey == paintKey
        ? previous!._families
        : <EdgeInfo<E>, _StrokeFamily<E>>{};
    for (final component in _components(edges, shared.values, owners)) {
      if (component.$1.isEmpty || component.$2.isEmpty) continue;
      // An unchanged family (the same edge objects) has unchanged strokes.
      final old = reusable[component.$2.first];
      if (old != null && _sameEdges(old.edges, component.$2)) {
        for (final (slot, points, paint, id, members) in old.strokes) {
          physical.add((component.$1[slot].$1, points, paint, id, members));
        }
        terminalPoints.addAll(old.terminals);
        families[component.$2.first] = old;
        continue;
      }
      final from = physical.length;
      final slots = {
        for (var i = 0; i < component.$1.length; i++) component.$1[i].$1: i,
      };
      _resolveComponent(
        component,
        owners: owners,
        related: related,
        terminalPoints: terminalPoints,
        linePaint: linePaint,
        style: style,
        output: physical,
      );
      families[component.$2.first] = _StrokeFamily(
        component.$2,
        [
          for (final (order, points, paint, id, members) in physical.skip(from))
            (slots[order]!, points, paint, id, members),
        ],
        {
          for (final edge in component.$2)
            edge.id: terminalPoints[edge.id] = List<Offset>.unmodifiable(
              terminalPoints[edge.id]!,
            ),
        },
      );
    }
    physical.sort((a, b) => a.$1.compareTo(b.$1));
    for (final (_, points, paint, id, members) in physical) {
      paintedShared.add((points, paint));
      physicalOwners[points] = (id, members);
    }
    return EdgeStrokePlan._(
      List.unmodifiable(edges),
      List.unmodifiable(paintedShared),
      Map.unmodifiable(terminalPoints),
      Map.unmodifiable(physicalOwners),
      families,
      paintKey,
    );
  }

  /// Paint is mutable and compares by identity; strokes copy its values.
  static Object _appearance(Paint p) => (
    p.color,
    p.strokeWidth,
    p.style,
    p.strokeCap,
    p.strokeJoin,
    p.strokeMiterLimit,
    p.blendMode,
    p.isAntiAlias,
  );

  static bool _sameEdges<E>(List<EdgeInfo<E>> a, List<EdgeInfo<E>> b) {
    if (a.length != b.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (!identical(a[i], b[i])) return false;
    }
    return true;
  }

  /// Visible shared strokes and their edges, partitioned by shared ownership.
  /// Scene order is preserved within every component.
  static List<(List<(int, SharedEdgePath)>, List<EdgeInfo<E>>)> _components<E>(
    List<EdgeInfo<E>> edges,
    Iterable<SharedEdgePath> shared,
    Map<String, Set<String>> owners,
  ) {
    final parent = <String, String>{};
    String find(String id) {
      var root = id;
      while (parent[root] != null && parent[root] != root) {
        root = parent[root]!;
      }
      while (parent[id] != null && parent[id] != root) {
        final next = parent[id]!;
        parent[id] = root;
        id = next;
      }
      return root;
    }

    for (final set in owners.values) {
      final root = find(set.first);
      parent[root] = root;
      for (final id in set.skip(1)) {
        parent[find(id)] = root;
      }
    }
    final result = <String, (List<(int, SharedEdgePath)>, List<EdgeInfo<E>>)>{};
    var index = 0;
    for (final path in shared) {
      if (path.style.isHidden || path.points.length < 2) continue;
      result.putIfAbsent(find(owners[path.id]!.first), () => ([], [])).$1.add((
        index++,
        path,
      ));
    }
    for (final edge in edges) {
      if (edge.sharedPaths.isEmpty) continue;
      result[find(edge.id)]?.$2.add(edge);
    }
    return result.values.toList();
  }

  static void _resolveComponent<E>(
    (List<(int, SharedEdgePath)>, List<EdgeInfo<E>>) component, {
    required Map<String, Set<String>> owners,
    required bool Function(SharedEdgePath, SharedEdgePath) related,
    required Map<String, List<Offset>> terminalPoints,
    required Paint linePaint,
    required EdgeStyle Function(EdgeInfo<E>)? style,
    required List<(int, List<Offset>, Paint, String, List<EdgeInfo<E>>)> output,
  }) {
    final edges = component.$2;
    final order = [for (final entry in component.$1) entry.$1];
    final strokes = [for (final entry in component.$1) entry.$2];
    // Join degree-two shared strokes into one polyline so the same corner
    // algorithm applies. True branch junctions remain explicit T-junctions.
    for (var i = 0; i < strokes.length; i++) {
      for (var j = i + 1; j < strokes.length; j++) {
        final a = strokes[i], b = strokes[j];
        if (!related(a, b) ||
            !identical(a.style, b.style) ||
            a.points.isEmpty ||
            b.points.isEmpty) {
          continue;
        }
        List<Offset>? merged;
        Offset? joint;
        if (a.points.last == b.points.first) {
          joint = a.points.last;
          merged = [...a.points, ...b.points.skip(1)];
        } else if (a.points.last == b.points.last) {
          joint = a.points.last;
          merged = [...a.points, ...b.points.reversed.skip(1)];
        } else if (a.points.first == b.points.last) {
          joint = a.points.first;
          merged = [...b.points, ...a.points.skip(1)];
        } else if (a.points.first == b.points.first) {
          joint = a.points.first;
          merged = [...a.points.reversed, ...b.points.skip(1)];
        }
        if (merged == null ||
            strokes.any(
              (other) =>
                  !identical(other, a) &&
                  !identical(other, b) &&
                  (related(other, a) || related(other, b)) &&
                  other.points.contains(joint),
            ) ||
            edges.any(
              (edge) =>
                  (owners[a.id]!.contains(edge.id) ||
                      owners[b.id]!.contains(edge.id)) &&
                  (edge.branchPoints ?? edge.points).first == joint,
            )) {
          continue;
        }
        owners[a.id]!.addAll(owners[b.id]!);
        strokes[i] = SharedEdgePath(id: a.id, points: merged, style: a.style);
        strokes.removeAt(j);
        order.removeAt(j);
        j = i;
      }
    }
    bool onSegment(Offset p, Offset a, Offset b) {
      final d = b - a, q = p - a;
      final dot = q.dx * d.dx + q.dy * d.dy;
      return d.distanceSquared > 0 &&
          dot >= 0 &&
          dot <= d.distanceSquared &&
          (q.dx * d.dy - q.dy * d.dx).abs() < 1e-8;
    }

    bool touches(SharedEdgePath path, Offset p) {
      for (var i = 1; i < path.points.length; i++) {
        if (onSegment(p, path.points[i - 1], path.points[i])) return true;
      }
      return false;
    }

    bool samePaint(Paint a, Paint b) =>
        a.color == b.color &&
        a.strokeWidth == b.strokeWidth &&
        a.style == b.style &&
        a.strokeCap == b.strokeCap &&
        a.strokeJoin == b.strokeJoin;
    for (var index = 0; index < strokes.length; index++) {
      final path = strokes[index];
      final taps = {
        for (final edge in edges.where((e) => owners[path.id]!.contains(e.id)))
          (edge.branchPoints ?? edge.points).first,
        for (final stroke in strokes.where((s) => related(path, s))) ...[
          stroke.points.first,
          stroke.points.last,
        ],
      };
      // Retain every tap in the polyline. Corner rounding is then bounded by
      // the distance to the nearest junction and cannot cut a branch loose.
      final points = <Offset>[];
      for (var i = 1; i < path.points.length; i++) {
        final a = path.points[i - 1], b = path.points[i];
        points.add(a);
        final segment = b - a;
        final interior =
            taps.where((p) {
              final delta = p - a;
              final dot = delta.dx * segment.dx + delta.dy * segment.dy;
              return dot > 0 &&
                  dot < segment.distanceSquared &&
                  (delta.dx * segment.dy - delta.dy * segment.dx).abs() < 1e-8;
            }).toList()..sort(
              (p, q) =>
                  (p - a).distanceSquared.compareTo((q - a).distanceSquared),
            );
        points.addAll(interior);
      }
      if (path.points.isNotEmpty) points.add(path.points.last);
      // A bus ending at a child is a degree-two corner, not a T-junction.
      // Transfer its final run to that terminal stroke so the common renderer
      // sees the bend and preserves the child's arrow. Stop at the next true
      // junction; shared segments are still painted exactly once.
      for (final reverse in [false, true]) {
        if (points.length < 2) break;
        final run = reverse ? points.reversed.toList() : points.toList();
        final joint = run.first;
        final attached = edges
            .where(
              (e) =>
                  owners[path.id]!.contains(e.id) &&
                  terminalPoints[e.id]!.first == joint,
            )
            .toList();
        if (attached.length != 1 ||
            strokes.any(
              (other) =>
                  !identical(other, path) &&
                  related(other, path) &&
                  touches(other, joint),
            )) {
          continue;
        }
        final edge = attached.single;
        if (!owners[path.id]!.contains(edge.id) ||
            !samePaint(
              path.style.applyTo(linePaint),
              edge.baseStyle.merge(style?.call(edge)).applyTo(linePaint),
            )) {
          continue;
        }
        var stop = run.length - 1;
        for (var i = 1; i < run.length - 1; i++) {
          if (taps.contains(run[i]) ||
              strokes.any(
                (other) =>
                    !identical(other, path) &&
                    related(other, path) &&
                    touches(other, run[i]),
              )) {
            stop = i;
            break;
          }
        }
        terminalPoints[edge.id] = [
          ...run.take(stop + 1).toList().reversed,
          ...terminalPoints[edge.id]!.skip(1),
        ];
        final remaining = run.skip(stop).toList();
        points
          ..clear()
          ..addAll(reverse ? remaining.reversed : remaining);
      }
      final paint = path.style.applyTo(linePaint);
      if (points.length >= 2) {
        output.add((
          order[index],
          List<Offset>.unmodifiable(points),
          paint,
          path.id,
          List.unmodifiable(
            edges.where((e) => owners[path.id]!.contains(e.id)).toList()
              ..sort((a, b) => a.id.compareTo(b.id)),
          ),
        ));
      }
    }
  }
}

/// Resolved strokes of edges connected through shared stems. Each stroke refers
/// to its slot within the family; other families may interleave in the scene.
class _StrokeFamily<E> {
  final List<EdgeInfo<E>> edges;
  final List<(int, List<Offset>, Paint, String, List<EdgeInfo<E>>)> strokes;
  final Map<String, List<Offset>> terminals;
  _StrokeFamily(this.edges, this.strokes, this.terminals);
}
