import 'package:flutter/painting.dart';

/// A line as it is drawn, and the edges that share it.
typedef PhysicalPath = ({List<Offset> points, Set<String> owners});

/// Exact segment intersection with a closed rectangle, including diagonals.
bool pathIntersectsRect(List<Offset> path, Rect rect) {
  for (var i = 1; i < path.length; i++) {
    final a = path[i - 1], d = path[i] - a;
    var lo = 0.0, hi = 1.0;
    bool clip(double p, double q) {
      if (p == 0) return q >= 0;
      final t = q / p;
      if (p < 0) {
        if (t > hi) return false;
        if (t > lo) lo = t;
      } else {
        if (t < lo) return false;
        if (t < hi) hi = t;
      }
      return true;
    }

    if (clip(-d.dx, a.dx - rect.left) &&
        clip(d.dx, rect.right - a.dx) &&
        clip(-d.dy, a.dy - rect.top) &&
        clip(d.dy, rect.bottom - a.dy) &&
        hi >= lo) {
      return true;
    }
  }
  return false;
}
