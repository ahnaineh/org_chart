import 'package:flutter/painting.dart';

/// The symbol at an end of an edge. Extend this class to draw your own.
abstract class EdgeEnding {
  const EdgeEnding();

  static const EdgeEnding none = _None();
  static const EdgeEnding arrow = _Arrow();

  /// A filled arrow head.
  static const EdgeEnding triangle = _Polygon(_triangle);

  /// Inheritance in UML.
  static const EdgeEnding hollowTriangle = _Polygon(_triangle, hollow: true);

  /// Composition in UML.
  static const EdgeEnding diamond = _Polygon(_diamond);

  /// Aggregation in UML.
  static const EdgeEnding hollowDiamond = _Polygon(_diamond, hollow: true);
  static const EdgeEnding circle = _Circle();

  /// Zero or one, in diagrams of databases.
  static const EdgeEnding hollowCircle = _Circle(hollow: true);

  /// Many, in diagrams of databases.
  static const EdgeEnding many = _CrowsFoot();
  static const EdgeEnding zeroOrMany = _CrowsFoot(optional: true);

  /// How much of the edge the symbol covers, for a size of one.
  double get length;

  /// Whether the edge continues to its end behind the symbol. Otherwise it
  /// stops where the symbol begins.
  bool get showsEdge => false;

  /// Draws the symbol for an edge that comes from the left and ends at the
  /// origin. The symbol therefore lies between `-length * size` and zero.
  void paint(Canvas canvas, double size, Paint stroke);

  static const _triangle = [Offset.zero, Offset(-.9, -.45), Offset(-.9, .45)];
  static const _diamond = [
    Offset.zero,
    Offset(-.8, -.45),
    Offset(-1.6, 0),
    Offset(-.8, .45),
  ];
}

/// How the package places endings on edges.
extension EdgeEndingPlacement on EdgeEnding {
  /// How far before its end the edge stops.
  double inset(double size) => showsEdge ? 0 : length * size;

  /// Draws the symbol of an edge that arrives at [tip] in [direction].
  void paintAt(
    Canvas canvas,
    Offset tip,
    Offset direction,
    double size,
    Paint stroke,
  ) {
    canvas
      ..save()
      ..translate(tip.dx, tip.dy)
      ..rotate(direction.direction);
    paint(canvas, size, stroke);
    canvas.restore();
  }
}

Paint _fill(Paint stroke) => Paint()..color = stroke.color;

class _None extends EdgeEnding {
  const _None();
  @override
  double get length => 0;
  @override
  void paint(Canvas canvas, double size, Paint stroke) {}
}

class _Arrow extends EdgeEnding {
  const _Arrow();
  @override
  double get length => .9;
  @override
  bool get showsEdge => true;
  @override
  void paint(Canvas canvas, double size, Paint stroke) => canvas.drawPath(
    Path()..addPolygon([
      Offset(-.9, -.5) * size,
      Offset.zero,
      Offset(-.9, .5) * size,
    ], false),
    stroke,
  );
}

class _Polygon extends EdgeEnding {
  final List<Offset> corners;
  final bool hollow;
  const _Polygon(this.corners, {this.hollow = false});
  @override
  double get length => corners.fold(0, (far, p) => -p.dx > far ? -p.dx : far);
  @override
  void paint(Canvas canvas, double size, Paint stroke) {
    final path = Path()..addPolygon([for (final p in corners) p * size], true);
    if (!hollow) canvas.drawPath(path, _fill(stroke));
    canvas.drawPath(path, stroke);
  }
}

class _Circle extends EdgeEnding {
  final bool hollow;
  const _Circle({this.hollow = false});
  @override
  double get length => 1;
  @override
  void paint(Canvas canvas, double size, Paint stroke) => canvas.drawCircle(
    Offset(-size / 2, 0),
    size / 2,
    hollow ? stroke : _fill(stroke),
  );
}

class _CrowsFoot extends EdgeEnding {
  /// Adds a circle before the foot.
  final bool optional;
  const _CrowsFoot({this.optional = false});
  @override
  double get length => optional ? 1.7 : 1;
  @override
  void paint(Canvas canvas, double size, Paint stroke) {
    for (final side in const [-.5, 0.0, .5]) {
      canvas.drawLine(Offset(-size, 0), Offset(0, side * size), stroke);
    }
    if (optional) {
      canvas.drawCircle(const Offset(-1.35, 0) * size, .35 * size, stroke);
    }
  }
}
