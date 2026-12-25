import 'dart:math' as math;
import 'package:flutter/painting.dart';

/// The outline of a node, for flowcharts and other diagrams.
///
/// It is a [ShapeBorder], and therefore also fits `Material`, `Card` and
/// [ShapeDecoration]. Its [side] is always drawn inside the outline.
class NodeShape extends OutlinedBorder {
  /// The outline within a rectangle. Null for a rectangle with [radius].
  final Path Function(Rect rect)? outline;

  /// How much of a node of some size the outline takes away from its contents.
  final EdgeInsets Function(Size size) contentPadding;

  /// Lines to draw besides the outline.
  final Path Function(Rect rect)? details;
  final double radius;

  /// Whether nodes of this shape are as wide as they are high.
  final bool isSquare;

  /// Your own shape.
  const NodeShape({
    required Path Function(Rect rect) this.outline,
    required this.contentPadding,
    this.details,
    this.isSquare = false,
    super.side,
  }) : radius = 0;

  const NodeShape._(
    this.outline,
    this.contentPadding, {
    this.details,
    this.radius = 0,
    this.isSquare = false,
    super.side,
  });

  /// A step.
  const NodeShape.rectangle({double radius = 0, BorderSide side = .none})
    : this._(null, _noPadding, radius: radius, side: side);

  /// A start or an end.
  const NodeShape.terminator({BorderSide side = .none})
    : this._(null, _pillPadding, radius: double.infinity, side: side);

  /// A diamond, for questions.
  const NodeShape.decision({BorderSide side = .none})
    : this._(_diamond, _diamondPadding, side: side);

  /// A parallelogram, for input and output.
  const NodeShape.data({BorderSide side = .none})
    : this._(_parallelogram, _slantPadding, side: side);

  const NodeShape.document({BorderSide side = .none})
    : this._(_document, _documentPadding, side: side);

  /// A cylinder.
  const NodeShape.database({BorderSide side = .none})
    : this._(_cylinder, _cylinderPadding, details: _cylinderRim, side: side);

  const NodeShape.manualInput({BorderSide side = .none})
    : this._(_manualInput, _manualInputPadding, side: side);

  /// A hexagon.
  const NodeShape.preparation({BorderSide side = .none})
    : this._(_hexagon, _hexagonPadding, side: side);

  /// A step that is described elsewhere.
  const NodeShape.predefinedProcess({BorderSide side = .none})
    : this._(_box, _barPadding, details: _bars, side: side);

  const NodeShape.delay({BorderSide side = .none})
    : this._(_delay, _delayPadding, side: side);

  /// The process continues on another page.
  const NodeShape.offPage({BorderSide side = .none})
    : this._(_offPage, _offPagePadding, side: side);

  const NodeShape.ellipse({BorderSide side = .none})
    : this._(_oval, _ovalPadding, side: side);

  const NodeShape.circle({BorderSide side = .none})
    : this._(_circle, _circlePadding, isSquare: true, side: side);

  const NodeShape.triangle({BorderSide side = .none})
    : this._(_triangle, _trianglePadding, side: side);

  const NodeShape.trapezoid({BorderSide side = .none})
    : this._(_trapezoid, _slantPadding, side: side);

  /// Something outside the system, such as the internet.
  const NodeShape.cloud({BorderSide side = .none})
    : this._(_cloud, _cloudPadding, side: side);

  /// A sheet of paper with a folded corner.
  const NodeShape.note({BorderSide side = .none})
    : this._(_note, _notePadding, details: _noteFold, side: side);

  /// A folder with a tab, for packages in UML.
  const NodeShape.package({BorderSide side = .none})
    : this._(_package, _packagePadding, details: _packageTab, side: side);

