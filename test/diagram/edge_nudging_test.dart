import 'dart:math';
import 'dart:ui';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  Map<String, EdgeRoute> route(int seed, EdgeRouter router, List<Rect> nodes) {
    final random = Random(seed);
    for (var i = 0; i < 20; i++) {
      nodes.add(
        Rect.fromLTWH(
          i % 5 * 190.0 + random.nextInt(50),
          i ~/ 5 * 150.0 + random.nextInt(40),
          70.0 + random.nextInt(50),
          36.0 + random.nextInt(30),
        ),
      );
    }
    return router.routeAll({
      for (var i = 0; i < 28; i++)
        if ((random.nextInt(20), random.nextInt(20)) case (
          final a,
          final b,
        ) when a != b)
          'e$i': EdgeRouteRequest(
            source: nodes[a],
            target: nodes[b],
            obstacles: nodes,
          ),
    });
  }

  test('repaired routes stay orthogonal, connected and clear of nodes', () {
    for (var seed = 0; seed < 25; seed++) {
      final nodes = <Rect>[];
      final routes = route(seed, const OrthogonalEdgeRouter(), nodes);
      final plain = route(
        seed,
        const OrthogonalEdgeRouter(optimizationPasses: 0),
        <Rect>[],
      );
      for (final entry in routes.entries) {
        final points = entry.value.points, reason = '$seed ${entry.key}';
        expect(points.first, plain[entry.key]!.points.first, reason: reason);
        expect(points.last, plain[entry.key]!.points.last, reason: reason);
        if (!entry.value.avoidedObstacles) continue;
        expect(pathAvoidsRectangles(points, nodes), isTrue, reason: reason);
        for (var i = 1; i < points.length; i++) {
          final d = points[i] - points[i - 1];
          expect(d.dx == 0 || d.dy == 0, isTrue, reason: '$reason $points');
          if (i == 1) continue;
          final before = points[i - 1] - points[i - 2];
          expect(
            d.dx * before.dx + d.dy * before.dy,
            0,
            reason: '$reason must turn, never double back: $points',
          );
        }
      }
      double cost(Map<String, EdgeRoute> scene) =>
          RouteQuality.measure(scene.values.map((r) => r.points)).cost();
      expect(cost(routes), lessThanOrEqualTo(cost(plain) + 1e-6));
    }
  });
}
