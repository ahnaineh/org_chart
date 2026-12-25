import 'dart:math' as math;
import 'dart:typed_data';
import 'dart:ui';
import '../geometry/path_collision.dart';
import '../geometry/scene_index.dart';

/// Cartesian products of distance-ordered axes are monotone. Enumerate their
/// nearest points lazily instead of constructing and sorting thousands of pairs
/// before testing the first candidate. Equal distances pop most recent first.
class NearestCandidates {
  final List<(List<double>, List<double>)> _grids;
  final Offset _origin;
  final List<Uint8List> _visited;
  // Heap entries: squared distance, insertion order, and packed grid cell.
  final List<double> _distances = [];
  final List<int> _orders = [], _cells = [];
  int _sequence = 0;
  late Offset current;

  NearestCandidates(this._grids, this._origin)
    : _visited = [
        for (final grid in _grids) Uint8List(grid.$1.length * grid.$2.length),
      ] {
    for (var i = 0; i < _grids.length; i++) {
      _add(i, 0, 0);
    }
  }

  /// Area any candidate rectangle can cover.
  Rect bounds(Size extent, double padding) {
    var left = double.infinity, top = double.infinity;
    var right = double.negativeInfinity, bottom = double.negativeInfinity;
    for (final (xs, ys) in _grids) {
      for (final x in xs) {
        left = math.min(left, x);
        right = math.max(right, x);
      }
      for (final y in ys) {
        top = math.min(top, y);
        bottom = math.max(bottom, y);
      }
    }
    final dx = extent.width / 2 + padding + 1;
    final dy = extent.height / 2 + padding + 1;
    return Rect.fromLTRB(left - dx, top - dy, right + dx, bottom + dy);
  }

  bool _before(int a, int b) =>
      _distances[a] < _distances[b] ||
      (_distances[a] == _distances[b] && _orders[a] > _orders[b]);

  void _swap(int a, int b) {
    final distance = _distances[a], order = _orders[a], cell = _cells[a];
    _distances[a] = _distances[b];
    _orders[a] = _orders[b];
    _cells[a] = _cells[b];
    _distances[b] = distance;
    _orders[b] = order;
    _cells[b] = cell;
  }

  void _add(int grid, int x, int y) {
    final (xs, ys) = _grids[grid];
    if (x >= xs.length || y >= ys.length) return;
    final cell = y * xs.length + x;
    if (_visited[grid][cell] != 0) return;
    _visited[grid][cell] = 1;
    _distances.add((Offset(xs[x], ys[y]) - _origin).distanceSquared);
    _orders.add(_sequence++);
    _cells.add(cell * _grids.length + grid);
    var i = _cells.length - 1;
    while (i > 0) {
      final parent = (i - 1) >> 1;
      if (!_before(i, parent)) break;
      _swap(i, parent);
      i = parent;
    }
  }

  bool moveNext() {
    if (_cells.isEmpty) return false;
    final packed = _cells.first;
    _swap(0, _cells.length - 1);
    _distances.removeLast();
    _orders.removeLast();
    _cells.removeLast();
    for (var i = 0; ;) {
      var child = i * 2 + 1;
      if (child >= _cells.length) break;
      if (child + 1 < _cells.length && _before(child + 1, child)) child++;
      if (!_before(child, i)) break;
      _swap(i, child);
      i = child;
    }
    final grid = packed % _grids.length, cell = packed ~/ _grids.length;
    final (xs, ys) = _grids[grid];
    final x = cell % xs.length, y = cell ~/ xs.length;
    current = Offset(xs[x], ys[y]);
    _add(grid, x + 1, y);
    _add(grid, x, y + 1);
    return true;
  }
}

/// Flat snapshot of everything one label's candidates can collide with. Each
/// candidate is a short numeric scan instead of several tree queries.
class CandidateScene {
  final List<double> _bodies = [];

  /// Path bounds with their segment ranges, and segment coordinates.
  final List<double> _pathBounds = [], _segments = [];
  final List<int> _ends = [];

  CandidateScene(
    Rect area, {
    required List<Rect> nodeBounds,
    required SceneIndex<int> nodeIndex,
    required List<Rect> placedRects,
    required List<PhysicalPath> paths,
    required SceneIndex<int>? routeIndex,
    required String owner,
  }) {
    void body(Rect rect) => _bodies
      ..add(rect.left)
      ..add(rect.top)
      ..add(rect.right)
      ..add(rect.bottom);
    for (final i in nodeIndex.query(area)) {
      body(nodeBounds[i]);
    }
    for (final rect in placedRects) {
      if (rect.overlaps(area)) body(rect);
    }
    if (routeIndex == null) return;
    for (final i in routeIndex.query(area)) {
      final path = paths[i];
      if (path.owners.contains(owner)) continue;
      final bounds = SceneIndex.pathBounds(path.points);
      _pathBounds
        ..add(bounds.left)
        ..add(bounds.top)
        ..add(bounds.right)
        ..add(bounds.bottom);
      for (var p = 1; p < path.points.length; p++) {
        final a = path.points[p - 1], b = path.points[p];
        _segments
          ..add(a.dx)
          ..add(a.dy)
          ..add(b.dx)
          ..add(b.dy);
      }
      _ends.add(_segments.length);
    }
  }

  static bool _overlaps(
    List<double> rects,
    int at,
    double left,
    double top,
    double right,
    double bottom,
  ) =>
      rects[at] < right &&
      rects[at + 2] > left &&
      rects[at + 1] < bottom &&
      rects[at + 3] > top;

  int bodies(double left, double top, double right, double bottom, int limit) {
    var count = 0;
    for (var i = 0; i < _bodies.length; i += 4) {
      if (_overlaps(_bodies, i, left, top, right, bottom) && ++count == limit) {
        return count;
      }
    }
    return count;
  }

  int routes(double left, double top, double right, double bottom, int? limit) {
    var count = 0, from = 0;
    for (var i = 0; i < _ends.length; i++) {
      final end = _ends[i];
      if (_overlaps(_pathBounds, i * 4, left, top, right, bottom)) {
        for (var at = from; at < end; at += 4) {
          if (_segmentIntersects(at, left, top, right, bottom)) {
            if (++count == limit) return count;
            break;
          }
        }
      }
      from = end;
    }
    return count;
  }

  bool _segmentIntersects(
    int at,
    double left,
    double top,
    double right,
    double bottom,
  ) {
    final ax = _segments[at], ay = _segments[at + 1];
    final bx = _segments[at + 2], by = _segments[at + 3];
    if ((ax < left && bx < left) ||
        (ax > right && bx > right) ||
        (ay < top && by < top) ||
        (ay > bottom && by > bottom)) {
      return false;
    }
    // Axis-aligned segments within the rectangle's span always intersect it.
    if (ax == bx || ay == by) return true;
    return pathIntersectsRect([
      Offset(ax, ay),
      Offset(bx, by),
    ], Rect.fromLTRB(left, top, right, bottom));
  }
}
