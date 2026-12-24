import '../geometry/geometry.dart';
import '../model/graph.dart';
import '../layout/layout.dart';
import 'branch_router.dart';
import 'edge_router.dart';
import 'group_boundaries.dart';
import '../geometry/route_geometry.dart';

/// Routes a bundle through nested boundaries as a shared prefix and constrained
/// terminals. The common prefix ends before the first divergent portal; it is
/// never inferred from coincident unrelated edges.
BranchRoute routeBoundaryBundle({
  required String source,
  required Map<String, String> targetIds,
  required Offset origin,
  required Rect parentBounds,
  required Map<String, Rect> targets,
  required Map<String, Offset> targetPorts,
  required List<Rect> obstacles,
  required GraphOrientation orientation,
  required EdgeRouter router,
  required GroupBoundaryRouting boundary,
  required List<DiagramGroup> groups,
  required Map<String, Rect> groupBounds,
  List<List<Offset>> occupiedRoutes = const [],
}) {
  final ids = targets.keys.toList()..sort();
  final plans = {
    for (final id in ids)
      id: boundary.plan(
        groups: groups,
        bounds: groupBounds,
        source: source,
        target: targetIds[id]!,
        sourcePoint: origin,
        targetPoint: targetPorts[id]!,
        clearance: router.preferredClearance,
      ),
  };
  final portals = {
    for (final id in ids) id: [...plans[id]!.exits, ...plans[id]!.entries],
  };
  // Share only an identical ordered prefix of portals. Different exits are
  // distinct semantic branches, even if their downstream geometry overlaps.
  final common = <Offset>[];
  for (var i = 0; i < portals[ids.first]!.length; i++) {
    final p = portals[ids.first]![i];
    if (!ids.every((id) => portals[id]!.length > i && portals[id]![i] == p)) {
      break;
    }
    common.add(p);
  }
  final vertical = orientation.isVertical;
  var junction = origin;
  if (common.isNotEmpty) {
    junction = common.last;
  } else {
    // Keep the stem within the source's immediate free space. Its length is
    // bounded by real walls/nodes, rather than a clearance-driven excursion.
    final reverse = targets.values.every(
      (r) => vertical ? r.center.dy < origin.dy : r.center.dx < origin.dx,
    );
    final distance = router.preferredClearance * (reverse ? -1 : 1);
    final desired =
        origin + (vertical ? Offset(0, distance) : Offset(distance, 0));
    for (var scale = 1.0; scale >= 1 / 256; scale /= 2) {
      final p = origin + (desired - origin) * scale;
      if (ids.every(
        (id) => pathAvoidsRectangles(
          [origin, p],
          [...obstacles, ...plans[id]!.walls],
        ),
      )) {
        junction = p;
        break;
      }
    }
  }
  final stemRequest = EdgeRouteRequest(
    source: Rect.fromCenter(center: origin, width: 0, height: 0),
    sourcePort: origin,
    target: Rect.fromCenter(center: junction, width: 0, height: 0),
    targetPort: junction,
    orientation: orientation,
    obstacles: [...obstacles, ...plans[ids.first]!.walls],
    waypoints: common.isEmpty
        ? const []
        : common.take(common.length - 1).toList(),
    occupiedRoutes: occupiedRoutes,
  );
  final stem = origin == junction
      ? <Offset>[origin, junction]
      : router.route(stemRequest).points;
  final requests = {
    for (final id in ids)
      id: EdgeRouteRequest(
        source: Rect.fromCenter(center: junction, width: 0, height: 0),
        sourcePort: junction,
        target: targets[id]!,
        targetPort: targetPorts[id],
        orientation: orientation,
        obstacles: [...obstacles, ...plans[id]!.walls],
        waypoints: portals[id]!.skip(common.length).toList(),
        occupiedRoutes: [...occupiedRoutes, stem],
      ),
  };
  final routes = router.routeAll(requests);
  final paths = {
    for (final id in ids) id: [...stem, ...routes[id]!.points.skip(1)],
  };
  final safe = ids.every(
    (id) =>
        routes[id]!.avoidedObstacles &&
        pathAvoidsRectangles(paths[id]!, [...obstacles, ...plans[id]!.walls]),
  );
  return BranchRoute(
    stem: stem,
    bus: [junction, junction],
    branches: {for (final id in ids) id: routes[id]!.points},
    paths: paths,
    avoidedObstacles: safe,
  );
}
