import '../geometry/geometry.dart';
import 'edge_router.dart';
import 'orthogonal_router.dart';
import 'ports.dart';

/// Draws straight lines through whatever is in between.
class StraightEdgeRouter extends EdgeRouter {
  final bool distributePorts;
  const StraightEdgeRouter({this.distributePorts = true});

  @override
  bool operator ==(Object other) =>
      other is StraightEdgeRouter &&
      other.runtimeType == runtimeType &&
      other.distributePorts == distributePorts;
  @override
  int get hashCode => Object.hash(runtimeType, distributePorts);

  @override
  (Offset, Offset) resolveEndpoints(EdgeRouteRequest request) {
    final r = request;
    if (r.selfLoop) return const OrthogonalEdgeRouter().resolveEndpoints(r);
    return (
      r.sourcePort ?? forwardPort(r, r.source, true, distributePorts),
      r.targetPort ?? forwardPort(r, r.target, false, distributePorts),
    );
  }

  @override
  EdgeRoute route(EdgeRouteRequest r) {
    if (r.selfLoop) return const OrthogonalEdgeRouter().route(r);
    final (start, end) = resolveEndpoints(r);
    return EdgeRoute([start, ...r.waypoints, end], avoidedObstacles: false);
  }
}
