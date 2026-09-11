import 'dart:convert';
import 'dart:io';
import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/worker/routing_protocol.dart';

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
