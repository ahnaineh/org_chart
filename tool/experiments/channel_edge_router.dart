import 'dart:math' as math;
import 'package:dgramz/src/diagram/geometry/geometry.dart';
import 'package:dgramz/src/diagram/layout.dart';
import 'package:dgramz/src/diagram/routing/edge_router.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';

/// Experimental channel router. Not exported as a stable package API.
/// Uses shared obstacle-free bands and interval-colored lanes. General requests
/// and channels without enough room retain the ordinary orthogonal router.
class ChannelEdgeRouter extends EdgeRouter {
  final OrthogonalEdgeRouter fallback;
  final void Function(int fastEdges, int totalEdges, double requiredGap)?
  onPlan;
  const ChannelEdgeRouter({
    this.fallback = const OrthogonalEdgeRouter(),
    this.onPlan,
  });
  @override
  double get preferredClearance => fallback.preferredClearance;
  @override
  EdgeRoute route(EdgeRouteRequest request) => fallback.route(request);

  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    if (requests.isEmpty || !fallback.distributePorts) {
      return fallback.routeAll(requests);
    }
    var requiredGap = 0.0;
    final result = <String, EdgeRoute>{};
    final pending = Map<String, EdgeRouteRequest>.of(requests);
    for (final orientation in GraphOrientation.values) {
      final frame = _Frame(orientation);
      final relevant = requests.entries
          .where((e) => e.value.orientation == orientation)
          .toList();
      if (relevant.isEmpty) continue;
      final bodies = <Rect>{
        for (final e in relevant) ...[
          frame.rect(e.value.source),
          frame.rect(e.value.target),
        ],
      }.toList()..sort((a, b) => a.top.compareTo(b.top));
      final gaps = <(double, double)>[];
      var bottom = bodies.first.bottom;
      for (final body in bodies.skip(1)) {
        if (body.top > bottom) gaps.add((bottom, body.top));
        bottom = math.max(bottom, body.bottom);
      }
      final groups = <int, List<_Connection>>{};
      for (final entry in relevant) {
        final r = entry.value;
        if (r.selfLoop ||
            r.feedback ||
            r.waypoints.isNotEmpty ||
            r.occupiedRoutes.isNotEmpty) {
          continue;
        }
        final source = frame.rect(r.source), target = frame.rect(r.target);
        if (source.bottom >= target.top) continue;
        final a = r.sourcePort == null
            ? Offset(
                source.left +
                    source.width * (r.sourceIndex + 1) / (r.sourceCount + 1),
                source.bottom,
              )
            : frame.point(r.sourcePort!);
        final b = r.targetPort == null
            ? Offset(
                target.left +
                    target.width * (r.targetIndex + 1) / (r.targetCount + 1),
                target.top,
              )
            : frame.point(r.targetPort!);
        // Side/corner ports require the general router's endpoint escape rules.
        if (a.dy != source.bottom ||
            b.dy != target.top ||
            a.dx <= source.left ||
            a.dx >= source.right ||
            b.dx <= target.left ||
            b.dx >= target.right) {
          continue;
        }
        for (var i = 0; i < gaps.length; i++) {
          if (gaps[i].$1 >= a.dy && gaps[i].$2 <= b.dy) {
            groups.putIfAbsent(i, () => []).add(_Connection(entry.key, a, b));
            break;
          }
        }
      }
      for (final group in groups.entries) {
        final connections = group.value;
        // Ordering constraints keep a horizontal track away from another
        // connection's departure/arrival stem whenever those constraints agree.
        final before = {for (final c in connections) c: <_Connection>{}};
        for (final a in connections) {
          for (final b in connections) {
            if (identical(a, b)) continue;
            if (b.start.dx > a.low && b.start.dx < a.high) before[a]!.add(b);
            if (b.end.dx > a.low && b.end.dx < a.high) before[b]!.add(a);
          }
        }
        final remaining = connections.toList();
        final lanes = <_Connection, int>{};
        final tracks = <List<_Connection>>[];
        while (remaining.isNotEmpty) {
          remaining.sort((a, b) {
            final ac = before[a]!.where((p) => !lanes.containsKey(p)).length;
            final bc = before[b]!.where((p) => !lanes.containsKey(p)).length;
            final order = ac.compareTo(bc);
            if (order != 0) return order;
            final left = a.low.compareTo(b.low);
            return left != 0 ? left : a.id.compareTo(b.id);
          });
          final c = remaining.removeAt(0);
          var lane = 0;
          for (final p in before[c]!) {
            if (lanes.containsKey(p)) lane = math.max(lane, lanes[p]! + 1);
          }
          while (lane < tracks.length &&
              tracks[lane].any(
                (p) =>
                    c.low <= p.high + fallback.edgeSeparation &&
                    c.high >= p.low - fallback.edgeSeparation,
              )) {
            lane++;
          }
          while (tracks.length <= lane) {
            tracks.add([]);
          }
          tracks[lane].add(c);
          lanes[c] = lane;
        }
        final gap = gaps[group.key];
        final padding = fallback.clearance;
        final required = (tracks.length - 1) * fallback.edgeSeparation;
        requiredGap = math.max(requiredGap, required + 2 * padding);
        if (gap.$2 - gap.$1 < required + 2 * padding) continue;
        final first = (gap.$1 + gap.$2 - required) / 2;
        for (final c in connections) {
          final r = requests[c.id]!;
          final y = first + lanes[c]! * fallback.edgeSeparation;
          final points = [
            c.start,
            Offset(c.start.dx, y),
            Offset(c.end.dx, y),
            c.end,
          ].map(frame.inverse).toList();
          final obstacles = [r.source, r.target, ...r.obstacles];
          if (!pathAvoidsRectangles(points, obstacles)) continue;
          result[c.id] = EdgeRoute(points);
          pending.remove(c.id);
        }
      }
    }
    onPlan?.call(result.length, requests.length, requiredGap);
    final occupied = result.values.map((r) => r.points).toList();
    result.addAll(
      fallback.routeAll({
        for (final e in pending.entries)
          e.key: e.value.withOccupiedRoutes(occupied),
      }),
    );
    return {for (final id in requests.keys.toList()..sort()) id: result[id]!};
  }
}

class _Connection {
  final String id;
  final Offset start, end;
  _Connection(this.id, this.start, this.end);
  double get low => math.min(start.dx, end.dx);
  double get high => math.max(start.dx, end.dx);
}

class _Frame {
  final GraphOrientation orientation;
  _Frame(this.orientation);
  Offset point(Offset p) {
    final cross = orientation.isVertical ? p.dx : p.dy;
    final main = orientation.isVertical ? p.dy : p.dx;
    return Offset(cross, orientation.isReversed ? -main : main);
  }

  Offset inverse(Offset p) {
    final main = orientation.isReversed ? -p.dy : p.dy;
    return orientation.isVertical ? Offset(p.dx, main) : Offset(main, p.dx);
  }

  Rect rect(Rect r) => Rect.fromPoints(point(r.topLeft), point(r.bottomRight));
}
