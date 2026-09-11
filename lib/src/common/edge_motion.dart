import 'dart:math' as math;
import 'dart:ui';
import 'package:flutter/foundation.dart';
import 'edge_path_renderer.dart';

enum EdgeMotionKind { dashes, particles, pulse, highlight }

class EdgeMotion {
  final EdgeMotionKind kind;
  final Duration period;
  final Color color;
  final double width, particleRadius;
  final int particleCount;
  final List<double> dashPattern;
  const EdgeMotion({
    this.kind = EdgeMotionKind.particles,
    this.period = const Duration(seconds: 2),
    this.color = const Color(0xff00796b),
    this.width = 2,
    this.particleRadius = 3,
    this.particleCount = 3,
    this.dashPattern = const [8, 8],
  });
}

/// Presentation-only animation. Cached path metrics are reused across ticks;
/// changing the animation clock never invalidates layout or routing.
class EdgeMotionRenderer {
  final Map<
    String,
    ({
      List<Offset> points,
      double radius,
      Object? geometryKey,
      List<Rect> obstacles,
      List<PathMetric> metrics,
    })
  >
  _cache = {};
  void retain(Set<String> ids) =>
      _cache.removeWhere((id, _) => !ids.contains(id));
  List<PathMetric> metrics(
    String id,
    List<Offset> points,
    double radius,
    EdgePathRenderer renderer,
  ) {
    final cached = _cache[id];
    if (cached != null &&
        cached.radius == radius &&
        identical(cached.geometryKey, renderer.geometryKey) &&
        listEquals(cached.obstacles, renderer.obstacles) &&
        listEquals(cached.points, points)) {
      return cached.metrics;
    }
    final value = renderer.buildPath(points).computeMetrics().toList();
    _cache[id] = (
      points: List.of(points),
      radius: radius,
      geometryKey: renderer.geometryKey,
      obstacles: renderer.obstacles,
      metrics: value,
    );
    return value;
  }

  void paint(
    Canvas canvas,
    String id,
    List<Offset> points,
    EdgePathRenderer renderer,
    EdgeMotion motion,
    double seconds, {
    double opacity = 1,
  }) {
    if (!seconds.isFinite ||
        !opacity.isFinite ||
        opacity < 0 ||
        opacity > 1 ||
        motion.period.inMicroseconds <= 0 ||
        !motion.width.isFinite ||
        motion.width <= 0 ||
        !motion.particleRadius.isFinite ||
        motion.particleRadius <= 0 ||
        motion.particleCount < 1 ||
        motion.particleCount > 256) {
      throw ArgumentError('Invalid edge animation parameters');
    }
    final paths = metrics(id, points, renderer.cornerRadius, renderer);
    final phase = (seconds / (motion.period.inMicroseconds / 1000000)) % 1;
    final paint = Paint()
      ..color = motion.color.withValues(alpha: motion.color.a * opacity)
      ..strokeWidth = motion.width
      ..style = PaintingStyle.stroke;
    if (motion.kind == EdgeMotionKind.particles) {
      paint.style = PaintingStyle.fill;
      final total = paths.fold<double>(0, (sum, p) => sum + p.length);
      if (total == 0) return;
      for (var i = 0; i < motion.particleCount; i++) {
        var distance = ((phase + i / motion.particleCount) % 1) * total;
        for (final path in paths) {
          if (distance <= path.length) {
            final tangent = path.getTangentForOffset(distance);
            if (tangent != null) {
              canvas.drawCircle(tangent.position, motion.particleRadius, paint);
            }
            break;
          }
          distance -= path.length;
        }
      }
      return;
    }
    for (final path in paths) {
      if (path.length == 0) continue;
      switch (motion.kind) {
        case EdgeMotionKind.particles:
          break; // Handled across the complete physical path above.
        case EdgeMotionKind.dashes:
          EdgePathRenderer.drawDashedMetric(
            canvas,
            path,
            motion.dashPattern,
            paint,
            phase: phase,
          );
        case EdgeMotionKind.pulse:
          paint.color = motion.color.withValues(
            alpha:
                motion.color.a *
                opacity *
                (.25 + .75 * (.5 - .5 * math.cos(phase * math.pi * 2))),
          );
          canvas.drawPath(path.extractPath(0, path.length), paint);
        case EdgeMotionKind.highlight:
          canvas.drawPath(path.extractPath(0, path.length), paint);
      }
    }
  }
}
