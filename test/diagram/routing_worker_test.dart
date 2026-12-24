import 'dart:convert';
import 'dart:io';
import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/worker/routing_protocol.dart';
import 'package:dgramz/src/diagram/worker/geometry_protocol.dart';
import 'package:dgramz/src/diagram/worker/message_executor_native.dart';

Map<String, EdgeRouteRequest> fixture(GraphOrientation orientation) => {
  'first': EdgeRouteRequest(
    source: const Rect.fromLTWH(-150, -120, 80, 60),
    target: const Rect.fromLTWH(170, 100, 110, 80),
    orientation: orientation,
    obstacles: const [Rect.fromLTWH(-10, -30, 90, 150)],
  ),
  'parallel': EdgeRouteRequest(
    source: const Rect.fromLTWH(-150, -120, 80, 60),
    target: const Rect.fromLTWH(170, 100, 110, 80),
    orientation: orientation,
    parallelIndex: 1,
    sourceCount: 2,
    targetCount: 2,
    sourceIndex: 1,
    targetIndex: 1,
    obstacles: const [Rect.fromLTWH(-10, -30, 90, 150)],
  ),
  'loop': EdgeRouteRequest(
    source: const Rect.fromLTWH(170, 100, 110, 80),
    target: const Rect.fromLTWH(170, 100, 110, 80),
    orientation: orientation,
    selfLoop: true,
  ),
};

void compare(Map<String, EdgeRoute> a, Map<String, EdgeRoute> b) {
  expect(a.keys, unorderedEquals(b.keys));
  for (final id in a.keys) {
    expect(a[id]!.points, b[id]!.points, reason: id);
    expect(a[id]!.avoidedObstacles, b[id]!.avoidedObstacles, reason: id);
  }
}

