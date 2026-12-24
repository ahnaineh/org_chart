import 'dart:math' as math;
import '../geometry/geometry.dart';
import 'edge_router.dart';
import '../geometry/route_geometry.dart';

/// Shortest paths on the visibility graph of rectangular obstacle corners.
/// Search work is bounded. If the graph exceeds the budget, the orthogonal
/// router supplies a safe route; its avoidedObstacles flag remains authoritative.
class PolylineEdgeRouter extends EdgeRouter {
  final double clearance;
  final int maxVertices, maxVisibilityTests;
  final OrthogonalEdgeRouter fallback;
  const PolylineEdgeRouter({
    this.clearance = 16,
    this.maxVertices = 256,
    this.maxVisibilityTests = 20000,
    this.fallback = const OrthogonalEdgeRouter(),
  });
  @override
  double get preferredClearance => clearance;
  @override
  (Offset, Offset) resolveEndpoints(EdgeRouteRequest request) =>
      fallback.resolveEndpoints(request);
  @override
  EdgeRoute route(EdgeRouteRequest r) {
    if (!clearance.isFinite ||
        clearance < 0 ||
        maxVertices < 2 ||
        maxVisibilityTests < 1) {
      throw ArgumentError('Invalid visibility routing limits');
    }
    final baseline = fallback.route(r);
    if (r.selfLoop || r.feedback || baseline.points.length < 2) return baseline;
    final anchors = [
      baseline.points.first,
      ...r.waypoints,
      baseline.points.last,
    ];
    final hard = {r.source, r.target, ...r.obstacles}.toList();
    var remaining = maxVisibilityTests;
    for (final padding in <double>{clearance, clearance / 2, 0}) {
      final obstacles = [
        r.source,
        r.target,
        ...r.obstacles
            .where((rect) => rect != r.source && rect != r.target)
            .map((rect) => rect.inflate(padding)),
      ];
      final points = <Offset>[];
      var success = true;
      for (var leg = 1; leg < anchors.length; leg++) {
        final a = anchors[leg - 1], b = anchors[leg];
        final vertices = <Offset>{
          a,
          b,
          for (final rect in obstacles) ...[
            rect.topLeft,
            rect.topRight,
            rect.bottomLeft,
            rect.bottomRight,
          ],
        }.toList();
        if (vertices.length > maxVertices || remaining <= 0) {
          success = false;
          break;
        }
        final distances = List.filled(vertices.length, double.infinity),
            previous = List.filled(vertices.length, -1),
            visited = List.filled(vertices.length, false);
        distances[0] = 0;
        final destination = vertices.indexOf(b);
        for (var step = 0; step < vertices.length; step++) {
          var current = -1;
          for (var i = 0; i < vertices.length; i++) {
            if (!visited[i] &&
                (current < 0 || distances[i] < distances[current])) {
              current = i;
            }
          }
          if (current < 0 ||
              !distances[current].isFinite ||
              current == destination) {
            break;
          }
          visited[current] = true;
          for (var next = 0; next < vertices.length; next++) {
            if (visited[next]) continue;
            final candidate =
                distances[current] +
                (vertices[next] - vertices[current]).distance;
            if (candidate >= distances[next]) continue;
            if (--remaining < 0) break;
            if (pathAvoidsRectangles([
              vertices[current],
              vertices[next],
            ], obstacles)) {
              distances[next] = candidate;
              previous[next] = current;
            }
          }
          if (remaining < 0) break;
        }
        if (!distances[destination].isFinite || remaining < 0) {
          success = false;
          break;
        }
        final reversed = <Offset>[];
        for (var i = destination; i >= 0; i = previous[i]) {
          reversed.add(vertices[i]);
        }
        points.addAll(reversed.reversed.skip(points.isEmpty ? 0 : 1));
      }
      if (success && pathAvoidsRectangles(points, hard)) {
        return EdgeRoute(points);
      }
      if (remaining <= 0) break;
    }
    return baseline;
  }
}

/// Obstacle-checked quadratic corner smoothing of a visibility route. Quadratic
/// curves are flattened with a bounded chord error; callers can render the
/// returned polyline directly. Corners which cannot be smoothed safely stay sharp.
class SplineEdgeRouter extends EdgeRouter {
  final PolylineEdgeRouter base;
  final double radius, tolerance;
  const SplineEdgeRouter({
    this.base = const PolylineEdgeRouter(),
    this.radius = 24,
    this.tolerance = .5,
  });
  @override
  double get preferredClearance => base.preferredClearance;
  @override
  EdgeRoute route(EdgeRouteRequest r) {
    if (!radius.isFinite ||
        radius < 0 ||
        !tolerance.isFinite ||
        tolerance <= 0) {
      throw ArgumentError('Invalid spline settings');
    }
    final path = base.route(r);
    final points = path.points;
    if (points.length < 3 || !path.avoidedObstacles) return path;
    final obstacles = [r.source, r.target, ...r.obstacles];
    final result = <Offset>[points.first];
    for (var i = 1; i < points.length - 1; i++) {
      final b = points[i],
          before = points[i - 1] - b,
          after = points[i + 1] - b;
      if (before.distance == 0 ||
          after.distance == 0 ||
          r.waypoints.contains(b)) {
        result.add(b);
        continue;
      }
      final trim = math.min(
        radius,
        math.min(before.distance, after.distance) / 2,
      );
      final start = b + before / before.distance * trim,
          end = b + after / after.distance * trim;
      // A quadratic Bezier lies within its control triangle. Test its convex
      // hull against every obstacle, not just the sampled curve segments.
      if (trim == 0 || !cornerAvoidsRectangles(start, b, end, obstacles)) {
        result.add(b);
        continue;
      }
      final curvature = (start - b * 2 + end).distance;
      final requiredSteps = math.sqrt(curvature / (4 * tolerance));
      // Keep the sharp corner rather than violate the requested error bound.
      if (!requiredSteps.isFinite || requiredSteps > 128) {
        result.add(b);
        continue;
      }
      final steps = math.max(1, requiredSteps.ceil());
      result.add(start);
      for (var step = 1; step <= steps; step++) {
        final t = step / steps, u = 1 - t;
        result.add(start * (u * u) + b * (2 * u * t) + end * (t * t));
      }
    }
    result.add(points.last);
    return pathAvoidsRectangles(result, obstacles) ? EdgeRoute(result) : path;
  }
}
