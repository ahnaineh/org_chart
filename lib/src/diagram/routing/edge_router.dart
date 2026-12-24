import 'route_geometry.dart';
import 'endpoint_channel.dart';
import 'route_quality.dart';
import 'dart:math' as math;
import 'dart:collection';
import 'dart:typed_data';
import '../geometry/geometry.dart';
import '../layout.dart';

enum PortSide { left, right, top, bottom }

class EdgeRouteRequest {
  final Rect source;
  final Rect target;
  final GraphOrientation orientation;
  final bool selfLoop;
  final bool feedback;
  final int parallelIndex;
  final int sourceIndex, sourceCount, targetIndex, targetCount;
  final Offset? sourcePort;
  final Offset? targetPort;
  final List<Rect> obstacles;
  final List<List<Offset>> occupiedRoutes;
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
      EdgeRouteRequest(
        source: source,
        target: target,
        orientation: orientation,
        selfLoop: selfLoop,
        feedback: feedback,
        parallelIndex: parallelIndex,
        sourceIndex: sourceIndex,
        sourceCount: sourceCount,
        targetIndex: targetIndex,
        targetCount: targetCount,
        sourcePort: sourcePort,
        targetPort: targetPort,
        obstacles: obstacles,
        occupiedRoutes: [...occupiedRoutes, ...routes],
        waypoints: waypoints,
      );
}

class EdgeRoute {
  final List<Offset> points;
  final bool avoidedObstacles;
  EdgeRoute(Iterable<Offset> points, {this.avoidedObstacles = true})
    : points = List.unmodifiable(points);
}

abstract class EdgeRouter {
  const EdgeRouter();
  double get preferredClearance => 12;
  EdgeRoute route(EdgeRouteRequest request);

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
    final occupied = <List<Offset>>[];
    for (final id in requests.keys.toList()..sort()) {
      final next = route(requests[id]!.withOccupiedRoutes(occupied));
      result[id] = next;
      occupied.add(next.points);
    }
    return result;
  }
}

class StraightEdgeRouter extends EdgeRouter {
  final bool distributePorts;
  const StraightEdgeRouter({this.distributePorts = true});
  @override
  (Offset, Offset) resolveEndpoints(EdgeRouteRequest request) {
    final r = request;
    if (r.selfLoop) return const OrthogonalEdgeRouter().resolveEndpoints(r);
    return (
      r.sourcePort ?? _forwardPort(r, r.source, true, distributePorts),
      r.targetPort ?? _forwardPort(r, r.target, false, distributePorts),
    );
  }

  @override
  EdgeRoute route(EdgeRouteRequest r) {
    if (r.selfLoop) return const OrthogonalEdgeRouter().route(r);
    final (start, end) = resolveEndpoints(r);
    return EdgeRoute([start, ...r.waypoints, end], avoidedObstacles: false);
  }
}

/// Rectilinear routing over a sparse coordinate grid around measured obstacles.
/// Routes are deterministic. A bounded search returns an explicit diagnostic if
/// pinned/overlapping endpoints leave no path instead of freezing the UI.
class OrthogonalEdgeRouter extends EdgeRouter {
  final double clearance;
  @override
  double get preferredClearance => clearance;
  final int searchLimit;
  final double bendPenalty;
  final double crossingPenalty, overlapPenalty, edgeSeparation, contactPenalty;
  final double parallelSpacing;
  final double loopExtent;
  final PortSide? feedbackSide;
  final PortSide selfLoopSide;
  final bool distributePorts;

  /// Coordinate links sharing automatic centered endpoints before individual search.
  final bool coordinateSharedPorts;

