import 'dart:math' as math;
import '../geometry/geometry.dart';
import '../geometry/route_geometry.dart';
import '../geometry/scene_index.dart';
import 'edge_router.dart';
import 'lane_list.dart';
import 'orthogonal_router.dart';
import 'ports.dart';
import 'route_quality.dart';
import 'route_search.dart';

/// Improves routes that were found one after the other, and therefore without
/// knowing the later ones. Every step makes the whole drawing cheaper.
class RouteRefinement {
  final OrthogonalEdgeRouter router;
  final Map<String, EdgeRouteRequest> requests;
  final Map<String, EdgeRoute> _routes;

  /// Edges that stay as they are.
  final Set<String> fixed;

  /// How much [searchWork] may be spent.
  final int _workLimit;

  final List<String> _ids;
  final Map<String, int> _slots;
  final RouteContribution _scene;

  factory RouteRefinement(
    OrthogonalEdgeRouter router,
    Map<String, EdgeRouteRequest> requests,
    Map<String, EdgeRoute> routes, {
    Set<String> fixed = const {},
    required int allowance,
  }) {
    final others =
        sharedLanes(requests.values) ??
        LaneList({
          for (final request in requests.values) ...request.occupiedRoutes,
        });
    final ids = requests.keys.toList()..sort();
    return RouteRefinement._(
      router,
      Map.of(requests),
      Map.of(routes),
      fixed,
      searchWork + 2 * math.max(allowance, _minimumAllowance),
      ids,
      {for (final (i, id) in ids.indexed) id: others.length + i},
      RouteContribution(
        [
          for (var i = 0; i < others.length; i++) others.scored(i),
          for (final id in ids) ScoredPath(routes[id]!.points),
        ],
        separation: router.edgeSeparation,
        costs: router.costs,
      ),
    );
  }

  RouteRefinement._(
    this.router,
    this.requests,
    this._routes,
    this.fixed,
    this._workLimit,
    this._ids,
    this._slots,
    this._scene,
  );

  static const _minimumAllowance = 20000;

  Map<String, EdgeRoute> run() {
    _rerouteWorst();
    _straighten();
    if (_reorderPorts()) _straighten();
    return _routes;
  }

  bool get _canSearch => searchWork < _workLimit;

  double _cost(String id, List<Offset> points) =>
      _scene.of(_slots[id]!, points);

  void _accept(String id, List<Offset> points) {
    _routes[id] = EdgeRoute(points);
    _scene.replace(_slots[id]!, points);
  }

  /// Everything that [ids] have to share the space with.
  LaneList _lanesWithout(Set<String> ids) =>
      LaneList.over(LaneList.of(requests[ids.first]!.occupiedRoutes))..addAll([
        for (final MapEntry(key: id, value: route) in _routes.entries)
          if (!ids.contains(id)) route.points,
      ]);

  // Searching again

  /// Searches again for the edges that can gain most, now that all others are
  /// known: first those that hit an obstacle, then those furthest above the
  /// least they could cost.
  void _rerouteWorst() {
    for (var pass = 0; pass < 2; pass++) {
      final waste = <String, double>{
        for (final id in _ids)
          if (!fixed.contains(id))
            id: _routes[id]!.avoidedObstacles
                ? _cost(id, _routes[id]!.points) - _leastCost(requests[id]!)
                : double.infinity,
      }..removeWhere((_, waste) => waste <= 1e-7);
      final queue = waste.keys.toList()
        ..sort((a, b) {
          final order = waste[b]!.compareTo(waste[a]!);
          return order == 0 ? a.compareTo(b) : order;
        });
      var improved = false;
      for (final id in queue) {
        if (!_canSearch) return;
        final old = _routes[id]!;
        final next = router.route(requests[id]!.withLanes(_lanesWithout({id})));
        if (next.avoidedObstacles &&
            (!old.avoidedObstacles ||
                _cost(id, next.points) < _cost(id, old.points) - 1e-7)) {
          _accept(id, next.points);
          improved = true;
        }
      }
      if (!improved) return;
    }
  }

