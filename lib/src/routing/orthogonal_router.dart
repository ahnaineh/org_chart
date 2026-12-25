import 'dart:math' as math;
import '../geometry/geometry.dart';
import '../geometry/route_geometry.dart';
import '../layout/layout.dart';
import 'edge_router.dart';
import 'endpoint_channel.dart';
import 'lane_list.dart';
import 'ports.dart';
import 'route_quality.dart';
import 'route_refinement.dart';
import 'route_search.dart';

/// Draws edges with horizontal and vertical lines that avoid nodes, and each
/// other where possible.
///
/// The same input always gives the same routes. Searches are bounded: when
/// nodes leave no way through, the route says so in [EdgeRoute.avoidedObstacles]
/// instead of freezing the application.
class OrthogonalEdgeRouter extends EdgeRouter {
  /// Preferred distance to nodes. Narrow passages are used all the same.
  final double clearance;

  /// Preferred distance between edges.
  final double edgeSeparation;

  /// How far edges from a node to itself reach out.
  final double loopExtent;

  /// The side on which such edges leave.
  final PortSide selfLoopSide;

  /// The side for edges against the flow; the right or bottom when null.
  final PortSide? feedbackSide;

  /// Whether edges on one side of a node attach next to each other rather than
  /// all in the middle.
  final bool distributePorts;

  /// What makes one route better than another.
  final RoutingCosts costs;

  /// The most points that one search visits.
  final int searchLimit;

  /// Whether routes are improved together after each was found on its own.
  final bool refine;

  const OrthogonalEdgeRouter({
    this.clearance = 16,
    this.edgeSeparation = 12,
    this.loopExtent = 32,
    this.selfLoopSide = PortSide.right,
    this.feedbackSide,
    this.distributePorts = true,
    this.costs = const RoutingCosts(),
    this.searchLimit = 12000,
    this.refine = true,
  });

  @override
  double get preferredClearance => clearance;

  @override
  bool operator ==(Object other) =>
      other is OrthogonalEdgeRouter &&
      other.runtimeType == runtimeType &&
      other.clearance == clearance &&
      other.edgeSeparation == edgeSeparation &&
      other.loopExtent == loopExtent &&
      other.selfLoopSide == selfLoopSide &&
      other.feedbackSide == feedbackSide &&
      other.distributePorts == distributePorts &&
      other.costs == costs &&
      other.searchLimit == searchLimit &&
      other.refine == refine;

  @override
  int get hashCode => Object.hash(
    runtimeType,
    clearance,
    edgeSeparation,
    loopExtent,
    selfLoopSide,
    feedbackSide,
    distributePorts,
    costs,
    searchLimit,
    refine,
  );

  /// Avoids obstacles just as well, but looks less far for the cheapest route.
  @override
  EdgeRouter get interactive => runtimeType != OrthogonalEdgeRouter
      ? this
      : OrthogonalEdgeRouter(
          clearance: clearance,
          edgeSeparation: edgeSeparation,
          loopExtent: loopExtent,
          selfLoopSide: selfLoopSide,
          feedbackSide: feedbackSide,
          distributePorts: distributePorts,
          costs: costs,
          searchLimit: math.min(searchLimit, 1600),
          refine: false,
        );

  void _validate() {
    if (!clearance.isFinite ||
        clearance < 0 ||
        !edgeSeparation.isFinite ||
        edgeSeparation <= 0 ||
        !loopExtent.isFinite ||
        loopExtent <= 0 ||
        !costs.isValid ||
        searchLimit < 1) {
      throw ArgumentError('Invalid routing settings');
    }
  }

