import 'package:flutter/painting.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

const _source = Rect.fromLTWH(0, 0, 100, 40);

EdgeRouteRequest _to(
  Rect target, {
  List<Rect> obstacles = const [],
  List<Offset> waypoints = const [],
}) => EdgeRouteRequest(
  source: _source,
  target: target,
  obstacles: [_source, target, ...obstacles],
  waypoints: waypoints,
);

void main() {
  const router = CurvedEdgeRouter();
  const target = Rect.fromLTWH(200, 200, 100, 40);

  void expectStraightEnds(List<Offset> points) {
    expect(points[1].dx, points.first.dx);
    expect(points[1].dy, greaterThan(points.first.dy));
    expect(points[points.length - 2].dx, points.last.dx);
    expect(points[points.length - 2].dy, lessThan(points.last.dy));
  }

  test('sweeps from node to node, at right angles to both', () {
    final points = router.route(_to(target)).points;
    expect(points.first, const Offset(50, 40));
    expect(points.last, const Offset(250, 200));
    expectStraightEnds(points);
    for (var i = 1; i < points.length; i++) {
      expect(points[i].dx, greaterThanOrEqualTo(points[i - 1].dx));
      expect(points[i].dy, greaterThanOrEqualTo(points[i - 1].dy));
    }
  });

  test('goes around nodes in its way', () {
    const wall = Rect.fromLTWH(60, 90, 180, 60);
    final route = router.route(_to(target, obstacles: [wall]));
    expect(route.avoidedObstacles, isTrue);
    expect(
      pathAvoidsRectangles(route.points, const [_source, target, wall]),
      isTrue,
    );
    expectStraightEnds(route.points);
  });

  test('passes its waypoints', () {
    const stop = Offset(300, 120);
    final points = router.route(_to(target, waypoints: [stop])).points;
    expect(points, contains(stop));
  });

  test('gives an edge the same route alone and among others', () {
    final request = _to(target);
    expect(
      router.routeAll({'a': request})['a']!.points,
      router.route(request).points,
    );
  });

  test('an edge around its sibling still leaves with it', () {
    const near = Rect.fromLTWH(-100, 100, 100, 40);
    const below = Rect.fromLTWH(-100, 170, 100, 40);
    final routes = router.routeAll({
      'near': _to(near, obstacles: [below]),
      'below': _to(below, obstacles: [near]),
    });
    final points = routes['below']!.points;
    expect(points.first, routes['near']!.points.first);
    expect(points.every((p) => p.dx <= _source.center.dx), isTrue);
  });
}
