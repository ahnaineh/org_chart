import 'dart:math' as math;
import '../../geometry/geometry.dart';

/// Deterministic Barnes-Hut tree. Coincident points remain in a bounded-depth
/// leaf; a cell containing the query is never approximated (no self force).
class ForceTree {
  final _Cell? _root;
  int interactions = 0;
  ForceTree(Map<String, Offset> positions)
    : _root = positions.isEmpty
          ? null
          : _Cell.build(positions.entries.toList(), 0);

  Offset repulsion(String id, Offset point, double strength, double theta) {
    var result = Offset.zero;
    final pending = <_Cell>[if (_root != null) _root];
    while (pending.isNotEmpty) {
      final cell = pending.removeLast();
      if (cell.points != null) {
        for (final entry in cell.points!) {
          if (entry.key == id) continue;
          var delta = point - entry.value;
          if (delta.distanceSquared < 1e-6) {
            delta = Offset(id.compareTo(entry.key) < 0 ? -.001 : .001, 0);
          }
          result += delta * (strength / delta.distanceSquared);
          interactions++;
        }
      } else {
        final delta = point - cell.center;
        final distance = delta.distanceSquared;
        final inside =
            point.dx >= cell.bounds.left &&
            point.dx <= cell.bounds.right &&
            point.dy >= cell.bounds.top &&
            point.dy <= cell.bounds.bottom;
        if (!inside && cell.width * cell.width < theta * theta * distance) {
          result += delta * (strength * cell.count / distance);
          interactions++;
        } else {
          pending.addAll(cell.children!);
        }
      }
    }
    return result;
  }
}

class _Cell {
  final Rect bounds;
  final Offset center;
  final int count;
  final List<MapEntry<String, Offset>>? points;
  final List<_Cell>? children;
  double get width => math.max(bounds.width, bounds.height);
  _Cell(this.bounds, this.center, this.count, this.points, this.children);
  static _Cell build(List<MapEntry<String, Offset>> points, int depth) {
    var bounds = Rect.fromPoints(points.first.value, points.first.value);
    var sum = Offset.zero;
    for (final p in points) {
      bounds = bounds.expandToInclude(Rect.fromPoints(p.value, p.value));
      sum += p.value;
    }
    final center = sum / points.length.toDouble();
    if (points.length <= 8 ||
        depth >= 40 ||
        math.max(bounds.width, bounds.height) < 1e-6) {
      return _Cell(bounds, center, points.length, points, null);
    }
    final mid = bounds.center;
    final buckets = List.generate(4, (_) => <MapEntry<String, Offset>>[]);
    for (final p in points) {
      buckets[(p.value.dx >= mid.dx ? 1 : 0) + (p.value.dy >= mid.dy ? 2 : 0)]
          .add(p);
    }
    return _Cell(bounds, center, points.length, null, [
      for (final b in buckets)
        if (b.isNotEmpty) build(b, depth + 1),
    ]);
  }
}

/// Broad-phase packing index. Oversized rectangles take a fallback list rather
/// than allocating an unbounded number of hash cells.
class PackingIndex {
  final double cellSize;
  final Map<(int, int), List<Rect>> _cells = {};
  final List<Rect> _large = [], _all = [];
  PackingIndex(this.cellSize);
  Iterable<(int, int)> _keys(Rect r) sync* {
    for (
      var x = (r.left / cellSize).floor();
      x <= (r.right / cellSize).floor();
      x++
    ) {
      for (
        var y = (r.top / cellSize).floor();
        y <= (r.bottom / cellSize).floor();
        y++
      ) {
        yield (x, y);
      }
    }
  }

  bool _oversized(Rect r) =>
      (r.width / cellSize + 2) * (r.height / cellSize + 2) > 64;
  bool overlaps(Rect r) {
    if (_oversized(r)) return _all.any(r.overlaps);
    return _large.any(r.overlaps) ||
        _keys(r).any((key) => (_cells[key] ?? const <Rect>[]).any(r.overlaps));
  }

  void add(Rect r) {
    _all.add(r);
    if (_oversized(r)) {
      _large.add(r);
      return;
    }
    for (final key in _keys(r)) {
      (_cells[key] ??= []).add(r);
    }
  }
}
