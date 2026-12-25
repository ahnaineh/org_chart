import '../geometry/geometry.dart';
import '../layout/layout.dart';
import '../routing/branch_request.dart';
import '../routing/branch_router.dart';
import '../routing/edge_router.dart';
import '../routing/group_boundaries.dart';
import 'geometry_json.dart';
import 'routing_protocol.dart';

/// Sends the routing of one bundle of edges to the worker and back.
abstract final class BranchProtocol {
  static Map<String, Object?> encode(
    EdgeRouter router,
    BranchRouter branches,
    BranchRequest request,
  ) {
    final boundary = request.boundary;
    if (branches.runtimeType != BranchRouter ||
        boundary != null && boundary.runtimeType != GroupBoundaryRouting) {
      throw UnsupportedError('The worker only knows the built-in routers');
    }
    return {
      'version': protocolVersion,
      'operation': 'branch',
      'router': RoutingProtocol.router(router),
      'clearance': branches.clearance,
      'branchFraction': branches.branchFraction,
      'source': request.source,
      'targetIds': request.targetIds,
      'origin': encodePoint(request.origin),
      'parentBounds': encodeRect(request.parentBounds),
      'targets': encodeMap(request.targets, encodeRect),
      'targetPorts': encodeMap(request.targetPorts, encodePoint),
      'obstacles': [for (final rect in request.obstacles) encodeRect(rect)],
      'occupiedRoutes': [
        for (final path in request.occupiedRoutes) encodePath(path),
      ],
      'orientation': request.orientation.name,
      'boundary': boundary == null
          ? null
          : [boundary.wallThickness, boundary.portalWidth],
      'groups': encodeGroups(request.groups),
      'groupBounds': encodeMap(request.groupBounds, encodeRect),
    };
  }

  static Map<String, Object?> execute(Map message) {
    final route =
        BranchRequest(
          source: message['source'] as String,
          targetIds: (message['targetIds'] as Map).cast(),
          origin: decodePoint(message['origin']),
          parentBounds: decodeRect(message['parentBounds']),
          targets: decodeMap(message['targets'], decodeRect),
          targetPorts: decodeMap(message['targetPorts'], decodePoint),
          obstacles: [
            for (final rect in message['obstacles'] as List) decodeRect(rect),
          ],
          occupiedRoutes: [
            for (final path in message['occupiedRoutes'] as List)
              decodePath(path),
          ],
          orientation: GraphOrientation.values.byName(
            message['orientation'] as String,
          ),
          boundary: switch (message['boundary']) {
            [final num wallThickness, final num portalWidth] =>
              GroupBoundaryRouting(
                wallThickness: wallThickness.toDouble(),
                portalWidth: portalWidth.toDouble(),
              ),
            _ => null,
          },
          groups: decodeGroups(message['groups']),
          groupBounds: decodeMap(message['groupBounds'], decodeRect),
        ).route(
          RoutingProtocol.readRouter(message['router'] as Map),
          BranchRouter(
            clearance: decodeDouble(message['clearance']),
            branchFraction: (message['branchFraction'] as num?)?.toDouble(),
          ),
        );
    return {
      'stem': encodePath(route.stem),
      'bus': encodePath(route.bus),
      'branches': encodeMap(route.branches, encodePath),
      'paths': encodeMap(route.paths, encodePath),
      'avoidedObstacles': route.avoidedObstacles,
    };
  }

  static BranchRoute decode(Map reply, Set<String> ids) {
    Map<String, List<Offset>> paths(Object? json) {
      final result = decodeMap(json, decodePath);
      if (result.length != ids.length || !ids.every(result.containsKey)) {
        throw const FormatException('Incomplete branch');
      }
      return result;
    }

    return BranchRoute(
      stem: decodePath(reply['stem']),
      bus: decodePath(reply['bus']),
      branches: paths(reply['branches']),
      paths: paths(reply['paths']),
      avoidedObstacles: reply['avoidedObstacles'] as bool,
    );
  }
}
