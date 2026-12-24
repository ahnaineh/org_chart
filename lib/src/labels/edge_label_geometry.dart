import 'dart:math' as math;
import 'dart:ui';

/// Prefer a segment belonging visibly to this connection, rather than an
/// overlapping approach shared with another connection. Used only by the
/// longest-segment anchor; explicit start/end anchors retain their meaning.
List<Offset> exclusiveLabelPath(
  List<Offset> path,
  Iterable<List<Offset>> others,
) {
  List<Offset>? best;
  var longest = 0.0;
  for (var i = 1; i < path.length; i++) {
    final a = path[i - 1], b = path[i], d = b - a;
    final length = d.distance;
    if (length == 0) continue;
    final unit = d / length;
    var intervals = <(double, double)>[(0, length)];
    double projection(Offset p) =>
        (p.dx - a.dx) * unit.dx + (p.dy - a.dy) * unit.dy;
    bool collinear(Offset p) =>
        ((p.dx - a.dx) * unit.dy - (p.dy - a.dy) * unit.dx).abs() < 1e-7;
    for (final other in others) {
      for (var j = 1; j < other.length; j++) {
        final c = other[j - 1], e = other[j];
        if (!collinear(c) || !collinear(e)) continue;
        final lo = math.min(projection(c), projection(e));
        final hi = math.max(projection(c), projection(e));
        final next = <(double, double)>[];
        for (final interval in intervals) {
          if (hi <= interval.$1 || lo >= interval.$2) {
            next.add(interval);
          } else {
            if (lo > interval.$1) next.add((interval.$1, lo));
            if (hi < interval.$2) next.add((hi, interval.$2));
          }
        }
        intervals = next;
      }
    }
    for (final interval in intervals) {
      final extent = interval.$2 - interval.$1;
      if (extent > 1e-7 && extent >= longest) {
        longest = extent;
        best = [a + unit * interval.$1, a + unit * interval.$2];
      }
    }
  }
  return best ?? path;
}
