import 'dart:math' as math;
import 'geometry.dart';

/// Boundary geometry in the node's local rectangle. Widgets choose appearance;
/// this contract chooses the exact socket/contact point used by tools and routes.
abstract class NodeBoundary {
  const NodeBoundary();
  Offset project(Size size, Offset toward);
  void validate(Size size, Offset toward) {
    if (!size.width.isFinite ||
        !size.height.isFinite ||
        size.width < 0 ||
        size.height < 0 ||
        !toward.dx.isFinite ||
        !toward.dy.isFinite) {
      throw ArgumentError('Invalid boundary geometry');
    }
  }
}

class RectangleBoundary extends NodeBoundary {
  const RectangleBoundary();
  @override
  Offset project(Size size, Offset toward) {
    validate(size, toward);
    final center = Offset(size.width / 2, size.height / 2), d = toward - center;
    if (d.distanceSquared == 0) return Offset(size.width, size.height / 2);
    final scale = math.max(
      size.width == 0 ? double.infinity : d.dx.abs() / (size.width / 2),
      size.height == 0 ? double.infinity : d.dy.abs() / (size.height / 2),
    );
    return center + d / scale;
  }
}

class EllipseBoundary extends NodeBoundary {
  const EllipseBoundary();
  @override
  Offset project(Size size, Offset toward) {
    validate(size, toward);
    final center = Offset(size.width / 2, size.height / 2), d = toward - center;
    if (size.width == 0 || size.height == 0) return center;
    if (d.distanceSquared == 0) return Offset(size.width, size.height / 2);
    final scale = math.sqrt(
      d.dx * d.dx / (size.width * size.width / 4) +
          d.dy * d.dy / (size.height * size.height / 4),
    );
    return center + d / scale;
  }
}

/// Convex polygon with normalized vertices. Convexity and a strictly interior
/// center guarantee a single outward intersection for every socket direction.
class PolygonBoundary extends NodeBoundary {
  final List<Offset> vertices;
  PolygonBoundary(Iterable<Offset> vertices)
    : vertices = List.unmodifiable(vertices) {
    if (this.vertices.length < 3) {
      throw ArgumentError('A polygon needs three vertices');
    }
    var sign = 0.0;
    for (var i = 0; i < this.vertices.length; i++) {
      final a = this.vertices[i],
          b = this.vertices[(i + 1) % this.vertices.length],
          c = this.vertices[(i + 2) % this.vertices.length];
      if (!a.dx.isFinite ||
          !a.dy.isFinite ||
          a.dx < 0 ||
          a.dx > 1 ||
          a.dy < 0 ||
          a.dy > 1) {
        throw ArgumentError('Polygon vertices must lie in 0..1');
      }
      final cross = _cross(b - a, c - b),
          inside = _cross(b - a, const Offset(.5, .5) - a);
      if (cross == 0 ||
          inside == 0 ||
          cross.sign != inside.sign ||
          sign != 0 && sign != cross.sign) {
        throw ArgumentError('Polygon must be convex around its center');
      }
      sign = cross.sign;
    }
  }
  static double _cross(Offset a, Offset b) => a.dx * b.dy - a.dy * b.dx;
  @override
  Offset project(Size size, Offset toward) {
    validate(size, toward);
    final origin = Offset(size.width / 2, size.height / 2);
    if (size.width == 0 || size.height == 0) return origin;
    final delta = toward - origin;
    final ray = delta.distanceSquared == 0 ? const Offset(1, 0) : delta;
    var best = double.infinity;
    for (var i = 0; i < vertices.length; i++) {
      Offset scale(Offset p) => Offset(p.dx * size.width, p.dy * size.height);
      final a = scale(vertices[i]),
          b = scale(vertices[(i + 1) % vertices.length]),
          segment = b - a;
      final denominator = _cross(ray, segment);
      if (denominator.abs() < 1e-12) continue;
      final t = _cross(a - origin, segment) / denominator,
          u = _cross(a - origin, ray) / denominator;
      if (t >= 0 && u >= -1e-9 && u <= 1 + 1e-9) best = math.min(best, t);
    }
    if (!best.isFinite) throw StateError('No polygon boundary intersection');
    return origin + ray * best;
  }
}
