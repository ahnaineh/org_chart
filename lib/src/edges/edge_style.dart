import 'package:flutter/foundation.dart';
import 'package:flutter/painting.dart';

/// Shape drawn where an edge reaches its target.
enum EdgeEnding { none, arrow, circle }

/// How an edge is drawn. Unset values fall back to the diagram's edge style,
/// and from there to the ambient theme.
@immutable
class EdgeStyle {
  final Color? color;
  final double? width;
  final double? opacity;

  /// Alternating dash and gap lengths; an empty list draws a solid line.
  final List<double>? dash;
  final EdgeEnding? ending;
  final StrokeCap? cap;

  /// Hidden edges are not drawn or labelled, but keep their route.
  final bool hidden;

  const EdgeStyle({
    this.color,
    this.width,
    this.opacity,
    this.dash,
    this.ending,
    this.cap,
    this.hidden = false,
  });

  bool get isVisible => !hidden && (opacity ?? 1) > 0;

  /// This style with every value set in [other] replaced.
  EdgeStyle merge(EdgeStyle? other) => other == null
      ? this
      : EdgeStyle(
          color: other.color ?? color,
          width: other.width ?? width,
          opacity: other.opacity ?? opacity,
          dash: other.dash ?? dash,
          ending: other.ending ?? ending,
          cap: other.cap ?? cap,
          hidden: other.hidden || hidden,
        );

  double get strokeWidth => width ?? 1;

  Paint toPaint() {
    final base = color ?? const Color(0xff000000);
    return Paint()
      ..color = base.withValues(alpha: base.a * (opacity ?? 1).clamp(0.0, 1.0))
      ..strokeWidth = strokeWidth
      ..style = PaintingStyle.stroke
      ..strokeCap = cap ?? StrokeCap.round;
  }

  @override
  bool operator ==(Object other) =>
      other is EdgeStyle &&
      other.color == color &&
      other.width == width &&
      other.opacity == opacity &&
      listEquals(other.dash, dash) &&
      other.ending == ending &&
      other.cap == cap &&
      other.hidden == hidden;

  @override
  int get hashCode => Object.hash(
    color,
    width,
    opacity,
    dash == null ? null : Object.hashAll(dash!),
    ending,
    cap,
    hidden,
  );
}
