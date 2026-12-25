import 'dart:collection';
import 'dart:math' as math;
import 'dart:typed_data';
import '../geometry/geometry.dart';
import '../geometry/route_geometry.dart';
import 'edge_router.dart';
import 'lane_list.dart';
import 'route_quality.dart';

/// Points that searches on this isolate have visited so far. Budgets are measured
/// in it, because results must not depend on the speed of the machine.
int searchWork = 0;

/// [path] without repeated points and points that do not turn.
List<Offset> simplifyPath(List<Offset> path) {
  final result = <Offset>[];
  for (final p in path) {
    if (result.isNotEmpty && result.last == p) continue;
    while (result.length > 1) {
      final a = result[result.length - 2], b = result.last;
      if (((a.dx == b.dx && b.dx == p.dx) || (a.dy == b.dy && b.dy == p.dy)) &&
          ((b.dx - a.dx) * (p.dx - b.dx) + (b.dy - a.dy) * (p.dy - b.dy)) >=
              0) {
        result.removeLast();
      } else {
        break;
      }
    }
    result.add(p);
  }
  return result;
}

/// Finds the cheapest orthogonal path between two points, on a sparse grid of
/// the coordinates that matter: the sides of obstacles and the lanes beside
/// other edges.
class RouteSearch {
  final double clearance, separation;
  final RoutingCosts costs;

  /// Points to visit before settling for the best path so far.
  final int limit;
  RouteSearch({
    required this.clearance,
    required this.separation,
    required this.costs,
    required this.limit,
  });

  EdgeRoute route(
    Offset start,
    Offset end,
    Offset sourceDirection,
    Offset targetDirection,
    double lane,
    List<Rect> endpointBounds,
    List<Rect> sceneBounds,
    LaneList occupiedRoutes,
  ) {
    // Only bodies near the connection can affect stubs, direct candidates and
    // the two local search domains. The unbounded fallback uses the full scene.
    final reach = Rect.fromPoints(
      start,
      end,
    ).inflate(_searchPadding * 4 + clearance * 2 + 2);
    final nodeBounds = <Rect>[
      ...endpointBounds,
      for (final rect in sceneBounds)
        if (rect.overlaps(reach) || !rect.isFinite) rect,
    ];
    List<Rect> scene(double margin) => [
      for (final rect in endpointBounds) rect.inflate(margin),
      for (final rect in sceneBounds) rect.inflate(margin),
    ];
    // Clearance is a preference. It must not push escape points through nearby
    // nodes or close a corridor that is physically traversable.
    for (final margin in <double>{
      clearance,
      clearance / 2,
      clearance / 4,
      math.min(2, clearance),
      0,
    }) {
      final stub = math.min(
        (end - start).distance / 3,
        math.min(lane, math.max(1.0, margin + 1)),
      );
      final a = start + sourceDirection * stub;
      final b = end + targetDirection * stub;
      if (!pathAvoidsRectangles([start, a], nodeBounds) ||
          !pathAvoidsRectangles([b, end], nodeBounds)) {
        continue;
      }
      final obstacles = nodeBounds.map((rect) => rect.inflate(margin)).toList();
      List<Offset>? attempt(
        LaneList lanes,
        _SearchBudget budget,
        bool detailed,
      ) => _search(
        a,
        b,
        obstacles,
        () => scene(margin),
        lanes,
        budget,
        laneCoordinates: detailed,
        startDirection: sourceDirection,
        endDirection: -targetDirection,
      );
      final budget = _SearchBudget(limit);
      var path = attempt(occupiedRoutes, budget, true);
      if (path == null && occupiedRoutes.isNotEmpty && budget.exhausted) {
        // Too many lanes to search in detail. Look for a route on the much
        // coarser grid around the bodies, still paying for the lanes it shares.
        // Ignoring lanes entirely is the last resort.
        path =
            attempt(occupiedRoutes, _SearchBudget(limit), false) ??
            attempt(LaneList(), _SearchBudget(limit), true);
      }
      // Congestion is a soft objective. Its denser search grid may exhaust the
      // budget even when a collision-free path exists. Preserve feasibility
      // before relaxing clearance or reporting an obstructed connection.
      if (path == null) continue;
      final points = simplifyPath([start, ...path, end]);
      final local = points.every(
        (p) =>
            p.dx >= reach.left &&
            p.dx <= reach.right &&
            p.dy >= reach.top &&
            p.dy <= reach.bottom,
      );
      if (pathAvoidsRectangles(points, nodeBounds) &&
          (local || pathAvoidsRectangles(points, sceneBounds))) {
        // Nodes that touch leave a path without length.
        return EdgeRoute(points.length < 2 ? [start, end] : points);
      }
    }
    // A blocked connection retains its endpoints and explicit failure status.
    // Never fabricate a trip to the far edge of the entire scene.
    return EdgeRoute([start, end], avoidedObstacles: false);
  }

