import 'dart:math' as math;
import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../diagram/scene/scene_index.dart';
import 'edge_path_renderer.dart';

enum EdgeCrossingStyle { none, gap, bridge }

/// Presentation for proper crossings between unrelated physical strokes.
/// Shared junctions and endpoint contacts retain their original semantics.
class EdgeCrossings {
  final EdgeCrossingStyle style;
  final double radius;
  final int comparisonBudget;
  const EdgeCrossings({
    this.style = EdgeCrossingStyle.none,
    this.radius = 5,
    this.comparisonBudget = 100000,
  });
}

class CrossingStroke {
  final List<Offset> points;
  final Set<String> owners;
  const CrossingStroke(this.points, this.owners);
}

/// Cached canonical paths: strokes, motion and hit testing consume the same
/// decorated geometry. Gaps are actual missing segments, never background paint.
class EdgeCrossingResolver {
  List<Object?> _signature = [];
  List<Object?> _roundingSignature = [];
  Set<Rect> _roundingObstacles = {};
  final _rounded = <String, (List<Offset>, Path, List<PathMetric>)>{};

  /// Straight pieces of each rounded path, kept until that path changes.
  final _segments = <String, List<_Segment>>{};
  Map<String, Path> paths = {};
  Map<String, List<PathMetric>> hitPaths = {};
  int crossings = 0;
  bool budgetExceeded = false;

  static const _minimumRadius = 2.0;

  /// Picks the edge that gives way at a crossing. By convention the flatter one
  /// does, so hops read the same way everywhere. It needs a straight run around
  /// the crossing; near a corner or an arrow, the other edge or a smaller hop is
  /// used instead.
  static (_Segment, double, double)? _chooseHop(
    (_Segment, double, double) first,
    (_Segment, double, double) second,
    EdgeCrossings settings,
    double arrowLength,
  ) {
    // Ending on another edge is a contact, not a crossing.
    for (final (_, at, length) in [first, second]) {
      if (at < 1 || at > length - 1) return null;
    }
    double slope(_Segment s) {
      final d = s.b - s.a;
      return d.distance == 0 ? 1 : d.dy.abs() / d.distance;
    }

    final difference = slope(first.$1) - slope(second.$1);
    final firstGives = difference.abs() < 1e-6
        ? first.$1.id.compareTo(second.$1.id) > 0
        : difference < 0;
    double room((_Segment, double, double) side) {
      final (segment, at, length) = side;
      return [
        settings.radius,
        at - segment.start,
        segment.end - at,
        at - 1,
        length - arrowLength - at,
      ].reduce(math.min);
    }

    final ordered = firstGives ? [first, second] : [second, first];
    final rooms = ordered.map(room).toList();
    var pick = 0;
    if (rooms[0] < settings.radius && rooms[1] > rooms[0]) pick = 1;
    if (rooms[pick] < _minimumRadius) return null;
    return (ordered[pick].$1, ordered[pick].$2, rooms[pick]);
  }

  /// Hops go up, or right for vertical runs, unless a node is in the way. Null
  /// when neither side is open.
  static bool? _hopDirection(Offset from, Offset to, List<Rect> obstacles) {
    final d = to - from;
    final preferred = d.dx.abs() > d.dy.abs() ? d.dx > 0 : d.dy > 0;
    for (final clockwise in [preferred, !preferred]) {
      final side = Offset(d.dy, -d.dx) * (clockwise ? .5 : -.5);
      final area = Rect.fromPoints(
        from,
        to,
      ).expandToInclude(Rect.fromPoints(from + side, to + side));
      if (!obstacles.any(area.overlaps)) return clockwise;
    }
    return null;
  }

