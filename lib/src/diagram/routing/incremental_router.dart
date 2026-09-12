import 'dart:collection';
import 'dart:ui';
import 'package:flutter/foundation.dart';
import 'edge_router.dart';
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

  void retain(Set<String> ids) {
    _generation++;
    _cache.removeWhere((id, _) => !ids.contains(id));
  }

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
    final pending = _prepare(requests);
    return _accept(requests, pending.$1, delegate.routeAll(pending.$2));
  }

  Future<Map<String, EdgeRoute>> routeAllAsync(
    Map<String, EdgeRouteRequest> requests,
    RoutingSession session,
  ) async {
    if (session.isCancelled) throw const GeometryCancelled();
    final generation = ++_generation;
    final pending = _prepare(requests);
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
    Map<String, EdgeRouteRequest> requests,
  ) {
    reused = 0;
    recomputed = 0;
    final stable = <String, EdgeRoute>{}, dirty = <String, EdgeRouteRequest>{};
    // Requests in one scene commonly share an obstacle list. Compare each
    // previous/current snapshot pair once, not once per stable edge.
    final additions = <(_ObstacleSnapshot, List<Rect>), List<Rect>>{};
    for (final entry in requests.entries) {
      final old = _cache[entry.key], r = entry.value;
      if (old != null &&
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
    final occupied = stable.values.map((r) => r.points).toList();
    return (
      stable,
      {
        for (final e in dirty.entries)
          e.key: e.value.withOccupiedRoutes(occupied),
      },
    );
  }

  Map<String, EdgeRoute> _accept(
    Map<String, EdgeRouteRequest> requests,
    Map<String, EdgeRoute> stable,
    Map<String, EdgeRoute> routed,
  ) {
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
      );
    }
    return result;
  }
}

class _CachedRoute {
  final List<Object?> signature;
  final _ObstacleSnapshot obstacles;
  final EdgeRoute route;
  _CachedRoute(this.signature, this.obstacles, this.route);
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