  /// Hard budgets: at most this many extra route searches, over bounded passes.
  final int optimizationPasses, optimizationBudget, optimizationEdgeLimit;
  final int optimizationSegmentLimit;
  const OrthogonalEdgeRouter({
    this.clearance = 16,
    this.searchLimit = 12000,
    this.bendPenalty = 24,
    this.crossingPenalty = 80,
    this.contactPenalty = 120,
    this.overlapPenalty = 8,
    this.edgeSeparation = 12,
    this.parallelSpacing = 12,
    this.loopExtent = 32,
    this.feedbackSide,
    this.selfLoopSide = PortSide.right,
    this.distributePorts = true,
    this.coordinateSharedPorts = true,
    this.optimizationPasses = 2,
    this.optimizationBudget = 32,
    this.optimizationEdgeLimit = 64,
    this.optimizationSegmentLimit = 1024,
  });
  void _validateSettings() {
    if (optimizationPasses < 0 ||
        optimizationBudget < 0 ||
        optimizationEdgeLimit < 0 ||
        optimizationSegmentLimit < 0 ||
        !clearance.isFinite ||
        clearance < 0 ||
        searchLimit < 1 ||
        !bendPenalty.isFinite ||
        bendPenalty < 0 ||
        !contactPenalty.isFinite ||
        contactPenalty < 0 ||
        !crossingPenalty.isFinite ||
        crossingPenalty < 0 ||
        !overlapPenalty.isFinite ||
        overlapPenalty < 0 ||
        !edgeSeparation.isFinite ||
        edgeSeparation <= 0 ||
        !parallelSpacing.isFinite ||
        parallelSpacing < 0 ||
        !loopExtent.isFinite ||
        loopExtent <= 0) {
      throw ArgumentError('Invalid routing settings');
    }
  }

  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    _validateSettings();
    if (distributePorts || !coordinateSharedPorts) {
      return _improve(requests, super.routeAll(requests));
    }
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
              _simplify(e.value.map(normalize).toList()),
            );
          }
        }
      }
    }
    final remaining = {
      for (final e in requests.entries)
        if (!result.containsKey(e.key))
          e.key: e.value.withOccupiedRoutes(
            result.values.map((r) => r.points).toList(),
          ),
    };
    final coordinated = result.keys.toSet();
    result.addAll(super.routeAll(remaining));
    final improved = _improve(requests, result, frozen: coordinated);
    return {for (final id in requests.keys.toList()..sort()) id: improved[id]!};
  }

  Map<String, EdgeRoute> _improve(
    Map<String, EdgeRouteRequest> requests,
    Map<String, EdgeRoute> initial, {
    Set<String> frozen = const {},
  }) {
    final external = {
      for (final request in requests.values) ...request.occupiedRoutes,
    };
    final externalSegments = external.fold<int>(
      0,
      (sum, path) => sum + math.max(0, path.length - 1),
    );
    int segments(Iterable<EdgeRoute> routes) => routes.fold(
      0,
      (sum, route) => sum + math.max(0, route.points.length - 1),
    );
    if (externalSegments + segments(initial.values) >
            optimizationSegmentLimit ||
        requests.length > optimizationEdgeLimit ||
        optimizationPasses == 0 ||
        optimizationBudget == 0) {
      return initial;
    }
    final result = Map<String, EdgeRoute>.of(initial);
    double score() =>
        RouteQuality.measure([
          ...external,
          ...result.values.map((r) => r.points),
        ], separation: edgeSeparation).cost(
          bendPenalty: bendPenalty,
          crossingPenalty: crossingPenalty,
          overlapPenalty: overlapPenalty,
          contactPenalty: contactPenalty,
        );
    var objective = score(), attempts = 0;
    final ids = requests.keys.toList()..sort();
    for (var pass = 0; pass < optimizationPasses; pass++) {
      var changed = false;
      for (final id in pass.isEven ? ids.reversed : ids) {
        if (frozen.contains(id)) continue;
        if (attempts++ >= optimizationBudget) return result;
        final old = result[id]!;
        final candidate = route(
          requests[id]!.withOccupiedRoutes([
            for (final e in result.entries)
              if (e.key != id) e.value.points,
          ]),
        );
        if (!candidate.avoidedObstacles) continue;
        result[id] = candidate;
        if (externalSegments + segments(result.values) >
            optimizationSegmentLimit) {
          result[id] = old;
          continue;
        }
        final next = score();
        if (!old.avoidedObstacles || next < objective - 1e-7) {
          objective = next;
          changed = true;
        } else {
          result[id] = old;
        }
      }
      if (!changed) break;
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
        r.sourcePort ?? _sidePort(r.source, selfLoopSide),
        r.targetPort ??
            _sidePort(r.source, switch (selfLoopSide) {
              PortSide.right => PortSide.bottom,
              PortSide.bottom => PortSide.left,
              PortSide.left => PortSide.top,
              PortSide.top => PortSide.right,
            }),
      );
    }
    final side =
        feedbackSide ??
        (r.orientation.isVertical ? PortSide.right : PortSide.bottom);
    return (
      r.sourcePort ??
          (r.feedback
              ? _sidePort(r.source, side)
              : _forwardPort(r, r.source, true, distributePorts)),
      r.targetPort ??
          (r.feedback
              ? _sidePort(r.target, side)
              : _forwardPort(r, r.target, false, distributePorts)),
    );
  }

  @override
  EdgeRoute route(EdgeRouteRequest r) {
    _validateSettings();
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
        points.addAll(points.isEmpty ? segment.points : segment.points.skip(1));
      }
      return EdgeRoute(points, avoidedObstacles: safe);
    }
    final lane = clearance + r.parallelIndex * parallelSpacing;
    if (r.selfLoop) {
      final lane = loopExtent + r.parallelIndex * parallelSpacing;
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
      final sourceDirection = _outward(start, rect, r.orientation, true);
      final targetDirection = _outward(end, rect, r.orientation, false);
      bool follows(Offset delta, Offset direction) =>
          delta.dx * direction.dy == delta.dy * direction.dx &&
          delta.dx * direction.dx + delta.dy * direction.dy > 0;
      if (follows(bends.first - start, sourceDirection) &&
          follows(bends.last - end, targetDirection) &&
          pathAvoidsRectangles(preferred, [rect, ...r.obstacles])) {
        return EdgeRoute(preferred);
      }
      return _routeBetween(start, end, sourceDirection, targetDirection, lane, [
        rect,
        ...r.obstacles,
      ], r.occupiedRoutes);
    }

    final (start, end) = resolveEndpoints(r);
    final sourceDirection = _outward(start, r.source, r.orientation, true);
    final targetDirection = _outward(end, r.target, r.orientation, false);
    return _routeBetween(start, end, sourceDirection, targetDirection, lane, [
      if (!r.source.isEmpty) r.source,
      if (!r.target.isEmpty) r.target,
      ...r.obstacles,
    ], r.occupiedRoutes);
  }

  EdgeRoute _routeBetween(
    Offset start,
    Offset end,
    Offset sourceDirection,
    Offset targetDirection,
    double lane,
    List<Rect> nodeBounds,
    List<List<Offset>> occupiedRoutes,
  ) {
    // Clearance is a preference. It must not push escape points through nearby
    // nodes or close a corridor that is physically traversable.
    for (final margin in <double>{
      clearance,
      clearance / 2,
      clearance / 4,
      math.min(2, clearance),
      0,
    }) {
      final stub = math.min(
        (end - start).distance / 3,
        math.min(lane, math.max(1.0, margin + 1)),
      );
      final a = start + sourceDirection * stub;
      final b = end + targetDirection * stub;
      if (!pathAvoidsRectangles([start, a], nodeBounds) ||
          !pathAvoidsRectangles([b, end], nodeBounds)) {
        continue;
      }
      final obstacles = nodeBounds.map((rect) => rect.inflate(margin)).toList();
      final path =
          _search(
            a,
            b,
            obstacles,
            occupiedRoutes,
            startDirection: sourceDirection,
            endDirection: -targetDirection,
          ) ??
          (occupiedRoutes.isEmpty
              ? null
              : _search(
                  a,
                  b,
                  obstacles,
                  const [],
                  startDirection: sourceDirection,
                  endDirection: -targetDirection,
                ));
      // Congestion is a soft objective. Its denser search grid may exhaust the
      // budget even when a collision-free path exists. Preserve feasibility
      // before relaxing clearance or reporting an obstructed connection.
      if (path == null) continue;
      final points = _simplify([start, ...path, end]);
      if (pathAvoidsRectangles(points, nodeBounds)) {
        return EdgeRoute(points);
      }
    }
    // A blocked connection retains its endpoints and explicit failure status.
    // Never fabricate a trip to the far edge of the entire scene.
    return EdgeRoute([start, end], avoidedObstacles: false);
  }

  List<Offset> _simplify(List<Offset> path) {
    final result = <Offset>[];
    for (final p in path) {
      if (result.isNotEmpty && result.last == p) continue;
      while (result.length > 1) {
        final a = result[result.length - 2], b = result.last;
        if (((a.dx == b.dx && b.dx == p.dx) ||
                (a.dy == b.dy && b.dy == p.dy)) &&
            ((b.dx - a.dx) * (p.dx - b.dx) + (b.dy - a.dy) * (p.dy - b.dy)) >=
                0) {
          result.removeLast();
        } else {
          break;
        }
      }
      result.add(p);
    }
    return result;
  }

  List<Offset>? _search(
    Offset start,
    Offset end,
    List<Rect> obstacles,
    List<List<Offset>> occupied, {
    Offset? startDirection,
    Offset? endDirection,
  }) {
    // No visibility path can reach a point strictly inside an obstacle. This
    // occurs when preferred clearance closes an endpoint's escape corridor.
    // Reject that clearance trial before exploring an unreachable search goal;
    // the caller can then try a smaller margin without exhausting the grid.
    for (final rect in obstacles) {
      bool inside(Offset p) =>
          p.dx > rect.left &&
          p.dx < rect.right &&
          p.dy > rect.top &&
          p.dy < rect.bottom;
      if (inside(start) || inside(end)) return null;
    }
    // A clear Manhattan path with the minimum number of bends and zero
    // congestion attains the objective's lower bound. Certify it directly;
    // obstacle-rich grids are unnecessary for these ordinary open connections.
    final simple = <List<Offset>>[
      if (start.dx == end.dx || start.dy == end.dy) [start, end],
      [start, Offset(end.dx, start.dy), end],
      [start, Offset(start.dx, end.dy), end],
    ];
    _CongestionIndex? simpleCongestion;
    List<Offset>? incumbent;
    var upperBound = double.infinity;
    for (final candidate in simple) {
      final path = _simplify(candidate);
      if (path.length < 2 || !pathAvoidsRectangles(path, obstacles)) continue;
      double dot(Offset a, Offset b) => a.dx * b.dx + a.dy * b.dy;
      if ((startDirection != null &&
              dot(path[1] - path[0], startDirection) < 0) ||
          (endDirection != null &&
              dot(path.last - path[path.length - 2], endDirection) < 0)) {
        continue;
      }
      simpleCongestion ??= _CongestionIndex(occupied);
      var congestion = 0.0, length = 0.0;
      for (var i = 1; i < path.length; i++) {
        length += (path[i] - path[i - 1]).distance;
        congestion += simpleCongestion.cost(
          path[i - 1],
          path[i],
          start,
          end,
          separation: edgeSeparation,
          overlapPenalty: overlapPenalty,
          crossingPenalty: crossingPenalty,
          contactPenalty: contactPenalty,
        );
      }
      if (congestion == 0) return path;
      final cost = length + congestion + (path.length - 2) * bendPenalty;
      if (cost < upperBound) {
        upperBound = cost;
        incumbent = path;
      }
    }
    // A two-bend Manhattan path can also certify the global lower bound:
    // every zero/one-bend path was evaluated above, and any remaining path
    // costs at least Manhattan distance plus two bends. Otherwise use it only
    // as a feasible upper bound for the unchanged visibility search.
    final manhattan = (start.dx - end.dx).abs() + (start.dy - end.dy).abs();
    final simpleBound = upperBound;
    final midX = start.dx / 2 + end.dx / 2;
    final midY = start.dy / 2 + end.dy / 2;
    for (final candidate in <List<Offset>>[
      [start, Offset(start.dx, midY), Offset(end.dx, midY), end],
      [start, Offset(midX, start.dy), Offset(midX, end.dy), end],
    ]) {
      final path = _simplify(candidate);
      if (path.length != 4 || !pathAvoidsRectangles(path, obstacles)) continue;
      double dot(Offset a, Offset b) => a.dx * b.dx + a.dy * b.dy;
      if ((startDirection != null &&
              dot(path[1] - start, startDirection) < 0) ||
          (endDirection != null && dot(end - path[2], endDirection) < 0)) {
        continue;
      }
      simpleCongestion ??= _CongestionIndex(occupied);
      var congestion = 0.0;
      for (var i = 1; i < path.length; i++) {
        congestion += simpleCongestion.cost(
          path[i - 1],
          path[i],
          start,
          end,
          separation: edgeSeparation,
          overlapPenalty: overlapPenalty,
          crossingPenalty: crossingPenalty,
          contactPenalty: contactPenalty,
        );
      }
      final cost = manhattan + 2 * bendPenalty + congestion;
      if (congestion == 0 && cost <= simpleBound) return path;
      if (cost < upperBound) {
        upperBound = cost;
        incumbent = path;
      }
    }
    // Search a local visibility grid first. Distant scene geometry must not
    // consume the search budget of a short connection. Expand the domain when
    // a local corridor is blocked; every candidate still uses obstacle checks.
    final padding = math.max(32.0, math.max(clearance * 2, edgeSeparation * 3));
    final envelope = Rect.fromPoints(start, end);
    final budget = _SearchBudget(searchLimit);
    for (final region in <Rect?>[
      envelope.inflate(padding),
      envelope.inflate(padding * 4),
      null,
    ]) {
      if (budget.remaining <= 0) return null;
      final localObstacles = region == null
          ? obstacles
          : obstacles.where(region.overlaps).toList();
      final localOccupied = region == null
          ? occupied
          : <List<Offset>>[
              for (final path in occupied)
                for (var i = 1; i < path.length; i++)
                  if (Rect.fromPoints(
                    path[i - 1],
                    path[i],
                  ).inflate(edgeSeparation).overlaps(region))
                    [path[i - 1], path[i]],
            ];
      final result = _searchGrid(
        start,
        end,
        localObstacles,
        localOccupied,
        region: region,
        budget: budget,
        iterationLimit: region == null
            ? budget.remaining
            : math.max(1, searchLimit ~/ 4),
        startDirection: startDirection,
        endDirection: endDirection,
        incumbent: incumbent,
        upperBound: upperBound,
      );
      if (result != null) return result;
    }
    return null;
  }

  List<Offset>? _searchGrid(
    Offset start,
    Offset end,
    List<Rect> obstacles,
    List<List<Offset>> occupied, {
    required Rect? region,
    required _SearchBudget budget,
    required int iterationLimit,
    Offset? startDirection,
    Offset? endDirection,
    List<Offset>? incumbent,
    double upperBound = double.infinity,
  }) {
    final xs = <double>{start.dx, end.dx}, ys = <double>{start.dy, end.dy};
    for (final rect in obstacles) {
      xs.addAll([rect.left, rect.right]);
      ys.addAll([rect.top, rect.bottom]);
    }
    for (final path in occupied) {
      for (final p in path) {
        xs.addAll([p.dx - edgeSeparation, p.dx, p.dx + edgeSeparation]);
        ys.addAll([p.dy - edgeSeparation, p.dy, p.dy + edgeSeparation]);
      }
    }
    final congestionIndex = _CongestionIndex(occupied);
    double congestion(Offset a, Offset b) => congestionIndex.cost(
      a,
      b,
      start,
      end,
      separation: edgeSeparation,
      overlapPenalty: overlapPenalty,
      crossingPenalty: crossingPenalty,
      contactPenalty: contactPenalty,
    );
    if (region != null) {
      xs.removeWhere((v) => v < region.left || v > region.right);
      ys.removeWhere((v) => v < region.top || v > region.bottom);
      xs.addAll([region.left, region.right]);
      ys.addAll([region.top, region.bottom]);
    }
    final x = xs.toList()..sort(), y = ys.toList()..sort();
    final width = x.length;
    final first = y.indexOf(start.dy) * width + x.indexOf(start.dx),
        last = y.indexOf(end.dy) * width + x.indexOf(end.dx);
    Offset point(int i) => Offset(x[i % width], y[i ~/ width]);
    double heuristic(Offset p, int incoming) {
      final dx = (p.dx - end.dx).abs(), dy = (p.dy - end.dy).abs();
      final mustBend =
          (dx > 0 && dy > 0) ||
          (dx > 0 && incoming == 2) ||
          (dy > 0 && incoming == 1);
      // A direction-aware lower bound avoids exploring entire equal-distance
      // plateaus. Obstacles and congestion can only increase the remaining cost.
      return dx + dy + (mustBend ? bendPenalty : 0);
    }

    final columnObstacles = <double, List<Rect>>{};
    final rowObstacles = <double, List<Rect>>{};
    bool clear(Offset a, Offset b) {
      if (a.dx == b.dx) {
        final candidates = columnObstacles.putIfAbsent(
          a.dx,
          () =>
              obstacles.where((r) => a.dx > r.left && a.dx < r.right).toList(),
        );
        return !candidates.any(
          (r) =>
              math.max(a.dy, b.dy) > r.top && math.min(a.dy, b.dy) < r.bottom,
        );
      }
      final candidates = rowObstacles.putIfAbsent(
        a.dy,
        () => obstacles.where((r) => a.dy > r.top && a.dy < r.bottom).toList(),
      );
      return !candidates.any(
        (r) => math.max(a.dx, b.dx) > r.left && math.min(a.dx, b.dx) < r.right,
      );
    }

    final linkCosts = HashMap<int, double>();
    double linkCost(int from, int to) => linkCosts.putIfAbsent(
      math.min(from, to) * 2 + ((from - to).abs() == 1 ? 0 : 1),
      () {
        final a = point(from), b = point(to);
        return clear(a, b)
            ? (a - b).distance + congestion(a, b)
            : double.infinity;
      },
    );
    // Three states per coordinate: no incoming direction, horizontal, vertical.
    final initial = first * 3;
    final initialEstimate = heuristic(point(first), 0);
    final queue = _MinHeap()..add((initialEstimate, initialEstimate, initial));
    final states = _SearchStates()..set(initial, 0, initial);
    var iterations = 0;
    while (queue.isNotEmpty &&
        iterations++ < iterationLimit &&
        budget.remaining > 0) {
      budget.remaining--;
      final state = queue.remove().$3;
      if (!states.close(state)) continue;
      final current = state ~/ 3, incoming = state % 3;
      if (current == last) {
        final path = <Offset>[end];
        var cursor = state;
        while (cursor != initial) {
          cursor = states.previous(cursor);
          path.add(point(cursor ~/ 3));
        }
        return path.reversed.toList();
      }
      final row = current ~/ width, col = current % width;
      final currentPoint = point(current), currentCost = states.cost(state);
      for (final next in [
        if (col > 0) current - 1,
        if (col + 1 < width) current + 1,
        if (row > 0) current - width,
        if (row + 1 < y.length) current + width,
      ]) {
        final nextPoint = point(next), delta = nextPoint - currentPoint;
        double dot(Offset a, Offset b) => a.dx * b.dx + a.dy * b.dy;
        if (current == first &&
            startDirection != null &&
            dot(delta, startDirection) < 0) {
          continue;
        }
        if (next == last &&
            endDirection != null &&
            dot(delta, endDirection) < 0) {
          continue;
        }
        final direction = next ~/ width == row ? 1 : 2;
        final nextState = next * 3 + direction;
        if (states.isClosed(nextState)) {
          continue;
        }
        final link = linkCost(current, next);
        if (!link.isFinite) continue;
        final cost =
            currentCost +
            link +
            (incoming != 0 && incoming != direction ? bendPenalty : 0);
        if (cost < states.cost(nextState)) {
          final estimate = heuristic(nextPoint, direction);
          // A known feasible path bounds the search objective. Branches whose
          // lower bound cannot improve it need neither storage nor expansion.
          if (cost + estimate >= upperBound) continue;
          states.set(nextState, cost, state);
          queue.add((cost + estimate, estimate, nextState));
        }
      }
    }
    return incumbent;
  }
}

