import 'package:flutter/painting.dart';

/// Converts persistent logical document coordinates to a finite paint canvas.
/// The canvas is then positioned in scene coordinates independently of its size.
class SceneCoordinates {
  final Rect bounds;
  final TextDirection direction;
  const SceneCoordinates(this.bounds, this.direction);

  Offset get canvasOrigin => direction == TextDirection.rtl
      ? Offset(-bounds.right, bounds.top)
      : bounds.topLeft;

  /// Lets [canvas] draw in document coordinates.
  void applyTo(Canvas canvas) {
    if (direction == TextDirection.rtl) {
      canvas
        ..translate(bounds.right, -bounds.top)
        ..scale(-1, 1);
    } else {
      canvas.translate(-bounds.left, -bounds.top);
    }
  }

  Offset toCanvas(Offset point) => direction == TextDirection.rtl
      ? Offset(bounds.right - point.dx, point.dy - bounds.top)
      : point - bounds.topLeft;

  Offset toDocument(Offset point) => direction == TextDirection.rtl
      ? Offset(bounds.right - point.dx, point.dy + bounds.top)
      : point + bounds.topLeft;

  Rect rectToCanvas(Rect rect) => direction == TextDirection.rtl
      ? Rect.fromLTWH(
          bounds.right - rect.right,
          rect.top - bounds.top,
          rect.width,
          rect.height,
        )
      : rect.shift(-bounds.topLeft);

  Rect rectToDocument(Rect rect) => direction == TextDirection.rtl
      ? Rect.fromLTWH(
          bounds.right - rect.right,
          rect.top + bounds.top,
          rect.width,
          rect.height,
        )
      : rect.shift(bounds.topLeft);
}
