import 'dart:collection';
import 'dart:ui';
import 'package:flutter/foundation.dart';
import 'edge_router.dart';
import 'lane_list.dart';
import 'route_geometry.dart';
import 'routing_program.dart';
import '../worker/routing_protocol.dart';
import '../worker/message_execution.dart';

/// Persistent route state. Stable routes become fixed occupied lanes while the
/// underlying router optimizes dirty routes. Removed obstacles do not pull an
/// otherwise valid route around; explicit clear() requests a full optimization.
class IncrementalRouter extends EdgeRouter {
  final EdgeRouter delegate;
  final Map<String, _CachedRoute> _cache = {};
  int reused = 0, recomputed = 0;

  /// Route dirty edges with [EdgeRouter.interactive]. Those routes are reused
  /// while this stays true and solved again by the first settled request.
  bool provisional = false;
  int _generation = 0;
  IncrementalRouter(this.delegate);
  @override
  double get preferredClearance => delegate.preferredClearance;
  void clear() {
    _generation++;
    _cache.clear();
  }

  IncrementalRouteSnapshot snapshot() =>
      IncrementalRouteSnapshot(Map.of(_cache));
  void restore(IncrementalRouteSnapshot snapshot) {
    _generation++;
    _cache
      ..clear()
      ..addAll(snapshot._routes);
  }

  /// Seeds a new checkpoint from externally computed, accepted scene routes.
  ///
  /// Requests must use the same coordinate space and port allocation as the
  /// subsequent [routeAll] call. Routes with different attachment points,
  /// missing waypoints, non-finite coordinates, or node collisions are rejected.
  /// The delegate must expose its endpoint policy through [resolveEndpoints].
  /// Clearance is a preference, as in the delegate; physical obstacles are hard.
  /// Returns the adopted IDs. Rejected routes are computed on the next request.
  Set<String> adopt(
    Map<String, EdgeRouteRequest> requests,
    Map<String, EdgeRoute> routes,
  ) {
    final accepted = <String, EdgeRoute>{};
    for (final entry in requests.entries) {
      final request = entry.value, route = routes[entry.key];
      if (route == null || !route.avoidedObstacles || route.points.length < 2) {
        continue;
      }
      final endpoints = delegate.resolveEndpoints(request);
      if (endpoints == null ||
          route.points.first != endpoints.$1 ||
          route.points.last != endpoints.$2) {
        continue;
      }
      final obstacles = [request.source, request.target, ...request.obstacles];
      if (obstacles.any((r) => !r.isFinite) ||
          !pathAvoidsRectangles(route.points, obstacles) ||
          !_followsWaypoints(route.points, request.waypoints)) {
        continue;
      }
      if (delegate is OrthogonalEdgeRouter && !_isOrthogonal(route.points)) {
        continue;
      }
      if (request.selfLoop &&
          route.points.every((p) => p == route.points.first)) {
        continue;
      }
      accepted[entry.key] = route;
    }
    _generation++;
    _cache.clear();
    _accept({for (final id in accepted.keys) id: requests[id]!}, {}, accepted);
    return Set.unmodifiable(accepted.keys);
  }

  bool _isOrthogonal(List<Offset> points) {
    for (var i = 1; i < points.length; i++) {
      if (points[i - 1].dx != points[i].dx &&
          points[i - 1].dy != points[i].dy) {
        return false;
      }
    }
    return true;
  }

  bool _followsWaypoints(List<Offset> points, List<Offset> waypoints) {
    var segment = 1, previousFraction = 0.0;
    for (final waypoint in waypoints) {
      if (!waypoint.isFinite) return false;
      var found = false;
      for (; segment < points.length; segment++, previousFraction = 0) {
        final a = points[segment - 1], delta = points[segment] - a;
        final relative = waypoint - a;
        if (delta == Offset.zero) {
          if (waypoint == a) {
            found = true;
            break;
          }
          continue;
        }
        if (relative.dx * delta.dy != relative.dy * delta.dx) continue;
        final fraction = delta.dx != 0
            ? relative.dx / delta.dx
            : relative.dy / delta.dy;
        if (fraction >= previousFraction && fraction <= 1) {
          previousFraction = fraction;
          found = true;
          break;
        }
      }
      if (!found) return false;
    }
    return true;
  }