/// Sparse numeric storage: allocate only pages touched by the bounded search,
/// never an array proportional to the full Cartesian visibility grid.
class _SearchStates {
  static const _pageSize = 256;
  final _pages = HashMap<int, _SearchPage>();
  int _page(int state) => state ~/ _pageSize;
  int _slot(int state) => state % _pageSize;
  double cost(int state) {
    final page = _pages[_page(state)], slot = _slot(state);
    return page == null || page.flags[slot] == 0
        ? double.infinity
        : page.costs[slot];
  }

  bool isClosed(int state) =>
      (_pages[_page(state)]?.flags[_slot(state)] ?? 0) == 2;
  bool close(int state) {
    final page = _pages[_page(state)]!, slot = _slot(state);
    if (page.flags[slot] == 2) return false;
    page.flags[slot] = 2;
    return true;
  }

  void set(int state, double cost, int previous) {
    final page = _pages.putIfAbsent(_page(state), _SearchPage.new);
    final slot = _slot(state);
    page.flags[slot] = 1;
    page.costs[slot] = cost;
    page.parents[slot] = previous.toDouble();
  }

  int previous(int state) =>
      _pages[_page(state)]!.parents[_slot(state)].toInt();
}

class _SearchPage {
  final costs = Float64List(_SearchStates._pageSize);
  // Float64 retains integer grid IDs beyond Int32 without wrapping in large
  // sparse coordinate domains, including the JavaScript worker.
  final parents = Float64List(_SearchStates._pageSize);
  final flags = Uint8List(_SearchStates._pageSize);
}

