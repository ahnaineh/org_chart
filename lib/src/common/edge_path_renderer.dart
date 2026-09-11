import 'package:flutter/material.dart';
import 'dart:ui' as ui;
import 'dart:math' as math;
import '../diagram/routing/route_geometry.dart';

/// Base abstract class for arrow/line styles in graphs
abstract class GraphArrowStyle {
  const GraphArrowStyle();
}

/// A graph arrow style that renders a solid arrow
class SolidGraphArrow extends GraphArrowStyle {
  const SolidGraphArrow();
}

/// A graph arrow style that renders a dashed arrow using a customizable dash pattern
class DashedGraphArrow extends GraphArrowStyle {
  /// The dash pattern defined as alternating lengths of dashes and gaps.
  final Iterable<double> pattern;
  const DashedGraphArrow({this.pattern = const [10, 5]});
}

/// Line ending types for edge connections
enum LineEndingType { arrow, circle, none }

// Constants for arrow and path styling
/// Default corner radius for curved edges
// const double DEFAULT_CORNER_RADIUS = 10.0;

/// Default arrow head length
const double defaultArrowHeadLength = 10.0;

/// Default arrow head angle (30 degrees in radians)
const double defaultArrowHeadAngle = math.pi / 6;

/// Small epsilon value for collinearity checks.
const double collinearityEpsilon = 0.0001;

/// Draws precomputed paths, rounded corners, dash patterns and line endings.
class EdgePathRenderer {
  Object? get geometryKey => null;

  /// The paint configuration for drawing lines
  final Paint linePaint;

  /// Corner radius for curved edges
  final double cornerRadius;
  final List<Rect> obstacles;

  /// Arrow/line style configuration
  final GraphArrowStyle arrowStyle;

  /// Line ending type configuration
  final LineEndingType lineEndingType;

  /// Constants for arrow head
  final double arrowHeadLength;
  final double arrowHeadAngle;

  EdgePathRenderer({
    required this.linePaint,
    required this.cornerRadius,
    required this.arrowStyle,
    this.obstacles = const [],
    this.lineEndingType = LineEndingType.arrow,
    this.arrowHeadLength = defaultArrowHeadLength,
    this.arrowHeadAngle = defaultArrowHeadAngle,
  }) {
    if (!cornerRadius.isFinite ||
        cornerRadius < 0 ||
        !arrowHeadLength.isFinite ||
        arrowHeadLength < 0 ||
        !arrowHeadAngle.isFinite ||
        arrowHeadAngle < 0 ||
        arrowHeadAngle > math.pi) {
      throw ArgumentError('Invalid edge rendering dimensions');
    }
  }

  /// Draw a connection from precomputed points, including line endings.
  void drawConnectionWithPoints(
    Canvas canvas,
    List<Offset> points, {
    Paint? paint,
  }) {
    if (points.length < 2) return;
    final Paint connectionPaint = paint ?? linePaint;

    drawPath(canvas, points, connectionPaint);

    if (lineEndingType == LineEndingType.none) {
      return;
    }

    final double angle = vectorAngle(points.last - points[points.length - 2]);
    switch (lineEndingType) {
      case LineEndingType.arrow:
        drawArrowHead(canvas, points.last, angle, connectionPaint);
        break;
      case LineEndingType.circle:
        drawCircleEnd(canvas, points.last, connectionPaint);
        break;
      case LineEndingType.none:
        break;
    }
  }

  /// Draw path with given points
  void drawPath(Canvas canvas, List<Offset> points, [Paint? paint]) {
    if (points.length < 2) return;

    // Use provided paint or default linePaint
    final Paint pathPaint = paint ?? linePaint;

    final path = buildPath(points);
    if (arrowStyle is DashedGraphArrow) {
      for (final metric in path.computeMetrics()) {
        drawDashedMetric(
          canvas,
          metric,
          (arrowStyle as DashedGraphArrow).pattern.toList(),
          pathPaint,
        );
      }
    } else {
      canvas.drawPath(path, pathPaint);
    }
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

  /// Draw an arrow head at the specified position
  void drawArrowHead(Canvas canvas, Offset tip, double angle, Paint paint) {
    // Precompute trig values for better performance
    final double cosAngleMinus = math.cos(angle - arrowHeadAngle);
    final double sinAngleMinus = math.sin(angle - arrowHeadAngle);
    final double cosAnglePlus = math.cos(angle + arrowHeadAngle);
    final double sinAnglePlus = math.sin(angle + arrowHeadAngle);

    final Offset p1 =
        tip -
        Offset(
          arrowHeadLength * cosAngleMinus,
          arrowHeadLength * sinAngleMinus,
        );

    final Offset p2 =
        tip -
        Offset(arrowHeadLength * cosAnglePlus, arrowHeadLength * sinAnglePlus);

    // Draw both arrow head lines at once using a path for better performance
    final Path arrowPath = Path()
      ..moveTo(tip.dx, tip.dy)
      ..lineTo(p1.dx, p1.dy)
      ..moveTo(tip.dx, tip.dy)
      ..lineTo(p2.dx, p2.dy);

    canvas.drawPath(arrowPath, paint);
  }

  /// Draw a circle at the end of the line
  void drawCircleEnd(Canvas canvas, Offset center, Paint paint) {
    // Draw filled circle
    canvas.drawCircle(center, arrowHeadLength / 2, paint);

    // Draw circle outline for better visibility
    final Paint outlinePaint = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = paint.strokeWidth
      ..color = paint.color;
    canvas.drawCircle(center, arrowHeadLength / 2, outlinePaint);
  }

  /// Calculate the angle of a vector
  double vectorAngle(Offset vector) => math.atan2(vector.dy, vector.dx);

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