void main() {
  test('exhausted search retains the cheaper feasible congested path', () {
    final result = const OrthogonalEdgeRouter(searchLimit: 1).route(
      const EdgeRouteRequest(
        source: Rect.fromLTWH(0, 0, 20, 20),
        target: Rect.fromLTWH(200, 150, 20, 20),
        orientation: GraphOrientation.leftToRight,
        occupiedRoutes: [
          [Offset(0, 10), Offset(250, 10)],
          [Offset(30, 160), Offset(60, 160)],
        ],
      ),
    );
    expect(result.avoidedObstacles, isTrue);
    // The old incumbent bends near the source. A certified two-bend middle
    // corridor may improve it further, so assert cost rather than a bend's x.
    const occupied = [
      [Offset(0, 10), Offset(250, 10)],
      [Offset(30, 160), Offset(60, 160)],
    ];
    final previous = RouteQuality.measure([
      ...occupied,
      [
        const Offset(20, 10),
        const Offset(36, 10),
        const Offset(36, 160),
        const Offset(200, 160),
      ],
    ]);
    final actual = RouteQuality.measure([...occupied, result.points]);
    expect(
      actual.cost(),
      lessThanOrEqualTo(previous.cost()),
      reason:
          'Do not replace a good incumbent with a congestion-blind fallback',
    );
  });
  test('open Manhattan connections do not exhaust a tiny search budget', () {
    final route = const OrthogonalEdgeRouter(searchLimit: 1).route(
      EdgeRouteRequest(
        source: const Rect.fromLTWH(0, 0, 20, 20),
        target: const Rect.fromLTWH(150, 100, 20, 20),
        orientation: GraphOrientation.leftToRight,
      ),
    );
    expect(route.avoidedObstacles, isTrue);
    var length = 0.0;
    for (var i = 1; i < route.points.length; i++) {
      final delta = route.points[i] - route.points[i - 1];
      expect(delta.dx == 0 || delta.dy == 0, isTrue);
      length += delta.distance;
    }
    final span = route.points.last - route.points.first;
    expect(length, closeTo(span.dx.abs() + span.dy.abs(), .000001));
  });
  test(
    'incremental worker reroutes only paths affected by a new obstacle',
    () async {
      final router = IncrementalRouter(const OrthogonalEdgeRouter());
      final session = RoutingSession();
      addTearDown(session.cancel);
      Map<String, EdgeRouteRequest> requests(List<Rect> obstacles) => {
        for (var i = 0; i < 2; i++)
          '$i': EdgeRouteRequest(
            source: Rect.fromLTWH(0, i * 200, 20, 20),
            target: Rect.fromLTWH(150, i * 200, 20, 20),
            orientation: GraphOrientation.leftToRight,
            obstacles: obstacles,
          ),
      };
      final first = await router.routeAllAsync(requests([]), session);
      final second = await router.routeAllAsync(
        requests([const Rect.fromLTWH(70, 0, 20, 20)]),
        session,
      );
      expect(router.reused, 1);
      expect(router.recomputed, 1);
      expect(second['1']!.points, first['1']!.points);
      expect(second['0']!.points, isNot(first['0']!.points));
      expect(second.values.every((r) => r.avoidedObstacles), isTrue);
      expect(session.remoteOperations, 2);
      session.cancel();
      await expectLater(
        router.routeAllAsync(requests([]), session),
        throwsA(isA<GeometryCancelled>()),
      );
    },
  );
  test(
    'unknown geometry operations fail in native and shared dispatch',
    () async {
      final message = <String, Object?>{'operation': 'unknown', 'version': 1};
      expect(() => executeGeometryMessage(message), throwsFormatException);
      final execution = startMessage(message);
      await expectLater(
        execution.result,
        throwsA(
          isA<StateError>().having(
            (e) => e.message,
            'message',
            contains('Unknown geometry operation'),
          ),
        ),
      );
    },
  );

  test(
    'worker batches share obstacle data without changing routing results',
    () {
      final obstacles = [
        for (var i = 0; i < 100; i++) Rect.fromLTWH(i * 10, 1000, 5, 5),
      ];
      final requests = {
        for (var i = 0; i < 50; i++)
          '$i': EdgeRouteRequest(
            source: const Rect.fromLTWH(0, 0, 10, 10),
            target: const Rect.fromLTWH(100, 0, 10, 10),
            obstacles: i.isEven ? obstacles : List.of(obstacles),
          ),
      };
      final message = RoutingProtocol.encode(
        const StraightEdgeRouter(),
        requests,
      );
      expect((message['obstacleSets'] as List).length, 1);
      expect(jsonEncode(message).length, lessThan(30000));
      compare(
        RoutingProtocol.decode(RoutingProtocol.execute(message), requests.keys),
        const StraightEdgeRouter().routeAll(requests),
      );
    },
  );
  test('JSON protocol preserves every built-in router and orientation', () {
    for (final router in <EdgeRouter>[
      const StraightEdgeRouter(distributePorts: false),
      const OrthogonalEdgeRouter(clearance: 64, bendPenalty: 0),
      const OrthogonalEdgeRouter(
        clearance: 39,
        feedbackSide: PortSide.left,
        selfLoopSide: PortSide.top,
        distributePorts: false,
      ),
      const PolylineEdgeRouter(clearance: 20),
    ]) {
      for (final direction in GraphOrientation.values) {
        final requests = fixture(direction);
        final encoded =
            jsonDecode(jsonEncode(RoutingProtocol.encode(router, requests)))
                as Map;
        final reply =
            jsonDecode(jsonEncode(RoutingProtocol.execute(encoded))) as Map;
        compare(
          RoutingProtocol.decode(reply, requests.keys),
          router.routeAll(requests),
        );
      }
    }
  });

  test('compiled browser worker matches actual synchronous geometry', () async {
    for (final router in <EdgeRouter>[
      const OrthogonalEdgeRouter(clearance: 64),
      const PolylineEdgeRouter(),
    ]) {
      final requests = fixture(GraphOrientation.leftToRight);
      final process = await Process.start('node', [
        'tool/worker_host.cjs',
        'assets/diagram_worker.js',
      ]);
      process.stdin.write(jsonEncode(RoutingProtocol.encode(router, requests)));
      await process.stdin.close();
      final output = utf8.decoder.bind(process.stdout).join();
      final errors = utf8.decoder.bind(process.stderr).join();
      expect(
        await process.exitCode.timeout(
          const Duration(seconds: 30),
          onTimeout: () {
            process.kill();
            throw StateError('Worker parity timed out');
          },
        ),
        0,
        reason: await errors,
      );
      compare(
        RoutingProtocol.decode(jsonDecode(await output) as Map, requests.keys),
        router.routeAll(requests),
      );
    }
  });

  test(
    'native execution owns cancellation and reports transfer diagnostics',
    () async {
      final requests = fixture(GraphOrientation.topToBottom);
      RoutingRunDiagnostics? report;
      final job = startRouting(
        const OrthogonalEdgeRouter(),
        requests,
        onDiagnostics: (d) => report = d,
      );
      compare(
        await job.result,
        const OrthogonalEdgeRouter().routeAll(requests),
      );
      expect(report!.edges, 3);
      expect(report!.requestBytes, greaterThan(0));
      final cancelled = startRouting(const OrthogonalEdgeRouter(), requests);
      final expectation = expectLater(
        cancelled.result,
        throwsA(isA<GeometryCancelled>()),
      );
      cancelled.cancel();
      await expectation;
    },
  );

  test(
    'scheduler discards superseded work and rejects use after dispose',
    () async {
      final scheduler = RoutingScheduler();
      final first = scheduler.schedule(
        const OrthogonalEdgeRouter(),
        fixture(GraphOrientation.topToBottom),
      );
      final second = scheduler.schedule(
        const StraightEdgeRouter(),
        fixture(GraphOrientation.leftToRight),
      );
      expect(await first, isNull);
      expect(await second, isNotNull);
      scheduler.dispose();
      await expectLater(
        scheduler.schedule(const StraightEdgeRouter(), {}),
        throwsStateError,
      );
    },
  );

  test('protocol rejects mismatched identity and unsupported versions', () {
    expect(
      () => RoutingProtocol.execute({'version': 8}),
      throwsFormatException,
    );
    final reply = RoutingProtocol.execute(
      RoutingProtocol.encode(
        const StraightEdgeRouter(),
        fixture(GraphOrientation.topToBottom),
      ),
    );
    expect(
      () => RoutingProtocol.decode(reply, ['different']),
      throwsFormatException,
    );
  });
}
