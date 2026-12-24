import 'dart:ui';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';
import 'package:flutter_test/flutter_test.dart';

class CountingRouter extends OrthogonalEdgeRouter {
  final List<String> routed = [];
  CountingRouter() : super(optimizationPasses: 0);
  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    routed.addAll(requests.keys);
    return super.routeAll(requests);
  }
}

class CustomRouter extends EdgeRouter {
  @override
  EdgeRoute route(EdgeRouteRequest request) =>
      EdgeRoute([request.source.topCenter, request.target.bottomCenter]);
}

EdgeRouteRequest request({
  double x = 0,
  List<Rect> obstacles = const [],
  int sourceCount = 1,
  List<Offset> waypoints = const [],
}) => EdgeRouteRequest(
  source: Rect.fromLTWH(x, 0, 100, 50),
  target: Rect.fromLTWH(x, 200, 100, 50),
  obstacles: obstacles,
  sourceCount: sourceCount,
  waypoints: waypoints,
);

void main() {
  test(
    'accepted geometry survives local edits and only dirty links reroute',
    () {
      final delegate = CountingRouter(),
          router = IncrementalRouter(CountingRouter());
      final requests = {'a': request(), 'b': request(x: 400)};
      final routes = delegate.routeAll(requests);
      expect(router.adopt(requests, routes), {'a', 'b'});
      final retained = router.routeAll(requests);
      expect(router.reused, 2);
      expect(identical(retained['a'], routes['a']), true);
      router.routeAll({'a': request(x: 20), 'b': requests['b']!});
      expect((router.delegate as CountingRouter).routed, ['a']);
      expect(router.reused, 1);
      expect(router.recomputed, 1);
    },
  );

  test('automatic port policy mismatch is rejected before adoption', () {
    final router = IncrementalRouter(CountingRouter());
    final r = request(sourceCount: 2);
    final centered = const OrthogonalEdgeRouter(
      distributePorts: false,
    ).route(r);
    expect(router.adopt({'a': r}, {'a': centered}), isEmpty);
    final correct = router.delegate.route(r);
    expect(router.adopt({'a': r}, {'a': correct}), {'a'});
    router.routeAll({'a': request(sourceCount: 3)});
    expect(router.recomputed, 1);
  });

  test('new obstacle invalidates only intersecting adopted routes', () {
    final router = IncrementalRouter(CountingRouter());
    final requests = {'a': request(), 'b': request(x: 400)};
    router.adopt(requests, router.delegate.routeAll(requests));
    const obstacle = Rect.fromLTWH(35, 90, 30, 40);
    final result = router.routeAll({
      'a': request(obstacles: [obstacle]),
      'b': request(x: 400, obstacles: [obstacle]),
    });
    expect(router.recomputed, 1);
    expect(router.reused, 1);
    expect(pathAvoidsRectangles(result['a']!.points, [obstacle]), true);
  });

  test('unsafe external shapes and false success flags are not trusted', () {
    final router = IncrementalRouter(CountingRouter());
    final r = request();
    final routes = [
      EdgeRoute([
        const Offset(50, 50),
        const Offset(50, 200),
      ], avoidedObstacles: false),
      EdgeRoute([
        const Offset(50, 50),
        const Offset(60, 90),
        const Offset(50, 200),
      ]),
      EdgeRoute([
        const Offset(50, 50),
        const Offset(50, -10),
        const Offset(50, 200),
      ]),
      EdgeRoute([
        const Offset(50, 50),
        const Offset(double.nan, 90),
        const Offset(50, 200),
      ]),
      EdgeRoute([const Offset(50.000001, 50), const Offset(50, 200)]),
    ];
    for (final route in routes) {
      expect(router.adopt({'a': r}, {'a': route}), isEmpty);
    }
  });

  test(
    'adoption requires waypoints in traversal order, including segment interiors',
    () {
      final router = IncrementalRouter(CountingRouter());
      final straight = EdgeRoute([const Offset(50, 50), const Offset(50, 200)]);
      expect(
        router.adopt(
          {
            'a': request(
              waypoints: [const Offset(50, 80), const Offset(50, 150)],
            ),
          },
          {'a': straight},
        ),
        {'a'},
      );
      expect(
        router.adopt(
          {
            'a': request(
              waypoints: [const Offset(50, 150), const Offset(50, 80)],
            ),
          },
          {'a': straight},
        ),
        isEmpty,
      );
      expect(
        router.adopt(
          {
            'a': request(waypoints: [const Offset(60, 80)]),
          },
          {'a': straight},
        ),
        isEmpty,
      );
    },
  );

  test(
    'unknown automatic policy is conservative; explicit endpoints are verifiable',
    () {
      final router = IncrementalRouter(CustomRouter());
      final r = request();
      final route = const OrthogonalEdgeRouter().route(r);
      expect(router.adopt({'a': r}, {'a': route}), isEmpty);
      final explicit = EdgeRouteRequest(
        source: r.source,
        target: r.target,
        sourcePort: route.points.first,
        targetPort: route.points.last,
      );
      expect(router.adopt({'a': explicit}, {'a': route}), {'a'});
    },
  );

  test(
    'endpoint resolution matches actual routes including feedback and waypoint legs',
    () {
      for (final orientation in GraphOrientation.values) {
        for (final distribute in [false, true]) {
          final routers = <EdgeRouter>[
            OrthogonalEdgeRouter(distributePorts: distribute),
            StraightEdgeRouter(distributePorts: distribute),
            const PolylineEdgeRouter(),
          ];
          for (final feedback in [false, true]) {
            for (final selfLoop in [false, true]) {
              for (final waypoints in <List<Offset>>[
                [],
                [const Offset(-80, 300)],
              ]) {
                final r = EdgeRouteRequest(
                  source: const Rect.fromLTWH(0, 0, 100, 50),
                  target: selfLoop
                      ? const Rect.fromLTWH(0, 0, 100, 50)
                      : const Rect.fromLTWH(200, 200, 100, 50),
                  orientation: orientation,
                  feedback: feedback,
                  selfLoop: selfLoop,
                  sourceCount: 3,
                  targetCount: 2,
                  sourceIndex: 1,
                  waypoints: waypoints,
                );
                for (final router in routers) {
                  final route = router.route(r),
                      endpoints = router.resolveEndpoints(r)!;
                  expect((route.points.first, route.points.last), endpoints);
                }
              }
            }
          }
        }
      }
    },
  );

  test('self loops leave explicit ports on their actual sides', () {
    const rect = Rect.fromLTWH(0, 0, 100, 100);
    final ports = [
      rect.topCenter,
      rect.centerRight,
      rect.bottomCenter,
      rect.centerLeft,
    ];
    for (final start in ports) {
      for (final end in ports.where((p) => p != start)) {
        final route = const OrthogonalEdgeRouter(clearance: 64).route(
          EdgeRouteRequest(
            source: rect,
            target: rect,
            sourcePort: start,
            targetPort: end,
            selfLoop: true,
          ),
        );
        expect(route.avoidedObstacles, true, reason: '$start -> $end');
        final vectors = [
          const Offset(0, -1),
          const Offset(1, 0),
          const Offset(0, 1),
          const Offset(-1, 0),
        ];
        final departure = route.points[1] - start;
        final arrival = route.points[route.points.length - 2] - end;
        final sourceNormal = vectors[ports.indexOf(start)];
        final targetNormal = vectors[ports.indexOf(end)];
        expect(
          departure.dx * sourceNormal.dx + departure.dy * sourceNormal.dy,
          greaterThan(0),
        );
        expect(
          arrival.dx * targetNormal.dx + arrival.dy * targetNormal.dy,
          greaterThan(0),
        );
        expect(pathAvoidsRectangles(route.points, [rect]), true);
        for (var i = 1; i < route.points.length; i++) {
          expect(
            route.points[i].dx == route.points[i - 1].dx ||
                route.points[i].dy == route.points[i - 1].dy,
            true,
          );
        }
      }
    }
  });
}
