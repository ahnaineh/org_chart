import 'package:flutter/painting.dart';
import 'edge_style.dart';

/// The symbols of [EdgeEnding], as they lie along an edge.
extension EdgeEndingSymbol on EdgeEnding {
  /// How much of the edge the symbol covers, for an [EdgeStyle.endingSize] of
  /// one.
  double get length => switch (this) {
    EdgeEnding.none => 0,
    EdgeEnding.arrow || EdgeEnding.triangle || EdgeEnding.hollowTriangle => .9,
    EdgeEnding.diamond || EdgeEnding.hollowDiamond => 1.6,
    EdgeEnding.circle || EdgeEnding.hollowCircle => 1,
    EdgeEnding.bar => .7,
    EdgeEnding.many => 1,
    EdgeEnding.oneOrMany => 1.4,
    EdgeEnding.zeroOrOne => 1.7,
    EdgeEnding.zeroOrMany => 2,
  };

  /// How far before its tip the edge stops, so that it does not show through.
  double get inset => switch (this) {
    EdgeEnding.none ||
    EdgeEnding.arrow ||
    EdgeEnding.bar ||
    EdgeEnding.many ||
    EdgeEnding.oneOrMany => 0,
    // The symbol draws the line within itself.
    _ => length,
  };

  /// Draws the symbol of an edge that arrives at [tip] in [direction].
  void paint(
    Canvas canvas,
    Offset tip,
    Offset direction,
    double size,
    Paint stroke,
  ) {
    if (this == EdgeEnding.none || direction == Offset.zero) return;
    final along = direction / direction.distance;
    final across = Offset(-along.dy, along.dx);

    /// The point [back] from the tip and [aside] from the edge.
    Offset at(double back, [double aside = 0]) =>
        tip - along * (back * size) + across * (aside * size);
    void line(Offset a, Offset b) => canvas.drawLine(a, b, stroke);
    void shape(List<Offset> points, {required bool filled}) {
      final path = Path()..addPolygon(points, true);
      if (filled) canvas.drawPath(path, _filled(stroke));
      canvas.drawPath(path, stroke);
    }

    void bar(double back) => line(at(back, -.5), at(back, .5));
    void ring(double back, double radius, {bool filled = false}) => canvas
        .drawCircle(at(back), radius * size, filled ? _filled(stroke) : stroke);
    void crowsFoot() {
      for (final side in const [-.5, .5]) {
        line(at(1), at(0, side));
      }
    }

    switch (this) {
      case EdgeEnding.none:
        break;
      case EdgeEnding.arrow:
        canvas.drawPath(
          Path()..addPolygon([at(length, -.5), tip, at(length, .5)], false),
          stroke,
        );
      case EdgeEnding.triangle || EdgeEnding.hollowTriangle:
        shape([
          tip,
          at(length, -.45),
          at(length, .45),
        ], filled: this == EdgeEnding.triangle);
      case EdgeEnding.diamond || EdgeEnding.hollowDiamond:
        shape([
          tip,
          at(length / 2, -.45),
          at(length),
          at(length / 2, .45),
        ], filled: this == EdgeEnding.diamond);
      case EdgeEnding.circle || EdgeEnding.hollowCircle:
        ring(.5, .5, filled: this == EdgeEnding.circle);
      case EdgeEnding.bar:
        bar(length);
      case EdgeEnding.many:
        crowsFoot();
      case EdgeEnding.oneOrMany:
        crowsFoot();
        bar(length);
      case EdgeEnding.zeroOrOne:
        bar(.6);
        ring(1.35, .35);
        line(at(1), tip);
      case EdgeEnding.zeroOrMany:
        crowsFoot();
        ring(1.65, .35);
        line(at(1.3), tip);
    }
  }

  static Paint _filled(Paint stroke) => Paint()..color = stroke.color;
}

/// The parts of [style] that lie at the ends of an edge.
extension EdgeStyleEndings on EdgeStyle {
  EdgeEnding get startEnding => start ?? EdgeEnding.none;
  EdgeEnding get endEnding => end ?? EdgeEnding.arrow;
  double get symbolSize => endingSize ?? 10;

  /// How much of the edge the symbols at its ends cover.
  double get startRoom => startEnding.length * symbolSize;
  double get endRoom => endEnding.length * symbolSize;

  /// How far anything of the edge lies from its line.
  double get reach =>
      strokeWidth / 2 +
      (startEnding == EdgeEnding.none && endEnding == EdgeEnding.none
          ? 0
          : symbolSize / 2);
}