  void retain(Set<String> ids) {
    _generation++;
    _cache.removeWhere((id, _) => !ids.contains(id));
  }

  @override
  (Offset, Offset)? resolveEndpoints(EdgeRouteRequest request) =>
      delegate.resolveEndpoints(request);
  @override
  EdgeRoute route(EdgeRouteRequest request) => delegate.route(request);
  List<Object?> _signature(EdgeRouteRequest r) => [
    r.source,
    r.target,
    r.orientation,
    r.selfLoop,
    r.feedback,
    r.parallelIndex,
    r.sourceIndex,
    r.sourceCount,
    r.targetIndex,
    r.targetCount,
    r.sourcePort,
    r.targetPort,
    ...r.waypoints,
    for (final path in r.occupiedRoutes) ...[path.length, ...path],
  ];
  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    _generation++;
    final pending = _prepare(requests, provisional: provisional);
    final router = provisional ? delegate.interactive : delegate;
    return _accept(
      requests,
      pending.$1,
      router.routeAll(pending.$2),
      provisional: provisional && !identical(router, delegate),
    );
  }

  Future<Map<String, EdgeRoute>> routeAllAsync(
    Map<String, EdgeRouteRequest> requests,
    RoutingSession session,
  ) async {
    if (session.isCancelled) throw const GeometryCancelled();
    final generation = ++_generation;
    // Remote work is settled work: provisional routes are never good enough.
    final pending = _prepare(requests, provisional: false);
    final step = RoutingStep<Map<String, EdgeRoute>>(
      () => delegate.routeAll(pending.$2),
      () => RoutingProtocol.encode(delegate, pending.$2),
      (reply) => RoutingProtocol.decode(reply, pending.$2.keys),
    );
    if (pending.$2.isNotEmpty) {
      await session.run(step);
    }
    if (generation != _generation || session.isCancelled) {
      throw const GeometryCancelled();
    }
    return _accept(requests, pending.$1, pending.$2.isEmpty ? {} : step.result);
  }

  (Map<String, EdgeRoute>, Map<String, EdgeRouteRequest>) _prepare(
    Map<String, EdgeRouteRequest> requests, {
    required bool provisional,
  }) {
    reused = 0;
    recomputed = 0;
    final stable = <String, EdgeRoute>{}, dirty = <String, EdgeRouteRequest>{};
    // Requests in one scene commonly share an obstacle list. Compare each
    // previous/current snapshot pair once, not once per stable edge.
    final additions = <(_ObstacleSnapshot, List<Rect>), List<Rect>>{};
    for (final entry in requests.entries) {
      final old = _cache[entry.key], r = entry.value;
      if (old != null &&
          (provisional || !old.provisional) &&
          old.route.avoidedObstacles &&
          listEquals(old.signature, _signature(r)) &&
          pathAvoidsRectangles(
            old.route.points,
            additions.putIfAbsent(
              (old.obstacles, r.obstacles),
              () => [
                for (final obstacle in r.obstacles)
                  if (!old.obstacles.contains(obstacle))
                    obstacle.inflate(preferredClearance),
              ],
            ),
          )) {
        stable[entry.key] = old.route;
        reused++;
      } else {
        dirty[entry.key] = r;
        recomputed++;
      }
    }
    // Requests usually share one external lane list. Layer stable routes over
    // it once rather than building an identical list for every dirty edge.
    final layers = HashMap<List<List<Offset>>, LaneList>.identity();
    LaneList lanes(EdgeRouteRequest request) => layers.putIfAbsent(
      request.occupiedRoutes,
      () =>
          LaneList.over(LaneList.of(request.occupiedRoutes))
            ..addAll(stable.values.map((r) => r.points)),
    );
    return (
      stable,
      {
        for (final e in _freePorts(requests, stable, dirty).entries)
          e.key: e.value.withLanes(lanes(e.value)),
      },
    );
  }

  /// Assigns dirty edges to attachment positions that no reused route occupies.
  ///
  /// A router may exchange ports to remove crossings, so a reused route is not
  /// necessarily at the position its request asked for.
  Map<String, EdgeRouteRequest> _freePorts(
    Map<String, EdgeRouteRequest> requests,
    Map<String, EdgeRoute> stable,
    Map<String, EdgeRouteRequest> dirty,
  ) {
    if (stable.isEmpty || dirty.isEmpty) return dirty;
    final result = Map.of(dirty);
    for (final atSource in const [true, false]) {
      bool shares(EdgeRouteRequest r) =>
          !r.selfLoop &&
          !r.feedback &&
          (atSource
              ? r.sourcePort == null && r.sourceCount > 1
              : r.targetPort == null && r.targetCount > 1);
      Rect side(EdgeRouteRequest r) => atSource ? r.source : r.target;
      final waiting = <Rect, List<String>>{};
      for (final entry in dirty.entries) {
        if (shares(entry.value)) {
          waiting.putIfAbsent(side(entry.value), () => []).add(entry.key);
        }
      }
      if (waiting.isEmpty) continue;
      final taken = <Rect, Set<int>>{};
      for (final entry in stable.entries) {
        final r = requests[entry.key]!, rect = side(r);
        if (!shares(r) || !waiting.containsKey(rect)) continue;
        final count = atSource ? r.sourceCount : r.targetCount;
        final p = atSource ? entry.value.points.first : entry.value.points.last;
        final fraction = r.orientation.isVertical
            ? (p.dx - rect.left) / rect.width
            : (p.dy - rect.top) / rect.height;
        final slot = fraction * (count + 1) - 1;
        if ((slot - slot.roundToDouble()).abs() < 1e-3) {
          taken.putIfAbsent(rect, () => {}).add(slot.round());
        }
      }
      for (final entry in taken.entries) {
        final ids = waiting[entry.key]!;
        int index(String id) =>
            atSource ? dirty[id]!.sourceIndex : dirty[id]!.targetIndex;
        if (!ids.any((id) => entry.value.contains(index(id)))) continue;
        ids.sort((a, b) => index(a).compareTo(index(b)));
        final first = dirty[ids.first]!;
        final count = atSource ? first.sourceCount : first.targetCount;
        final free = [
          for (var i = 0; i < count; i++)
            if (!entry.value.contains(i)) i,
        ];
        if (free.length < ids.length) continue;
        for (var i = 0; i < ids.length; i++) {
          result[ids[i]] = atSource
              ? result[ids[i]]!.withPortIndices(source: free[i])
              : result[ids[i]]!.withPortIndices(target: free[i]);
        }
      }
    }
    return result;
  }

  Map<String, EdgeRoute> _accept(
    Map<String, EdgeRouteRequest> requests,
    Map<String, EdgeRoute> stable,
    Map<String, EdgeRoute> routed, {
    bool provisional = false,
  }) {
    final result = {...stable, ...routed};
    final obstacleSets = HashMap<List<Rect>, Set<Rect>>.identity();
    for (final request in requests.values) {
      obstacleSets.putIfAbsent(request.obstacles, request.obstacles.toSet);
    }
    final common = Set<Rect>.unmodifiable(obstacleSets.values.expand((s) => s));
    final snapshots = HashMap<List<Rect>, _ObstacleSnapshot>.identity();
    for (final entry in obstacleSets.entries) {
      snapshots[entry.key] = _ObstacleSnapshot(
        common,
        common.difference(entry.value),
      );
    }
    for (final e in requests.entries) {
      _cache[e.key] = _CachedRoute(
        _signature(e.value),
        snapshots[e.value.obstacles]!,
        result[e.key]!,
        provisional:
            provisional &&
            (routed.containsKey(e.key) ||
                (_cache[e.key]?.provisional ?? false)),
      );
    }
    return result;
  }
}

class _CachedRoute {
  final List<Object?> signature;
  final _ObstacleSnapshot obstacles;
  final EdgeRoute route;
  final bool provisional;
  _CachedRoute(
    this.signature,
    this.obstacles,
    this.route, {
    this.provisional = false,
  });
}

/// Opaque checkpoint used to commit only an accepted joint optimization pass.
class IncrementalRouteSnapshot {
  final Map<String, _CachedRoute> _routes;
  IncrementalRouteSnapshot(this._routes);
}

class _ObstacleSnapshot {
  final Set<Rect> common, excluded;
  _ObstacleSnapshot(this.common, this.excluded);
  bool contains(Rect rect) => common.contains(rect) && !excluded.contains(rect);
}
