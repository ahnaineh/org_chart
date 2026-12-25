import 'dart:math' as math;
import '../geometry/geometry.dart';
import '../geometry/route_geometry.dart';
import 'edge_router.dart';
import 'lane_list.dart';
import 'orthogonal_router.dart';
import 'ports.dart';

/// Draws edges as curves that leave and reach nodes at a right angle.
///
/// An edge with a node in its way follows the route that [guide] finds around
/// it, with wide bends. The children of a node in a tree get a curve each,
/// instead of sharing a line.
class CurvedEdgeRouter extends EdgeRouter {
  final OrthogonalEdgeRouter guide;
  const CurvedEdgeRouter({this.guide = const OrthogonalEdgeRouter()});

  @override
  double get preferredClearance => guide.preferredClearance;
  @override
  bool get sharesStems => false;
  @override
  EdgeRouter get interactive => switch (guide.interactive) {
    final OrthogonalEdgeRouter guide when runtimeType == CurvedEdgeRouter =>
      CurvedEdgeRouter(guide: guide),
    _ => this,
  };

  @override
  bool operator ==(Object other) =>
      other is CurvedEdgeRouter &&
      other.runtimeType == runtimeType &&
      other.guide == guide;
  @override
  int get hashCode => Object.hash(runtimeType, guide);

  @override
  (Offset, Offset) resolveEndpoints(EdgeRouteRequest request) =>
      guide.resolveEndpoints(request);

  @override
  EdgeRoute route(EdgeRouteRequest request) =>
      _direct(request) ?? _around(request, guide.route(_alone(request)));

  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    final direct = {
      for (final MapEntry(:key, :value) in requests.entries)
        key: _direct(value),
    };
    // An edge may run along those that it shares an attachment with.
    final attachments = {
      for (final MapEntry(:key, :value) in requests.entries)
        if (direct[key] == null) ...[
          resolveEndpoints(value).$1,
          resolveEndpoints(value).$2,
        ],
    };
    final lanes = LaneList([
      for (final MapEntry(:key, :value) in requests.entries)
        if (direct[key] case EdgeRoute(:final points)
            when !attachments.contains(points.first) &&
                !attachments.contains(points.last))
          _elbow(value),
    ]);
    final guides = guide.routeAll({
      for (final MapEntry(:key, :value) in requests.entries)
        if (direct[key] == null) key: value.withLanes(lanes),
    });
    return {
      for (final MapEntry(:key, :value) in requests.entries)
        key: direct[key] ?? _around(value, guides[key]!),
    };
  }

  static EdgeRouteRequest _alone(EdgeRouteRequest request) =>
      request.withLanes(LaneList());

  /// Roughly where a direct curve runs, in the only terms that [guide] knows.
  List<Offset> _elbow(EdgeRouteRequest r) {
    final (start, end) = resolveEndpoints(r);
    final middle = (start + end) / 2;
    return outward(start, r.source, r.orientation, true).dx == 0
        ? [start, Offset(start.dx, middle.dy), Offset(end.dx, middle.dy), end]
        : [start, Offset(middle.dx, start.dy), Offset(middle.dx, end.dy), end];
  }

  /// One sweep from end to end, or null when something is in its way.
  EdgeRoute? _direct(EdgeRouteRequest r) {
    if (r.selfLoop || r.feedback) return null;
    final (start, end) = resolveEndpoints(r);
    final out = outward(start, r.source, r.orientation, true);
    final back = outward(end, r.target, r.orientation, false);
    final straight = math.min(_straight, (end - start).distance / 6);
    final stops = [
      start + out * straight,
      ...r.waypoints,
      end + back * straight,
    ];
    // Half as fast at a stop as its neighbours are apart, so that a curve
    // through several of them has no kinks.
    Offset velocity(int i) => switch (i) {
      0 => out * _reach(stops[1] - stops[0], out),
      _ when i == stops.length - 1 =>
        -back * _reach(stops[i - 1] - stops[i], back),
      _ => (stops[i + 1] - stops[i - 1]) / 6,
    };
    final points = [start, stops.first];
    for (var i = 1; i < stops.length; i++) {
      _addCubic(
        points,
        stops[i - 1] + velocity(i - 1),
        stops[i] - velocity(i),
        stops[i],
      );
    }
    points.add(end);
    final others = [
      for (final rect in r.obstacles)
        if (rect != r.source && rect != r.target)
          rect.inflate(guide.clearance / 4),
    ];
    return pathAvoidsRectangles(points, [r.source, r.target, ...others])
        ? EdgeRoute(points)
        : null;
  }

  /// How far a curve that goes [way] keeps the [direction] it starts in.
  static double _reach(Offset way, Offset direction) {
    final ahead = way.dx * direction.dx + way.dy * direction.dy;
    return ahead > 0 ? ahead / 2 : math.min(way.distance / 3, 80);
  }

  /// [found] with bends as wide as its straight parts and the nodes allow.
  EdgeRoute _around(EdgeRouteRequest r, EdgeRoute found) {
    final path = found.points;
    final obstacles = [r.source, r.target, ...r.obstacles];
    final points = [path.first];
    // Bends of the same edge meet in the middle between them.
    double room(int i) {
      final length = (path[i] - path[i - 1]).distance;
      return i == 1 || i == path.length - 1
          ? length - math.min(_straight, length / 2)
          : length / 2;
    }

    for (var i = 1; i < path.length - 1; i++) {
      final corner = path[i];
      Offset towards(Offset other, double distance) =>
          corner + (other - corner) / (other - corner).distance * distance;
      var before = math.min(room(i), _widest);
      var after = math.min(room(i + 1), _widest);
      Offset from() => towards(path[i - 1], before);
      Offset to() => towards(path[i + 1], after);
      while (before > 1 &&
          !cornerAvoidsRectangles(from(), corner, to(), obstacles)) {
        before /= 2;
        after /= 2;
      }
      if (before <= 1) {
        points.add(corner);
        continue;
      }
      points.add(from());
      _addCubic(
        points,
        from() + (corner - from()) * (2 / 3),
        to() + (corner - to()) * (2 / 3),
        to(),
      );
    }
    points.add(path.last);
    return EdgeRoute(points, avoidedObstacles: found.avoidedObstacles);
  }

  static const _widest = 56.0;

  /// How far an edge goes straight at its ends, for symbols to lie on it.
  static const _straight = 10.0;

  /// Continues [points] with a curve to [end], as short straight lines.
  static void _addCubic(List<Offset> points, Offset c1, Offset c2, Offset end) {
    final start = points.last;
    final length =
        (c1 - start).distance + (c2 - c1).distance + (end - c2).distance;
    final steps = (length / 8).ceil().clamp(4, 48);
    for (var i = 1; i < steps; i++) {
      final t = i / steps, u = 1 - t;
      points.add(
        start * (u * u * u) +
            c1 * (3 * u * u * t) +
            c2 * (3 * u * t * t) +
            end * (t * t * t),
      );
    }
    points.add(end);
  }
}
