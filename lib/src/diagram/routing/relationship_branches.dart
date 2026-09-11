import 'dart:ui';
import '../../common/edge_models.dart';
import 'branch_router.dart';
import 'edge_router.dart';
import '../graph.dart';
import 'group_boundaries.dart';
import 'boundary_branch_router.dart';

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
  final result = <EdgeInfo<E>>[];
  final occupied = <List<Offset>>[...occupiedRoutes];
  final ordered = groups.entries.toList()
    ..sort((a, b) => a.key.compareTo(b.key));
  for (final group in ordered) {
    final edges = group.value;
    if (edges.isEmpty) continue;
    final first = edges.first;
    final origin = first.points.first;
    Rect parentBounds = rectangles[idProvider(first.source.data)]!;
    for (final member in first.sourceJunction?.members ?? <String>[]) {
      final rect = rectangles[member];
      if (rect != null) parentBounds = parentBounds.expandToInclude(rect);
    }
    final route = boundaryRouting != null && containers.isNotEmpty
        ? routeBoundaryBundle(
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
            obstacles: [
              ...rectangles.values,
              ...routingObstacles,
              for (final e in labelObstacles.entries)
                if (!edges.any(
                  (edge) => edge.id == (labelOwners[e.key] ?? e.key),
                ))
                  e.value,
            ],
            orientation: first.orientation,
            router: router,
            boundary: boundaryRouting,
            groups: containers,
            groupBounds: groupBounds,
            occupiedRoutes: occupied,
          )
        : branchRouter.route(
            origin: origin,
            parentBounds: parentBounds,
            targets: {
              for (final edge in edges)
                edge.id: rectangles[idProvider(edge.target.data)]!,
            },
            targetPorts: {for (final edge in edges) edge.id: edge.points.last},
            obstacles: [
              ...rectangles.values,
              ...routingObstacles,
              for (final e in labelObstacles.entries)
                if (!edges.any(
                  (edge) => edge.id == (labelOwners[e.key] ?? e.key),
                ))
                  e.value,
            ],
            orientation: first.orientation,
            router: router,
            occupiedRoutes: occupied,
          );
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
  return result;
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
