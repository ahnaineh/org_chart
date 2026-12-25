import 'dart:collection';
import 'dart:math' as math;
import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../layout/layout.dart';
import '../geometry/scene_index.dart';
import 'branch_router.dart';
import 'edge_router.dart';
import '../geometry/route_geometry.dart';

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
    if (_sceneLanes != null) _acceptedLanes = _sceneLanes;
    _sceneLanes = null;
    _compared = 0;
    _changed.clear();
    _seen.clear();
    _lanes = null;
    _obstacleList = null;
    _added.clear();
    reused = 0;
    recomputed = 0;
  }

  void endScene() => _cache.removeWhere((key, _) => !_seen.contains(key));
  IncrementalBranchSnapshot snapshot() =>
      IncrementalBranchSnapshot(Map.of(_cache), _sceneLanes ?? _acceptedLanes);
  void restore(IncrementalBranchSnapshot snapshot) {
    _cache
      ..clear()
      ..addAll(snapshot._entries);
    _acceptedLanes = snapshot._lanes;
    _sceneLanes = null;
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

  // Lanes of the scene behind the cache, compared position by position with the
  // scene being built. Units away from every difference need no lane query.
  List<List<Offset>>? _acceptedLanes, _sceneLanes;
  int _compared = 0;
  final List<Rect> _changed = [];

  bool _lanesUnchanged(_Entry entry, List<List<Offset>> occupied) {
    final accepted = _acceptedLanes;
    if (!identical(_sceneLanes, occupied)) {
      _sceneLanes = occupied;
      _compared = 0;
      _changed.clear();
    }
    // The comparison below is positional, so this unit must have seen exactly
    // as many lanes when it was validated.
    if (accepted == null ||
        !identical(entry.validated, accepted) ||
        entry.laneCount != occupied.length) {
      return false;
    }
    for (; _compared < occupied.length; _compared++) {
      final next = occupied[_compared];
      final old = _compared < accepted.length ? accepted[_compared] : null;
      if (identical(old, next) || (old != null && listEquals(old, next))) {
        continue;
      }
      _changed.add(SceneIndex.pathBounds(next));
      if (old != null) _changed.add(SceneIndex.pathBounds(old));
    }
    final region = entry.region;
    for (final rect in _changed) {
      if (rect.left <= region.right &&
          rect.right >= region.left &&
          rect.top <= region.bottom &&
          rect.bottom >= region.top) {
        return false;
      }
    }
    return true;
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
    final key = ids.join('\u0000');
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
        (_lanesUnchanged(old, occupiedRoutes) ||
            _sameLanes(old.lanes, _near(occupiedRoutes, old.region)))) {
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
      if (!_isStaleDetour(old, current) &&
          (nearby.isEmpty ||
              [
                old.route.stem,
                old.route.bus,
                ...old.route.branches.values,
              ].every((path) => pathAvoidsRectangles(path, nearby)))) {
        reused++;
        old.validate(occupiedRoutes);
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
    )..validate(occupiedRoutes);
    return route;
  }

  /// Whether a unit goes out of its way near an obstacle that is gone.
  bool _isStaleDetour(_Entry old, Set<Rect> current) {
    if (identical(old.obstacles, current)) return false;
    final BranchRoute(:stem, :branches) = old.route;
    if (stem.length < 3 &&
        (stem.last - stem.first).distance <= delegate.clearance + 1e-6 &&
        branches.values.every((path) => path.length < 3)) {
      return false;
    }
    return old.obstacles.any(
      (rect) => !current.contains(rect) && rect.overlaps(old.region),
    );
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

  /// Scene lanes this entry was last checked against. A mismatch, for example
  /// after restoring a snapshot, only costs one exact lane comparison.
  List<List<Offset>>? validated;
  int laneCount = -1;
  void validate(List<List<Offset>> scene) {
    validated = scene;
    laneCount = scene.length;
  }

  _Entry(this.signature, this.obstacles, this.region, this.lanes, this.route);
}

/// The units at one moment, to return to when a later attempt is discarded.
class IncrementalBranchSnapshot {
  final Map<String, _Entry> _entries;
  final List<List<Offset>>? _lanes;
  IncrementalBranchSnapshot(this._entries, [this._lanes]);

  /// The same units without scene lanes, forcing exact lane comparisons.
  @visibleForTesting
  IncrementalBranchSnapshot get withoutLanes =>
      IncrementalBranchSnapshot(_entries);
}
