import 'dart:ui';
import '../edges/edge_models.dart';
import 'branch_router.dart';
import 'edge_router.dart';
import 'incremental_router.dart';
import 'lane_list.dart';
import '../model/graph.dart';
import 'group_boundaries.dart';
import 'branch_request.dart';
import 'routing_program.dart';
import '../worker/branch_protocol.dart';

/// Materializes explicitly grouped relationships as a stem/bus/terminal scene.
/// Callers choose group membership according to their domain conventions.
List<EdgeInfo<E>> routeRelationshipBranches<E>({
  required Map<String, List<EdgeInfo<E>>> groups,
  required Map<String, Rect> rectangles,
  required BranchRouter branchRouter,
  required EdgeRouter router,
  required String Function(E) idProvider,
  List<Rect> routingObstacles = const [],
  Map<String, Rect> labelObstacles = const {},
  Map<String, String> labelOwners = const {},
  List<List<Offset>> occupiedRoutes = const [],
  GroupBoundaryRouting? boundaryRouting,
  List<DiagramGroup> containers = const [],
  Map<String, Rect> groupBounds = const {},
}) {
  late List<EdgeInfo<E>> result;
  for (final step in relationshipBranchSteps<E>(
    groups: groups,
    rectangles: rectangles,
    branchRouter: branchRouter,
    router: router,
    idProvider: idProvider,
    routingObstacles: routingObstacles,
    labelObstacles: labelObstacles,
    labelOwners: labelOwners,
    occupiedRoutes: occupiedRoutes,
    boundaryRouting: boundaryRouting,
    containers: containers,
    groupBounds: groupBounds,
    complete: (value) => result = value,
  )) {
    step.run();
  }
  return result;
}

Iterable<RoutingStep<dynamic>> relationshipBranchSteps<E>({
  required Map<String, List<EdgeInfo<E>>> groups,
  required Map<String, Rect> rectangles,
  required BranchRouter branchRouter,
  required EdgeRouter router,
  required String Function(E) idProvider,
  List<Rect> routingObstacles = const [],
  Map<String, Rect> labelObstacles = const {},
  Map<String, String> labelOwners = const {},
  List<List<Offset>> occupiedRoutes = const [],
  GroupBoundaryRouting? boundaryRouting,
  List<DiagramGroup> containers = const [],
  Map<String, Rect> groupBounds = const {},
  required void Function(List<EdgeInfo<E>>) complete,
}) sync* {
  final result = <EdgeInfo<E>>[];
  final occupied = LaneList(occupiedRoutes);
  // Whole bundles are the unit of reuse. Caching their terminals again inside
  // the edge cache would only duplicate every occupied lane per edge.
  final incremental = router is IncrementalRouter;
  final terminalRouter = router is IncrementalRouter ? router.delegate : router;
  final ordered = groups.entries.toList()
    ..sort((a, b) => a.key.compareTo(b.key));
  final commonObstacles = List<Rect>.unmodifiable([
    ...rectangles.values,
    ...routingObstacles,
  ]);
  for (final group in ordered) {
    final edges = group.value;
    if (edges.isEmpty) continue;
    final first = edges.first;
    final members = {for (final edge in edges) edge.id};
    final origin = first.points.first;
    Rect parentBounds = rectangles[idProvider(first.source.data)]!;
    for (final member in first.sourceJunction?.members ?? <String>[]) {
      final rect = rectangles[member];
      if (rect != null) parentBounds = parentBounds.expandToInclude(rect);
    }
    final request = BranchRequest(
      source: idProvider(first.source.data),
      targetIds: {
        for (final edge in edges) edge.id: idProvider(edge.target.data),
      },
      origin: origin,
      parentBounds: parentBounds,
      targets: {
        for (final edge in edges)
          edge.id: rectangles[idProvider(edge.target.data)]!,
      },
      targetPorts: {for (final edge in edges) edge.id: edge.points.last},
      obstacles: labelObstacles.isEmpty
          ? commonObstacles
          : List<Rect>.unmodifiable([
              ...commonObstacles,
              for (final e in labelObstacles.entries)
                if (!members.contains(labelOwners[e.key] ?? e.key)) e.value,
            ]),
      orientation: first.orientation,
      occupiedRoutes: occupied,
      boundary: boundaryRouting,
      groups: containers,
      groupBounds: groupBounds,
    );
    final step = RoutingStep<BranchRoute>(
      () => request.route(terminalRouter, branchRouter),
      () => BranchProtocol.encode(terminalRouter, branchRouter, request),
      (reply) => BranchProtocol.decode(reply, request.targets.keys.toSet()),
      local: incremental,
    );
    yield step;
    final route = step.result;
    occupied.addAll([route.stem, route.bus, ...route.branches.values]);
    final shared = [
      SharedEdgePath(
        id: '${group.key}:stem',
        points: route.stem,
        style: first.baseStyle,
      ),
      SharedEdgePath(
        id: '${group.key}:bus',
        points: route.bus,
        style: first.baseStyle,
      ),
    ];
    for (final edge in edges) {
      result.add(
        edge.copyWith(
          points: route.paths[edge.id],
          branchPoints: route.branches[edge.id],
          sharedPaths: shared,
          data: {...edge.data, 'avoidedObstacles': route.avoidedObstacles},
        ),
      );
    }
  }
  complete(result);
}

/// All physical geometry, including shared strokes, uses the same transform.
EdgeInfo<E> mirrorRelationship<E>(EdgeInfo<E> edge, double width) {
  return transformRelationship(edge, (p) => Offset(width - p.dx, p.dy));
}

EdgeInfo<E> transformRelationship<E>(
  EdgeInfo<E> edge,
  Offset Function(Offset) transform,
) {
  final junction = edge.sourceJunction;
  return edge.copyWith(
    points: edge.points.map(transform).toList(),
    branchPoints: edge.branchPoints?.map(transform).toList(),
    sharedPaths: edge.sharedPaths
        .map(
          (path) => SharedEdgePath(
            id: path.id,
            points: path.points.map(transform),
            style: path.style,
          ),
        )
        .toList(),
    sourceJunction: junction == null
        ? null
        : EdgeJunction(
            id: junction.id,
            position: transform(junction.position),
            members: junction.members,
          ),
  );
}
