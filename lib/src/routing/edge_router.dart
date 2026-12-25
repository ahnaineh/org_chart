import '../geometry/geometry.dart';
import '../layout/layout.dart';
import 'lane_list.dart';

/// A side of a node.
enum PortSide { left, right, top, bottom }

/// One edge to route, and what is in its way.
class EdgeRouteRequest {
  final Rect source;
  final Rect target;
  final GraphOrientation orientation;
  final bool selfLoop;

  /// Whether the edge runs against the flow because it closes a cycle.
  final bool feedback;

  /// Position among the edges between the same two nodes.
  final int parallelIndex;

  /// Position among the edges that share a side of the source or the target.
  final int sourceIndex, sourceCount, targetIndex, targetCount;

  /// Where the edge attaches. Null lets the router choose.
  final Offset? sourcePort;
  final Offset? targetPort;
  final List<Rect> obstacles;

  /// Paths of other edges, which this one should not share or cross.
  final List<List<Offset>> occupiedRoutes;

  /// Points to pass, in order.
  final List<Offset> waypoints;
  const EdgeRouteRequest({
    required this.source,
    required this.target,
    this.orientation = GraphOrientation.topToBottom,
    this.selfLoop = false,
    this.feedback = false,
    this.parallelIndex = 0,
    this.sourceIndex = 0,
    this.sourceCount = 1,
    this.targetIndex = 0,
    this.targetCount = 1,
    this.sourcePort,
    this.targetPort,
    this.obstacles = const [],
    this.occupiedRoutes = const [],
    this.waypoints = const [],
  });
  EdgeRouteRequest withOccupiedRoutes(List<List<Offset>> routes) =>
      withLanes([...occupiedRoutes, ...routes]);

  /// Replaces the occupied routes. [lanes] is referenced, not copied.
  EdgeRouteRequest withLanes(List<List<Offset>> lanes) => _copy(lanes: lanes);

  /// Moves the automatic attachments to other positions on the same sides.
  EdgeRouteRequest withPortIndices({int? source, int? target}) =>
      _copy(sourceIndex: source, targetIndex: target);

  EdgeRouteRequest _copy({
    List<List<Offset>>? lanes,
    int? sourceIndex,
    int? targetIndex,
  }) => EdgeRouteRequest(
    source: source,
    target: target,
    orientation: orientation,
    selfLoop: selfLoop,
    feedback: feedback,
    parallelIndex: parallelIndex,
    sourceIndex: sourceIndex ?? this.sourceIndex,
    sourceCount: sourceCount,
    targetIndex: targetIndex ?? this.targetIndex,
    targetCount: targetCount,
    sourcePort: sourcePort,
    targetPort: targetPort,
    obstacles: obstacles,
    occupiedRoutes: lanes ?? occupiedRoutes,
    waypoints: waypoints,
  );
}

/// The path of an edge.
class EdgeRoute {
  final List<Offset> points;

  /// Whether the path stays clear of every obstacle. Edges between nodes that
  /// touch or enclose each other may have no such path.
  final bool avoidedObstacles;
  EdgeRoute(Iterable<Offset> points, {this.avoidedObstacles = true})
    : points = List.unmodifiable(points);
}

/// Finds paths for edges.
abstract class EdgeRouter {
  const EdgeRouter();
  double get preferredClearance => 12;
  EdgeRoute route(EdgeRouteRequest request);

  /// Whether siblings in a tree share the first part of their way. They get
  /// separate routes otherwise.
  bool get sharesStems => true;

  /// Router used while attached nodes are moving. Its routes are provisional:
  /// the surface solves them again with this router once movement stops.
  /// Override it to trade route quality for latency; the default changes nothing.
  EdgeRouter get interactive => this;

  /// Resolves attachment points without running a route search.
  ///
  /// Custom routers with automatic port policies should override this method.
  /// Returning null prevents external geometry from being adopted when its
  /// attachment contract cannot be verified.
  (Offset, Offset)? resolveEndpoints(EdgeRouteRequest request) =>
      request.sourcePort != null && request.targetPort != null
      ? (request.sourcePort!, request.targetPort!)
      : null;

  /// Deterministic scene routing. Later routes can account for occupied lanes.
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    final result = <String, EdgeRoute>{};
    final shared = sharedLanes(requests.values);
    final occupied = shared == null ? LaneList() : LaneList.over(shared);
    for (final id in requests.keys.toList()..sort()) {
      final request = requests[id]!;
      final next = route(
        shared == null
            ? request.withOccupiedRoutes(occupied)
            : request.withLanes(occupied),
      );
      result[id] = next;
      occupied.add(next.points);
    }
    return result;
  }
}

/// The occupied routes common to every request, when they share one list.
LaneList? sharedLanes(Iterable<EdgeRouteRequest> requests) {
  if (requests.isEmpty) return LaneList();
  final first = requests.first.occupiedRoutes;
  for (final request in requests) {
    if (!identical(request.occupiedRoutes, first) &&
        (request.occupiedRoutes.isNotEmpty || first.isNotEmpty)) {
      return null;
    }
  }
  return LaneList.of(first);
}
