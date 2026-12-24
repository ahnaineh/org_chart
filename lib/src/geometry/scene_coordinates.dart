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

  /// Whether every point maps to the same canvas position. Growing the canvas
  /// away from its origin does not move anything already drawn.
  bool projectsLike(SceneCoordinates other) =>
      direction == other.direction && canvasOrigin == other.canvasOrigin;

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