  /// Where a line that enters [rect] at [from] in [direction] first meets the
  /// outline, or null when it misses.
  Offset? outlinePoint(Rect rect, Offset from, Offset direction) {
    if (rect.isEmpty || direction == Offset.zero) return null;
    final path = getOuterPath(rect);
    final across =
        direction /
        direction.distance *
        (rect.width * direction.dx.abs() + rect.height * direction.dy.abs()) /
        direction.distance;
    const steps = 16;
    for (var i = 1; i <= steps; i++) {
      var inside = from + across * (i / steps);
      if (!path.contains(inside)) continue;
      var outside = from + across * ((i - 1) / steps);
      while ((inside - outside).distance > .05) {
        final middle = (inside + outside) / 2;
        path.contains(middle) ? inside = middle : outside = middle;
      }
      return inside;
    }
    return null;
  }

  /// Where something at [point], on the border of [rect], meets the outline when
  /// it moves inwards.
  Offset attach(Rect rect, Offset point) {
    final inward = [
      (point.dx - rect.left, const Offset(1, 0)),
      (rect.right - point.dx, const Offset(-1, 0)),
      (point.dy - rect.top, const Offset(0, 1)),
      (rect.bottom - point.dy, const Offset(0, -1)),
    ].reduce((a, b) => b.$1 < a.$1 ? b : a);
    return inward.$1 > 1
        ? point
        : outlinePoint(rect, point, inward.$2) ?? point;
  }

  @override
  NodeShape copyWith({BorderSide? side}) => NodeShape._(
    outline,
    contentPadding,
    details: details,
    radius: radius,
    isSquare: isSquare,
    side: side ?? this.side,
  );

  @override
  ShapeBorder scale(double t) => copyWith(side: side.scale(t));

  @override
  Path getOuterPath(Rect rect, {TextDirection? textDirection}) =>
      outline?.call(rect) ??
      (Path()..addRRect(
        RRect.fromRectAndRadius(
          rect,
          Radius.circular(math.min(radius, rect.shortestSide / 2)),
        ),
      ));

  @override
  Path getInnerPath(Rect rect, {TextDirection? textDirection}) =>
      getOuterPath(rect.deflate(math.min(side.width, rect.shortestSide / 2)));

  @override
  void paint(Canvas canvas, Rect rect, {TextDirection? textDirection}) {
    if (side.style == BorderStyle.none || rect.isEmpty) return;
    final path = getOuterPath(rect), paint = side.toPaint();
    canvas
      ..save()
      ..clipPath(path);
    if (details?.call(rect) case final details?) {
      canvas.drawPath(details, paint);
    }
    // The clip removes the outer half.
    canvas
      ..drawPath(path, paint..strokeWidth = side.width * 2)
      ..restore();
  }

  @override
  bool operator ==(Object other) =>
      other is NodeShape &&
      other.outline == outline &&
      other.contentPadding == contentPadding &&
      other.details == details &&
      other.radius == radius &&
      other.isSquare == isSquare &&
      other.side == side;

  @override
  int get hashCode =>
      Object.hash(outline, contentPadding, details, radius, isSquare, side);
}

Path _polygon(List<Offset> corners) => Path()..addPolygon(corners, true);

EdgeInsets _noPadding(Size size) => EdgeInsets.zero;

/// The largest text box in a half circle touches it about here.
EdgeInsets _pillPadding(Size size) => EdgeInsets.symmetric(
  horizontal: size.shortestSide * .25,
  vertical: size.shortestSide * .07,
);

Path _box(Rect r) => Path()..addRect(r);

Path _diamond(Rect r) =>
    _polygon([r.topCenter, r.centerRight, r.bottomCenter, r.centerLeft]);
EdgeInsets _diamondPadding(Size size) =>
    EdgeInsets.symmetric(horizontal: size.width / 4, vertical: size.height / 4);

