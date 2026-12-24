import 'dart:collection';
import 'dart:math' as math;
import 'dart:typed_data';
import '../geometry/geometry.dart';
import 'route_quality.dart';

/// Append-only occupied routes with flat segment storage.
///
/// Scene routing asks about the same lanes for every edge. Keeping coordinates
/// in typed arrays, and layering additions over a shared base, avoids copying
/// and re-sorting the whole scene for each search. It remains an ordinary list
/// of paths for custom routers and worker encoding.
class LaneList extends ListBase<List<Offset>> {
  final LaneList? _base;
  final int _baseLength, _baseCount, _baseSegments;
  final List<List<Offset>> _paths = [];
  final List<ScoredPath> _scored = [];
  Float64List _data = Float64List(32);
  int _count = 0, _segments = 0;

  LaneList([Iterable<List<Offset>> paths = const []])
    : _base = null,
      _baseLength = 0,
      _baseCount = 0,
      _baseSegments = 0 {
    addAll(paths);
  }

  /// Layers new lanes over [base] without copying it. Lanes appended to [base]
  /// afterwards are not visible through this layer.
  LaneList.over(LaneList base)
    : _base = base,
      _baseLength = base.length,
      _baseCount = base._baseCount + base._count,
      _baseSegments = base.segmentCount;

  static LaneList of(List<List<Offset>> paths) =>
      paths is LaneList ? paths : LaneList(paths);

  /// Number of polyline segments, including degenerate ones.
  int get segmentCount => _baseSegments + _segments;

  @override
  int get length => _baseLength + _paths.length;
  @override
  set length(int value) => throw UnsupportedError('Lanes are append-only');
  @override
  List<Offset> operator [](int index) =>
      index < _baseLength ? _base![index] : _paths[index - _baseLength];
  @override
  void operator []=(int index, List<Offset> value) =>
      throw UnsupportedError('Lanes are append-only');

  @override
  void add(List<Offset> element) {
    _paths.add(element);
    _segments += math.max(0, element.length - 1);
    for (var i = 1; i < element.length; i++) {
      final a = element[i - 1], b = element[i];
      if (a == b) continue;
      if (_count * 4 == _data.length) {
        _data = Float64List(_data.length * 2)..setAll(0, _data);
      }
      final at = _count++ * 4;
      _data[at] = a.dx;
      _data[at + 1] = a.dy;
      _data[at + 2] = b.dx;
      _data[at + 3] = b.dy;
    }
  }

  @override
  void addAll(Iterable<List<Offset>> iterable) => iterable.forEach(add);

  /// Normalized path used for objective scoring, computed once per lane.
  ScoredPath scored(int index) {
    if (index < _baseLength) return _base!.scored(index);
    final own = index - _baseLength;
    while (_scored.length <= own) {
      _scored.add(ScoredPath(_paths[_scored.length]));
    }
    return _scored[own];
  }

  /// Visits (data, segment count) for this layer and every visible base layer.
  Iterable<(Float64List, int)> get _layers sync* {
    LaneList? layer = this;
    var limit = _baseCount + _count;
    while (layer != null) {
      yield (layer._data, limit - layer._baseCount);
      limit = layer._baseCount;
      layer = layer._base;
    }
  }

  /// Segments whose separation envelope overlaps [region], as x0,y0,x1,y1.
  Float64List segmentsNear(Rect? region, double separation) {
    var result = Float64List(64);
    var size = 0;
    final left = region == null
        ? double.negativeInfinity
        : region.left - separation;
    final top = region == null
        ? double.negativeInfinity
        : region.top - separation;
    final right = region == null ? double.infinity : region.right + separation;
    final bottom = region == null
        ? double.infinity
        : region.bottom + separation;
    for (final (data, count) in _layers) {
      for (var at = 0, end = count * 4; at < end; at += 4) {
        final ax = data[at], ay = data[at + 1];
        final bx = data[at + 2], by = data[at + 3];
        if ((ax <= left && bx <= left) ||
            (ax >= right && bx >= right) ||
            (ay <= top && by <= top) ||
            (ay >= bottom && by >= bottom)) {
          continue;
        }
        if (size == result.length) {
          result = Float64List(size * 2)..setAll(0, result);
        }
        result[size] = ax;
        result[size + 1] = ay;
        result[size + 2] = bx;
        result[size + 3] = by;
        size += 4;
      }
    }
    return Float64List.sublistView(result, 0, size);
  }

  /// Congestion of one axis-aligned segment against every lane.
  double cost(Offset a, Offset b, Offset start, Offset end, LanePenalties p) {
    final horizontal = a.dy == b.dy;
    final lo = horizontal ? math.min(a.dx, b.dx) : math.min(a.dy, b.dy);
    final hi = horizontal ? math.max(a.dx, b.dx) : math.max(a.dy, b.dy);
    final axis = horizontal ? a.dy : a.dx;
    var result = 0.0;
    for (final (data, count) in _layers) {
      for (var at = 0, stop = count * 4; at < stop; at += 4) {
        result += p.segment(
          horizontal,
          lo,
          hi,
          axis,
          data[at],
          data[at + 1],
          data[at + 2],
          data[at + 3],
          start,
          end,
        );
      }
    }
    return result;
  }
}

/// Shared exact congestion predicate for one link and one occupied segment.
class LanePenalties {
  final double separation, overlap, crossing, contact;
  const LanePenalties({
    required this.separation,
    required this.overlap,
    required this.crossing,
    required this.contact,
  });

  double segment(
    bool horizontal,
    double lo,
    double hi,
    double axis,
    double cx,
    double cy,
    double dx,
    double dy,
    Offset start,
    Offset end,
  ) {
    // Coordinates along (u) and across (v) the evaluated link.
    final cu = horizontal ? cx : cy, cv = horizontal ? cy : cx;
    final du = horizontal ? dx : dy, dv = horizontal ? dy : dx;
    if (cv == dv) {
      final distance = (axis - cv).abs();
      if (distance > separation) return 0;
      final shared =
          math.min(hi, math.max(cu, du)) - math.max(lo, math.min(cu, du));
      if (shared <= 0) return 0;
      return shared *
          overlap *
          (distance < 1e-7 ? 1 : (1 - distance / separation) * .25);
    }
    if (cu == du) {
      if (cu < lo || cu >= hi) return 0;
      final low = math.min(cv, dv), high = math.max(cv, dv);
      if (axis > low && axis < high) return crossing;
      if (axis < low || axis > high) return 0;
      final x = horizontal ? cu : axis, y = horizontal ? axis : cu;
      return (x == start.dx && y == start.dy) || (x == end.dx && y == end.dy)
          ? 0
          : contact;
    }
    final fraction = (axis - cv) / (dv - cv);
    if (fraction < 0 || fraction > 1) return 0;
    final c = Offset(cx, cy), point = c + (Offset(dx, dy) - c) * fraction;
    final at = horizontal ? point.dx : point.dy;
    if (at < lo || at >= hi) return 0;
    if (fraction > 0 && fraction < 1) return crossing;
    return point == start || point == end ? 0 : contact;
  }
}
