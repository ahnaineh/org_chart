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
  EdgeStrokePlan._(
    this.edges,
    this.sharedStrokes,
    this.terminalPoints,
    this.sharedOwners,
  );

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
  EdgeStrokePlan<E> inViewport(Rect bounds) => EdgeStrokePlan._(
    _edgeIndex.query(bounds).map((i) => edges[i]).toList(),
    _sharedIndex.query(bounds).map((i) => sharedStrokes[i]).toList(),
    terminalPoints,
    sharedOwners,
  );

  factory EdgeStrokePlan.build({
    required List<EdgeInfo<E>> geometry,
    required Paint linePaint,
    EdgeStyle Function(EdgeInfo<E>)? style,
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
    final strokes = shared.values
        .where((path) => !path.style.isHidden && path.points.length >= 2)
        .toList();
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
        j = i;
      }
    }
    final terminalPoints = {
      for (final edge in edges) edge.id: edge.branchPoints ?? edge.points,
    };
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
    for (final path in strokes) {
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
        final physical = List<Offset>.unmodifiable(points);
        paintedShared.add((physical, paint));
        physicalOwners[physical] = (
          path.id,
          List.unmodifiable(
            edges.where((e) => owners[path.id]!.contains(e.id)).toList()
              ..sort((a, b) => a.id.compareTo(b.id)),
          ),
        );
      }
    }
    return EdgeStrokePlan._(
      List.unmodifiable(edges),
      List.unmodifiable(paintedShared),
      Map.unmodifiable({
        for (final entry in terminalPoints.entries)
          entry.key: List<Offset>.unmodifiable(entry.value),
      }),
      Map.unmodifiable(physicalOwners),
    );
  }
}
