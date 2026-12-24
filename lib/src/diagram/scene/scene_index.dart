import 'dart:math' as math;
import 'dart:typed_data';
import '../geometry/geometry.dart';

/// Immutable packed bounding-volume tree. Query cost follows intersecting
/// branches, including routes crossing a viewport whose endpoints are both
/// outside it. Results keep insertion order, so scene layers stay stable.
class SceneIndex<T> {
  static const _fanout = 8;
  final List<T> _keys;
  final Int32List _order;

  /// Entry bounds in packed order, followed by one bounds array per level.
  final List<Float64List> _levels;
  SceneIndex._(this._keys, this._order, this._levels);

  factory SceneIndex(Map<T, Rect> bounds) {
    final count = bounds.length;
    if (count == 0) return SceneIndex._(const [], Int32List(0), const []);
    final rects = bounds.values.toList(growable: false);
    // Sort-tile-recursive packing: one sort by x, then by y in vertical slices.
    final x = Float64List(count), y = Float64List(count);
    for (var i = 0; i < count; i++) {
      x[i] = rects[i].left + rects[i].right;
      y[i] = rects[i].top + rects[i].bottom;
    }
    final order = Int32List(count);
    for (var i = 0; i < count; i++) {
      order[i] = i;
    }
    if (count > _fanout) {
      order.sort((a, b) => x[a].compareTo(x[b]));
      final slices = math.sqrt(count / _fanout).ceil();
      final size = (count / slices / _fanout).ceil() * _fanout;
      for (var from = 0; from < count; from += size) {
        Int32List.sublistView(
          order,
          from,
          math.min(count, from + size),
        ).sort((a, b) => y[a].compareTo(y[b]));
      }
    }
    var level = Float64List(count * 4);
    for (var i = 0; i < count; i++) {
      final rect = rects[order[i]];
      level[i * 4] = rect.left;
      level[i * 4 + 1] = rect.top;
      level[i * 4 + 2] = rect.right;
      level[i * 4 + 3] = rect.bottom;
    }
    final levels = [level];
    var size = count;
    while (size > 1) {
      final parents = (size / _fanout).ceil();
      final next = Float64List(parents * 4);
      for (var p = 0; p < parents; p++) {
        var left = double.infinity, top = double.infinity;
        var right = double.negativeInfinity, bottom = double.negativeInfinity;
        final end = math.min(size, (p + 1) * _fanout);
        for (var i = p * _fanout; i < end; i++) {
          left = math.min(left, level[i * 4]);
          top = math.min(top, level[i * 4 + 1]);
          right = math.max(right, level[i * 4 + 2]);
          bottom = math.max(bottom, level[i * 4 + 3]);
        }
        next[p * 4] = left;
        next[p * 4 + 1] = top;
        next[p * 4 + 2] = right;
        next[p * 4 + 3] = bottom;
      }
      levels.add(level = next);
      size = parents;
    }
    return SceneIndex._(bounds.keys.toList(growable: false), order, levels);
  }

  List<T> query(Rect viewport) {
    if (_levels.isEmpty) return const [];
    final found = <int>[];
    _collect(
      _levels.length - 1,
      0,
      viewport.left,
      viewport.top,
      viewport.right,
      viewport.bottom,
      found,
    );
    if (found.length > 1) found.sort();
    return [for (final i in found) _keys[i]];
  }

  void _collect(
    int level,
    int index,
    double left,
    double top,
    double right,
    double bottom,
    List<int> found,
  ) {
    final bounds = _levels[level], at = index * 4;
    if (bounds[at + 2] <= left ||
        right <= bounds[at] ||
        bounds[at + 3] <= top ||
        bottom <= bounds[at + 1]) {
      return;
    }
    if (level == 0) {
      found.add(_order[index]);
      return;
    }
    final end = math.min(_levels[level - 1].length ~/ 4, (index + 1) * _fanout);
    for (var i = index * _fanout; i < end; i++) {
      _collect(level - 1, i, left, top, right, bottom, found);
    }
  }

  static Rect pathBounds(List<Offset> points, {double padding = 1}) {
    if (points.isEmpty) return Rect.zero;
    var left = points.first.dx, right = left;
    var top = points.first.dy, bottom = top;
    for (var i = 1; i < points.length; i++) {
      final p = points[i];
      left = math.min(left, p.dx);
      right = math.max(right, p.dx);
      top = math.min(top, p.dy);
      bottom = math.max(bottom, p.dy);
    }
    return Rect.fromLTRB(
      left - padding,
      top - padding,
      right + padding,
      bottom + padding,
    );
  }
}