  double get _searchPadding =>
      math.max(32.0, math.max(clearance * 2, separation * 3));

  /// Alternative positions for the middle run of a two-bend connection.
  static const _laneCandidates = 24;
  static const _coarseTracks = 3;

  late final _penalties = LanePenalties(costs, separation);

  List<Offset>? _search(
    Offset start,
    Offset end,
    List<Rect> obstacles,
    List<Rect> Function() sceneObstacles,
    LaneList occupied,
    _SearchBudget budget, {
    bool laneCoordinates = true,
    Offset? startDirection,
    Offset? endDirection,
  }) {
    // No visibility path can reach a point strictly inside an obstacle. This
    // occurs when preferred clearance closes an endpoint's escape corridor.
    // Reject that clearance trial before exploring an unreachable search goal;
    // the caller can then try a smaller margin without exhausting the grid.
    for (final rect in obstacles) {
      bool inside(Offset p) =>
          p.dx > rect.left &&
          p.dx < rect.right &&
          p.dy > rect.top &&
          p.dy < rect.bottom;
      if (inside(start) || inside(end)) return null;
    }
    // Every direct candidate stays inside the endpoints' envelope, so only the
    // lanes beside it can cost anything.
    late final local = _CongestionIndex(
      occupied.segmentsNear(Rect.fromPoints(start, end).inflate(1), separation),
      _penalties,
    );
    double congestionOf(Offset a, Offset b) {
      final horizontal = a.dy == b.dy;
      return horizontal
          ? local.cost(
              true,
              math.min(a.dx, b.dx),
              math.max(a.dx, b.dx),
              a.dy,
              start,
              end,
            )
          : local.cost(
              false,
              math.min(a.dy, b.dy),
              math.max(a.dy, b.dy),
              a.dx,
              start,
              end,
            );
    }

    // A clear Manhattan path with the minimum number of bends and zero
    // congestion attains the objective's lower bound. Certify it directly;
    // obstacle-rich grids are unnecessary for these ordinary open connections.
    final simple = <List<Offset>>[
      if (start.dx == end.dx || start.dy == end.dy) [start, end],
      [start, Offset(end.dx, start.dy), end],
      [start, Offset(start.dx, end.dy), end],
    ];
    List<Offset>? incumbent;
    var upperBound = double.infinity;
    for (final candidate in simple) {
      final path = simplifyPath(candidate);
      if (path.length < 2 || !pathAvoidsRectangles(path, obstacles)) continue;
      double dot(Offset a, Offset b) => a.dx * b.dx + a.dy * b.dy;
      if ((startDirection != null &&
              dot(path[1] - path[0], startDirection) < 0) ||
          (endDirection != null &&
              dot(path.last - path[path.length - 2], endDirection) < 0)) {
        continue;
      }
      var congestion = 0.0, length = 0.0;
      for (var i = 1; i < path.length; i++) {
        length += (path[i] - path[i - 1]).distance;
        congestion += congestionOf(path[i - 1], path[i]);
      }
      if (congestion == 0) return path;
      final cost = length + congestion + (path.length - 2) * costs.bend;
      if (cost < upperBound) {
        upperBound = cost;
        incumbent = path;
      }
    }
    // A two-bend Manhattan path can also certify the global lower bound:
    // every zero/one-bend path was evaluated above, and any remaining path
    // costs at least Manhattan distance plus two bends. The middle run may sit
    // in any lane between the endpoints, so try them outwards from the centre.
    // The cheapest bounds the visibility search and is its fallback.
    final manhattan = (start.dx - end.dx).abs() + (start.dy - end.dy).abs();
    final simpleBound = upperBound;
    double dot(Offset a, Offset b) => a.dx * b.dx + a.dy * b.dy;
    for (var lane = 0; lane <= _laneCandidates; lane++) {
      for (final vertical in const [true, false]) {
        final span = vertical ? end.dy - start.dy : end.dx - start.dx;
        final offset = ((lane + 1) >> 1) * separation * (lane.isOdd ? 1 : -1);
        if (offset.abs() >= span.abs() / 2 && lane > 0) continue;
        final at = (vertical ? start.dy : start.dx) + span / 2 + offset;
        final path = simplifyPath(
          vertical
              ? [start, Offset(start.dx, at), Offset(end.dx, at), end]
              : [start, Offset(at, start.dy), Offset(at, end.dy), end],
        );
        if (path.length != 4 ||
            (startDirection != null &&
                dot(path[1] - start, startDirection) < 0) ||
            (endDirection != null && dot(end - path[2], endDirection) < 0) ||
            !pathAvoidsRectangles(path, obstacles)) {
          continue;
        }
        final base = manhattan + 2 * costs.bend;
        var congestion = 0.0;
        for (
          var i = 1;
          i < path.length && base + congestion < upperBound;
          i++
        ) {
          congestion += congestionOf(path[i - 1], path[i]);
        }
        final cost = base + congestion;
        if (congestion == 0 && cost <= simpleBound) return path;
        if (cost < upperBound) {
          upperBound = cost;
          incumbent = path;
        }
      }
    }
    // Search a local visibility grid first. Distant scene geometry must not
    // consume the search budget of a short connection. Expand the domain when
    // a local corridor is blocked; every candidate still uses obstacle checks.
    final padding = _searchPadding;
    final envelope = Rect.fromPoints(start, end);
    for (final region in <Rect?>[
      envelope.inflate(padding),
      envelope.inflate(padding * 4),
      null,
    ]) {
      if (budget.remaining <= 0) {
        budget.exhausted = true;
        return null;
      }
      final localObstacles = region == null
          ? sceneObstacles()
          : obstacles.where(region.overlaps).toList();
      final localOccupied = occupied.segmentsNear(region, separation);
      final result = _searchGrid(
        start,
        end,
        localObstacles,
        localOccupied,
        region: region,
        laneCoordinates: laneCoordinates,
        budget: budget,
        iterationLimit: region == null
            ? budget.remaining
            : math.max(1, limit ~/ 4),
        startDirection: startDirection,
        endDirection: endDirection,
        incumbent: incumbent,
        upperBound: upperBound,
      );
      if (result != null) return result;
    }
    return null;
  }

