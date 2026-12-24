import '../geometry/route_geometry.dart';
import 'endpoint_channel.dart';
import 'lane_list.dart';
import 'route_quality.dart';
import 'dart:math' as math;
import 'dart:collection';
import 'dart:typed_data';
import '../geometry/geometry.dart';
import '../layout/layout.dart';
import '../geometry/scene_index.dart';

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
    final shared = _sharedLanes(requests.values);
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
LaneList? _sharedLanes(Iterable<EdgeRouteRequest> requests) {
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
    this.optimizationEdgeLimit = 400,
    this.optimizationSegmentLimit = 4096,
  });

  /// Obstacle safety is unchanged. Only the search for cheaper alternatives and
  /// the scene refinement pass are shortened. Subclasses keep their own policy.
  @override
  EdgeRouter get interactive => runtimeType != OrthogonalEdgeRouter
      ? this
      : OrthogonalEdgeRouter(
          clearance: clearance,
          searchLimit: math.min(searchLimit, 1600),
          bendPenalty: bendPenalty,
          crossingPenalty: crossingPenalty,
          contactPenalty: contactPenalty,
          overlapPenalty: overlapPenalty,
          edgeSeparation: edgeSeparation,
          parallelSpacing: parallelSpacing,
          loopExtent: loopExtent,
          feedbackSide: feedbackSide,
          selfLoopSide: selfLoopSide,
          distributePorts: distributePorts,
          coordinateSharedPorts: coordinateSharedPorts,
          optimizationPasses: 0,
          optimizationBudget: optimizationBudget,
          optimizationEdgeLimit: optimizationEdgeLimit,
          optimizationSegmentLimit: optimizationSegmentLimit,
        );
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
    final shared = _sharedLanes(requests.values);
    final planned = result.values.map((r) => r.points).toList();
    final lanes = shared == null
        ? null
        : (LaneList.over(shared)..addAll(planned));
    final remaining = {
      for (final e in requests.entries)
        if (!result.containsKey(e.key))
          e.key: lanes == null
              ? e.value.withOccupiedRoutes(planned)
              : e.value.withLanes(lanes),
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
    if (requests.length > optimizationEdgeLimit ||
        optimizationPasses == 0 ||
        optimizationBudget == 0) {
      return initial;
    }
    final external =
        _sharedLanes(requests.values) ??
        LaneList({
          for (final request in requests.values) ...request.occupiedRoutes,
        });
    final externalSegments = external.segmentCount;
    int segments(Iterable<EdgeRoute> routes) => routes.fold(
      0,
      (sum, route) => sum + math.max(0, route.points.length - 1),
    );
    if (externalSegments + segments(initial.values) >
        optimizationSegmentLimit) {
      return initial;
    }
    final result = Map<String, EdgeRoute>.of(initial);
    final order = result.keys.toList();
    final slots = {
      for (var i = 0; i < order.length; i++) order[i]: external.length + i,
    };
    final contribution = RouteContribution(
      [
        for (var i = 0; i < external.length; i++) external.scored(i),
        for (final route in result.values) ScoredPath(route.points),
      ],
      separation: edgeSeparation,
      bendPenalty: bendPenalty,
      crossingPenalty: crossingPenalty,
      overlapPenalty: overlapPenalty,
      contactPenalty: contactPenalty,
    );
    var sceneSegments = externalSegments + segments(result.values);
    var attempts = 0;
    final ids = requests.keys.toList()..sort();
    for (var pass = 0; pass < optimizationPasses; pass++) {
      // Spend the budget where it can recover most: unsafe routes first, then
      // the routes furthest above their own lower bound.
      final excess = <String, double>{};
      for (final id in ids) {
        if (frozen.contains(id)) continue;
        final route = result[id]!;
        final waste = route.avoidedObstacles
            ? contribution.of(slots[id]!, route.points) -
                  _costLowerBound(requests[id]!)
            : double.infinity;
        if (waste > 1e-7) excess[id] = waste;
      }
      final queue = excess.keys.toList()
        ..sort((a, b) {
          final order = excess[b]!.compareTo(excess[a]!);
          return order == 0 ? a.compareTo(b) : order;
        });
      var changed = false;
      for (final id in queue) {
        if (attempts++ >= optimizationBudget) break;
        final old = result[id]!, slot = slots[id]!;
        final cost = contribution.of(slot, old.points);
        if (old.avoidedObstacles &&
            cost <= _costLowerBound(requests[id]!) + 1e-7) {
          continue;
        }
        final candidate = route(
          requests[id]!.withLanes(
            LaneList.over(LaneList.of(requests[id]!.occupiedRoutes))..addAll([
              for (final e in result.entries)
                if (e.key != id) e.value.points,
            ]),
          ),
        );
        if (!candidate.avoidedObstacles) continue;
        final nextSegments =
            sceneSegments +
            math.max<int>(0, candidate.points.length - 1) -
            math.max<int>(0, old.points.length - 1);
        if (nextSegments > optimizationSegmentLimit) continue;
        if (!old.avoidedObstacles ||
            contribution.of(slot, candidate.points) < cost - 1e-7) {
          result[id] = candidate;
          contribution.replace(slot, candidate.points);
          sceneSegments = nextSegments;
          changed = true;
        }
      }
      if (!changed) break;
    }
    _nudge(requests, result, contribution, slots, frozen);
    final swapped = _reorderPorts(
      requests,
      result,
      contribution,
      slots,
      frozen,
    );
    if (swapped != null) {
      _nudge(swapped, result, contribution, slots, frozen);
    }
    return result;
  }

  static const _portSwapBudget = 64;

  /// Exchanges attachments of edges that share a node side and interfere.
  ///
  /// Ports are first ordered by where the other nodes are. A route may leave in
  /// another direction to pass something, and then crosses its neighbour right
  /// at the node. Returns requests with the accepted order, or null if unchanged.
  Map<String, EdgeRouteRequest>? _reorderPorts(
    Map<String, EdgeRouteRequest> requests,
    Map<String, EdgeRoute> result,
    RouteContribution contribution,
    Map<String, int> slots,
    Set<String> frozen,
  ) {
    if (!distributePorts) return null;
    final current = Map.of(requests);
    var changed = false, attempts = 0;
    for (final atSource in const [true, false]) {
      final groups = <Rect, List<String>>{};
      for (final id in requests.keys.toList()..sort()) {
        final r = requests[id]!;
        if (frozen.contains(id) ||
            r.selfLoop ||
            r.feedback ||
            r.waypoints.isNotEmpty ||
            (atSource
                ? r.sourcePort != null || r.sourceCount < 2
                : r.targetPort != null || r.targetCount < 2)) {
          continue;
        }
        groups.putIfAbsent(atSource ? r.source : r.target, () => []).add(id);
      }
      for (final group in groups.values) {
        for (var pass = 0; pass < 2; pass++) {
          var improved = false;
          for (var i = 0; i < group.length; i++) {
            for (var j = i + 1; j < group.length; j++) {
              final a = group[i], b = group[j];
              if (!contribution.interact(slots[a]!, slots[b]!)) continue;
              if (attempts++ >= _portSwapBudget) {
                return changed ? current : null;
              }
              final ra = current[a]!, rb = current[b]!;
              final na = atSource
                  ? ra.withPortIndices(source: rb.sourceIndex)
                  : ra.withPortIndices(target: rb.targetIndex);
              final nb = atSource
                  ? rb.withPortIndices(source: ra.sourceIndex)
                  : rb.withPortIndices(target: ra.targetIndex);
              // Both must be attached to the same side.
              if (_portSide(na, atSource) != _portSide(nb, atSource)) continue;
              final pa = result[a]!.points, pb = result[b]!.points;
              var best = contribution.ofBoth(slots[a]!, pa, slots[b]!, pb);
              best -= 1e-6;
              (List<Offset>, List<Offset>)? accepted;
              void consider(List<Offset> x, List<Offset> y) {
                final cost = contribution.ofBoth(slots[a]!, x, slots[b]!, y);
                if (cost < best &&
                    _isOpen(x, na) &&
                    _isOpen(y, nb) &&
                    _keepsRoom(x, pa, na) &&
                    _keepsRoom(y, pb, nb)) {
                  best = cost;
                  accepted = (x, y);
                }
              }

              // Keep both routes and exchange their ends, turning where either
              // did or one lane beside it. Search again only if that fails.
              final turns = _turnsNear(
                _turn(pa, atSource),
                _turn(pb, atSource),
              );
              final optionsA = [
                for (final turn in turns) ?_reattach(pa, na, atSource, turn),
              ];
              final optionsB = [
                for (final turn in turns) ?_reattach(pb, nb, atSource, turn),
              ];
              for (final x in optionsA) {
                for (final y in optionsB) {
                  consider(x, y);
                }
              }
              if (accepted == null) {
                final lanes = LaneList.over(LaneList.of(ra.occupiedRoutes))
                  ..addAll([
                    for (final e in result.entries)
                      if (e.key != a && e.key != b) e.value.points,
                  ]);
                final first = route(na.withLanes(lanes));
                final second = route(
                  nb.withLanes(LaneList.over(lanes)..add(first.points)),
                );
                if (first.avoidedObstacles && second.avoidedObstacles) {
                  consider(first.points, second.points);
                }
              }
              if (accepted == null) continue;
              final (nextA, nextB) = accepted!;
              current[a] = na;
              current[b] = nb;
              result[a] = EdgeRoute(nextA);
              result[b] = EdgeRoute(nextB);
              contribution
                ..replace(slots[a]!, nextA)
                ..replace(slots[b]!, nextB);
              improved = changed = true;
            }
          }
          if (!improved) break;
        }
      }
    }
    return changed ? current : null;
  }

  /// Where a route first turns after leaving, or last turns before arriving.
  Offset? _turn(List<Offset> points, bool atSource) => points.length < 3
      ? null
      : atSource
      ? points[1]
      : points[points.length - 2];

  List<Offset> _turnsNear(Offset? a, Offset? b) => [
    for (final turn in [a, b])
      if (turn != null) ...[
        turn,
        turn - Offset(edgeSeparation, edgeSeparation),
        turn + Offset(edgeSeparation, edgeSeparation),
      ],
  ];

  /// The same route attached to the port of [request], turning level with
  /// [turn]. Null when the shape does not allow it.
  List<Offset>? _reattach(
    List<Offset> points,
    EdgeRouteRequest request,
    bool atSource,
    Offset turn,
  ) {
    if (points.length < 3) return null;
    final path = atSource ? points : points.reversed.toList();
    final (start, end) = resolveEndpoints(request);
    // Aligned ports belong to straight edges and depend on the other end.
    if ((atSource ? end : start) != path.last) return null;
    final port = atSource ? start : end;
    final horizontal = path[0].dy == path[1].dy;
    if (horizontal ? path[1].dx != path[2].dx : path[1].dy != path[2].dy) {
      return null;
    }
    final Offset first, second;
    if (horizontal) {
      first = Offset(turn.dx, port.dy);
      second = Offset(turn.dx, path[2].dy);
    } else {
      first = Offset(port.dx, turn.dy);
      second = Offset(path[2].dx, turn.dy);
    }
    // With a single turn the second run arrives at the other port directly.
    if (path.length == 3 && second != path[2]) return null;
    final direction = path[1] - path[0], next = first - port;
    if (direction.dx * next.dx + direction.dy * next.dy <= 0) return null;
    final result = _collapse([port, first, second, ...path.skip(3)]);
    if (result == null) return null;
    return atSource ? result : result.reversed.toList();
  }

  /// Whether [next] passes no node more closely than [previous] already did.
  bool _keepsRoom(
    List<Offset> next,
    List<Offset> previous,
    EdgeRouteRequest request,
  ) {
    final room = _bodyRoom;
    final reach = SceneIndex.pathBounds(next, padding: room);
    for (final body in request.obstacles) {
      if (!body.overlaps(reach)) continue;
      final padded = [body.inflate(room)];
      if (!pathAvoidsRectangles(next, padded) &&
          pathAvoidsRectangles(previous, padded)) {
        return false;
      }
    }
    return true;
  }

  /// Preferred distance between nodes and edges that are moved for readability.
  double get _bodyRoom => math.min(clearance / 2, 8.0);

  bool _isOpen(List<Offset> points, EdgeRouteRequest r) =>
      pathAvoidsRectangles(points, [
        if (!r.source.isEmpty) r.source,
        if (!r.target.isEmpty) r.target,
      ]) &&
      pathAvoidsRectangles(points, r.obstacles);

  Offset _portSide(EdgeRouteRequest r, bool atSource) {
    final (start, end) = resolveEndpoints(r);
    return atSource
        ? _outward(start, r.source, r.orientation, true)
        : _outward(end, r.target, r.orientation, false);
  }

  /// Slides interior runs sideways, without changing how a route is connected.
  ///
  /// Routes are found one at a time, so later ones can end up on the same line
  /// as earlier ones, or keep a small jog that no longer serves a purpose. Every
  /// accepted move strictly improves the scene objective and stays clear of
  /// bodies; attachment points and their directions never change.
  void _nudge(
    Map<String, EdgeRouteRequest> requests,
    Map<String, EdgeRoute> result,
    RouteContribution contribution,
    Map<String, int> slots,
    Set<String> frozen,
  ) {
    final ids = requests.keys.toList()..sort();
    for (var pass = 0; pass < 3; pass++) {
      var changed = false;
      for (final id in ids) {
        final request = requests[id]!, route = result[id]!, slot = slots[id]!;
        if (frozen.contains(id) ||
            !route.avoidedObstacles ||
            request.waypoints.isNotEmpty ||
            route.points.length < 4) {
          continue;
        }
        var points = route.points;
        var cost = contribution.of(slot, points);
        if (cost <= _costLowerBound(request) + 1e-7) continue;
        var moved = false;
        for (var i = 1; i < points.length - 2; i++) {
          List<Offset>? best;
          for (final slide in _slides(points, i)) {
            final candidate = _collapse(slide);
            if (candidate == null) continue;
            final next = contribution.of(slot, candidate);
            if (next < cost - 1e-6 && _slideIsOpen(slide, points, i, request)) {
              cost = next;
              best = candidate;
            }
          }
          if (best == null) continue;
          points = best;
          moved = true;
          i = 0;
          if (points.length < 4) break;
        }
        if (!moved) continue;
        result[id] = EdgeRoute(points);
        contribution.replace(slot, points);
        changed = true;
      }
      if (!changed) break;
    }
  }

  /// Copies of [points] with the run from [i] to [i] + 1 at other positions:
  /// nearby lanes, and in line with the neighbouring parallel runs.
  Iterable<List<Offset>> _slides(List<Offset> points, int i) sync* {
    final a = points[i], b = points[i + 1];
    final horizontal = a.dy == b.dy;
    if (!horizontal && a.dx != b.dx) return;
    // Sliding keeps right angles only between perpendicular neighbours.
    final before = points[i - 1], after = points[i + 2];
    if (horizontal
        ? before.dx != a.dx || after.dx != b.dx
        : before.dy != a.dy || after.dy != b.dy) {
      return;
    }
    double across(Offset p) => horizontal ? p.dy : p.dx;
    final at = across(a);
    final positions = <double>{
      if (i >= 2) across(points[i - 1]),
      if (i + 3 < points.length) across(points[i + 2]),
      for (final step in const [.5, 1.0, 1.5, 2.0, 3.0, 4.0]) ...[
        at - step * edgeSeparation,
        at + step * edgeSeparation,
      ],
    };
    bool leaves(Offset port, Offset next, double position) {
      // The first and last runs must keep their direction and a visible length.
      final old = across(next) - across(port), now = position - across(port);
      return old * now > 0 && now.abs() >= math.min(old.abs(), 8);
    }

    for (final position in positions) {
      if (position == at ||
          (i == 1 && !leaves(points.first, a, position)) ||
          (i == points.length - 3 && !leaves(points.last, b, position))) {
        continue;
      }
      Offset place(Offset p) =>
          horizontal ? Offset(p.dx, position) : Offset(position, p.dy);
      yield [...points.take(i), place(a), place(b), ...points.skip(i + 2)];
    }
  }

  /// Removes points that no longer turn, including runs that double back on
  /// themselves. Returns null when that would change an attachment direction.
  List<Offset>? _collapse(List<Offset> path) {
    final result = <Offset>[];
    for (final p in path) {
      if (result.isNotEmpty && result.last == p) continue;
      while (result.length > 1) {
        final a = result[result.length - 2], b = result.last;
        if ((a.dx == b.dx && b.dx == p.dx) || (a.dy == b.dy && b.dy == p.dy)) {
          result.removeLast();
        } else {
          break;
        }
      }
      if (result.isNotEmpty && result.last == p) continue;
      result.add(p);
    }
    if (result.length < 2) return null;
    bool sameWay(Offset a, Offset b) =>
        a.dx.sign == b.dx.sign && a.dy.sign == b.dy.sign;
    return sameWay(result[1] - result[0], path[1] - path[0]) &&
            sameWay(
              result.last - result[result.length - 2],
              path.last - path[path.length - 2],
            )
        ? result
        : null;
  }

  bool _slideIsOpen(
    List<Offset> candidate,
    List<Offset> previous,
    int i,
    EdgeRouteRequest request,
  ) {
    final bodies = [
      if (!request.source.isEmpty) request.source,
      if (!request.target.isEmpty) request.target,
    ];
    if (!pathAvoidsRectangles(candidate, bodies) ||
        !pathAvoidsRectangles(candidate, request.obstacles)) {
      return false;
    }
    // Do not trade edge separation for hugging a node, unless the route already
    // passed that closely. A slide also lengthens or shortens both neighbours.
    final room = _bodyRoom;
    bool clears(List<Offset> path, Rect body) =>
        pathAvoidsRectangles(path, [body.inflate(room)]);
    final run = [candidate[i], candidate[i + 1]];
    for (final body in bodies) {
      if (!clears(run, body) && clears([previous[i], previous[i + 1]], body)) {
        return false;
      }
    }
    final changed = candidate.sublist(i - 1, i + 3);
    final reach = SceneIndex.pathBounds(changed, padding: room);
    for (final body in request.obstacles) {
      if (body.overlaps(reach) &&
          !clears(changed, body) &&
          clears(previous, body)) {
        return false;
      }
    }
    return true;
  }

  /// Least possible cost of any orthogonal route for [r]: Manhattan distance
  /// plus the bends forced by its attachment directions, without congestion.
  double _costLowerBound(EdgeRouteRequest r) {
    if (r.selfLoop || r.waypoints.isNotEmpty) return double.negativeInfinity;
    final (start, end) = resolveEndpoints(r);
    final delta = end - start;
    final manhattan = delta.dx.abs() + delta.dy.abs();
    if (delta.dx == 0 || delta.dy == 0) return manhattan;
    final a = _outward(start, r.source, r.orientation, true);
    final b = _outward(end, r.target, r.orientation, false);
    final parallel = (a.dx == 0) == (b.dx == 0);
    return manhattan + (parallel ? 2 : 1) * bendPenalty;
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
    if (distributePorts &&
        !r.feedback &&
        r.sourcePort == null &&
        r.targetPort == null) {
      return _alignedPorts(
        r,
        _forwardPort(r, r.source, true, true),
        _forwardPort(r, r.target, false, true),
      );
    }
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
      return _routeBetween(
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
    final sourceDirection = _outward(start, r.source, r.orientation, true);
    final targetDirection = _outward(end, r.target, r.orientation, false);
    return _routeBetween(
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

  EdgeRoute _routeBetween(
    Offset start,
    Offset end,
    Offset sourceDirection,
    Offset targetDirection,
    double lane,
    List<Rect> endpointBounds,
    List<Rect> sceneBounds,
    LaneList occupiedRoutes,
  ) {
    // Only bodies near the connection can affect stubs, direct candidates and
    // the two local search domains. The unbounded fallback uses the full scene.
    final reach = Rect.fromPoints(
      start,
      end,
    ).inflate(_searchPadding * 4 + clearance * 2 + 2);
    final nodeBounds = <Rect>[
      ...endpointBounds,
      for (final rect in sceneBounds)
        if (rect.overlaps(reach) || !rect.isFinite) rect,
    ];
    List<Rect> scene(double margin) => [
      for (final rect in endpointBounds) rect.inflate(margin),
      for (final rect in sceneBounds) rect.inflate(margin),
    ];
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
      List<Offset>? attempt(
        LaneList lanes,
        _SearchBudget budget,
        bool detailed,
      ) => _search(
        a,
        b,
        obstacles,
        () => scene(margin),
        lanes,
        budget,
        laneCoordinates: detailed,
        startDirection: sourceDirection,
        endDirection: -targetDirection,
      );
      final budget = _SearchBudget(searchLimit);
      var path = attempt(occupiedRoutes, budget, true);
      if (path == null && occupiedRoutes.isNotEmpty && budget.exhausted) {
        // Too many lanes to search in detail. Look for a route on the much
        // coarser grid around the bodies, still paying for the lanes it shares.
        // Ignoring lanes entirely is the last resort.
        path =
            attempt(occupiedRoutes, _SearchBudget(searchLimit), false) ??
            attempt(LaneList(), _SearchBudget(searchLimit), true);
      }
      // Congestion is a soft objective. Its denser search grid may exhaust the
      // budget even when a collision-free path exists. Preserve feasibility
      // before relaxing clearance or reporting an obstructed connection.
      if (path == null) continue;
      final points = _simplify([start, ...path, end]);
      final local = points.every(
        (p) =>
            p.dx >= reach.left &&
            p.dx <= reach.right &&
            p.dy >= reach.top &&
            p.dy <= reach.bottom,
      );
      if (pathAvoidsRectangles(points, nodeBounds) &&
          (local || pathAvoidsRectangles(points, sceneBounds))) {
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

  double get _searchPadding =>
      math.max(32.0, math.max(clearance * 2, edgeSeparation * 3));

  /// Alternative positions for the middle run of a two-bend connection.
  static const _laneCandidates = 24;
  static const _coarseTracks = 3;

  LanePenalties get _penalties => LanePenalties(
    separation: edgeSeparation,
    overlap: overlapPenalty,
    crossing: crossingPenalty,
    contact: contactPenalty,
  );

  List<Offset>? _search(
    Offset start,
    Offset end,
    List<Rect> obstacles,
    List<Rect> Function() sceneObstacles,
    LaneList occupied,
    _SearchBudget budget, {
    bool laneCoordinates = true,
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
    // Every direct candidate stays inside the endpoints' envelope, so only the
    // lanes beside it can cost anything.
    late final local = _CongestionIndex(
      occupied.segmentsNear(
        Rect.fromPoints(start, end).inflate(1),
        edgeSeparation,
      ),
      _penalties,
    );
    double congestionOf(Offset a, Offset b) {
      final horizontal = a.dy == b.dy;
      return horizontal
          ? local.cost(
              true,
              math.min(a.dx, b.dx),
              math.max(a.dx, b.dx),
              a.dy,
              start,
              end,
            )
          : local.cost(
              false,
              math.min(a.dy, b.dy),
              math.max(a.dy, b.dy),
              a.dx,
              start,
              end,
            );
    }

    // A clear Manhattan path with the minimum number of bends and zero
    // congestion attains the objective's lower bound. Certify it directly;
    // obstacle-rich grids are unnecessary for these ordinary open connections.
    final simple = <List<Offset>>[
      if (start.dx == end.dx || start.dy == end.dy) [start, end],
      [start, Offset(end.dx, start.dy), end],
      [start, Offset(start.dx, end.dy), end],
    ];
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
      var congestion = 0.0, length = 0.0;
      for (var i = 1; i < path.length; i++) {
        length += (path[i] - path[i - 1]).distance;
        congestion += congestionOf(path[i - 1], path[i]);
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
    // costs at least Manhattan distance plus two bends. The middle run may sit
    // in any lane between the endpoints, so try them outwards from the centre.
    // The cheapest bounds the visibility search and is its fallback.
    final manhattan = (start.dx - end.dx).abs() + (start.dy - end.dy).abs();
    final simpleBound = upperBound;
    double dot(Offset a, Offset b) => a.dx * b.dx + a.dy * b.dy;
    for (var lane = 0; lane <= _laneCandidates; lane++) {
      for (final vertical in const [true, false]) {
        final span = vertical ? end.dy - start.dy : end.dx - start.dx;
        final offset =
            ((lane + 1) >> 1) * edgeSeparation * (lane.isOdd ? 1 : -1);
        if (offset.abs() >= span.abs() / 2 && lane > 0) continue;
        final at = (vertical ? start.dy : start.dx) + span / 2 + offset;
        final path = _simplify(
          vertical
              ? [start, Offset(start.dx, at), Offset(end.dx, at), end]
              : [start, Offset(at, start.dy), Offset(at, end.dy), end],
        );
        if (path.length != 4 ||
            (startDirection != null &&
                dot(path[1] - start, startDirection) < 0) ||
            (endDirection != null && dot(end - path[2], endDirection) < 0) ||
            !pathAvoidsRectangles(path, obstacles)) {
          continue;
        }
        final base = manhattan + 2 * bendPenalty;
        var congestion = 0.0;
        for (
          var i = 1;
          i < path.length && base + congestion < upperBound;
          i++
        ) {
          congestion += congestionOf(path[i - 1], path[i]);
        }
        final cost = base + congestion;
        if (congestion == 0 && cost <= simpleBound) return path;
        if (cost < upperBound) {
          upperBound = cost;
          incumbent = path;
        }
      }
    }
    // Search a local visibility grid first. Distant scene geometry must not
    // consume the search budget of a short connection. Expand the domain when
    // a local corridor is blocked; every candidate still uses obstacle checks.
    final padding = _searchPadding;
    final envelope = Rect.fromPoints(start, end);
    for (final region in <Rect?>[
      envelope.inflate(padding),
      envelope.inflate(padding * 4),
      null,
    ]) {
      if (budget.remaining <= 0) {
        budget.exhausted = true;
        return null;
      }
      final localObstacles = region == null
          ? sceneObstacles()
          : obstacles.where(region.overlaps).toList();
      final localOccupied = occupied.segmentsNear(region, edgeSeparation);
      final result = _searchGrid(
        start,
        end,
        localObstacles,
        localOccupied,
        region: region,
        laneCoordinates: laneCoordinates,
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
    Float64List occupied, {
    required Rect? region,
    required bool laneCoordinates,
    required _SearchBudget budget,
    required int iterationLimit,
    Offset? startDirection,
    Offset? endDirection,
    List<Offset>? incumbent,
    double upperBound = double.infinity,
  }) {
    final x = _axis(
      start.dx,
      end.dx,
      obstacles,
      laneCoordinates ? occupied : null,
      region,
      true,
    );
    final y = _axis(
      start.dy,
      end.dy,
      obstacles,
      laneCoordinates ? occupied : null,
      region,
      false,
    );
    final width = x.length, height = y.length;
    final first = _indexOf(y, start.dy) * width + _indexOf(x, start.dx),
        last = _indexOf(y, end.dy) * width + _indexOf(x, end.dx);
    final endX = end.dx, endY = end.dy;
    double heuristic(double px, double py, int incoming) {
      final dx = (px - endX).abs(), dy = (py - endY).abs();
      final mustBend =
          (dx > 0 && dy > 0) ||
          (dx > 0 && incoming == 2) ||
          (dy > 0 && incoming == 1);
      // A direction-aware lower bound avoids exploring entire equal-distance
      // plateaus. Obstacles and congestion can only increase the remaining cost.
      return dx + dy + (mustBend ? bendPenalty : 0);
    }

    final congestion = _CongestionIndex(occupied, _penalties);
    // Blocking intervals per grid line, collected when a line is first used.
    final columns = List<Float64List?>.filled(width, null);
    final rows = List<Float64List?>.filled(height, null);
    double computeLink(int from, bool horizontal) {
      final col = from % width, row = from ~/ width;
      final axis = horizontal ? y[row] : x[col];
      final lo = horizontal ? x[col] : y[row];
      final hi = horizontal ? x[col + 1] : y[row + 1];
      final blocked = horizontal
          ? rows[row] ??= _blockers(obstacles, axis, true)
          : columns[col] ??= _blockers(obstacles, axis, false);
      for (var i = 0; i < blocked.length; i += 2) {
        if (hi > blocked[i] && lo < blocked[i + 1]) return double.infinity;
      }
      return hi - lo + congestion.cost(horizontal, lo, hi, axis, start, end);
    }

    // Three states per coordinate: no incoming direction, horizontal, vertical.
    final states = _SearchStates(width * height);
    final initial = first * 3;
    final initialEstimate = heuristic(start.dx, start.dy, 0);
    final queue = _MinHeap()..add(initialEstimate, initialEstimate, initial);
    states.set(initial, 0, initial);
    var iterations = 0;
    while (queue.isNotEmpty &&
        iterations++ < iterationLimit &&
        budget.remaining > 0) {
      budget.remaining--;
      final state = queue.remove();
      if (!states.close(state)) continue;
      final current = state ~/ 3, incoming = state % 3;
      if (current == last) {
        final path = <Offset>[end];
        var cursor = state;
        while (cursor != initial) {
          cursor = states.previous(cursor);
          final cell = cursor ~/ 3;
          path.add(Offset(x[cell % width], y[cell ~/ width]));
        }
        return path.reversed.toList();
      }
      final row = current ~/ width, col = current % width;
      final currentCost = states.cost(state);
      for (var side = 0; side < 4; side++) {
        final horizontal = side < 2;
        final int next, link;
        switch (side) {
          case 0:
            if (col == 0) continue;
            next = link = current - 1;
          case 1:
            if (col + 1 >= width) continue;
            next = current + 1;
            link = current;
          case 2:
            if (row == 0) continue;
            next = link = current - width;
          default:
            if (row + 1 >= height) continue;
            next = current + width;
            link = current;
        }
        final nextX = horizontal ? x[next % width] : x[col];
        final nextY = horizontal ? y[row] : y[next ~/ width];
        if (current == first &&
            startDirection != null &&
            (nextX - x[col]) * startDirection.dx +
                    (nextY - y[row]) * startDirection.dy <
                0) {
          continue;
        }
        if (next == last &&
            endDirection != null &&
            (nextX - x[col]) * endDirection.dx +
                    (nextY - y[row]) * endDirection.dy <
                0) {
          continue;
        }
        final direction = horizontal ? 1 : 2;
        final nextState = next * 3 + direction;
        if (states.isClosed(nextState)) continue;
        var linkCost = states.link(link, horizontal);
        if (linkCost.isNaN) {
          linkCost = computeLink(link, horizontal);
          states.setLink(link, horizontal, linkCost);
        }
        if (linkCost == double.infinity) continue;
        final cost =
            currentCost +
            linkCost +
            (incoming != 0 && incoming != direction ? bendPenalty : 0);
        if (cost < states.cost(nextState)) {
          final estimate = heuristic(nextX, nextY, direction);
          // A known feasible path bounds the search objective. Branches whose
          // lower bound cannot improve it need neither storage nor expansion.
          if (cost + estimate >= upperBound) continue;
          states.set(nextState, cost, state);
          queue.add(cost + estimate, estimate, nextState);
        }
      }
    }
    if (queue.isNotEmpty) budget.exhausted = true;
    return incumbent;
  }

  /// Sorted, distinct visibility coordinates along one axis. Without [occupied]
  /// lanes, a few parallel tracks beside every body keep routes separable.
  Float64List _axis(
    double start,
    double end,
    List<Rect> obstacles,
    Float64List? occupied,
    Rect? region,
    bool horizontal,
  ) {
    final low = region == null
        ? double.negativeInfinity
        : horizontal
        ? region.left
        : region.top;
    final high = region == null
        ? double.infinity
        : horizontal
        ? region.right
        : region.bottom;
    final values = Float64List(
      4 +
          obstacles.length * (occupied == null ? 2 + _coarseTracks * 2 : 2) +
          ((occupied?.length ?? 0) ~/ 2) * 3,
    );
    var size = 0;
    void add(double v) {
      if (v >= low && v <= high) values[size++] = v;
    }

    add(start);
    add(end);
    if (region != null) {
      add(low);
      add(high);
    }
    for (final rect in obstacles) {
      add(horizontal ? rect.left : rect.top);
      add(horizontal ? rect.right : rect.bottom);
      if (occupied != null) continue;
      for (var track = 1; track <= _coarseTracks; track++) {
        add((horizontal ? rect.left : rect.top) - track * edgeSeparation);
        add((horizontal ? rect.right : rect.bottom) + track * edgeSeparation);
      }
    }
    for (
      var i = horizontal ? 0 : 1;
      occupied != null && i < occupied.length;
      i += 2
    ) {
      final v = occupied[i];
      add(v - edgeSeparation);
      add(v);
      add(v + edgeSeparation);
    }
    final sorted = Float64List.sublistView(values, 0, size)..sort();
    var unique = 0;
    for (var i = 0; i < size; i++) {
      if (unique == 0 || sorted[i] != sorted[unique - 1]) {
        sorted[unique++] = sorted[i];
      }
    }
    return Float64List.sublistView(values, 0, unique);
  }

  static int _indexOf(Float64List sorted, double value) {
    var left = 0, right = sorted.length;
    while (left < right) {
      final middle = (left + right) >> 1;
      if (sorted[middle] < value) {
        left = middle + 1;
      } else {
        right = middle;
      }
    }
    return left;
  }

  static Float64List _blockers(
    List<Rect> obstacles,
    double axis,
    bool horizontal,
  ) {
    final result = <double>[];
    for (final r in obstacles) {
      if (horizontal) {
        if (axis > r.top && axis < r.bottom) {
          result
            ..add(r.left)
            ..add(r.right);
        }
      } else if (axis > r.left && axis < r.right) {
        result
          ..add(r.top)
          ..add(r.bottom);
      }
    }
    return Float64List.fromList(result);
  }
}

/// Sparse numeric storage: allocate only pages touched by the bounded search,
/// never state proportional to the full Cartesian visibility grid.
class _SearchStates {
  static const _cells = 64;
  static const _states = _cells * 3;

  /// Direct page lookup for ordinary grids. Very large sparse domains use a
  /// map, so memory follows visited points rather than the grid's area.
  final List<_SearchPage?>? _dense;
  final HashMap<int, _SearchPage>? _sparse;
  _SearchStates(int cells)
    : _dense = cells <= _denseLimit
          ? List<_SearchPage?>.filled(cells ~/ _cells + 1, null)
          : null,
      _sparse = cells <= _denseLimit ? null : HashMap();
  static const _denseLimit = 1 << 20;
  _SearchPage? _find(int index) =>
      _dense != null ? _dense[index] : _sparse![index];
  _SearchPage _page(int index) => _dense != null
      ? _dense[index] ??= _SearchPage()
      : _sparse!.putIfAbsent(index, _SearchPage.new);
  double cost(int state) {
    final page = _find(state ~/ _states);
    if (page == null) return double.infinity;
    return page.costs[state % _states];
  }

  bool isClosed(int state) {
    final page = _find(state ~/ _states);
    return page != null && page.closed[state % _states] != 0;
  }

  bool close(int state) {
    final page = _find(state ~/ _states)!, slot = state % _states;
    if (page.closed[slot] != 0) return false;
    page.closed[slot] = 1;
    return true;
  }

  void set(int state, double cost, int previous) {
    final page = _page(state ~/ _states);
    final slot = state % _states;
    page.costs[slot] = cost;
    page.parents[slot] = previous.toDouble();
  }

  int previous(int state) =>
      _find(state ~/ _states)!.parents[state % _states].toInt();

  /// Cached cost of the link leaving [cell] rightwards or downwards; NaN until
  /// it has been evaluated.
  double link(int cell, bool horizontal) {
    final page = _find(cell ~/ _cells);
    if (page == null) return double.nan;
    return page.links[(cell % _cells) * 2 + (horizontal ? 0 : 1)];
  }

  void setLink(int cell, bool horizontal, double cost) {
    final page = _page(cell ~/ _cells);
    page.links[(cell % _cells) * 2 + (horizontal ? 0 : 1)] = cost;
  }
}

class _SearchPage {
  final costs = Float64List(_SearchStates._states)
    ..fillRange(0, _SearchStates._states, double.infinity);
  // Float64 retains integer grid IDs beyond Int32 without wrapping in large
  // sparse coordinate domains, including the JavaScript worker.
  final parents = Float64List(_SearchStates._states);
  final closed = Uint8List(_SearchStates._states);
  final links = Float64List(_SearchStates._cells * 2)
    ..fillRange(0, _SearchStates._cells * 2, double.nan);
}

/// Binary heap over parallel typed arrays; no record is allocated per entry.
class _MinHeap {
  var _totals = Float64List(128), _estimates = Float64List(128);
  var _states = Float64List(128);
  int _size = 0;
  bool get isNotEmpty => _size > 0;

  // For equal admissible total cost, advance toward the target before exploring
  // other points on the same plateau. State ID is the deterministic final tie.
  void add(double total, double estimate, int state) {
    if (_size == _totals.length) {
      final capacity = _size * 2;
      _totals = Float64List(capacity)..setAll(0, _totals);
      _estimates = Float64List(capacity)..setAll(0, _estimates);
      _states = Float64List(capacity)..setAll(0, _states);
    }
    final id = state.toDouble();
    var i = _size++;
    while (i > 0) {
      final parent = (i - 1) >> 1;
      if (!_less(total, estimate, id, parent)) break;
      _move(parent, i);
      i = parent;
    }
    _totals[i] = total;
    _estimates[i] = estimate;
    _states[i] = id;
  }

  bool _less(double total, double estimate, double state, int other) {
    final t = _totals[other];
    if (total != t) return total < t;
    final e = _estimates[other];
    if (estimate != e) return estimate < e;
    return state < _states[other];
  }

  void _move(int from, int to) {
    _totals[to] = _totals[from];
    _estimates[to] = _estimates[from];
    _states[to] = _states[from];
  }

  int remove() {
    final result = _states[0].toInt(), tail = --_size;
    if (tail == 0) return result;
    final total = _totals[tail], estimate = _estimates[tail];
    final state = _states[tail];
    var i = 0;
    while (i * 2 + 1 < tail) {
      var child = i * 2 + 1;
      if (child + 1 < tail &&
          _less(
            _totals[child + 1],
            _estimates[child + 1],
            _states[child + 1],
            child,
          )) {
        child++;
      }
      if (_less(total, estimate, state, child)) break;
      _move(child, i);
      i = child;
    }
    _totals[i] = total;
    _estimates[i] = estimate;
    _states[i] = state;
    return result;
  }
}

class _SearchBudget {
  int remaining;

  /// A search stopped at its limit. Otherwise a failed search visited every
  /// reachable point, which proves that no route exists: congestion is finite
  /// and lane coordinates only add points to the obstacle grid.
  bool exhausted = false;
  _SearchBudget(this.remaining);
}

/// Axis-sorted occupied segments make each grid-link cost a range query rather
/// than a scan of every path in the scene. Diagonal external paths retain exact
/// segment intersection handling instead of being treated as vertical lines.
class _CongestionIndex {
  final LanePenalties penalties;
  late final Float64List horizontal, vertical, diagonal;
  _CongestionIndex(Float64List segments, this.penalties) {
    final h = <int>[], v = <int>[], d = <int>[];
    for (var i = 0; i < segments.length; i += 4) {
      if (segments[i + 1] == segments[i + 3]) {
        h.add(i);
      } else if (segments[i] == segments[i + 2]) {
        v.add(i);
      } else {
        d.add(i);
      }
    }
    Float64List pack(List<int> order, int axis) {
      if (axis >= 0) {
        order.sort((a, b) {
          final c = segments[a + axis].compareTo(segments[b + axis]);
          return c == 0 ? a - b : c;
        });
      }
      final result = Float64List(order.length * 4);
      for (var i = 0; i < order.length; i++) {
        result.setRange(i * 4, i * 4 + 4, segments, order[i]);
      }
      return result;
    }

    horizontal = pack(h, 1);
    vertical = pack(v, 0);
    diagonal = pack(d, -1);
  }

  static int _lowerBound(Float64List values, int axis, double lo) {
    var left = 0, right = values.length >> 2;
    while (left < right) {
      final middle = (left + right) >> 1;
      if (values[middle * 4 + axis] < lo) {
        left = middle + 1;
      } else {
        right = middle;
      }
    }
    return left * 4;
  }

  double cost(
    bool isHorizontal,
    double lo,
    double hi,
    double axis,
    Offset start,
    Offset end,
  ) {
    var result = 0.0;
    double at(Float64List values, int i) => penalties.segment(
      isHorizontal,
      lo,
      hi,
      axis,
      values[i],
      values[i + 1],
      values[i + 2],
      values[i + 3],
      start,
      end,
    );
    final parallel = isHorizontal ? horizontal : vertical;
    final across = isHorizontal ? 1 : 0;
    final reach = axis + penalties.separation;
    for (
      var i = _lowerBound(parallel, across, axis - penalties.separation);
      i < parallel.length && parallel[i + across] <= reach;
      i += 4
    ) {
      result += at(parallel, i);
    }
    final perpendicular = isHorizontal ? vertical : horizontal;
    final along = isHorizontal ? 0 : 1;
    for (
      var i = _lowerBound(perpendicular, along, lo);
      i < perpendicular.length && perpendicular[i + along] < hi;
      i += 4
    ) {
      result += at(perpendicular, i);
    }
    for (var i = 0; i < diagonal.length; i += 4) {
      result += at(diagonal, i);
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
