import 'dart:async';
import 'dart:convert';
import 'package:dgramz/src/diagram/worker/message_executor_native.dart';
import 'dart:io';
import 'dart:math' as math;
import 'package:dgramz/diagram_layout.dart';
import 'package:dgramz/src/diagram/layouts/layered_layout.dart';

/// Reproducible headless qualification. This measures geometry/transport only;
/// it must not be presented as Flutter frame or browser-interaction evidence.
Future<void> main(List<String> args) async {
  final count = args.isEmpty ? 100 : int.parse(args.first);
  final iterations = args.length < 2 ? 5 : int.parse(args[1]);
  final backend = args.length < 3 ? 'direct' : args[2];
  if (!['direct', 'native', 'javascript'].contains(backend)) {
    throw ArgumentError('Backend must be direct, native, or javascript');
  }
  if (iterations < 1 || iterations > 100) {
    throw ArgumentError('Use 1–100 samples');
  }
  if (count < 2 || count > 10000) throw ArgumentError('Use 2–10000 nodes');
  final graph = DiagramGraph(
    nodes: [for (var i = 0; i < count; i++) 'n$i'],
    edges: [
      for (var i = 1; i < count; i++)
        DiagramEdge(id: 'e$i', source: 'n${(i - 1) ~/ 3}', target: 'n$i'),
      for (var i = 7; i < count; i += 11)
        DiagramEdge(id: 'cross$i', source: 'n${i ~/ 2}', target: 'n$i'),
    ],
  );
  final request = LayoutRequest(
    graph: graph,
    sizes: {
      for (var i = 0; i < count; i++)
        'n$i': Size(80 + (i % 4) * 20, 50 + (i % 3) * 15),
    },
    spacing: 35,
    runSpacing: 90,
  );
  const layout = LayeredLayout();
  const router = OrthogonalEdgeRouter(optimizationBudget: 8);
  // Warm up JIT paths separately from reported samples.
  layout.layout(request);
  final samples = <Map<String, Object?>>[];
  var payloadBytes = 0, routeConflicts = 0;
  var unavoidedIds = <String>[];
  for (var run = 0; run < iterations; run++) {
    final clock = Stopwatch()..start();
    final placed = layout.layout(request);
    final layoutTime = clock.elapsedMicroseconds;
    final rectangles = {
      for (final id in graph.nodeIds)
        id: placed.positions[id]! & request.sizes[id]!,
    };
    final obstacles = rectangles.values.toList(growable: false);
    final requests = {
      for (final edge in graph.edges)
        edge.id: EdgeRouteRequest(
          source: rectangles[edge.source]!,
          target: rectangles[edge.target]!,
          obstacles: obstacles,
          orientation: request.orientation,
        ),
    };
    clock.reset();
    final payload = jsonEncode(RoutingProtocol.encode(router, requests));
    payloadBytes = utf8.encode(payload).length;
    final encodingTime = clock.elapsedMicroseconds;
    clock.reset();
    var heartbeatCount = 0, maxHeartbeatGapUs = 0, lastHeartbeatUs = 0;
    final heartbeat = Timer.periodic(const Duration(milliseconds: 5), (_) {
      final now = clock.elapsedMicroseconds;
      maxHeartbeatGapUs = math.max(maxHeartbeatGapUs, now - lastHeartbeatUs);
      lastHeartbeatUs = now;
      heartbeatCount++;
    });
    late Map<String, EdgeRoute> routes;
    try {
      switch (backend) {
        case 'native':
          final job = startMessage(jsonDecode(payload) as Map<String, dynamic>);
          routes = RoutingProtocol.decode(await job.result, requests.keys);
        case 'javascript':
          final process = await Process.start('node', ['tool/worker_host.cjs']);
          final output = utf8.decoder.bind(process.stdout).join();
          final errors = utf8.decoder.bind(process.stderr).join();
          process.stdin.write(payload);
          await process.stdin.close();
          final code = await process.exitCode.timeout(
            const Duration(seconds: 30),
            onTimeout: () {
              process.kill();
              throw TimeoutException('Compiled worker benchmark timed out');
            },
          );
          if (code != 0) throw StateError(await errors);
          routes = RoutingProtocol.decode(
            jsonDecode(await output) as Map,
            requests.keys,
          );
        default:
          routes = router.routeAll(requests);
      }
    } finally {
      maxHeartbeatGapUs = math.max(
        maxHeartbeatGapUs,
        clock.elapsedMicroseconds - lastHeartbeatUs,
      );
      heartbeat.cancel();
    }
    final routingTime = clock.elapsedMicroseconds;
    unavoidedIds = routes.entries
        .where((e) => !e.value.avoidedObstacles)
        .map((e) => e.key)
        .toList();
    routeConflicts = routes.values
        .where((route) => !route.avoidedObstacles)
        .length;
    // The protocol result must match the direct routes for the same fixture.
    if (run == 0) {
      final remote = RoutingProtocol.decode(
        RoutingProtocol.execute(jsonDecode(payload) as Map),
        requests.keys,
      );
      for (final id in routes.keys) {
        if (jsonEncode(routes[id]!.points.map((p) => [p.dx, p.dy]).toList()) !=
            jsonEncode(remote[id]!.points.map((p) => [p.dx, p.dy]).toList())) {
          throw StateError('Protocol mismatch for $id');
        }
      }
    }
    samples.add({
      'layoutUs': layoutTime,
      'routingUs': routingTime,
      'encodingUs': encodingTime,
      'hostTimerTicksDuringRouting': heartbeatCount,
      'maxHostTimerGapUs': maxHeartbeatGapUs,
    });
  }
  Map<String, int> summarize(String key) {
    final values = samples.map((sample) => sample[key] as int).toList()..sort();
    return {
      'median': values[values.length ~/ 2],
      'p95':
          values[math.min(values.length - 1, (values.length * .95).ceil() - 1)],
    };
  }

  stdout.writeln(
    const JsonEncoder.withIndent('  ').convert({
      'fixture': 'variable-size-ternary-with-cross-links-v1',
      'nodes': count,
      'backend': backend,
      'edges': graph.edges.length,
      'environment': {
        'os': Platform.operatingSystem,
        'osVersion': Platform.operatingSystemVersion,
        'dart': Platform.version,
        'processors': Platform.numberOfProcessors,
      },
      'layoutUs': summarize('layoutUs'),
      'routingUs': summarize('routingUs'),
      'encodingUs': summarize('encodingUs'),
      'maxHostTimerGapUs': summarize('maxHostTimerGapUs'),
      'requestBytes': payloadBytes,
      'unavoidedRoutes': routeConflicts,
      'unavoidedEdgeIds': unavoidedIds,
      'peakProcessRssBytes': ProcessInfo.maxRss,
      'samples': samples,
      'scope':
          'Headless geometry; remote backend timings include startup, transport, and decoding. JavaScript uses Node worker_threads, not a browser. Host timer gaps are not frame timings. Excludes widget measurement, labels, panning, GPU frames, and browser heap.',
    }),
  );
}
