import 'package:flutter/painting.dart';
import 'dart:ui' as ui;
import 'dart:math' as math;
import '../geometry/route_geometry.dart';
import 'edge_endings.dart';
import 'edge_style.dart';

/// Small epsilon value for collinearity checks.
const double collinearityEpsilon = 0.0001;

/// Draws precomputed paths, rounded corners, dash patterns and line endings.
class EdgePathRenderer {
  Object? get geometryKey => null;

  /// Resolved appearance of the edge.
  final EdgeStyle style;

  /// Corner radius for curved edges
  final double cornerRadius;
  final List<Rect> obstacles;

  EdgePathRenderer({
    this.style = const EdgeStyle(),
    this.cornerRadius = 0,
    this.obstacles = const [],
  }) {
    if (!cornerRadius.isFinite || cornerRadius < 0) {
      throw ArgumentError.value(cornerRadius, 'cornerRadius');
    }
  }

  /// Draws the edge along [points], including dashes and the symbols at its
  /// ends.
  void draw(Canvas canvas, List<Offset> points) {
    if (points.length < 2) return;
    final paint = style.toPaint(), size = style.symbolSize;
    final start = style.startEnding, end = style.endEnding;
    final path = _shortened(
      buildPath(points),
      start.inset(size),
      end.inset(size),
    );
    final dash = style.dash ?? const <double>[];
    if (dash.isEmpty) {
      canvas.drawPath(path, paint);
    } else {
      for (final metric in path.computeMetrics()) {
        drawDashedMetric(canvas, metric, dash, paint);
      }
    }
    start.paintAt(canvas, points.first, points.first - points[1], size, paint);
    end.paintAt(
      canvas,
      points.last,
      points.last - points[points.length - 2],
      size,
      paint,
    );
  }

  static Path _shortened(Path path, double start, double end) {
    if (start == 0 && end == 0) return path;
    final metrics = path.computeMetrics().toList(), result = Path();
    for (final (i, metric) in metrics.indexed) {
      final from = i == 0 ? start : 0.0;
      final to = metric.length - (i == metrics.length - 1 ? end : 0);
      if (from < to) result.addPath(metric.extractPath(from, to), Offset.zero);
    }
    return result;
  }

  /// Draw a solid path with rounded corners
  Path buildPath(List<Offset> points) {
    final Path path = Path();
    if (points.isEmpty) return path;
    path.moveTo(points.first.dx, points.first.dy);

    for (int i = 0; i < points.length - 2; i++) {
      Offset current = points[i];
      Offset next = points[i + 1];
      Offset afterNext = points[i + 2];

      bool isTurn = !_isCollinear(current, next, afterNext);

      if (isTurn && cornerRadius > 0) {
        // Calculate direction vectors
        Offset dir1 = next - current;
        Offset dir2 = afterNext - next;

        // Get vector lengths
        double len1 = dir1.distance;
        double len2 = dir2.distance;

        if (len1 > 0 && len2 > 0) {
          // Normalize vectors
          dir1 = Offset(dir1.dx / len1, dir1.dy / len1);
          dir2 = Offset(dir2.dx / len2, dir2.dy / len2);

          // Calculate curve radius (limited by segment lengths)
          final angle = math.acos(
            (dir1.dx * dir2.dx + dir1.dy * dir2.dy).clamp(-1.0, 1.0),
          );
          final tangent = math.tan(angle / 2);
          if (!tangent.isFinite || tangent < 1e-9) {
            path.lineTo(next.dx, next.dy);
            continue;
          }
          var trim = math.min(cornerRadius * tangent, math.min(len1, len2) / 2);
          var beforeCorner = next - dir1 * trim,
              afterCorner = next + dir2 * trim;
          var safe = cornerAvoidsRectangles(
            beforeCorner,
            next,
            afterCorner,
            obstacles,
          );
          for (var attempt = 0; attempt < 8 && !safe; attempt++) {
            trim /= 2;
            beforeCorner = next - dir1 * trim;
            afterCorner = next + dir2 * trim;
            safe = cornerAvoidsRectangles(
              beforeCorner,
              next,
              afterCorner,
              obstacles,
            );
          }
          if (!safe) {
            path.lineTo(next.dx, next.dy);
            continue;
          }
          final radius = trim / tangent;

          // Draw line to before corner point
          path.lineTo(beforeCorner.dx, beforeCorner.dy);

          // Draw arc around corner
          bool isClockwise = _isClockwise(current, next, afterNext);
          path.arcToPoint(
            afterCorner,
            radius: Radius.circular(radius),
            clockwise: isClockwise,
          );
        } else {
          path.lineTo(next.dx, next.dy);
        }
      } else {
        path.lineTo(next.dx, next.dy);
      }
    } // Draw final segment
    if (points.length >= 2) {
      path.lineTo(points.last.dx, points.last.dy);
    }

    return path;
  }

  static void drawDashedMetric(
    Canvas canvas,
    ui.PathMetric metric,
    List<double> pattern,
    Paint paint, {
    double phase = 0,
  }) {
    if (pattern.isEmpty ||
        pattern.length.isOdd ||
        pattern.any((v) => !v.isFinite || v <= 0) ||
        !phase.isFinite) {
      throw ArgumentError(
        'Dash patterns require positive finite dash/gap pairs',
      );
    }
    final cycle = pattern.fold(0.0, (a, b) => a + b);
    if (!cycle.isFinite) throw ArgumentError('Dash cycle overflow');
    // Prevent subpixel patterns from producing unbounded paint work.
    final scale = math.max(
      1.0,
      metric.length * pattern.length / (cycle * 20000),
    );
    var position = -(phase % 1) * cycle * scale, index = 0;
    while (position < metric.length) {
      final next = position + pattern[index] * scale;
      if (index.isEven && next > 0) {
        canvas.drawPath(
          metric.extractPath(
            math.max(0, position),
            math.min(metric.length, next),
          ),
          paint,
        );
      }
      position = next;
      index = (index + 1) % pattern.length;
    }
  }

  /// Check if three points are collinear (form a straight line)
  bool _isCollinear(Offset p1, Offset p2, Offset p3) {
    // Use cross product to check collinearity
    final double crossProduct =
        (p2.dx - p1.dx) * (p3.dy - p2.dy) - (p2.dy - p1.dy) * (p3.dx - p2.dx);

    return crossProduct.abs() < collinearityEpsilon;
  }

  /// Determine if the turn is clockwise
  bool _isClockwise(Offset p1, Offset p2, Offset p3) {
    double crossProduct =
        (p2.dx - p1.dx) * (p3.dy - p2.dy) - (p2.dy - p1.dy) * (p3.dx - p2.dx);
    return crossProduct > 0;
  }
}
