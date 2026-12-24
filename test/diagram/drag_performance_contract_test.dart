import 'dart:math';
import 'dart:ui';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/lane_list.dart';
import 'package:flutter_test/flutter_test.dart';

/// Work limits behind smooth dragging, expressed as behaviour, not timings.
void main() {
  test('incremental contribution equals the full scene objective', () {
    final random = Random(11);
    List<Offset> route() {
      var p = Offset(random.nextInt(30) * 6.0, random.nextInt(30) * 6.0);
      return [
        p,
        for (var i = 0; i < 4; i++)
          p += i.isEven
              ? Offset(random.nextInt(21) * 6.0 - 60, 0)
              : Offset(0, random.nextInt(21) * 6.0 - 60),
      ];
    }

    for (var trial = 0; trial < 200; trial++) {
      final scene = [for (var i = 0; i < 12; i++) route()];
      final slot = random.nextInt(scene.length), candidate = route();
      final contribution = RouteContribution(
        scene.map(ScoredPath.new).toList(),
        separation: 12,
        bendPenalty: 24,
        crossingPenalty: 80,
        overlapPenalty: 8,
        contactPenalty: 120,
      );
      final before = RouteQuality.measure(scene).cost();
      final after = RouteQuality.measure([...scene]..[slot] = candidate).cost();
      expect(
        contribution.of(slot, candidate) - contribution.of(slot, scene[slot]),
        closeTo(after - before, 1e-6),
      );
    }
  });

  test('lane layers do not observe later additions to their base', () {
    final base = LaneList([
      const [Offset.zero, Offset(10, 0)],
    ]);
    final layer = LaneList.over(base)..add(const [Offset(0, 5), Offset(9, 5)]);
    base.add(const [Offset(0, 9), Offset(9, 9)]);
    expect(layer, hasLength(2));
    expect(layer.segmentCount, 2);
    expect(layer.segmentsNear(null, 12), hasLength(8));
    expect(base.segmentsNear(null, 12), hasLength(8));
  });

  test('a distant change does not reroute an unrelated branch', () {
    final cache = IncrementalBranchRouter(const BranchRouter());
    BranchRoute route(List<List<Offset>> lanes) {
      cache.beginScene();
      return cache.route(
        origin: const Offset(50, 40),
        parentBounds: const Rect.fromLTWH(0, 0, 100, 40),
        targets: const {'a': Rect.fromLTWH(0, 140, 100, 40)},
        obstacles: const [
          Rect.fromLTWH(0, 0, 100, 40),
          Rect.fromLTWH(0, 140, 100, 40),
        ],
        orientation: GraphOrientation.topToBottom,
        router: const OrthogonalEdgeRouter(),
        occupiedRoutes: lanes,
      );
    }

    final first = route([
      const [Offset(900, 0), Offset(900, 90)],
    ]);
    expect(
      route([
        const [Offset(950, 0), Offset(950, 90)],
      ]),
      same(first),
    );
    expect(cache.reused, 1);
    route([
      const [Offset(0, 90), Offset(120, 90)],
    ]);
    expect(cache.recomputed, 1, reason: 'A lane beside the branch matters');
  });

  test('provisional drag routes are solved again once movement settles', () {
    final router = _CountingRouter();
    final cache = IncrementalRouter(router);
    const requests = {
      'e': EdgeRouteRequest(
        source: Rect.fromLTWH(0, 0, 40, 20),
        target: Rect.fromLTWH(200, 200, 40, 20),
      ),
    };
    cache
      ..provisional = true
      ..routeAll(requests)
      ..routeAll(requests);
    expect((router.settled, router.quick.calls), (0, 1));
    cache
      ..provisional = false
      ..routeAll(requests)
      ..routeAll(requests);
    expect((router.settled, router.quick.calls), (1, 1));
    cache
      ..provisional = true
      ..routeAll(requests);
    expect(router.quick.calls, 1, reason: 'Settled routes remain valid');
  });
}

class _QuickRouter extends StraightEdgeRouter {
  int calls = 0;
  @override
  EdgeRoute route(EdgeRouteRequest r) {
    calls++;
    return EdgeRoute(super.route(r).points);
  }
}

class _CountingRouter extends StraightEdgeRouter {
  int settled = 0;
  final quick = _QuickRouter();
  @override
  EdgeRouter get interactive => quick;
  @override
  EdgeRoute route(EdgeRouteRequest r) {
    settled++;
    return EdgeRoute(super.route(r).points);
  }
}
