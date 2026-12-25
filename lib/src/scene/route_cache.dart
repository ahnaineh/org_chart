import '../routing/incremental_branch_router.dart';
import '../routing/incremental_router.dart';
import 'scene_settings.dart';

typedef RouteSnapshot = ({
  IncrementalRouteSnapshot edges,
  IncrementalBranchSnapshot branches,
});

/// The routers of one scene, which reuse every route that is still valid.
class RouteCache {
  final IncrementalRouter edges;
  final IncrementalBranchRouter branches;
  RouteCache(RoutingOptions options)
    : edges = IncrementalRouter(options.router),
      branches = IncrementalBranchRouter(options.effectiveBranchRouter);

  RouteSnapshot snapshot() =>
      (edges: edges.snapshot(), branches: branches.snapshot());
  void restore(RouteSnapshot snapshot) {
    edges.restore(snapshot.edges);
    branches.restore(snapshot.branches);
  }
}
