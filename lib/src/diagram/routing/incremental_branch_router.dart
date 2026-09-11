import 'dart:convert';
import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../layout.dart';
import 'branch_router.dart';
import 'edge_router.dart';
import 'route_geometry.dart';

/// Preserves an entire semantic stem/bus/branches unit, never individual pieces
/// that could separate at a junction. Checkpoints follow joint-solver commits.
class IncrementalBranchRouter extends BranchRouter {
  final BranchRouter delegate;
  final Map<String, _Entry> _cache = {};
  final Set<String> _seen = {};
  int reused = 0, recomputed = 0;
  IncrementalBranchRouter(this.delegate);
  void beginScene() {
    _seen.clear();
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
      for (final path in occupiedRoutes) ...[path.length, ...path],
    ];
    final old = _cache[key];
    if (old != null &&
        old.route.avoidedObstacles &&
        listEquals(old.signature, signature)) {
      final added = obstacles
          .where((r) => !old.obstacles.contains(r))
          .map((r) => r.inflate(delegate.clearance))
          .toList();
      if ([
        old.route.stem,
        old.route.bus,
        ...old.route.branches.values,
      ].every((path) => pathAvoidsRectangles(path, added))) {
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
    _cache[key] = _Entry(signature, Set.of(obstacles), route);
    return route;
  }
}

class _Entry {
  final List<Object?> signature;
  final Set<Rect> obstacles;
  final BranchRoute route;
  _Entry(this.signature, this.obstacles, this.route);
}

class IncrementalBranchSnapshot {
  final Map<String, _Entry> _entries;
  IncrementalBranchSnapshot(this._entries);
}