class _MinHeap {
  final List<(double, double, int)> _values = [];
  bool get isNotEmpty => _values.isNotEmpty;
  // For equal admissible total cost, advance toward the target before exploring
  // other points on the same plateau. State ID is the deterministic final tie.
  bool _less((double, double, int) a, (double, double, int) b) =>
      a.$1 < b.$1 ||
      (a.$1 == b.$1 && (a.$2 < b.$2 || (a.$2 == b.$2 && a.$3 < b.$3)));
  void add((double, double, int) value) {
    _values.add(value);
    var i = _values.length - 1;
    while (i > 0) {
      final parent = (i - 1) ~/ 2;
      if (!_less(value, _values[parent])) break;
      _values[i] = _values[parent];
      i = parent;
    }
    _values[i] = value;
  }

  (double, double, int) remove() {
    final result = _values.first, tail = _values.removeLast();
    if (_values.isEmpty) return result;
    var i = 0;
    while (i * 2 + 1 < _values.length) {
      var child = i * 2 + 1;
      if (child + 1 < _values.length &&
          _less(_values[child + 1], _values[child])) {
        child++;
      }
      if (!_less(_values[child], tail)) break;
      _values[i] = _values[child];
      i = child;
    }
    _values[i] = tail;
    return result;
  }
}

