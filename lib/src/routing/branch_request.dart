import '../geometry/geometry.dart';
import '../model/graph.dart';
import '../layout/layout.dart';
import 'branch_router.dart';
import 'edge_router.dart';
import 'group_boundaries.dart';
import 'boundary_branch_router.dart';

/// Measured, application-data-free input for a shared relationship bundle.
///
/// [obstacles] and [occupiedRoutes] are shared by every bundle in a scene and
/// are referenced, not copied. Callers must not mutate them until this request
/// has been routed or encoded.
class BranchRequest {
  final String source;
  final Map<String, String> targetIds;
  final Offset origin;
  final Rect parentBounds;
  final Map<String, Rect> targets, groupBounds;
  final Map<String, Offset> targetPorts;
  final List<Rect> obstacles;
  final GraphOrientation orientation;
  final List<List<Offset>> occupiedRoutes;
  final GroupBoundaryRouting? boundary;
  final List<DiagramGroup> groups;
  BranchRequest({
    required this.source,
    required Map<String, String> targetIds,
    required this.origin,
    required this.parentBounds,
    required Map<String, Rect> targets,
    required Map<String, Offset> targetPorts,
    required this.obstacles,
    required this.orientation,
    this.occupiedRoutes = const [],
    this.boundary,
    List<DiagramGroup> groups = const [],
    Map<String, Rect> groupBounds = const {},
  }) : targetIds = Map.unmodifiable(targetIds),
       targets = Map.unmodifiable(targets),
       targetPorts = Map.unmodifiable(targetPorts),
       groups = List.unmodifiable(groups),
       groupBounds = Map.unmodifiable(groupBounds);

  BranchRoute route(EdgeRouter router, BranchRouter branches) =>
      boundary != null && groups.isNotEmpty
      ? routeBoundaryBundle(
          source: source,
          targetIds: targetIds,
          origin: origin,
          parentBounds: parentBounds,
          targets: targets,
          targetPorts: targetPorts,
          obstacles: obstacles,
          orientation: orientation,
          router: router,
          boundary: boundary!,
          groups: groups,
          groupBounds: groupBounds,
          occupiedRoutes: occupiedRoutes,
        )
      : branches.route(
          origin: origin,
          parentBounds: parentBounds,
          targets: targets,
          targetPorts: targetPorts,
          obstacles: obstacles,
          orientation: orientation,
          router: router,
          occupiedRoutes: occupiedRoutes,
        );
}
