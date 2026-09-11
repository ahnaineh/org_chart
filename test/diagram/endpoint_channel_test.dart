import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';

void main() {
  test('straight and orthogonal routers use the same split attachments', () {
    const request = EdgeRouteRequest(
      source: Rect.fromLTWH(0, 0, 100, 100),
      target: Rect.fromLTWH(300, 0, 100, 100),
      orientation: GraphOrientation.leftToRight,
      sourceIndex: 1,
      sourceCount: 3,
      targetIndex: 0,
      targetCount: 2,
    );
    for (final split in [true, false]) {
      final straight = StraightEdgeRouter(
        distributePorts: split,
      ).route(request);
      final orthogonal = OrthogonalEdgeRouter(
        distributePorts: split,
      ).route(request);
      expect(straight.points.first, orthogonal.points.first);
      expect(straight.points.last, orthogonal.points.last);
    }
  });
  test(
    'channel planning validates settings even when no individual search runs',
    () {
      expect(
        () => const OrthogonalEdgeRouter(
          clearance: -1,
          distributePorts: false,
        ).routeAll({}),
        throwsArgumentError,
      );
    },
  );

  for (final vertical in [false, true]) {
    Rect rect(double x, double y, double w, double h) =>
        vertical ? Rect.fromLTWH(y, x, h, w) : Rect.fromLTWH(x, y, w, h);
    Offset normalize(Offset p) => vertical ? Offset(p.dy, p.dx) : p;
    final a = rect(0, 0, 100, 100),
        b = rect(0, 220, 100, 100),
        target = rect(300, 110, 100, 100);
    final orientation = vertical
        ? GraphOrientation.topToBottom
        : GraphOrientation.leftToRight;
    Map<String, EdgeRouteRequest> requests({List<Rect> extra = const []}) => {
      'z': EdgeRouteRequest(
        source: a,
        target: target,
        orientation: orientation,
        obstacles: [a, b, target, ...extra],
      ),
      'a': EdgeRouteRequest(
        source: b,
        target: target,
        orientation: orientation,
        obstacles: [a, b, target, ...extra],
      ),
    };
    test(
      'centered incoming channels coordinate both bends, vertical=$vertical',
      () {
        const router = OrthogonalEdgeRouter(
          distributePorts: false,
          clearance: 64,
        );
        final input = requests();
        final result = router.routeAll(input);
        final reverse = router.routeAll(
          Map.fromEntries(input.entries.toList().reversed),
        );
        for (final id in input.keys) {
          expect(result[id]!.points, reverse[id]!.points);
          expect(result[id]!.avoidedObstacles, isTrue);
          expect(
            pathAvoidsRectangles(result[id]!.points, [a, b, target]),
            isTrue,
          );
          expect(normalize(result[id]!.points[1]).dx, 200);
          expect(normalize(result[id]!.points.last), const Offset(300, 160));
        }
      },
    );
    test(
      'blocked common channel never reports a node crossing as safe, vertical=$vertical',
      () {
        final obstacle = rect(150, 80, 100, 150);
        const router = OrthogonalEdgeRouter(
          distributePorts: false,
          clearance: 64,
        );
        final result = router.routeAll(requests(extra: [obstacle]));
        for (final edge in result.values) {
          if (edge.avoidedObstacles) {
            expect(
              pathAvoidsRectangles(edge.points, [a, b, target, obstacle]),
              isTrue,
            );
          }
        }
      },
    );
    test(
      'explicit ports override shared automatic channels, vertical=$vertical',
      () {
        final port = vertical
            ? Offset(target.left + 10, target.top)
            : Offset(target.left, target.top + 10);
        final input = requests();
        input['z'] = EdgeRouteRequest(
          source: a,
          target: target,
          targetPort: port,
          orientation: orientation,
          obstacles: [a, b, target],
        );
        final result = const OrthogonalEdgeRouter(
          distributePorts: false,
        ).routeAll(input);
        expect(result['z']!.points.last, port);
      },
    );
  }
}
