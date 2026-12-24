import 'dart:math' as math;
import '../geometry/geometry.dart';

/// Tests complete segments (including diagonal segments) against open interiors.
/// Touching a node boundary is allowed; non-finite geometry is never safe.
bool pathAvoidsRectangles(List<Offset> points, Iterable<Rect> rectangles) {
  if (points.any((p) => !p.dx.isFinite || !p.dy.isFinite)) return false;
  for (var i = 1; i < points.length; i++) {
    final a = points[i - 1], b = points[i];
    if (a == b) continue;
    final left = math.min(a.dx, b.dx), right = math.max(a.dx, b.dx);
    final top = math.min(a.dy, b.dy), bottom = math.max(a.dy, b.dy);
    for (final rect in rectangles) {
      if (rect.right <= left ||
          rect.left >= right ||
          rect.bottom <= top ||
          rect.top >= bottom ||
          rect.isEmpty) {
        continue;
      }
      var lo = 0.0, hi = 1.0;
      bool intersects(double start, double delta, double min, double max) {
        if (delta == 0) return start > min && start < max;
        final first = (min - start) / delta, last = (max - start) / delta;
        lo = math.max(lo, math.min(first, last));
        hi = math.min(hi, math.max(first, last));
        return lo < hi;
      }

      if (intersects(a.dx, b.dx - a.dx, rect.left, rect.right) &&
          intersects(a.dy, b.dy - a.dy, rect.top, rect.bottom) &&
          lo < hi) {
        return false;
      }
    }
  }
  return true;
}

/// A curve bounded by this control triangle cannot enter a rectangular obstacle
/// if neither its perimeter nor a contained obstacle intersects the triangle.
bool cornerAvoidsRectangles(
  Offset a,
  Offset b,
  Offset c,
  Iterable<Rect> obstacles,
) {
  if ([a, b, c].any((p) => !p.isFinite)) return false;
  final bounds = Rect.fromPoints(a, b).expandToInclude(Rect.fromPoints(c, c));
  double cross(Offset p, Offset q) => p.dx * q.dy - p.dy * q.dx;
  for (final rect in obstacles) {
    if (rect.isEmpty || !bounds.overlaps(rect)) continue;
    if (!pathAvoidsRectangles([a, b, c, a], [rect])) return false;
    final p = rect.center;
    final signs = [
      cross(b - a, p - a),
      cross(c - b, p - b),
      cross(a - c, p - c),
    ];
    if (signs.every((v) => v > 0) || signs.every((v) => v < 0)) return false;
  }
  return true;
}