  List<Offset>? _searchGrid(
    Offset start,
    Offset end,
    List<Rect> obstacles,
    Float64List occupied, {
    required Rect? region,
    required bool laneCoordinates,
    required _SearchBudget budget,
    required int iterationLimit,
    Offset? startDirection,
    Offset? endDirection,
    List<Offset>? incumbent,
    double upperBound = double.infinity,
  }) {
    final x = _axis(
      start.dx,
      end.dx,
      obstacles,
      laneCoordinates ? occupied : null,
      region,
      true,
    );
    final y = _axis(
      start.dy,
      end.dy,
      obstacles,
      laneCoordinates ? occupied : null,
      region,
      false,
    );
    final width = x.length, height = y.length;
    final first = _indexOf(y, start.dy) * width + _indexOf(x, start.dx),
        last = _indexOf(y, end.dy) * width + _indexOf(x, end.dx);
    final endX = end.dx, endY = end.dy;
    double heuristic(double px, double py, int incoming) {
      final dx = (px - endX).abs(), dy = (py - endY).abs();
      final mustBend =
          (dx > 0 && dy > 0) ||
          (dx > 0 && incoming == 2) ||
          (dy > 0 && incoming == 1);
      // A direction-aware lower bound avoids exploring entire equal-distance
      // plateaus. Obstacles and congestion can only increase the remaining cost.
      return dx + dy + (mustBend ? costs.bend : 0);
    }

    final congestion = _CongestionIndex(occupied, _penalties);
    // Blocking intervals per grid line, collected when a line is first used.
    final columns = List<Float64List?>.filled(width, null);
    final rows = List<Float64List?>.filled(height, null);
    double computeLink(int from, bool horizontal) {
      final col = from % width, row = from ~/ width;
      final axis = horizontal ? y[row] : x[col];
      final lo = horizontal ? x[col] : y[row];
      final hi = horizontal ? x[col + 1] : y[row + 1];
      final blocked = horizontal
          ? rows[row] ??= _blockers(obstacles, axis, true)
          : columns[col] ??= _blockers(obstacles, axis, false);
      for (var i = 0; i < blocked.length; i += 2) {
        if (hi > blocked[i] && lo < blocked[i + 1]) return double.infinity;
      }
      return hi - lo + congestion.cost(horizontal, lo, hi, axis, start, end);
    }

    // Three states per coordinate: no incoming direction, horizontal, vertical.
    final states = _SearchStates(width * height);
    final initial = first * 3;
    final initialEstimate = heuristic(start.dx, start.dy, 0);
    final queue = _MinHeap()..add(initialEstimate, initialEstimate, initial);
    states.set(initial, 0, initial);
    var iterations = 0;
    while (queue.isNotEmpty &&
        iterations++ < iterationLimit &&
        budget.remaining > 0) {
      budget.remaining--;
      final state = queue.remove();
      if (!states.close(state)) continue;
      final current = state ~/ 3, incoming = state % 3;
      if (current == last) {
        final path = <Offset>[end];
        var cursor = state;
        while (cursor != initial) {
          cursor = states.previous(cursor);
          final cell = cursor ~/ 3;
          path.add(Offset(x[cell % width], y[cell ~/ width]));
        }
        return path.reversed.toList();
      }
      final row = current ~/ width, col = current % width;
      final currentCost = states.cost(state);
      for (var side = 0; side < 4; side++) {
        final horizontal = side < 2;
        final int next, link;
        switch (side) {
          case 0:
            if (col == 0) continue;
            next = link = current - 1;
          case 1:
            if (col + 1 >= width) continue;
            next = current + 1;
            link = current;
          case 2:
            if (row == 0) continue;
            next = link = current - width;
          default:
            if (row + 1 >= height) continue;
            next = current + width;
            link = current;
        }
        final nextX = horizontal ? x[next % width] : x[col];
        final nextY = horizontal ? y[row] : y[next ~/ width];
        if (current == first &&
            startDirection != null &&
            (nextX - x[col]) * startDirection.dx +
                    (nextY - y[row]) * startDirection.dy <
                0) {
          continue;
        }
        if (next == last &&
            endDirection != null &&
            (nextX - x[col]) * endDirection.dx +
                    (nextY - y[row]) * endDirection.dy <
                0) {
          continue;
        }
        final direction = horizontal ? 1 : 2;
        final nextState = next * 3 + direction;
        if (states.isClosed(nextState)) continue;
        var linkCost = states.link(link, horizontal);
        if (linkCost.isNaN) {
          linkCost = computeLink(link, horizontal);
          states.setLink(link, horizontal, linkCost);
        }
        if (linkCost == double.infinity) continue;
        final cost =
            currentCost +
            linkCost +
            (incoming != 0 && incoming != direction ? costs.bend : 0);
        if (cost < states.cost(nextState)) {
          final estimate = heuristic(nextX, nextY, direction);
          // A known feasible path bounds the search objective. Branches whose
          // lower bound cannot improve it need neither storage nor expansion.
          if (cost + estimate >= upperBound) continue;
          states.set(nextState, cost, state);
          queue.add(cost + estimate, estimate, nextState);
        }
      }
    }
    searchWork += iterations + width + height;
    if (queue.isNotEmpty) budget.exhausted = true;
    return incumbent;
  }