double _slant(Size size) => math.min(size.width * .16, size.height * .4);
Path _parallelogram(Rect r) => _polygon([
  r.topLeft.translate(_slant(r.size), 0),
  r.topRight,
  r.bottomRight.translate(-_slant(r.size), 0),
  r.bottomLeft,
]);
Path _trapezoid(Rect r) => _polygon([
  r.topLeft.translate(_slant(r.size), 0),
  r.topRight.translate(-_slant(r.size), 0),
  r.bottomRight,
  r.bottomLeft,
]);
EdgeInsets _slantPadding(Size size) =>
    EdgeInsets.symmetric(horizontal: _slant(size));

double _wave(Size size) => math.min(size.height * .09, size.width * .14);
Path _document(Rect r) {
  final wave = _wave(r.size), middle = r.bottom - wave;
  return Path()
    ..moveTo(r.left, r.top)
    ..lineTo(r.right, r.top)
    ..lineTo(r.right, middle)
    ..quadraticBezierTo(
      r.right - r.width / 4,
      middle - 2 * wave,
      r.center.dx,
      middle,
    )
    ..quadraticBezierTo(r.left + r.width / 4, middle + 2 * wave, r.left, middle)
    ..close();
}

EdgeInsets _documentPadding(Size size) =>
    EdgeInsets.only(bottom: 2 * _wave(size));

double _cap(Size size) => math.min(size.height * .14, size.width * .25);
Rect _lid(Rect r) => Rect.fromLTWH(r.left, r.top, r.width, 2 * _cap(r.size));
Path _cylinder(Rect r) {
  final lid = _lid(r);
  return Path()
    ..arcTo(lid, math.pi, math.pi, true)
    ..arcTo(lid.shift(Offset(0, r.height - lid.height)), 0, math.pi, false)
    ..close();
}

Path _cylinderRim(Rect r) => Path()..arcTo(_lid(r), 0, math.pi, true);
EdgeInsets _cylinderPadding(Size size) =>
    EdgeInsets.only(top: 2 * _cap(size), bottom: _cap(size));

double _drop(Size size) => math.min(size.height * .24, size.width * .25);
Path _manualInput(Rect r) => _polygon([
  r.topLeft.translate(0, _drop(r.size)),
  r.topRight,
  r.bottomRight,
  r.bottomLeft,
]);
EdgeInsets _manualInputPadding(Size size) => EdgeInsets.only(top: _drop(size));

double _tip(Size size) => math.min(size.width * .17, size.height * .42);
Path _hexagon(Rect r) {
  final tip = _tip(r.size);
  return _polygon([
    r.topLeft.translate(tip, 0),
    r.topRight.translate(-tip, 0),
    r.centerRight,
    r.bottomRight.translate(-tip, 0),
    r.bottomLeft.translate(tip, 0),
    r.centerLeft,
  ]);
}

EdgeInsets _hexagonPadding(Size size) =>
    EdgeInsets.symmetric(horizontal: _tip(size));

double _bar(Size size) => math.min(size.width * .12, size.height * .3);
Path _bars(Rect r) => Path()
  ..addRect(Rect.fromLTRB(r.left, r.top, r.left + _bar(r.size), r.bottom))
  ..addRect(Rect.fromLTRB(r.right - _bar(r.size), r.top, r.right, r.bottom));
EdgeInsets _barPadding(Size size) =>
    EdgeInsets.symmetric(horizontal: _bar(size));

double _bulge(Size size) => math.min(size.height / 2, size.width);
Path _delay(Rect r) => Path()
  ..moveTo(r.left, r.top)
  ..arcTo(
    Rect.fromLTRB(r.right - 2 * _bulge(r.size), r.top, r.right, r.bottom),
    -math.pi / 2,
    math.pi,
    false,
  )
  ..lineTo(r.left, r.bottom)
  ..close();
EdgeInsets _delayPadding(Size size) => EdgeInsets.fromLTRB(
  0,
  size.height * .07,
  _bulge(size) / 2,
  size.height * .07,
);

double _point(Size size) => math.min(size.height * .32, size.width * .4);
Path _offPage(Rect r) => _polygon([
  r.topLeft,
  r.topRight,
  r.bottomRight.translate(0, -_point(r.size)),
  r.bottomCenter,
  r.bottomLeft.translate(0, -_point(r.size)),
]);
EdgeInsets _offPagePadding(Size size) => EdgeInsets.only(bottom: _point(size));