class _SearchBudget {
  int remaining;
  _SearchBudget(this.remaining);
}

/// Axis-sorted occupied segments make each grid-link cost a range query rather
/// than a scan of every path in the scene. Diagonal external paths retain exact
/// segment intersection handling instead of being treated as vertical lines.
class _CongestionIndex {
  final horizontal = <(double, double, double)>[];
  final vertical = <(double, double, double)>[];
  final diagonal = <(Offset, Offset)>[];
  _CongestionIndex(List<List<Offset>> paths) {
    for (final path in paths) {
      for (var i = 1; i < path.length; i++) {
        final a = path[i - 1], b = path[i];
        if (a == b) continue;
        if (a.dy == b.dy) {
          horizontal.add((a.dy, math.min(a.dx, b.dx), math.max(a.dx, b.dx)));
        } else if (a.dx == b.dx) {
          vertical.add((a.dx, math.min(a.dy, b.dy), math.max(a.dy, b.dy)));
        } else {
          diagonal.add((a, b));
        }
      }
    }
    int order((double, double, double) a, (double, double, double) b) =>
        a.$1.compareTo(b.$1);
    horizontal.sort(order);
    vertical.sort(order);
  }
  int lowerBound(List<(double, double, double)> values, double lo) {
    var left = 0, right = values.length;
    while (left < right) {
      final middle = (left + right) ~/ 2;
      if (values[middle].$1 < lo) {
        left = middle + 1;
      } else {
        right = middle;
      }
    }
    return left;
  }

