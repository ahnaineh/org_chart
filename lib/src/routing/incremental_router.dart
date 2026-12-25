import 'dart:collection';
import 'dart:ui';
import 'package:flutter/foundation.dart';
import 'edge_router.dart';
import 'lane_list.dart';
import '../geometry/route_geometry.dart';
import '../geometry/scene_index.dart';
import 'routing_program.dart';
import '../worker/routing_protocol.dart';
import '../worker/background_job.dart';

/// Keeps routes that are still valid, and routes the others around them.
///
/// While nodes move, a route stays until something is in its way. Once they
/// rest, detours around places that became free are routed again too.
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
  @override
  bool get sharesStems => delegate.sharesStems;

  IncrementalRouteSnapshot snapshot() =>
      IncrementalRouteSnapshot._(Map.of(_cache));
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
    _gone.clear();
    final stable = <String, EdgeRoute>{}, dirty = <String, EdgeRouteRequest>{};
    // Requests in one scene commonly share an obstacle list. Compare each
    // previous/current snapshot pair once, not once per stable edge.
    final additions = <(_ObstacleSnapshot, List<Rect>), List<Rect>>{};
    for (final entry in requests.entries) {
      final old = _cache[entry.key], r = entry.value;
      if (old != null &&
          (provisional ||
              !old.provisional && !_isStaleDetour(old, r.obstacles)) &&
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

  /// Whether a route goes out of its way near an obstacle that is gone.
  bool _isStaleDetour(_CachedRoute old, List<Rect> obstacles) {
    final points = old.route.points;
    var length = 0.0;
    for (var i = 1; i < points.length; i++) {
      length += (points[i] - points[i - 1]).distance;
    }
    final direct = points.last - points.first;
    if (points.length < 5 &&
        length <= direct.dx.abs() + direct.dy.abs() + 1e-6) {
      return false;
    }
    final gone = _gone.putIfAbsent((old.settledAmong, obstacles), () {
      final present = obstacles.toSet();
      return [
        for (final rect in old.settledAmong.rectangles)
          if (!present.contains(rect)) rect.inflate(preferredClearance),
      ];
    });
    final reach = SceneIndex.pathBounds(points);
    return gone.any(reach.overlaps);
  }

  final _gone = <(_ObstacleSnapshot, List<Rect>), List<Rect>>{};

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
      // Edges are only comparable when they divide the same side equally.
      (Rect, bool, int) side(EdgeRouteRequest r) {
        final rect = atSource ? r.source : r.target;
        final (start, end) = delegate.resolveEndpoints(r) ?? (null, null);
        final port = (atSource ? start : end) ?? rect.center;
        return (
          rect,
          r.orientation.isVertical
              ? port.dy > rect.center.dy
              : port.dx > rect.center.dx,
          atSource ? r.sourceCount : r.targetCount,
        );
      }

      final waiting = <(Rect, bool, int), List<String>>{};
      for (final MapEntry(key: id, value: request) in dirty.entries) {
        if (shares(request)) {
          waiting.putIfAbsent(side(request), () => []).add(id);
        }
      }
      if (waiting.isEmpty) continue;
      final taken = <(Rect, bool, int), Set<int>>{};
      for (final MapEntry(key: id, value: route) in stable.entries) {
        final r = requests[id]!;
        if (!shares(r)) continue;
        final key = side(r);
        if (!waiting.containsKey(key)) continue;
        final (rect, _, count) = key;
        final p = atSource ? route.points.first : route.points.last;
        final fraction = r.orientation.isVertical
            ? (p.dx - rect.left) / rect.width
            : (p.dy - rect.top) / rect.height;
        final slot = fraction * (count + 1) - 1;
        if ((slot - slot.roundToDouble()).abs() < 1e-3) {
          taken.putIfAbsent(key, () => {}).add(slot.round());
        }
      }
      for (final MapEntry(key: key, value: used) in taken.entries) {
        final ids = waiting[key]!;
        int index(String id) =>
            atSource ? dirty[id]!.sourceIndex : dirty[id]!.targetIndex;
        if (!ids.any((id) => used.contains(index(id)))) continue;
        ids.sort((a, b) => index(a).compareTo(index(b)));
        final free = [
          for (var i = 0; i < key.$3; i++)
            if (!used.contains(i)) i,
        ];
        if (free.length < ids.length) continue;
        for (final (i, id) in ids.indexed) {
          result[id] = atSource
              ? result[id]!.withPortIndices(source: free[i])
              : result[id]!.withPortIndices(target: free[i]);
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
    for (final MapEntry(key: id, value: request) in requests.entries) {
      final old = _cache[id], obstacles = snapshots[request.obstacles]!;
      final isNew = routed.containsKey(id) || old == null;
      _cache[id] = _CachedRoute(
        _signature(request),
        obstacles,
        result[id]!,
        settledAmong: this.provisional && !isNew ? old.settledAmong : obstacles,
        provisional: provisional && (isNew || old.provisional),
      );
    }
    return result;
  }
}

class _CachedRoute {
  final List<Object?> signature;

  /// The obstacles that [route] is known to avoid, and those it was chosen for.
  final _ObstacleSnapshot obstacles, settledAmong;
  final EdgeRoute route;
  final bool provisional;
  _CachedRoute(
    this.signature,
    this.obstacles,
    this.route, {
    required this.settledAmong,
    this.provisional = false,
  });
}

/// The routes at one moment, to return to when a later attempt is discarded.
class IncrementalRouteSnapshot {
  final Map<String, _CachedRoute> _routes;
  IncrementalRouteSnapshot._(this._routes);
}

class _ObstacleSnapshot {
  final Set<Rect> common, excluded;
  _ObstacleSnapshot(this.common, this.excluded);
  Iterable<Rect> get rectangles =>
      common.where((rect) => !excluded.contains(rect));
  bool contains(Rect rect) => common.contains(rect) && !excluded.contains(rect);
}