  /// The length and bends that no orthogonal route can do without.
  double _leastCost(EdgeRouteRequest r) {
    if (r.selfLoop || r.waypoints.isNotEmpty) return double.negativeInfinity;
    final (start, end) = router.resolveEndpoints(r);
    final delta = end - start;
    final length = delta.dx.abs() + delta.dy.abs();
    if (delta.dx == 0 || delta.dy == 0) return length;
    final a = outward(start, r.source, r.orientation, true);
    final b = outward(end, r.target, r.orientation, false);
    return length + ((a.dx == 0) == (b.dx == 0) ? 2 : 1) * router.costs.bend;
  }

  // Sliding

  /// Moves runs sideways where that separates edges or removes a small jog.
  /// Attachments and the directions there stay the same.
  void _straighten() {
    for (var pass = 0; pass < 3; pass++) {
      var improved = false;
      for (final id in _ids) {
        final request = requests[id]!, route = _routes[id]!;
        if (fixed.contains(id) ||
            !route.avoidedObstacles ||
            request.waypoints.isNotEmpty ||
            route.points.length < 4) {
          continue;
        }
        var points = route.points;
        var cost = _cost(id, points);
        if (cost <= _leastCost(request) + 1e-7) continue;
        // Slides leave the area of the route by at most a few lanes.
        List<int> neighbours() => _scene.near(
          SceneIndex.pathBounds(
            points,
            padding: _laneSteps.last * router.edgeSeparation,
          ),
        );
        var among = neighbours();
        for (var i = 1; i < points.length - 2; i++) {
          List<Offset>? best;
          for (final slide in _slides(points, i)) {
            final candidate = _collapse(slide);
            if (candidate == null) continue;
            final next = _scene.of(
              _slots[id]!,
              candidate,
              among: among,
              limit: cost,
            );
            if (next < cost - 1e-6 && _canSlide(points, slide, i, request)) {
              cost = next;
              best = candidate;
            }
          }
          if (best == null) continue;
          points = best;
          among = neighbours();
          i = 0;
        }
        if (identical(points, route.points)) continue;
        _accept(id, points);
        improved = true;
      }
      if (!improved) return;
    }
  }

  static const _laneSteps = [.5, 1.0, 1.5, 2.0, 3.0, 4.0];

  /// Copies of [points] with the run from [i] to [i] + 1 elsewhere: on lanes
  /// nearby, and in line with the parallel runs next to it.
  Iterable<List<Offset>> _slides(List<Offset> points, int i) sync* {
    final a = points[i], b = points[i + 1];
    final horizontal = a.dy == b.dy;
    if (!horizontal && a.dx != b.dx) return;
    // Sliding keeps right angles only between perpendicular neighbours.
    final before = points[i - 1], after = points[i + 2];
    if (horizontal
        ? before.dx != a.dx || after.dx != b.dx
        : before.dy != a.dy || after.dy != b.dy) {
      return;
    }
    double across(Offset p) => horizontal ? p.dy : p.dx;
    final at = across(a);
    final positions = <double>{
      if (i >= 2) across(points[i - 1]),
      if (i + 3 < points.length) across(points[i + 2]),
      for (final step in _laneSteps) ...[
        at - step * router.edgeSeparation,
        at + step * router.edgeSeparation,
      ],
    };
    for (final position in positions) {
      Offset place(Offset p) =>
          horizontal ? Offset(p.dx, position) : Offset(position, p.dy);
      final first = place(a), last = place(b);
      if (position == at ||
          i == 1 && !_keepsStub(before, a, first, atSource: true) ||
          i == points.length - 3 &&
              !_keepsStub(after, b, last, atSource: false)) {
        continue;
      }
      yield [...points.take(i), first, last, ...points.skip(i + 2)];
    }
  }

  /// Whether the run between a port and the turn next to it keeps its direction
  /// and enough length, which arrow heads need more of.
  static bool _keepsStub(
    Offset port,
    Offset turn,
    Offset next, {
    required bool atSource,
  }) {
    final old = turn - port, now = next - port;
    return old.dx * now.dx + old.dy * now.dy > 0 &&
        now.distance >= math.min(old.distance, atSource ? 8 : 12);
  }