  /// Sorted, distinct visibility coordinates along one axis. Without [occupied]
  /// lanes, a few parallel tracks beside every body keep routes separable.
  Float64List _axis(
    double start,
    double end,
    List<Rect> obstacles,
    Float64List? occupied,
    Rect? region,
    bool horizontal,
  ) {
    final low = region == null
        ? double.negativeInfinity
        : horizontal
        ? region.left
        : region.top;
    final high = region == null
        ? double.infinity
        : horizontal
        ? region.right
        : region.bottom;
    final values = Float64List(
      4 +
          obstacles.length * (occupied == null ? 2 + _coarseTracks * 2 : 2) +
          ((occupied?.length ?? 0) ~/ 2) * 3,
    );
    var size = 0;
    void add(double v) {
      if (v >= low && v <= high) values[size++] = v;
    }

    add(start);
    add(end);
    if (region != null) {
      add(low);
      add(high);
    }
    for (final rect in obstacles) {
      add(horizontal ? rect.left : rect.top);
      add(horizontal ? rect.right : rect.bottom);
      if (occupied != null) continue;
      for (var track = 1; track <= _coarseTracks; track++) {
        add((horizontal ? rect.left : rect.top) - track * separation);
        add((horizontal ? rect.right : rect.bottom) + track * separation);
      }
    }
    for (
      var i = horizontal ? 0 : 1;
      occupied != null && i < occupied.length;
      i += 2
    ) {
      final v = occupied[i];
      add(v - separation);
      add(v);
      add(v + separation);
    }
    final sorted = Float64List.sublistView(values, 0, size)..sort();
    var unique = 0;
    for (var i = 0; i < size; i++) {
      if (unique == 0 || sorted[i] != sorted[unique - 1]) {
        sorted[unique++] = sorted[i];
      }
    }
    return Float64List.sublistView(values, 0, unique);
  }

