import 'dart:ui';
import '../edges/edge_models.dart';
import '../relationships/relationship_layout.dart';
import '../worker/branch_protocol.dart';
import 'branch_request.dart';
import 'branch_router.dart';
import 'edge_router.dart';
import 'incremental_router.dart';
import 'lane_list.dart';
import 'routing_program.dart';

/// Routes [bundles] of edges that share a stem and a bus, away from the
/// [occupiedRoutes].
Iterable<RoutingStep<BranchRoute>> relationshipBranchSteps<E>(
  Map<String, List<EdgeInfo<E>>> bundles,
  RelationshipScene<E> scene,
  List<List<Offset>> occupiedRoutes, {
  required EdgeRouter router,
  required BranchRouter branchRouter,
  required void Function(List<EdgeInfo<E>>) complete,
}) sync* {
  final result = <EdgeInfo<E>>[];
  final occupied = LaneList(occupiedRoutes);
  // Whole bundles are the unit of reuse. Caching their terminals again inside
  // the edge cache would only duplicate every occupied lane per edge.
  final isIncremental = router is IncrementalRouter;
  final terminalRouter = router is IncrementalRouter ? router.delegate : router;
  for (final id in bundles.keys.toList()..sort()) {
    final edges = bundles[id]!, first = edges.first;
    final request = BranchRequest(
      source: first.source.id,
      targetIds: {for (final edge in edges) edge.id: edge.target.id},
      origin: first.points.first,
      parentBounds: [
        for (final member in first.sourceJunction?.members ?? const <String>[])
          ?scene.bounds[member],
      ].fold(scene.bounds[first.source.id]!, (a, b) => a.expandToInclude(b)),
      targets: {
        for (final edge in edges) edge.id: scene.bounds[edge.target.id]!,
      },
      targetPorts: {for (final edge in edges) edge.id: edge.points.last},
      obstacles: scene.obstaclesOf({for (final edge in edges) edge.id}),
      orientation: first.orientation,
      occupiedRoutes: occupied,
      boundary: scene.boundaryRouting,
      groups: scene.groups,
      groupBounds: scene.groupBounds,
    );
    final step = RoutingStep<BranchRoute>(
      () => request.route(terminalRouter, branchRouter),
      () => BranchProtocol.encode(terminalRouter, branchRouter, request),
      (reply) => BranchProtocol.decode(reply, request.targets.keys.toSet()),
      local: isIncremental,
    );
    yield step;
    final route = step.result;
    occupied.addAll([route.stem, route.bus, ...route.branches.values]);
    final shared = [
      for (final (part, points) in [('stem', route.stem), ('bus', route.bus)])
        SharedEdgePath(id: '$id:$part', points: points, style: first.style),
    ];
    for (final edge in edges) {
      result.add(
        edge.copyWith(
          points: route.paths[edge.id],
          branchPoints: route.branches[edge.id],
          sharedPaths: shared,
          avoidedObstacles: route.avoidedObstacles,
        ),
      );
    }
  }
  complete(result);
}
