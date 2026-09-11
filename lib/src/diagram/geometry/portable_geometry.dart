import 'dart:math' as math;

class Offset {
  final double dx, dy;
  const Offset(this.dx, this.dy);
  static const zero = Offset(0, 0);
  bool get isFinite => dx.isFinite && dy.isFinite;
  static Offset? lerp(Offset? a, Offset? b, double t) => a == null
      ? b == null
            ? null
            : b * t
      : b == null
      ? a * (1 - t)
      : a + (b - a) * t;
  double get distanceSquared => dx * dx + dy * dy;
  double get distance => math.sqrt(distanceSquared);
  Offset operator +(Offset p) => Offset(dx + p.dx, dy + p.dy);
  Offset operator -(Offset p) => Offset(dx - p.dx, dy - p.dy);
  Offset operator -() => Offset(-dx, -dy);
  Offset operator *(double value) => Offset(dx * value, dy * value);
  Offset operator /(double value) => Offset(dx / value, dy / value);
  Rect operator &(Size s) => Rect.fromLTWH(dx, dy, s.width, s.height);
  @override
  bool operator ==(Object other) =>
      other is Offset && dx == other.dx && dy == other.dy;
  @override
  int get hashCode => Object.hash(dx, dy);
}

class Size {
  final double width, height;
  const Size(this.width, this.height);
  static const zero = Size(0, 0);
  bool get isEmpty => width <= 0 || height <= 0;
  @override
  bool operator ==(Object other) =>
      other is Size && width == other.width && height == other.height;
  @override
  int get hashCode => Object.hash(width, height);
}

class Rect {
  final double left, top, right, bottom;
  const Rect.fromLTRB(this.left, this.top, this.right, this.bottom);
  const Rect.fromLTWH(double x, double y, double w, double h)
    : this.fromLTRB(x, y, x + w, y + h);
  factory Rect.fromPoints(Offset a, Offset b) => Rect.fromLTRB(
    math.min(a.dx, b.dx),
    math.min(a.dy, b.dy),
    math.max(a.dx, b.dx),
    math.max(a.dy, b.dy),
  );
  factory Rect.fromCenter({
    required Offset center,
    required double width,
    required double height,
  }) => Rect.fromLTWH(
    center.dx - width / 2,
    center.dy - height / 2,
    width,
    height,
  );
  static const zero = Rect.fromLTRB(0, 0, 0, 0);
  double get width => right - left;
  double get height => bottom - top;
  Size get size => Size(width, height);
  Offset get topLeft => Offset(left, top);
  Offset get topRight => Offset(right, top);
  Offset get bottomLeft => Offset(left, bottom);
  Offset get bottomRight => Offset(right, bottom);
  Offset get topCenter => Offset((left + right) / 2, top);
  Offset get bottomCenter => Offset((left + right) / 2, bottom);
  Offset get centerLeft => Offset(left, (top + bottom) / 2);
  Offset get centerRight => Offset(right, (top + bottom) / 2);
  bool contains(Offset p) =>
      p.dx >= left && p.dx < right && p.dy >= top && p.dy < bottom;
  Rect deflate(double amount) => inflate(-amount);
  Offset get center => Offset((left + right) / 2, (top + bottom) / 2);
  bool get isEmpty => width <= 0 || height <= 0;
  bool get isFinite =>
      left.isFinite && top.isFinite && right.isFinite && bottom.isFinite;
  Rect shift(Offset p) =>
      Rect.fromLTRB(left + p.dx, top + p.dy, right + p.dx, bottom + p.dy);
  Rect inflate(double amount) => Rect.fromLTRB(
    left - amount,
    top - amount,
    right + amount,
    bottom + amount,
  );
  Rect expandToInclude(Rect r) => Rect.fromLTRB(
    math.min(left, r.left),
    math.min(top, r.top),
    math.max(right, r.right),
    math.max(bottom, r.bottom),
  );
  bool overlaps(Rect r) =>
      left < r.right && right > r.left && top < r.bottom && bottom > r.top;
  @override
  bool operator ==(Object other) =>
      other is Rect &&
      left == other.left &&
      top == other.top &&
      right == other.right &&
      bottom == other.bottom;
  @override
  int get hashCode => Object.hash(left, top, right, bottom);
}