  double cost(
    Offset a,
    Offset b,
    Offset start,
    Offset end, {
    required double separation,
    required double overlapPenalty,
    required double crossingPenalty,
    required double contactPenalty,
  }) {
    final isHorizontal = a.dy == b.dy;
    final lo = isHorizontal ? math.min(a.dx, b.dx) : math.min(a.dy, b.dy);
    final hi = isHorizontal ? math.max(a.dx, b.dx) : math.max(a.dy, b.dy);
    final axis = isHorizontal ? a.dy : a.dx;
    var result = 0.0;
    final parallel = isHorizontal ? horizontal : vertical;
    for (
      var i = lowerBound(parallel, axis - separation);
      i < parallel.length && parallel[i].$1 <= axis + separation;
      i++
    ) {
      final segment = parallel[i];
      final distance = (axis - segment.$1).abs();
      result +=
          math.max(0, math.min(hi, segment.$3) - math.max(lo, segment.$2)) *
          overlapPenalty *
          (distance < 1e-7 ? 1 : (1 - distance / separation) * .25);
    }
    final perpendicular = isHorizontal ? vertical : horizontal;
    for (
      var i = lowerBound(perpendicular, lo);
      i < perpendicular.length && perpendicular[i].$1 <= hi;
      i++
    ) {
      final segment = perpendicular[i];
      if (segment.$1 >= hi) continue;
      if (axis > segment.$2 && axis < segment.$3) {
        result += crossingPenalty;
      } else if (axis >= segment.$2 && axis <= segment.$3) {
        final point = isHorizontal
            ? Offset(segment.$1, axis)
            : Offset(axis, segment.$1);
        if (point != start && point != end) result += contactPenalty;
      }
    }
    for (final (c, d) in diagonal) {
      final fraction = isHorizontal
          ? (axis - c.dy) / (d.dy - c.dy)
          : (axis - c.dx) / (d.dx - c.dx);
      if (fraction < 0 || fraction > 1) continue;
      final point = c + (d - c) * fraction;
      final at = isHorizontal ? point.dx : point.dy;
      if (at < lo || at >= hi) continue;
      if (fraction > 0 && fraction < 1) {
        result += crossingPenalty;
      } else if (point != start && point != end) {
        result += contactPenalty;
      }
    }
    return result;
  }
}

