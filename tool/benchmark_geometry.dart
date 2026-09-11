import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;
import 'package:dgramz/diagram_layout.dart';
import 'package:dgramz/src/diagram/layouts/layered_layout.dart';

/// Reproducible headless qualification. This measures geometry/transport only;
/// it must not be presented as Flutter frame or browser-interaction evidence.
void main(List<String> args) {
  final count = args.isEmpty ? 100 : int.parse(args.first);
  final iterations = args.length < 2 ? 5 : int.parse(args[1]);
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
    final routes = router.routeAll(requests);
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
      'requestBytes': payloadBytes,
      'unavoidedRoutes': routeConflicts,
      'unavoidedEdgeIds': unavoidedIds,
      'peakProcessRssBytes': ProcessInfo.maxRss,
      'samples': samples,
      'scope':
          'Headless geometry and JSON transport; excludes widget measurement, panning, GPU frames, browser heap, and worker startup.',
    }),
  );
}
