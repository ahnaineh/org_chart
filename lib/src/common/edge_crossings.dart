import 'dart:math' as math;
import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../diagram/scene/scene_index.dart';
import '../diagram/routing/route_geometry.dart';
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
  Map<String, Path> paths = {};
  Map<String, List<PathMetric>> hitPaths = {};
  int crossings = 0;
  bool budgetExceeded = false;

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
    for (final id in ids) {
      final points = strokes[id]!.points;
      if (listEquals(_rounded[id]?.$1, points)) continue;
      final path = renderer.buildPath(points);
      _rounded[id] = (List.of(points), path, path.computeMetrics().toList());
    }
    crossings = 0;
    budgetExceeded = false;
    paths = {for (final id in ids) id: _rounded[id]!.$2};
    final metrics = {for (final id in ids) id: _rounded[id]!.$3};
    final segments = <_Segment>[];
    if (settings.style != EdgeCrossingStyle.none) {
      for (final id in ids) {
        for (var m = 0; m < metrics[id]!.length; m++) {
          final metric = metrics[id]![m];
          final count = math.max(1, (metric.length / 8).ceil()).clamp(1, 4096);
          for (var i = 0; i < count; i++) {
            final a = metric.length * i / count,
                b = metric.length * (i + 1) / count;
            segments.add(
              _Segment(
                id,
                m,
                a,
                b,
                metric.getTangentForOffset(a)!.position,
                metric.getTangentForOffset(b)!.position,
              ),
            );
          }
        }
      }
    }
    final index = SceneIndex<int>({
      for (var i = 0; i < segments.length; i++)
        i: Rect.fromPoints(segments[i].a, segments[i].b).inflate(.001),
    });
    final cuts = <(String, int), List<double>>{};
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
        // Never decorate endpoints, where arrows and real junctions live.
        final margin = settings.radius + renderer.arrowHeadLength;
        if (ad < margin ||
            bd < margin ||
            ad > metrics[a.id]![a.metric].length - margin ||
            bd > metrics[b.id]![b.metric].length - margin) {
          continue;
        }
        final chosen = a.id.compareTo(b.id) > 0 ? a : b;
        final distance = identical(chosen, a) ? ad : bd;
        final list = cuts.putIfAbsent((chosen.id, chosen.metric), () => []);
        if (!list.any((old) => (old - distance).abs() < .5)) {
          list.add(distance);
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
        centers.sort();
        var cursor = 0.0;
        for (var c = 0; c < centers.length; c++) {
          final center = centers[c];
          final radius = math.min(
            settings.radius,
            math.min(
              c == 0 ? settings.radius : (center - centers[c - 1]) / 2,
              c + 1 == centers.length
                  ? settings.radius
                  : (centers[c + 1] - center) / 2,
            ),
          );
          if (radius < .25) continue;
          final start = center - radius, end = center + radius;
          if (start < cursor) continue;
          output.addPath(metric.extractPath(cursor, start), Offset.zero);
          final from = metric.getTangentForOffset(start)!,
              to = metric.getTangentForOffset(end)!;
          final delta = to.position - from.position;
          final normal = delta.distance == 0
              ? Offset.zero
              : Offset(-delta.dy, delta.dx) / delta.distance;
          final control =
              (from.position + to.position) / 2 + normal * (2 * radius);
          final straight = (from.vector - to.vector).distance < .01;
          if (settings.style == EdgeCrossingStyle.bridge &&
              straight &&
              cornerAvoidsRectangles(
                from.position,
                control,
                to.position,
                renderer.obstacles,
              )) {
            output.moveTo(from.position.dx, from.position.dy);
            output.quadraticBezierTo(
              control.dx,
              control.dy,
              to.position.dx,
              to.position.dy,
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
