import 'dart:collection';
import 'dart:convert';
import 'dart:math' as math;
import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../layout.dart';
import 'branch_router.dart';
import 'edge_router.dart';
import 'route_geometry.dart';

/// Preserves an entire semantic stem/bus/branches unit, never individual pieces
/// that could separate at a junction. Checkpoints follow joint-solver commits.
///
/// A unit depends on its own attachments and on the obstacles and occupied
/// lanes around it. Distant changes leave it untouched, so moving one node does
/// not cascade through every later bundle in the scene.
class IncrementalBranchRouter extends BranchRouter {
  final BranchRouter delegate;
  final Map<String, _Entry> _cache = {};
  final Set<String> _seen = {};
  int reused = 0, recomputed = 0;
  IncrementalBranchRouter(this.delegate);
  void beginScene() {
    _seen.clear();
    _lanes = null;
    _obstacleList = null;
    _added.clear();
    reused = 0;
    recomputed = 0;
  }

  void endScene() => _cache.removeWhere((key, _) => !_seen.contains(key));
  IncrementalBranchSnapshot snapshot() =>
      IncrementalBranchSnapshot(Map.of(_cache));
  void restore(IncrementalBranchSnapshot snapshot) {
    _cache
      ..clear()
      ..addAll(snapshot._entries);
  }

  // Bundles in one scene share a growing lane list and one obstacle list.
  _LaneBounds? _lanes;
  List<Rect>? _obstacleList;
  Set<Rect> _obstacleSet = const {};
  final _added = HashMap<Set<Rect>, List<Rect>>.identity();

  Set<Rect> _snapshotObstacles(List<Rect> obstacles) {
    if (!identical(obstacles, _obstacleList)) {
      _obstacleList = obstacles;
      _obstacleSet = Set.of(obstacles);
      _added.clear();
    }
    return _obstacleSet;
  }

  List<List<Offset>> _near(List<List<Offset>> occupied, Rect region) {
    var lanes = _lanes;
    if (lanes == null || !identical(lanes.paths, occupied)) {
      lanes = _lanes = _LaneBounds(occupied);
    }
    return lanes.query(region);
  }

  @override
  BranchRoute route({
    required Offset origin,
    required Rect parentBounds,
    required Map<String, Rect> targets,
    Map<String, Offset> targetPorts = const {},
    required List<Rect> obstacles,
    required GraphOrientation orientation,
    required EdgeRouter router,
    List<List<Offset>> occupiedRoutes = const [],
  }) {
    final ids = targets.keys.toList()..sort();
    final key = jsonEncode(ids);
    _seen.add(key);
    final signature = <Object?>[
      origin,
      parentBounds,
      orientation,
      router,
      for (final id in ids) ...[id, targets[id], targetPorts[id]],
    ];
    final old = _cache[key];
    final current = _snapshotObstacles(obstacles);
    if (old != null &&
        old.route.avoidedObstacles &&
        listEquals(old.signature, signature) &&
        _sameLanes(old.lanes, _near(occupiedRoutes, old.region))) {
      final added = _added.putIfAbsent(
        old.obstacles,
        () => identical(old.obstacles, current)
            ? const []
            : [
                for (final rect in current)
                  if (!old.obstacles.contains(rect))
                    rect.inflate(delegate.clearance),
              ],
      );
      final nearby = added.where(old.region.overlaps).toList();
      if (nearby.isEmpty ||
          [
            old.route.stem,
            old.route.bus,
            ...old.route.branches.values,
          ].every((path) => pathAvoidsRectangles(path, nearby))) {
        reused++;
        return old.route;
      }
    }
    recomputed++;
    final route = delegate.route(
      origin: origin,
      parentBounds: parentBounds,
      targets: targets,
      targetPorts: targetPorts,
      obstacles: obstacles,
      orientation: orientation,
      router: router,
      occupiedRoutes: occupiedRoutes,
    );
    // Lanes matter within the router's first search domain around the unit.
    var region = parentBounds;
    for (final rect in targets.values) {
      region = region.expandToInclude(rect);
    }
    for (final path in [route.stem, route.bus, ...route.branches.values]) {
      for (final p in path) {
        region = region.expandToInclude(Rect.fromPoints(p, p));
      }
    }
    region = region.inflate(
      math.max(48, math.max(delegate.clearance, router.preferredClearance) * 3),
    );
    _cache[key] = _Entry(
      signature,
      current,
      region,
      _near(occupiedRoutes, region),
      route,
    );
    return route;
  }

  static bool _sameLanes(List<List<Offset>> a, List<List<Offset>> b) {
    if (a.length != b.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (!identical(a[i], b[i]) && !listEquals(a[i], b[i])) return false;
    }
    return true;
  }
}

/// Flat bounds for an append-only list of occupied paths.
class _LaneBounds {
  final List<List<Offset>> paths;
  final List<double> _bounds = [];
  _LaneBounds(this.paths);
  List<List<Offset>> query(Rect region) {
    for (var i = _bounds.length ~/ 4; i < paths.length; i++) {
      var left = double.infinity, top = double.infinity;
      var right = double.negativeInfinity, bottom = double.negativeInfinity;
      for (final p in paths[i]) {
        left = math.min(left, p.dx);
        top = math.min(top, p.dy);
        right = math.max(right, p.dx);
        bottom = math.max(bottom, p.dy);
      }
      _bounds
        ..add(left)
        ..add(top)
        ..add(right)
        ..add(bottom);
    }
    final result = <List<Offset>>[];
    for (var i = 0, b = 0; i < paths.length; i++, b += 4) {
      if (_bounds[b] <= region.right &&
          _bounds[b + 2] >= region.left &&
          _bounds[b + 1] <= region.bottom &&
          _bounds[b + 3] >= region.top) {
        result.add(paths[i]);
      }
    }
    return result;
  }
}

class _Entry {
  final List<Object?> signature;
  final Set<Rect> obstacles;
  final Rect region;
  final List<List<Offset>> lanes;
  final BranchRoute route;
  _Entry(this.signature, this.obstacles, this.region, this.lanes, this.route);
}

class IncrementalBranchSnapshot {
  final Map<String, _Entry> _entries;
  IncrementalBranchSnapshot(this._entries);
}
