import 'dart:math' as math;
import '../geometry/geometry.dart';
import '../geometry/scene_index.dart';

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
    final paths = routes.map(_normalize).toList();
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

List<Offset> _normalize(List<Offset> route) {
  final points = <Offset>[];
  for (final p in route) {
    if (points.isNotEmpty && points.last == p) continue;
    while (points.length > 1) {
      final a = points.last - points[points.length - 2], b = p - points.last;
      if ((a.dx * b.dy - a.dy * b.dx).abs() > 1e-7 ||
          a.dx * b.dx + a.dy * b.dy <= 0) {
        break;
      }
      points.removeLast();
    }
    points.add(p);
  }
  return points;
}

/// Evaluates the part of [RouteQuality.cost] that one route contributes to a
/// scene. The objective is a sum of per-route and per-pair terms, so comparing
/// two candidates for one route never requires rescoring unrelated pairs.
class RouteContribution {
  final double separation;
  final double bendPenalty, crossingPenalty, overlapPenalty, contactPenalty;
  final List<ScoredPath> _scene;
  RouteContribution(
    this._scene, {
    required this.separation,
    required this.bendPenalty,
    required this.crossingPenalty,
    required this.overlapPenalty,
    required this.contactPenalty,
  });

  void replace(int index, List<Offset> route) =>
      _scene[index] = ScoredPath(route);

  /// Cost of placing [route] at scene position [index], excluding all terms
  /// that do not involve it.
  double of(int index, List<Offset> route) => _of(index, ScoredPath(route), -1);

  /// Combined cost of placing two routes, counting their interaction once.
  double ofBoth(int a, List<Offset> first, int b, List<Offset> second) {
    final p = ScoredPath(first), q = ScoredPath(second);
    return _of(a, p, b) + _of(b, q, a) + (a < b ? _pair(p, q) : _pair(q, p));
  }

  /// Whether the routes at two scene positions cross, touch or share a line.
  bool interact(int a, int b) => _pair(_scene[a], _scene[b]) > 0;

  double _of(int index, ScoredPath own, int without) {
    var result = own.length + own.bends * bendPenalty;
    final reach = separation * 2 + own.length * 2e-7;
    final left = own.left - reach, right = own.right + reach;
    final top = own.top - reach, bottom = own.bottom + reach;
    for (var i = 0; i < _scene.length; i++) {
      if (i == index || i == without) continue;
      final other = _scene[i];
      if (other.left > right ||
          other.right < left ||
          other.top > bottom ||
          other.bottom < top) {
        continue;
      }
      result += i < index ? _pair(other, own) : _pair(own, other);
    }
    return result;
  }

  double _pair(ScoredPath first, ScoredPath second) {
    var overlap = 0.0, proximity = 0.0, crossings = 0;
    Set<Offset>? contacts;
    for (var i = 1; i < first.points.length; i++) {
      final a = first.points[i - 1], b = first.points[i];
      final dx = b.dx - a.dx, dy = b.dy - a.dy;
      if (dx == 0 && dy == 0) continue;
      for (var j = 1; j < second.points.length; j++) {
        final c = second.points[j - 1], e = second.points[j];
        final vx = e.dx - c.dx, vy = e.dy - c.dy;
        if (vx == 0 && vy == 0) continue;
        final wx = c.dx - a.dx, wy = c.dy - a.dy;
        final cross = dx * vy - dy * vx;
        if (cross.abs() > 1e-7) {
          final t = (wx * vy - wy * vx) / cross;
          final u = (wx * dy - wy * dx) / cross;
          if (t > 1e-7 && t < 1 - 1e-7 && u > 1e-7 && u < 1 - 1e-7) {
            crossings++;
          } else if (t >= -1e-7 &&
              t <= 1 + 1e-7 &&
              u >= -1e-7 &&
              u <= 1 + 1e-7) {
            final point = a + (b - a) * t;
            final firstTerminal =
                point == first.points.first || point == first.points.last;
            final otherTerminal =
                point == second.points.first || point == second.points.last;
            if (!(firstTerminal && otherTerminal)) {
              (contacts ??= {}).add(point);
            }
          }
        } else {
          final len = math.sqrt(dx * dx + dy * dy);
          final distance = (wx * dy - wy * dx).abs() / len;
          if (distance >= separation) continue;
          final p = (wx * dx + wy * dy) / len;
          final q = ((e.dx - a.dx) * dx + (e.dy - a.dy) * dy) / len;
          final shared = math.max(
            0.0,
            math.min(len, math.max(p, q)) - math.max(0, math.min(p, q)),
          );
          if (distance < 1e-7) {
            overlap += shared;
          } else {
            proximity += shared * (1 - distance / separation);
          }
        }
      }
    }
    return crossings * crossingPenalty +
        overlap * overlapPenalty +
        (contacts?.length ?? 0) * contactPenalty +
        proximity * overlapPenalty * .25;
  }
}

/// A normalized route with its own bounds, length and bend count.
class ScoredPath {
  final List<Offset> points;
  double left = double.infinity, top = double.infinity;
  double right = double.negativeInfinity, bottom = double.negativeInfinity;
  double length = 0;
  int bends = 0;
  ScoredPath(List<Offset> route) : points = _normalize(route) {
    Offset? previous;
    for (var i = 0; i < points.length; i++) {
      final p = points[i];
      left = math.min(left, p.dx);
      right = math.max(right, p.dx);
      top = math.min(top, p.dy);
      bottom = math.max(bottom, p.dy);
      if (i == 0) continue;
      final d = p - points[i - 1];
      if (d.distanceSquared == 0) continue;
      length += d.distance;
      if (previous != null &&
          (previous.dx * d.dy - previous.dy * d.dx).abs() > 1e-7) {
        bends++;
      }
      previous = d;
    }
  }
}