  /// Samples curves finely, and joins consecutive samples that continue in the
  /// same direction, so that a long straight run is a single segment.
  static List<_Segment> _segmentsOf(String id, List<PathMetric> metrics) {
    final result = <_Segment>[];
    for (var m = 0; m < metrics.length; m++) {
      final metric = metrics[m];
      final count = math.max(1, (metric.length / 8).ceil()).clamp(1, 4096);
      var from = 0.0, a = metric.getTangentForOffset(0)!.position;
      var to = 0.0, b = a;
      for (var i = 1; i <= count; i++) {
        final next = metric.length * i / count;
        final c = metric.getTangentForOffset(next)!.position;
        final u = b - a, v = c - a;
        final straight =
            to == from ||
            (v.distance - (next - from)).abs() < 1e-3 &&
                (u.dx * v.dy - u.dy * v.dx).abs() < 1e-2 * v.distance;
        if (!straight) {
          result.add(_Segment(id, m, from, to, a, b));
          from = to;
          a = b;
        }
        to = next;
        b = c;
      }
      result.add(_Segment(id, m, from, to, a, b));
    }
    return result;
  }

  Map<String, Path> resolve(
    Map<String, CrossingStroke> strokes,
    EdgePathRenderer renderer,
    EdgeCrossings settings,
  ) {
    if (!settings.radius.isFinite ||
        settings.radius <= 0 ||
        settings.comparisonBudget < 0) {
      throw ArgumentError('Invalid crossing settings');
    }
    final ids = strokes.keys.toList()..sort();
    final roundingSignature = <Object?>[
      renderer.runtimeType,
      renderer.geometryKey,
      renderer.cornerRadius,
    ];
    final signature = <Object?>[
      settings.style,
      settings.radius,
      settings.comparisonBudget,
      renderer.arrowHeadLength,
      ...roundingSignature,
      ...renderer.obstacles,
      for (final id in ids) ...[
        id,
        strokes[id]!.points.length,
        ...strokes[id]!.points,
        ...(strokes[id]!.owners.toList()..sort()),
      ],
    ];
    if (listEquals(signature, _signature)) return paths;
    _signature = signature;
    if (!listEquals(roundingSignature, _roundingSignature)) {
      _roundingSignature = roundingSignature;
      _rounded.clear();
    }
    // A corner only depends on obstacles within its own path's bounds. Moving
    // one node must not rebuild every rounded path in the scene.
    final obstacles = renderer.obstacles.toSet();
    final moved = [
      ...obstacles.difference(_roundingObstacles),
      ..._roundingObstacles.difference(obstacles),
    ];
    _roundingObstacles = obstacles;
    if (moved.isNotEmpty) {
      _rounded.removeWhere((_, entry) {
        final bounds = SceneIndex.pathBounds(entry.$1);
        return moved.any(bounds.overlaps);
      });
    }
    // Keep the cache bounded to the current painted scene. A viewport change
    // only rounds newly entering/changed paths, not every retained neighbor.
    _rounded.removeWhere((id, _) => !strokes.containsKey(id));
    _segments.removeWhere((id, _) => !_rounded.containsKey(id));
    for (final id in ids) {
      final points = strokes[id]!.points;
      if (listEquals(_rounded[id]?.$1, points)) continue;
      final path = renderer.buildPath(points);
      _rounded[id] = (List.of(points), path, path.computeMetrics().toList());
      _segments.remove(id);
    }
    crossings = 0;
    budgetExceeded = false;
    paths = {for (final id in ids) id: _rounded[id]!.$2};
    final metrics = {for (final id in ids) id: _rounded[id]!.$3};
    final segments = <_Segment>[];
    if (settings.style != EdgeCrossingStyle.none) {
      for (final id in ids) {
        segments.addAll(_segments[id] ??= _segmentsOf(id, metrics[id]!));
      }
    }
    final index = SceneIndex<int>({
      for (var i = 0; i < segments.length; i++)
        i: Rect.fromPoints(segments[i].a, segments[i].b).inflate(.001),
    });
    // Position along the path, with the radius that fits there.
    final cuts = <(String, int), List<(double, double)>>{};
    var remaining = settings.comparisonBudget;
    for (var i = 0; i < segments.length; i++) {
      final a = segments[i];
      for (final j in index.query(Rect.fromPoints(a.a, a.b).inflate(.001))) {
        if (j <= i) continue;
        final b = segments[j];
        if (a.id == b.id ||
            strokes[a.id]!.owners.any(strokes[b.id]!.owners.contains)) {
          continue;
        }
        if (remaining-- <= 0) {
          budgetExceeded = true;
          break;
        }
        final u = a.b - a.a, v = b.b - b.a, w = b.a - a.a;
        double cross(Offset x, Offset y) => x.dx * y.dy - x.dy * y.dx;
        final denominator = cross(u, v);
        if (denominator.abs() < 1e-8) continue;
        final t = cross(w, v) / denominator, s = cross(w, u) / denominator;
        if (t < -1e-7 || t > 1 + 1e-7 || s < -1e-7 || s > 1 + 1e-7) continue;
        final ad = a.start + (a.end - a.start) * t,
            bd = b.start + (b.end - b.start) * s;
        final hop = _chooseHop(
          (a, ad, metrics[a.id]![a.metric].length),
          (b, bd, metrics[b.id]![b.metric].length),
          settings,
          renderer.arrowHeadLength,
        );
        if (hop == null) continue;
        final (chosen, distance, radius) = hop;
        final list = cuts.putIfAbsent((chosen.id, chosen.metric), () => []);
        if (!list.any((old) => (old.$1 - distance).abs() < .5)) {
          list.add((distance, radius));
          crossings++;
        }
      }
      if (budgetExceeded) break;
    }
    for (final id in ids) {
      var decorated = false;
      for (var m = 0; m < metrics[id]!.length; m++) {
        if (cuts[(id, m)]?.isNotEmpty ?? false) {
          decorated = true;
          break;
        }
      }
      if (!decorated) continue;
      final output = Path();
      for (var m = 0; m < metrics[id]!.length; m++) {
        final metric = metrics[id]![m], centers = cuts[(id, m)] ?? [];
        centers.sort((a, b) => a.$1.compareTo(b.$1));
        var cursor = 0.0;
        for (var c = 0; c < centers.length; c++) {
          final (center, room) = centers[c];
          final radius = math.min(
            room,
            math.min(
              c == 0 ? room : (center - centers[c - 1].$1) / 2,
              c + 1 == centers.length ? room : (centers[c + 1].$1 - center) / 2,
            ),
          );
          if (radius < _minimumRadius) continue;
          final start = center - radius, end = center + radius;
          if (start < cursor) continue;
          final from = metric.getTangentForOffset(start)!.position;
          final to = metric.getTangentForOffset(end)!.position;
          bool? clockwise;
          if (settings.style == EdgeCrossingStyle.bridge) {
            clockwise = _hopDirection(from, to, renderer.obstacles);
            // No room beside the line: an ordinary crossing is clearer than a
            // broken edge.
            if (clockwise == null) continue;
          }
          output.addPath(metric.extractPath(cursor, start), Offset.zero);
          if (clockwise != null) {
            output
              ..moveTo(from.dx, from.dy)
              ..arcToPoint(
                to,
                radius: Radius.circular(radius),
                clockwise: clockwise,
              );
          }
          cursor = end;
        }
        output.addPath(metric.extractPath(cursor, metric.length), Offset.zero);
      }
      paths[id] = output;
    }
    hitPaths = {};
    for (final id in ids) {
      final measured = identical(paths[id], _rounded[id]!.$2)
          ? metrics[id]!
          : paths[id]!.computeMetrics().toList();
      for (final owner in strokes[id]!.owners) {
        hitPaths.putIfAbsent(owner, () => []).addAll(measured);
      }
    }
    return paths;
  }
}

class _Segment {
  final String id;
  final int metric;
  final double start, end;
  final Offset a, b;
  _Segment(this.id, this.metric, this.start, this.end, this.a, this.b);
}

/// Supplies the canonical decorated path to existing drawing and motion code.
class CrossingPathRenderer extends EdgePathRenderer {
  final Path path;
  CrossingPathRenderer(EdgePathRenderer base, this.path)
    : super(
        linePaint: base.linePaint,
        cornerRadius: base.cornerRadius,
        arrowStyle: base.arrowStyle,
        obstacles: base.obstacles,
        lineEndingType: base.lineEndingType,
        arrowHeadLength: base.arrowHeadLength,
        arrowHeadAngle: base.arrowHeadAngle,
      );
  @override
  Object get geometryKey => path;
  @override
  Path buildPath(List<Offset> points) => path;
}
