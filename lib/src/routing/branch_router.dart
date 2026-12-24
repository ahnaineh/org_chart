import '../geometry/route_geometry.dart';
import 'dart:math' as math;
import '../geometry/geometry.dart';
import '../layout/layout.dart';
import 'edge_router.dart';

/// Shared orthogonal stem and sibling bus, with independently routed terminal
/// branches. This is a relationship topology, not accidental edge overlap.
class BranchRoute {
  final List<Offset> stem, bus;
  final Map<String, List<Offset>> branches, paths;
  final bool avoidedObstacles;
  BranchRoute({
    required List<Offset> stem,
    required List<Offset> bus,
    required Map<String, List<Offset>> branches,
    required Map<String, List<Offset>> paths,
    required this.avoidedObstacles,
  }) : stem = List.unmodifiable(stem),
       bus = List.unmodifiable(bus),
       branches = Map.unmodifiable({
         for (final e in branches.entries)
           e.key: List<Offset>.unmodifiable(e.value),
       }),
       paths = Map.unmodifiable({
         for (final e in paths.entries)
           e.key: List<Offset>.unmodifiable(e.value),
       });
}

class BranchRouter {
  final double clearance;

  /// Optional fraction of the available channel. When omitted, clearance
  /// determines the stem length, limited to half the parent/child gap.
  final double? branchFraction;
  const BranchRouter({this.clearance = 12, this.branchFraction});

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
    if (!clearance.isFinite ||
        clearance < 0 ||
        (branchFraction != null &&
            (!branchFraction!.isFinite ||
                branchFraction! < 0 ||
                branchFraction! > 1)) ||
        targets.isEmpty) {
      throw ArgumentError('Invalid branch routing request');
    }
    final vertical = orientation.isVertical;
    final backward = targets.values.every(
      (r) => vertical
          ? r.center.dy < parentBounds.center.dy
          : r.center.dx < parentBounds.center.dx,
    );
    if (backward) {
      Offset flip(Offset p) =>
          vertical ? Offset(p.dx, -p.dy) : Offset(-p.dx, p.dy);
      Rect rect(Rect r) =>
          Rect.fromPoints(flip(r.topLeft), flip(r.bottomRight));
      final result = route(
        origin: flip(origin),
        parentBounds: rect(parentBounds),
        targets: {for (final e in targets.entries) e.key: rect(e.value)},
        targetPorts: {
          for (final e in targetPorts.entries) e.key: flip(e.value),
        },
        obstacles: obstacles.map(rect).toList(),
        orientation: orientation,
        router: router,
        occupiedRoutes: occupiedRoutes
            .map((p) => p.map(flip).toList())
            .toList(),
      );
      return BranchRoute(
        stem: result.stem.map(flip).toList(),
        bus: result.bus.map(flip).toList(),
        branches: {
          for (final e in result.branches.entries)
            e.key: e.value.map(flip).toList(),
        },
        paths: {
          for (final e in result.paths.entries)
            e.key: e.value.map(flip).toList(),
        },
        avoidedObstacles: result.avoidedObstacles,
      );
    }

    double cross(Offset p) => vertical ? p.dx : p.dy;
    double main(Offset p) => vertical ? p.dy : p.dx;
    Offset point(double cross, double main) =>
        vertical ? Offset(cross, main) : Offset(main, cross);
    double near(Rect r) => vertical ? r.top : r.left;
    double far(Rect r) => vertical ? r.bottom : r.right;
    final ends = {
      for (final e in targets.entries)
        e.key:
            targetPorts[e.key] ??
            (vertical ? e.value.topCenter : e.value.centerLeft),
    };
    final parentEnd = math.max(main(origin), far(parentBounds));
    final childStart = ends.values.map(main).reduce(math.min);
    final margin = math.min(
      clearance,
      math.max(0.0, childStart - parentEnd) / 2,
    );
    final low = parentEnd + margin;
    final high = childStart - margin;
    // Clearance controls the minimum shared stem. An explicit fractional
    // placement is optional; a symmetric midpoint must not cancel the setting.
    final preferred = high >= low && branchFraction != null
        ? low + (high - low) * branchFraction!
        : low;
    final left = [cross(origin), ...ends.values.map(cross)].reduce(math.min);
    final right = [cross(origin), ...ends.values.map(cross)].reduce(math.max);
    // Shared paths must avoid node interiors; union origins intentionally lie
    // inside the parent envelope, which is not itself an obstacle.
    bool clear(List<Offset> path) => pathAvoidsRectangles(path, obstacles);
    bool open(double level) =>
        clear([origin, point(cross(origin), level)]) &&
        clear([point(left, level), point(right, level)]);
    final candidates = <double>{preferred};
    // Alternative levels matter only when the preferred channel is blocked.
    if (high >= low && !open(preferred)) {
      candidates.addAll([low, high]);
      for (final rect in obstacles) {
        for (final value in [near(rect) - clearance, far(rect) + clearance]) {
          if (value >= low && value <= high) candidates.add(value);
        }
      }
    }
    final ordered = candidates.toList()
      ..sort((a, b) {
        final distance = (a - preferred).abs().compareTo((b - preferred).abs());
        return distance != 0 ? distance : a.compareTo(b);
      });
    var level = preferred;
    List<Offset>? detour;
    var sharedClear = false;
    for (final candidate in ordered) {
      if (open(candidate)) {
        level = candidate;
        sharedClear = true;
        break;
      }
    }
    if (!sharedClear) {
      // Keep one stem even when it must bend around a moved/pinned node.
      for (final candidate in ordered) {
        final target = point(cross(origin), candidate);
        if (!clear([point(left, candidate), point(right, candidate)])) continue;
        final attempt = router.route(
          EdgeRouteRequest(
            source: Rect.fromCenter(center: origin, width: 0, height: 0),
            sourcePort: origin,
            target: Rect.fromCenter(center: target, width: 0, height: 0),
            targetPort: target,
            orientation: orientation,
            obstacles: obstacles,
            occupiedRoutes: occupiedRoutes,
          ),
        );
        if (clear(attempt.points)) {
          level = candidate;
          detour = attempt.points;
          sharedClear = true;
          break;
        }
      }
    }
    final junction = point(cross(origin), level);
    final stem = detour ?? <Offset>[origin, junction];
    final bus = <Offset>[point(left, level), point(right, level)];
    final branches = <String, List<Offset>>{}, paths = <String, List<Offset>>{};
    var avoided = sharedClear;
    final requests = <String, EdgeRouteRequest>{};
    for (final entry in targets.entries) {
      final tap = point(cross(ends[entry.key]!), level);
      requests[entry.key] = EdgeRouteRequest(
        source: Rect.fromCenter(center: tap, width: 0, height: 0),
        sourcePort: tap,
        target: entry.value,
        targetPort: ends[entry.key],
        orientation: orientation,
        obstacles: obstacles,
        occupiedRoutes: occupiedRoutes,
      );
    }
    final routed = router.routeAll(requests);
    for (final entry in targets.entries) {
      final tap = point(cross(ends[entry.key]!), level);
      final branch = routed[entry.key]!;
      branches[entry.key] = branch.points;
      paths[entry.key] = [
        ...stem,
        if (junction != tap) tap,
        ...branch.points.skip(1),
      ];
      avoided = avoided && clear(branch.points);
    }
    return BranchRoute(
      stem: stem,
      bus: bus,
      branches: branches,
      paths: paths,
      avoidedObstacles: avoided,
    );
  }
}