  static int _indexOf(Float64List sorted, double value) {
    var left = 0, right = sorted.length;
    while (left < right) {
      final middle = (left + right) >> 1;
      if (sorted[middle] < value) {
        left = middle + 1;
      } else {
        right = middle;
      }
    }
    return left;
  }

  static Float64List _blockers(
    List<Rect> obstacles,
    double axis,
    bool horizontal,
  ) {
    final result = <double>[];
    for (final r in obstacles) {
      if (horizontal) {
        if (axis > r.top && axis < r.bottom) {
          result
            ..add(r.left)
            ..add(r.right);
        }
      } else if (axis > r.left && axis < r.right) {
        result
          ..add(r.top)
          ..add(r.bottom);
      }
    }
    return Float64List.fromList(result);
  }
}

/// Sparse numeric storage: allocate only pages touched by the bounded search,
/// never state proportional to the full Cartesian visibility grid.
class _SearchStates {
  static const _cells = 64;
  static const _states = _cells * 3;

  /// Direct page lookup for ordinary grids. Very large sparse domains use a
  /// map, so memory follows visited points rather than the grid's area.
  final List<_SearchPage?>? _dense;
  final HashMap<int, _SearchPage>? _sparse;
  _SearchStates(int cells)
    : _dense = cells <= _denseLimit
          ? List<_SearchPage?>.filled(cells ~/ _cells + 1, null)
          : null,
      _sparse = cells <= _denseLimit ? null : HashMap();
  static const _denseLimit = 1 << 20;
  _SearchPage? _find(int index) =>
      _dense != null ? _dense[index] : _sparse![index];
  _SearchPage _page(int index) => _dense != null
      ? _dense[index] ??= _SearchPage()
      : _sparse!.putIfAbsent(index, _SearchPage.new);
  double cost(int state) {
    final page = _find(state ~/ _states);
    if (page == null) return double.infinity;
    return page.costs[state % _states];
  }

  bool isClosed(int state) {
    final page = _find(state ~/ _states);
    return page != null && page.closed[state % _states] != 0;
  }

  bool close(int state) {
    final page = _find(state ~/ _states)!, slot = state % _states;
    if (page.closed[slot] != 0) return false;
    page.closed[slot] = 1;
    return true;
  }

  void set(int state, double cost, int previous) {
    final page = _page(state ~/ _states);
    final slot = state % _states;
    page.costs[slot] = cost;
    page.parents[slot] = previous.toDouble();
  }

  int previous(int state) =>
      _find(state ~/ _states)!.parents[state % _states].toInt();

  /// Cached cost of the link leaving [cell] rightwards or downwards; NaN until
  /// it has been evaluated.
  double link(int cell, bool horizontal) {
    final page = _find(cell ~/ _cells);
    if (page == null) return double.nan;
    return page.links[(cell % _cells) * 2 + (horizontal ? 0 : 1)];
  }

  void setLink(int cell, bool horizontal, double cost) {
    final page = _page(cell ~/ _cells);
    page.links[(cell % _cells) * 2 + (horizontal ? 0 : 1)] = cost;
  }
}

class _SearchPage {
  final costs = Float64List(_SearchStates._states)
    ..fillRange(0, _SearchStates._states, double.infinity);
  // Float64 retains integer grid IDs beyond Int32 without wrapping in large
  // sparse coordinate domains, including the JavaScript worker.
  final parents = Float64List(_SearchStates._states);
  final closed = Uint8List(_SearchStates._states);
  final links = Float64List(_SearchStates._cells * 2)
    ..fillRange(0, _SearchStates._cells * 2, double.nan);
}

/// Binary heap over parallel typed arrays; no record is allocated per entry.
class _MinHeap {
  var _totals = Float64List(128), _estimates = Float64List(128);
  var _states = Float64List(128);
  int _size = 0;
  bool get isNotEmpty => _size > 0;

