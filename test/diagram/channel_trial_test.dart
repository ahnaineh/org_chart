import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/diagram_layout.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';
import '../../tool/experiments/channel_edge_router.dart';

void main() {
  for (final orientation in GraphOrientation.values) {
    test('trial preserves ports and avoids bodies for ${orientation.name}', () {
      Offset transform(Offset p) {
        final y = orientation.isReversed ? -p.dy : p.dy;
        return orientation.isVertical ? Offset(p.dx, y) : Offset(y, p.dx);
      }

      Rect rect(Rect r) =>
          Rect.fromPoints(transform(r.topLeft), transform(r.bottomRight));
      final source = rect(const Rect.fromLTWH(100, 0, 100, 50));
      final targets = [
        rect(const Rect.fromLTWH(0, 200, 100, 50)),
        rect(const Rect.fromLTWH(200, 200, 100, 50)),
      ];
      final requests = {
        for (var i = 0; i < 2; i++)
          '$i': EdgeRouteRequest(
            source: source,
            target: targets[i],
            orientation: orientation,
            sourcePort: transform(Offset(125.0 + 50 * i, 50)),
            targetPort: transform(Offset(50.0 + 200 * i, 200)),
            obstacles: [source, ...targets],
          ),
      };
      var fast = 0;
      final router = ChannelEdgeRouter(onPlan: (a, _, _) => fast = a);
      final result = router.routeAll(requests);
      expect(fast, 2);
      for (final e in requests.entries) {
        final points = result[e.key]!.points;
        expect(points.first, e.value.sourcePort);
        expect(points.last, e.value.targetPort);
        expect(pathAvoidsRectangles(points, [source, ...targets]), isTrue);
        for (var i = 1; i < points.length; i++) {
          expect(
            points[i].dx == points[i - 1].dx ||
                points[i].dy == points[i - 1].dy,
            isTrue,
          );
        }
      }
      final reversed = router.routeAll(
        Map.fromEntries(requests.entries.toList().reversed),
      );
      for (final id in result.keys) {
        expect(reversed[id]!.points, result[id]!.points);
      }
    });
  }
  test(
    'trial delegates constrained routes without changing waypoint semantics',
    () {
      const request = EdgeRouteRequest(
        source: Rect.fromLTWH(0, 0, 50, 50),
        target: Rect.fromLTWH(200, 200, 50, 50),
        waypoints: [Offset(100, 100)],
      );
      expect(
        const ChannelEdgeRouter().routeAll({'edge': request})['edge']!.points,
        const OrthogonalEdgeRouter().routeAll({
          'edge': request,
        })['edge']!.points,
      );
    },
  );
  test('trial falls back if an obstacle blocks its planned lane', () {
    const source = Rect.fromLTWH(0, 0, 50, 50),
        target = Rect.fromLTWH(200, 200, 50, 50);
    const obstacle = Rect.fromLTWH(90, 60, 80, 120);
    const request = EdgeRouteRequest(
      source: source,
      target: target,
      obstacles: [source, target, obstacle],
    );
    var fast = -1;
    final route = ChannelEdgeRouter(
      onPlan: (a, _, _) => fast = a,
    ).routeAll({'edge': request})['edge']!;
    expect(fast, 0);
    expect(
      pathAvoidsRectangles(route.points, [source, target, obstacle]),
      isTrue,
    );
  });
}
