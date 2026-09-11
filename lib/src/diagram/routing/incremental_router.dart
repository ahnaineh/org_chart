import 'dart:ui';
import 'package:flutter/foundation.dart';
import 'edge_router.dart';
import 'route_geometry.dart';

/// Persistent route state. Stable routes become fixed occupied lanes while the
/// underlying router optimizes dirty routes. Removed obstacles do not pull an
/// otherwise valid route around; explicit clear() requests a full optimization.
class IncrementalRouter extends EdgeRouter {
  final EdgeRouter delegate;
  final Map<String, _CachedRoute> _cache = {};
  int reused = 0, recomputed = 0;
  IncrementalRouter(this.delegate);
  @override
  double get preferredClearance => delegate.preferredClearance;
  void clear() => _cache.clear();
  IncrementalRouteSnapshot snapshot() =>
      IncrementalRouteSnapshot(Map.of(_cache));
  void restore(IncrementalRouteSnapshot snapshot) {
    _cache
      ..clear()
      ..addAll(snapshot._routes);
  }

  void retain(Set<String> ids) =>
      _cache.removeWhere((id, _) => !ids.contains(id));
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
    reused = 0;
    recomputed = 0;
    final stable = <String, EdgeRoute>{}, dirty = <String, EdgeRouteRequest>{};
    for (final entry in requests.entries) {
      final old = _cache[entry.key], r = entry.value;
      final added = old == null
          ? r.obstacles
          : r.obstacles.where((o) => !old.obstacles.contains(o));
      final padded = added.map((r) => r.inflate(preferredClearance));
      if (old != null &&
          old.route.avoidedObstacles &&
          listEquals(old.signature, _signature(r)) &&
          pathAvoidsRectangles(old.route.points, padded)) {
        stable[entry.key] = old.route;
        reused++;
      } else {
        dirty[entry.key] = r;
        recomputed++;
      }
    }
    final routed = delegate.routeAll({
      for (final e in dirty.entries)
        e.key: e.value.withOccupiedRoutes(
          stable.values.map((r) => r.points).toList(),
        ),
    });
    final result = {...stable, ...routed};
    final common = Set<Rect>.unmodifiable(
      requests.values.expand((r) => r.obstacles),
    );
    for (final e in requests.entries) {
      final present = e.value.obstacles.toSet();
      _cache[e.key] = _CachedRoute(
        _signature(e.value),
        _ObstacleSnapshot(common, common.difference(present)),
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