  // For equal admissible total cost, advance toward the target before exploring
  // other points on the same plateau. State ID is the deterministic final tie.
  void add(double total, double estimate, int state) {
    if (_size == _totals.length) {
      final capacity = _size * 2;
      _totals = Float64List(capacity)..setAll(0, _totals);
      _estimates = Float64List(capacity)..setAll(0, _estimates);
      _states = Float64List(capacity)..setAll(0, _states);
    }
    final id = state.toDouble();
    var i = _size++;
    while (i > 0) {
      final parent = (i - 1) >> 1;
      if (!_less(total, estimate, id, parent)) break;
      _move(parent, i);
      i = parent;
    }
    _totals[i] = total;
    _estimates[i] = estimate;
    _states[i] = id;
  }

  bool _less(double total, double estimate, double state, int other) {
    final t = _totals[other];
    if (total != t) return total < t;
    final e = _estimates[other];
    if (estimate != e) return estimate < e;
    return state < _states[other];
  }

  void _move(int from, int to) {
    _totals[to] = _totals[from];
    _estimates[to] = _estimates[from];
    _states[to] = _states[from];
  }

  int remove() {
    final result = _states[0].toInt(), tail = --_size;
    if (tail == 0) return result;
    final total = _totals[tail], estimate = _estimates[tail];
    final state = _states[tail];
    var i = 0;
    while (i * 2 + 1 < tail) {
      var child = i * 2 + 1;
      if (child + 1 < tail &&
          _less(
            _totals[child + 1],
            _estimates[child + 1],
            _states[child + 1],
            child,
          )) {
        child++;
      }
      if (_less(total, estimate, state, child)) break;
      _move(child, i);
      i = child;
    }
    _totals[i] = total;
    _estimates[i] = estimate;
    _states[i] = state;
    return result;
  }
}

class _SearchBudget {
  int remaining;

  /// A search stopped at its limit. Otherwise a failed search visited every
  /// reachable point, which proves that no route exists: congestion is finite
  /// and lane coordinates only add points to the obstacle grid.
  bool exhausted = false;
  _SearchBudget(this.remaining);
}

/// Axis-sorted occupied segments make each grid-link cost a range query rather
/// than a scan of every path in the scene. Diagonal external paths retain exact
/// segment intersection handling instead of being treated as vertical lines.
class _CongestionIndex {
  final LanePenalties penalties;
  late final Float64List horizontal, vertical, diagonal;
  _CongestionIndex(Float64List segments, this.penalties) {
    final h = <int>[], v = <int>[], d = <int>[];
    for (var i = 0; i < segments.length; i += 4) {
      if (segments[i + 1] == segments[i + 3]) {
        h.add(i);
      } else if (segments[i] == segments[i + 2]) {
        v.add(i);
      } else {
        d.add(i);
      }
    }
    Float64List pack(List<int> order, int axis) {
      if (axis >= 0) {
        order.sort((a, b) {
          final c = segments[a + axis].compareTo(segments[b + axis]);
          return c == 0 ? a - b : c;
        });
      }
      final result = Float64List(order.length * 4);
      for (var i = 0; i < order.length; i++) {
        result.setRange(i * 4, i * 4 + 4, segments, order[i]);
      }
      return result;
    }

    horizontal = pack(h, 1);
    vertical = pack(v, 0);
    diagonal = pack(d, -1);
  }

  static int _lowerBound(Float64List values, int axis, double lo) {
    var left = 0, right = values.length >> 2;
    while (left < right) {
      final middle = (left + right) >> 1;
      if (values[middle * 4 + axis] < lo) {
        left = middle + 1;
      } else {
        right = middle;
      }
    }
    return left * 4;
  }

  double cost(
    bool isHorizontal,
    double lo,
    double hi,
    double axis,
    Offset start,
    Offset end,
  ) {
    var result = 0.0;
    double at(Float64List values, int i) => penalties.segment(
      isHorizontal,
      lo,
      hi,
      axis,
      values[i],
      values[i + 1],
      values[i + 2],
      values[i + 3],
      start,
      end,
    );
    final parallel = isHorizontal ? horizontal : vertical;
    final across = isHorizontal ? 1 : 0;
    final reach = axis + penalties.separation;
    for (
      var i = _lowerBound(parallel, across, axis - penalties.separation);
      i < parallel.length && parallel[i + across] <= reach;
      i += 4
    ) {
      result += at(parallel, i);
    }
    final perpendicular = isHorizontal ? vertical : horizontal;
    final along = isHorizontal ? 0 : 1;
    for (
      var i = _lowerBound(perpendicular, along, lo);
      i < perpendicular.length && perpendicular[i + along] < hi;
      i += 4
    ) {
      result += at(perpendicular, i);
    }
    for (var i = 0; i < diagonal.length; i += 4) {
      result += at(diagonal, i);
    }
    return result;
  }
}
