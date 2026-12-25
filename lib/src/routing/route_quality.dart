import 'dart:math' as math;
import '../geometry/geometry.dart';
import '../geometry/scene_index.dart';

/// What makes one drawing of edges worse than another. Every cost is compared
/// with the length of the edges.
class RoutingCosts {
  final double bend, crossing;

  /// An edge that ends on, or turns at, another one.
  final double contact;

  /// Two edges on the same line, for each unit of length. Edges that run closely
  /// side by side cost up to a quarter of it.
  final double overlap;
  const RoutingCosts({
    this.bend = 24,
    this.crossing = 80,
    this.contact = 120,
    this.overlap = 8,
  });

  bool get isValid => [
    bend,
    crossing,
    contact,
    overlap,
  ].every((cost) => cost.isFinite && cost >= 0);

  @override
  bool operator ==(Object other) =>
      other is RoutingCosts &&
      other.bend == bend &&
      other.crossing == crossing &&
      other.contact == contact &&
      other.overlap == overlap;
  @override
  int get hashCode => Object.hash(bend, crossing, contact, overlap);
}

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
  double cost([RoutingCosts costs = const RoutingCosts()]) =>
      length +
      bends * costs.bend +
      crossings * costs.crossing +
      contacts * costs.contact +
      (overlap + proximity * .25) * costs.overlap;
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
  final RoutingCosts costs;
  final List<ScoredPath> _scene;
  RouteContribution(
    this._scene, {
    required this.separation,
    required this.costs,
  });

  void replace(int index, List<Offset> route) =>
      _scene[index] = ScoredPath(route);

  /// The positions of all routes that one in [region] can interfere with.
  List<int> near(Rect region) {
    final left = region.left - separation, right = region.right + separation;
    final top = region.top - separation, bottom = region.bottom + separation;
    return [
      for (var i = 0; i < _scene.length; i++)
        if (_scene[i] case final other
            when other.left <= right &&
                other.right >= left &&
                other.top <= bottom &&
                other.bottom >= top)
          i,
    ];
  }

  /// Cost of placing [route] at scene position [index], excluding all terms
  /// that do not involve it.
  ///
  /// Knowing the routes [among] which it stays saves looking for them. Costs of
  /// [limit] and more are only known to be at least that much.
  double of(
    int index,
    List<Offset> route, {
    List<int>? among,
    double limit = double.infinity,
    int? without,
  }) {
    final own = ScoredPath(route);
    among ??= near(own.bounds);
    var result = own.length + own.bends * costs.bend;
    for (final i in among) {
      if (result >= limit) return result;
      if (i == index || i == without) continue;
      result += i < index ? _pair(_scene[i], own) : _pair(own, _scene[i]);
    }
    return result;
  }

  /// What the routes [first] and [second] cost each other.
  double between(List<Offset> first, List<Offset> second) =>
      _pair(ScoredPath(first), ScoredPath(second));

  /// Whether the routes at two scene positions cross, touch or share a line.
  bool interact(int a, int b) => _pair(_scene[a], _scene[b]) > 0;

  double _pair(ScoredPath first, ScoredPath second) {
    var overlap = 0.0, proximity = 0.0, crossings = 0;
    Set<Offset>? contacts;
    for (var i = 1; i < first.points.length; i++) {
      final a = first.points[i - 1], b = first.points[i];
      final dx = b.dx - a.dx, dy = b.dy - a.dy;
      if (dx == 0 && dy == 0) continue;
      final left = math.min(a.dx, b.dx) - separation;
      final right = math.max(a.dx, b.dx) + separation;
      final top = math.min(a.dy, b.dy) - separation;
      final bottom = math.max(a.dy, b.dy) + separation;
      if (second.left > right ||
          second.right < left ||
          second.top > bottom ||
          second.bottom < top) {
        continue;
      }
      for (var j = 1; j < second.points.length; j++) {
        final c = second.points[j - 1], e = second.points[j];
        if (c.dx > right && e.dx > right ||
            c.dx < left && e.dx < left ||
            c.dy > bottom && e.dy > bottom ||
            c.dy < top && e.dy < top) {
          continue;
        }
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
    return crossings * costs.crossing +
        (contacts?.length ?? 0) * costs.contact +
        (overlap + proximity * .25) * costs.overlap;
  }
}

/// A normalized route with its own bounds, length and bend count.
class ScoredPath {
  final List<Offset> points;
  double left = double.infinity, top = double.infinity;
  double right = double.negativeInfinity, bottom = double.negativeInfinity;
  double length = 0;
  int bends = 0;
  Rect get bounds => Rect.fromLTRB(left, top, right, bottom);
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