  /// Removes points that no longer turn, including runs that double back on
  /// themselves. Returns null when that would change an attachment direction.
  static List<Offset>? _collapse(List<Offset> path) {
    final result = <Offset>[];
    for (final p in path) {
      if (result.isNotEmpty && result.last == p) continue;
      while (result.length > 1) {
        final a = result[result.length - 2], b = result.last;
        if ((a.dx == b.dx && b.dx == p.dx) || (a.dy == b.dy && b.dy == p.dy)) {
          result.removeLast();
        } else {
          break;
        }
      }
      if (result.isNotEmpty && result.last == p) continue;
      result.add(p);
    }
    if (result.length < 2) return null;
    bool sameWay(Offset a, Offset b) =>
        a.dx.sign == b.dx.sign && a.dy.sign == b.dy.sign;
    return sameWay(result[1] - result[0], path[1] - path[0]) &&
            sameWay(
              result.last - result[result.length - 2],
              path.last - path[path.length - 2],
            )
        ? result
        : null;
  }

  // Keeping distance

  bool _isOpen(List<Offset> points, EdgeRouteRequest r) =>
      pathAvoidsRectangles(points, _ends(r)) &&
      pathAvoidsRectangles(points, r.obstacles);

  static List<Rect> _ends(EdgeRouteRequest r) => [
    if (!r.source.isEmpty) r.source,
    if (!r.target.isEmpty) r.target,
  ];

  /// Whether [next] stays as far away from [bodies] as edges should, or at least
  /// passes none more closely than [previous] did.
  bool _keepsRoom(
    List<Offset> previous,
    List<Offset> next,
    Iterable<Rect> bodies,
  ) {
    final room = math.min(router.clearance / 2, 8.0);
    final reach = SceneIndex.pathBounds(next, padding: room);
    for (final body in bodies) {
      if (!body.overlaps(reach)) continue;
      final padded = [body.inflate(room)];
      if (!pathAvoidsRectangles(next, padded) &&
          pathAvoidsRectangles(previous, padded)) {
        return false;
      }
    }
    return true;
  }

  bool _canSlide(
    List<Offset> previous,
    List<Offset> next,
    int i,
    EdgeRouteRequest request,
  ) =>
      _isOpen(next, request) &&
      _keepsRoom(
        previous.sublist(i, i + 2),
        next.sublist(i, i + 2),
        _ends(request),
      ) &&
      // Both neighbours change their length.
      _keepsRoom(previous, next.sublist(i - 1, i + 3), request.obstacles);

  // Exchanging ports

  /// Exchanges the ports of edges that interfere on one side of a node, and
  /// reports whether any were.
  ///
  /// Ports are first ordered by where the other nodes are. A route may leave in
  /// another direction to pass something, and then crosses its neighbour right
  /// at the node.
  bool _reorderPorts() {
    if (!router.distributePorts) return false;
    var changed = false;
    for (final atSource in const [true, false]) {
      for (final group in _portGroups(atSource)) {
        for (var pass = 0; pass < 2; pass++) {
          var improved = false;
          for (var i = 0; i < group.length; i++) {
            for (var j = i + 1; j < group.length; j++) {
              if (_exchangePorts(group[i], group[j], atSource)) {
                improved = changed = true;
              }
            }
          }
          if (!improved) break;
        }
      }
    }
    return changed;
  }

  /// Edges whose ports are spread along the same side of the same node.
  Iterable<List<String>> _portGroups(bool atSource) {
    final groups = <(Rect, Offset, int), List<String>>{};
    for (final id in _ids) {
      final r = requests[id]!;
      final count = atSource ? r.sourceCount : r.targetCount;
      if (fixed.contains(id) ||
          r.selfLoop ||
          r.feedback ||
          r.waypoints.isNotEmpty ||
          (atSource ? r.sourcePort : r.targetPort) != null ||
          count < 2) {
        continue;
      }
      final (start, end) = router.resolveEndpoints(r);
      final side = atSource
          ? outward(start, r.source, r.orientation, true)
          : outward(end, r.target, r.orientation, false);
      groups
          .putIfAbsent((atSource ? r.source : r.target, side, count), () => [])
          .add(id);
    }
    // Nodes at the same place cannot be told apart, except that they use the
    // same port twice.
    return groups.values.where(
      (group) =>
          {for (final id in group) _portIndex(id, atSource)}.length ==
          group.length,
    );
  }

