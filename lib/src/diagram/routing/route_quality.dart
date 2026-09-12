import 'dart:math' as math;
import '../geometry/geometry.dart';
import '../scene/scene_index.dart';

/// Geometry-only scene objective. Crossings count proper intersections; shared
/// endpoints are not crossings. Overlap is measured in scene units.
class RouteQuality {
  final double length, overlap, proximity;
  final int bends, crossings, contacts;
  const RouteQuality(
    this.length,
    this.bends,
    this.crossings,
    this.overlap, {
    this.contacts = 0,
    this.proximity = 0,
  });
  double cost({
    double bendPenalty = 24,
    double crossingPenalty = 80,
    double overlapPenalty = 8,
    double contactPenalty = 120,
  }) =>
      length +
      bends * bendPenalty +
      crossings * crossingPenalty +
      overlap * overlapPenalty +
      contacts * contactPenalty +
      proximity * overlapPenalty * .25;
  factory RouteQuality.measure(
    Iterable<List<Offset>> routes, {
    double separation = 12,
  }) {
    if (!separation.isFinite || separation <= 0) {
      throw ArgumentError.value(separation, 'separation');
    }
    final paths = routes.map((route) {
      final points = <Offset>[];
      for (final p in route) {
        if (points.isNotEmpty && points.last == p) continue;
        while (points.length > 1) {
          final a = points.last - points[points.length - 2],
              b = p - points.last;
          if ((a.dx * b.dy - a.dy * b.dx).abs() > 1e-7 ||
              a.dx * b.dx + a.dy * b.dy <= 0) {
            break;
          }
          points.removeLast();
        }
        points.add(p);
      }
      return points;
    }).toList();
    var length = 0.0, overlap = 0.0, bends = 0, crossings = 0;
    var proximity = 0.0;
    final contacts = <(int, int, Offset)>{};
    final segments = <(int, Offset, Offset)>[];
    for (var p = 0; p < paths.length; p++) {
      Offset? previous;
      for (var i = 1; i < paths[p].length; i++) {
        final a = paths[p][i - 1], b = paths[p][i], d = b - a;
        if (d.distanceSquared == 0) continue;
        length += d.distance;
        if (previous != null &&
            (previous.dx * d.dy - previous.dy * d.dx).abs() > 1e-7) {
          bends++;
        }
        previous = d;
        segments.add((p, a, b));
      }
    }
    final bounds = [
      for (final (_, a, b) in segments)
        Rect.fromPoints(
          a,
          b,
        ).inflate(math.max(separation, (b - a).distance * 1e-7)),
    ];
    final index = SceneIndex<int>({
      for (var i = 0; i < bounds.length; i++) i: bounds[i],
    });
    for (var i = 0; i < segments.length; i++) {
      final (owner, a, b) = segments[i];
      final d = b - a;
      // The index only rejects distant pairs. Exact intersection/proximity
      // predicates and accumulation order remain unchanged.
      final neighbors = index.query(bounds[i]).where((j) => j > i).toList()
        ..sort();
      for (final j in neighbors) {
        final (other, c, e) = segments[j];
        if (owner == other) continue;
        final v = e - c, w = c - a;
        final cross = d.dx * v.dy - d.dy * v.dx;
        if (cross.abs() > 1e-7) {
          final t = (w.dx * v.dy - w.dy * v.dx) / cross;
          final u = (w.dx * d.dy - w.dy * d.dx) / cross;
          if (t > 1e-7 && t < 1 - 1e-7 && u > 1e-7 && u < 1 - 1e-7) {
            crossings++;
          } else if (t >= -1e-7 &&
              t <= 1 + 1e-7 &&
              u >= -1e-7 &&
              u <= 1 + 1e-7) {
            final point = a + d * t;
            final firstTerminal =
                point == paths[owner].first || point == paths[owner].last;
            final otherTerminal =
                point == paths[other].first || point == paths[other].last;
            if (!(firstTerminal && otherTerminal)) {
              contacts.add((owner, other, point));
            }
          }
        } else {
          final len = d.distance;
          double projection(Offset p) =>
              ((p.dx - a.dx) * d.dx + (p.dy - a.dy) * d.dy) / len;
          final lo = math.min(projection(c), projection(e));
          final hi = math.max(projection(c), projection(e));
          final shared = math.max(0.0, math.min(len, hi) - math.max(0, lo));
          final distance = (w.dx * d.dy - w.dy * d.dx).abs() / len;
          if (distance < 1e-7) {
            overlap += shared;
          } else if (distance < separation) {
            proximity += shared * (1 - distance / separation);
          }
        }
      }
    }
    return RouteQuality(
      length,
      bends,
      crossings,
      overlap,
      contacts: contacts.length,
      proximity: proximity,
    );
  }
}
