import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';

void main() {
  test(
    'batch routes separate occupied lanes and are independent of map insertion order',
    () {
      const source = Rect.fromLTWH(0, 0, 40, 40),
          target = Rect.fromLTWH(200, 0, 40, 40);
      const request = EdgeRouteRequest(
        source: source,
        target: target,
        orientation: GraphOrientation.leftToRight,
        obstacles: [source, target],
      );
      const router = OrthogonalEdgeRouter();
      final routes = router.routeAll({'a': request, 'b': request});
      expect(routes['a']!.points.every((p) => p.dy == 20), true);
      expect(routes['b']!.points.any((p) => p.dy != 20), true);
      expect(routes.values.every((r) => r.avoidedObstacles), true);
      final reversed = router.routeAll({'b': request, 'a': request});
      expect(reversed['a']!.points, routes['a']!.points);
      expect(reversed['b']!.points, routes['b']!.points);
      final unpenalized = const OrthogonalEdgeRouter(
        overlapPenalty: 0,
        crossingPenalty: 0,
      ).routeAll({'a': request, 'b': request});
      expect(unpenalized['b']!.points, unpenalized['a']!.points);
    },
  );

  test(
    'self-loop detours around an obstacle blocking its preferred corner',
    () {
      const node = Rect.fromLTWH(0, 0, 100, 100);
      const obstruction = Rect.fromLTWH(110, 110, 40, 40);
      final route = const OrthogonalEdgeRouter().route(
        const EdgeRouteRequest(
          source: node,
          target: node,
          selfLoop: true,
          obstacles: [node, obstruction],
        ),
      );
      expect(route.avoidedObstacles, true);
      expect(pathAvoidsRectangles(route.points, [node, obstruction]), true);
    },
  );

  test(
    'collision diagnostics inspect diagonal interiors and permit boundary contact',
    () {
      const obstacle = Rect.fromLTWH(10, 10, 20, 20);
      expect(
        pathAvoidsRectangles(
          [const Offset(0, 0), const Offset(40, 40)],
          [obstacle],
        ),
        false,
      );
      expect(
        pathAvoidsRectangles(
          [const Offset(0, 10), const Offset(40, 10)],
          [obstacle],
        ),
        true,
      );
      expect(
        pathAvoidsRectangles(
          [const Offset(0, 0), const Offset(10, 10)],
          [obstacle],
        ),
        true,
      );
    },
  );
}