  RouteSearch get _search => RouteSearch(
    clearance: clearance,
    separation: edgeSeparation,
    costs: costs,
    limit: searchLimit,
  );

  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    _validate();
    final start = searchWork;
    final channels = distributePorts
        ? const <String, EdgeRoute>{}
        : _routeChannels(requests);
    final Map<String, EdgeRoute> routes;
    if (channels.isEmpty) {
      routes = super.routeAll(requests);
    } else {
      final planned = [for (final route in channels.values) route.points];
      final shared = sharedLanes(requests.values);
      final lanes = shared == null
          ? null
          : (LaneList.over(shared)..addAll(planned));
      final others = super.routeAll({
        for (final MapEntry(key: id, value: request) in requests.entries)
          if (!channels.containsKey(id))
            id: lanes == null
                ? request.withOccupiedRoutes(planned)
                : request.withLanes(lanes),
      });
      routes = {
        for (final id in requests.keys.toList()..sort())
          id: channels[id] ?? others[id]!,
      };
    }
    if (!refine) return routes;
    return RouteRefinement(
      this,
      requests,
      routes,
      fixed: channels.keys.toSet(),
      allowance: searchWork - start,
    ).run();
  }

  /// Edges that share the middle of a node side turn together, on one line.
  Map<String, EdgeRoute> _routeChannels(
    Map<String, EdgeRouteRequest> requests,
  ) {
    final pairCounts = <(Rect, Rect), int>{};
    for (final r in requests.values) {
      final pair = (r.source, r.target);
      pairCounts[pair] = (pairCounts[pair] ?? 0) + 1;
    }
    final result = <String, EdgeRoute>{};
    // Incoming groups have priority. Each logical link belongs to at most one
    // channel; both orientations use the same geometry implementation.
    for (final incoming in [true, false]) {
      final groups =
          <(Rect, GraphOrientation), Map<String, EdgeRouteRequest>>{};
      for (final id in requests.keys.toList()..sort()) {
        final r = requests[id]!;
        if (result.containsKey(id) ||
            pairCounts[(r.source, r.target)]! > 1 ||
            r.waypoints.isNotEmpty ||
            r.selfLoop ||
            r.feedback ||
            (r.orientation.isVertical
                ? r.target.center.dy < r.source.center.dy
                : r.target.center.dx < r.source.center.dx) ||
            r.sourcePort != null ||
            r.targetPort != null) {
          continue;
        }
        groups.putIfAbsent((
          incoming ? r.target : r.source,
          r.orientation,
        ), () => {})[id] = r;
      }
      for (final group in groups.values) {
        if (group.length < 2) continue;
        final vertical = group.values.first.orientation.isVertical;
        Offset normalize(Offset p) => vertical ? Offset(p.dy, p.dx) : p;
        Rect normalizeRect(Rect r) =>
            vertical ? Rect.fromLTRB(r.top, r.left, r.bottom, r.right) : r;
        final paths = planEndpointChannel(
          endpoints: {
            for (final e in group.entries)
              e.key: (
                normalize(
                  vertical
                      ? e.value.source.bottomCenter
                      : e.value.source.centerRight,
                ),
                normalize(
                  vertical
                      ? e.value.target.topCenter
                      : e.value.target.centerLeft,
                ),
              ),
          },
          obstacles: {
            for (final r in group.values) ...[
              r.source,
              r.target,
              ...r.obstacles,
            ],
          }.map(normalizeRect).toList(),
          clearance: clearance,
        );
        if (paths != null) {
          for (final e in paths.entries) {
            result[e.key] = EdgeRoute(
              simplifyPath(e.value.map(normalize).toList()),
            );
          }
        }
      }
    }
    return result;
  }

  @override
  (Offset, Offset) resolveEndpoints(EdgeRouteRequest request) {
    final r = request;
    if (r.waypoints.isNotEmpty) {
      final first = r.waypoints.first, last = r.waypoints.last;
      return (
        resolveEndpoints(
          EdgeRouteRequest(
            source: r.source,
            target: Rect.fromCenter(center: first, width: 0, height: 0),
            sourcePort: r.sourcePort,
            targetPort: first,
            orientation: r.orientation,
            sourceIndex: r.sourceIndex,
            sourceCount: r.sourceCount,
          ),
        ).$1,
        resolveEndpoints(
          EdgeRouteRequest(
            source: Rect.fromCenter(center: last, width: 0, height: 0),
            target: r.target,
            sourcePort: last,
            targetPort: r.targetPort,
            orientation: r.orientation,
            targetIndex: r.targetIndex,
            targetCount: r.targetCount,
          ),
        ).$2,
      );
    }
    if (r.selfLoop) {
      return (
        r.sourcePort ?? sidePort(r.source, selfLoopSide),
        r.targetPort ?? sidePort(r.source, _loopEnd),
      );
    }
    final side =
        feedbackSide ??
        (r.orientation.isVertical ? PortSide.right : PortSide.bottom);
    if (distributePorts &&
        !r.feedback &&
        r.sourcePort == null &&
        r.targetPort == null) {
      return _alignedPorts(
        r,
        forwardPort(r, r.source, true, true),
        forwardPort(r, r.target, false, true),
      );
    }
    return (
      r.sourcePort ??
          (r.feedback
              ? sidePort(r.source, side)
              : forwardPort(r, r.source, true, distributePorts)),
      r.targetPort ??
          (r.feedback
              ? sidePort(r.target, side)
              : forwardPort(r, r.target, false, distributePorts)),
    );
  }

  /// A link that is alone on one side of a node may attach slightly off centre
  /// when that turns a small jog into a straight line.
  static (Offset, Offset) _alignedPorts(
    EdgeRouteRequest r,
    Offset start,
    Offset end,
  ) {
    final vertical = r.orientation.isVertical;
    final gap = vertical ? end.dx - start.dx : end.dy - start.dy;
    if (gap == 0) return (start, end);
    double slack(Rect rect) => (vertical ? rect.width : rect.height) / 4;
    Offset slide(Offset p, Offset to) =>
        vertical ? Offset(to.dx, p.dy) : Offset(p.dx, to.dy);
    // Leave the centre only for a line that is actually open.
    bool open(Offset a, Offset b) => pathAvoidsRectangles([a, b], r.obstacles);
    if (r.sourceCount == 1 && gap.abs() <= slack(r.source)) {
      final moved = slide(start, end);
      if (open(moved, end)) return (moved, end);
    }
    if (r.targetCount == 1 && gap.abs() <= slack(r.target)) {
      final moved = slide(end, start);
      if (open(start, moved)) return (start, moved);
    }
    return (start, end);
  }

  /// The side on which edges from a node to itself arrive.
  PortSide get _loopEnd => switch (selfLoopSide) {
    PortSide.right => PortSide.bottom,
    PortSide.bottom => PortSide.left,
    PortSide.left => PortSide.top,
    PortSide.top => PortSide.right,
  };

  static Offset _direction(PortSide side) => switch (side) {
    PortSide.left => const Offset(-1, 0),
    PortSide.right => const Offset(1, 0),
    PortSide.top => const Offset(0, -1),
    PortSide.bottom => const Offset(0, 1),
  };

  @override
  EdgeRoute route(EdgeRouteRequest r) {
    _validate();
    if (r.waypoints.isNotEmpty) {
      if (r.waypoints.any((p) => !p.dx.isFinite || !p.dy.isFinite)) {
        throw ArgumentError('Invalid waypoints');
      }
      final points = <Offset>[];
      var safe = true;
      for (var i = 0; i <= r.waypoints.length; i++) {
        final start = i == 0 ? null : r.waypoints[i - 1],
            end = i == r.waypoints.length ? null : r.waypoints[i];
        final segment = route(
          EdgeRouteRequest(
            source: start == null
                ? r.source
                : Rect.fromCenter(center: start, width: 0, height: 0),
            target: end == null
                ? r.target
                : Rect.fromCenter(center: end, width: 0, height: 0),
            sourcePort: start ?? r.sourcePort,
            targetPort: end ?? r.targetPort,
            orientation: r.orientation,
            sourceIndex: r.sourceIndex,
            sourceCount: r.sourceCount,
            targetIndex: r.targetIndex,
            targetCount: r.targetCount,
            obstacles: [r.source, r.target, ...r.obstacles],
            occupiedRoutes: r.occupiedRoutes,
          ),
        );
        safe = safe && segment.avoidedObstacles;
        for (final p in segment.points) {
          if (points.isEmpty || points.last != p) points.add(p);
        }
      }
      return EdgeRoute(points, avoidedObstacles: safe);
    }
    final lane = clearance + r.parallelIndex * edgeSeparation;
    if (r.selfLoop) {
      final lane = loopExtent + r.parallelIndex * edgeSeparation;
      final rect = r.source;
      final (start, end) = resolveEndpoints(r);
      final bends = switch (selfLoopSide) {
        PortSide.right => [
          Offset(rect.right + lane, start.dy),
          Offset(rect.right + lane, rect.bottom + lane),
          Offset(end.dx, rect.bottom + lane),
        ],
        PortSide.bottom => [
          Offset(start.dx, rect.bottom + lane),
          Offset(rect.left - lane, rect.bottom + lane),
          Offset(rect.left - lane, end.dy),
        ],
        PortSide.left => [
          Offset(rect.left - lane, start.dy),
          Offset(rect.left - lane, rect.top - lane),
          Offset(end.dx, rect.top - lane),
        ],
        PortSide.top => [
          Offset(start.dx, rect.top - lane),
          Offset(rect.right + lane, rect.top - lane),
          Offset(rect.right + lane, end.dy),
        ],
      };
      final preferred = [start, ...bends, end];
      final sourceDirection = r.sourcePort == null
          ? _direction(selfLoopSide)
          : outward(start, rect, r.orientation, true);
      final targetDirection = r.targetPort == null
          ? _direction(_loopEnd)
          : outward(end, rect, r.orientation, false);
      bool follows(Offset delta, Offset direction) =>
          delta.dx * direction.dy == delta.dy * direction.dx &&
          delta.dx * direction.dx + delta.dy * direction.dy > 0;
      if (follows(bends.first - start, sourceDirection) &&
          follows(bends.last - end, targetDirection) &&
          pathAvoidsRectangles(preferred, [rect, ...r.obstacles])) {
        return EdgeRoute(preferred);
      }
      return _search.route(
        start,
        end,
        sourceDirection,
        targetDirection,
        lane,
        [rect],
        r.obstacles,
        LaneList.of(r.occupiedRoutes),
      );
    }

    final (start, end) = resolveEndpoints(r);
    final sourceDirection = outward(start, r.source, r.orientation, true);
    final targetDirection = outward(end, r.target, r.orientation, false);
    return _search.route(
      start,
      end,
      sourceDirection,
      targetDirection,
      lane,
      [if (!r.source.isEmpty) r.source, if (!r.target.isEmpty) r.target],
      r.obstacles,
      LaneList.of(r.occupiedRoutes),
    );
  }
}
