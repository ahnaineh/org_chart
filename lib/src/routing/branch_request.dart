import '../geometry/geometry.dart';
import '../model/graph.dart';
import '../layout/layout.dart';
import 'branch_router.dart';
import 'edge_router.dart';
import 'group_boundaries.dart';
import 'boundary_branch_router.dart';

/// Measured, application-data-free input for a shared relationship bundle.
///
/// Collections are referenced, not copied, because every bundle of a scene shares
/// most of them. They must not change until the request is routed or encoded.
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
  const BranchRequest({
    required this.source,
    required this.targetIds,
    required this.origin,
    required this.parentBounds,
    required this.targets,
    required this.targetPorts,
    required this.obstacles,
    required this.orientation,
    this.occupiedRoutes = const [],
    this.boundary,
    this.groups = const [],
    this.groupBounds = const {},
  });

  BranchRoute route(EdgeRouter router, BranchRouter branches) =>
      boundary != null && groups.isNotEmpty
      ? routeBoundaryBundle(this, boundary!, router)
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
