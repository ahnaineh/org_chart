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

  @override
  bool operator ==(Object other) =>
      other is BranchRouter &&
      other.runtimeType == runtimeType &&
      other.clearance == clearance &&
      other.branchFraction == branchFraction;
  @override
  int get hashCode => Object.hash(runtimeType, clearance, branchFraction);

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
    if (detour == null) {
      final stacked = _stackedRoute(
        origin: origin,
        level: level,
        targets: targets,
        ends: ends,
        vertical: vertical,
        clear: clear,
      );
      if (stacked != null) return stacked;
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

  /// Routes to targets that are stacked in rows, where the line down to a later
  /// row would run through an earlier one.
  ///
  /// The shared line leads down between the columns or beside them, and
  /// branches off to the sides of the targets. With more columns than that can
  /// reach, it branches off above every row instead. Returns null when the
  /// targets are not stacked, or something is in the way.
  BranchRoute? _stackedRoute({
    required Offset origin,
    required double level,
    required Map<String, Rect> targets,
    required Map<String, Offset> ends,
    required bool vertical,
    required bool Function(List<Offset>) clear,
  }) {
    double cross(Offset p) => vertical ? p.dx : p.dy;
    double main(Offset p) => vertical ? p.dy : p.dx;
    Offset point(double cross, double main) =>
        vertical ? Offset(cross, main) : Offset(main, cross);
    double near(Rect r) => main(r.topLeft);
    double far(Rect r) => main(r.bottomRight);
    double low(Rect r) => cross(r.topLeft);
    double high(Rect r) => cross(r.bottomRight);

    final isStacked = ends.entries.any((e) {
      final x = cross(e.value), end = main(e.value);
      return targets.entries.any(
        (other) =>
            other.key != e.key &&
            low(other.value) - clearance < x &&
            high(other.value) + clearance > x &&
            near(other.value) >= level &&
            far(other.value) <= end,
      );
    });
    // Branches may only choose another side when nothing asked for this one.
    if (!isStacked ||
        targets.entries.any(
          (e) =>
              ends[e.key] !=
              (vertical ? e.value.topCenter : e.value.centerLeft),
        )) {
      return null;
    }

    // Places for the shared line: in the gaps between columns, and beside them.
    final columns = targets.values.toList()
      ..sort((a, b) => low(a).compareTo(low(b)));
    final lines = [low(columns.first) - clearance];
    var reach = high(columns.first);
    for (final rect in columns) {
      if (low(rect) > reach) lines.add((reach + low(rect)) / 2);
      reach = math.max(reach, high(rect));
    }
    lines.add(reach + clearance);
    final from = cross(origin);
    lines.sort((a, b) {
      final distance = (a - from).abs().compareTo((b - from).abs());
      return distance != 0 ? distance : a.compareTo(b);
    });

    BranchRoute? along(double line, Map<String, List<Offset>> branches) {
      final last = branches.values.map((b) => main(b.first)).reduce(math.max);
      final stem = [
        origin,
        point(from, level),
        if (line != from) point(line, level),
      ];
      final bus = [point(line, level), point(line, last)];
      if (!clear(stem) || !clear(bus) || !branches.values.every(clear)) {
        return null;
      }
      return BranchRoute(
        stem: stem,
        bus: bus,
        branches: branches,
        paths: {
          for (final MapEntry(:key, value: branch) in branches.entries)
            key: [
              ...stem,
              if (branch.first != stem.last) branch.first,
              ...branch.skip(1),
            ],
        },
        avoidedObstacles: true,
      );
    }

    for (final line in lines) {
      final route = along(line, {
        for (final MapEntry(:key, value: rect) in targets.entries)
          key: [
            point(line, main(rect.center)),
            point(low(rect) > line ? low(rect) : high(rect), main(rect.center)),
          ],
      });
      if (route != null) return route;
    }

    final rows = targets.entries.toList()
      ..sort((a, b) => near(a.value).compareTo(near(b.value)));
    final levels = <String, double>{};
    var rowLevel = level, rowEnd = double.infinity;
    for (final MapEntry(:key, value: rect) in rows) {
      if (near(rect) > rowEnd) {
        rowLevel = (rowEnd + near(rect)) / 2;
        rowEnd = far(rect);
      }
      rowEnd = rowEnd.isInfinite ? far(rect) : math.max(rowEnd, far(rect));
      levels[key] = rowLevel;
    }
    for (final line in lines) {
      final route = along(line, {
        for (final MapEntry(:key, value: end) in ends.entries)
          key: [
            point(line, levels[key]!),
            if (cross(end) != line) point(cross(end), levels[key]!),
            end,
          ],
      });
      if (route != null) return route;
    }
    return null;
  }
}