  int _portIndex(String id, bool atSource) =>
      atSource ? requests[id]!.sourceIndex : requests[id]!.targetIndex;

  bool _exchangePorts(String a, String b, bool atSource) {
    final slotA = _slots[a]!, slotB = _slots[b]!;
    if (!_scene.interact(slotA, slotB)) return false;
    EdgeRouteRequest moved(String id, String other) {
      final index = _portIndex(other, atSource);
      return atSource
          ? requests[id]!.withPortIndices(source: index)
          : requests[id]!.withPortIndices(target: index);
    }

    final nextA = moved(a, b), nextB = moved(b, a);
    final pathA = _routes[a]!.points, pathB = _routes[b]!.points;
    double costA(List<Offset> x) => _scene.of(slotA, x, without: slotB);
    double costB(List<Offset> y) => _scene.of(slotB, y, without: slotA);
    double between(List<Offset> x, List<Offset> y) =>
        slotA < slotB ? _scene.between(x, y) : _scene.between(y, x);
    var best = costA(pathA) + costB(pathB) + between(pathA, pathB) - 1e-6;
    (List<Offset>, List<Offset>)? accepted;
    // Both keep their route and exchange the ends, turning where either did or
    // one lane beside it.
    final turns = [
      for (final path in [pathA, pathB])
        if (path.length > 2)
          for (final lane in [
            0.0,
            -router.edgeSeparation,
            router.edgeSeparation,
          ])
            (atSource ? path[1] : path[path.length - 2]) + Offset(lane, lane),
    ];
    final optionsB = [
      for (final turn in turns)
        if (_reattach(pathB, nextB, atSource, turn) case final y?)
          (y, costB(y)),
    ];
    for (final turn in turns) {
      final x = _reattach(pathA, nextA, atSource, turn);
      if (x == null) continue;
      final own = costA(x);
      for (final (y, other) in optionsB) {
        if (own + other >= best) continue;
        final cost = own + other + between(x, y);
        if (cost < best) {
          best = cost;
          accepted = (x, y);
        }
      }
    }
    if (accepted == null) return false;
    requests[a] = nextA;
    requests[b] = nextB;
    _accept(a, accepted.$1);
    _accept(b, accepted.$2);
    return true;
  }

  /// The same route attached to the port of [request], turning level with
  /// [turn]. Null when its shape or its surroundings do not allow it.
  List<Offset>? _reattach(
    List<Offset> points,
    EdgeRouteRequest request,
    bool atSource,
    Offset turn,
  ) {
    if (points.length < 3) return null;
    final path = atSource ? points : points.reversed.toList();
    final (start, end) = router.resolveEndpoints(request);
    // Aligned ports belong to straight edges and depend on the other end.
    if ((atSource ? end : start) != path.last) return null;
    final port = atSource ? start : end;
    final horizontal = path[0].dy == path[1].dy;
    if (horizontal ? path[1].dx != path[2].dx : path[1].dy != path[2].dy) {
      return null;
    }
    final Offset first, second;
    if (horizontal) {
      first = Offset(turn.dx, port.dy);
      second = Offset(turn.dx, path[2].dy);
    } else {
      first = Offset(port.dx, turn.dy);
      second = Offset(path[2].dx, turn.dy);
    }
    // With a single turn the second run arrives at the other port directly.
    if (path.length == 3 && second != path[2]) return null;
    if (!_keepsStub(
          port,
          port + (path[1] - path[0]),
          first,
          atSource: atSource,
        ) ||
        path.length == 4 &&
            !_keepsStub(path[3], path[2], second, atSource: !atSource)) {
      return null;
    }
    final moved = [port, first, second, ...path.skip(3)];
    var result = _collapse(moved);
    if (result == null) return null;
    if (!atSource) result = result.reversed.toList();
    return _isOpen(result, request) &&
            _keepsRoom(points, result, request.obstacles) &&
            _keepsRoom([path[1], path[2]], [first, second], _ends(request))
        ? result
        : null;
  }
}