Offset _sidePort(Rect rect, PortSide side) => switch (side) {
  PortSide.left => rect.centerLeft,
  PortSide.right => rect.centerRight,
  PortSide.top => rect.topCenter,
  PortSide.bottom => rect.bottomCenter,
};

Offset _forwardPort(
  EdgeRouteRequest r,
  Rect rect,
  bool source,
  bool distribute,
) {
  final index = source ? r.sourceIndex : r.targetIndex;
  final count = source ? r.sourceCount : r.targetCount;
  final fraction = distribute ? (index + 1) / (count + 1) : 0.5;
  final vertical = r.orientation.isVertical;
  final reverse = vertical
      ? r.target.center.dy < r.source.center.dy
      : r.target.center.dx < r.source.center.dx;
  final positive = source != reverse;
  return vertical
      ? Offset(
          rect.left + rect.width * fraction,
          positive ? rect.bottom : rect.top,
        )
      : Offset(
          positive ? rect.right : rect.left,
          rect.top + rect.height * fraction,
        );
}

Offset _outward(
  Offset p,
  Rect rect,
  GraphOrientation orientation,
  bool source,
) {
  if (rect.isEmpty) {
    final distance = source ? 1.0 : -1.0;
    return orientation.isVertical ? Offset(0, distance) : Offset(distance, 0);
  }
  final distances = [
    (p.dx - rect.left).abs(),
    (p.dx - rect.right).abs(),
    (p.dy - rect.top).abs(),
    (p.dy - rect.bottom).abs(),
  ];
  var i = 0;
  for (var j = 1; j < 4; j++) {
    if (distances[j] < distances[i]) i = j;
  }
  return [
    const Offset(-1, 0),
    const Offset(1, 0),
    const Offset(0, -1),
    const Offset(0, 1),
  ][i];
}