const _roundPadding = (1 - math.sqrt1_2) / 2;
Path _oval(Rect r) => Path()..addOval(r);
EdgeInsets _ovalPadding(Size size) => EdgeInsets.symmetric(
  horizontal: size.width * _roundPadding,
  vertical: size.height * _roundPadding,
);

Path _circle(Rect r) =>
    Path()
      ..addOval(Rect.fromCircle(center: r.center, radius: r.shortestSide / 2));
EdgeInsets _circlePadding(Size size) {
  final box = size.shortestSide * math.sqrt1_2;
  return EdgeInsets.symmetric(
    horizontal: (size.width - box) / 2,
    vertical: (size.height - box) / 2,
  );
}

Path _triangle(Rect r) => _polygon([r.topCenter, r.bottomRight, r.bottomLeft]);
EdgeInsets _trianglePadding(Size size) =>
    EdgeInsets.fromLTRB(size.width / 4, size.height / 2, size.width / 4, 0);

double _fold(Size size) => math.min(size.shortestSide * .26, 16);
Path _note(Rect r) => _polygon([
  r.topLeft,
  r.topRight.translate(-_fold(r.size), 0),
  r.topRight.translate(0, _fold(r.size)),
  r.bottomRight,
  r.bottomLeft,
]);
Path _noteFold(Rect r) {
  final fold = _fold(r.size);
  return Path()..addPolygon([
    r.topRight.translate(-fold, 0),
    r.topRight.translate(-fold, fold),
    r.topRight.translate(0, fold),
  ], false);
}

EdgeInsets _notePadding(Size size) => EdgeInsets.only(right: _fold(size));

Size _tab(Size size) =>
    Size(math.min(size.width * .4, 60), math.min(size.height * .24, 22));
Path _package(Rect r) {
  final tab = _tab(r.size);
  return _polygon([
    r.topLeft,
    r.topLeft.translate(tab.width, 0),
    r.topLeft.translate(tab.width, tab.height),
    r.topRight.translate(0, tab.height),
    r.bottomRight,
    r.bottomLeft,
  ]);
}

Path _packageTab(Rect r) => Path()..addRect(r.topLeft & _tab(r.size));
EdgeInsets _packagePadding(Size size) =>
    EdgeInsets.only(top: _tab(size).height);

Path _cloud(Rect r) {
  double x(double part) => r.left + part * r.width;
  double y(double part) => r.top + part * r.height;
  final path = Path()..moveTo(x(.1525), y(.3191));
  for (final [a, b, c, d, e, f] in const [
    [.1525, .1113, .3290, .0457, .4282, .1551],
    [.4646, .0521, .5376, .0000, .6093, .0000],
    [.6899, .0000, .7688, .0658, .7921, .1988],
    [.9146, .1836, .9999, .2634, 1.0000, .3722],
    [1.0000, .4200, .9835, .4735, .9465, .5270],
    [.9822, .5656, .9988, .6147, .9988, .6639],
    [.9988, .7817, .9036, .9001, .7480, .8770],
    [.6984, .9590, .6074, 1.0000, .5164, 1.0000],
    [.4254, 1.0000, .3345, .9590, .2848, .8770],
    [.1395, .9090, .0474, .8238, .0474, .7115],
    [.0474, .6704, .0598, .6256, .0864, .5816],
    [.0272, .5365, .0000, .4765, .0000, .4247],
    [.0000, .3508, .0553, .2934, .1525, .3191],
  ]) {
    path.cubicTo(x(a), y(b), x(c), y(d), x(e), y(f));
  }
  return path..close();
}

EdgeInsets _cloudPadding(Size size) => EdgeInsets.fromLTRB(
  size.width * .18,
  size.height * .24,
  size.width * .18,
  size.height * .19,
);
