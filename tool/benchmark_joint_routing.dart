// Native placement, routing, measured labels and joint refinement benchmark.
// Excludes Flutter painting, browser frames and the outer arrangement coordinator.
import 'dart:convert';
import 'dart:io';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'experiments/channel_fixture.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  test(
    'measure native placement and joint label routing',
    () {
      const output = String.fromEnvironment(
        'BENCH_OUTPUT',
        defaultValue: '/tmp/native-arrangement.json',
      );
      final results = <Object>[];
      for (final count in [30, 100, 250]) {
        for (final cross in [false, true]) {
          final clock = Stopwatch()..start();
          final f = channelFixture(count, cross, 90);
          final layoutUs = clock.elapsedMicroseconds;
          final nodes = {for (final id in f.graph.nodeIds) id: Node(data: id)};
          final sizes = <String, Size>{};
          final measure = Stopwatch()..start();
          for (final e in f.graph.edges) {
            final p = TextPainter(
              text: TextSpan(
                text: 'Relation ${e.id}',
                style: const TextStyle(fontSize: 12),
              ),
              textDirection: TextDirection.ltr,
            )..layout();
            sizes[e.id] = p.size;
            p.dispose();
          }
          final measureUs = measure.elapsedMicroseconds;
          List<EdgeInfo<String>> info(Map<String, EdgeRoute> routes) => [
            for (final e in f.graph.edges)
              EdgeInfo(
                id: e.id,
                type: EdgeType.diagram,
                source: nodes[e.source]!,
                target: nodes[e.target]!,
                orientation: GraphOrientation.topToBottom,
                points: routes[e.id]!.points,
                baseStyle: const EdgeStyle(),
              ),
          ];
          const router = OrthogonalEdgeRouter();
          var routingUs = 0, routingCalls = 0;
          Map<String, EdgeRoute> route(Map<String, EdgeRouteRequest> requests) {
            final timer = Stopwatch()..start();
            final routes = router.routeAll(requests);
            routingUs += timer.elapsedMicroseconds;
            routingCalls++;
            return routes;
          }

          final solved = LabelRoutingOptimizer.solve<String>(
            initial: info(route(f.requests)),
            reroute: (labels) => info(
              route({
                for (final e in f.requests.entries)
                  e.key: EdgeRouteRequest(
                    source: e.value.source,
                    target: e.value.target,
                    sourceIndex: e.value.sourceIndex,
                    sourceCount: e.value.sourceCount,
                    targetIndex: e.value.targetIndex,
                    targetCount: e.value.targetCount,
                    obstacles: [
                      ...f.obstacles,
                      for (final l in labels.entries)
                        if (l.key != e.key) l.value,
                    ],
                  ),
              }),
            ),
            labelSizes: sizes,
            nodeBounds: f.obstacles,
            graphSize: f.placed.bounds.size,
            config: const EdgeLabelConfig(
              anchor: EdgeLabelAnchor.longestSegment,
            ),
            linePaint: Paint(),
            options: const LabelRoutingOptions(maxPasses: 2),
          );
          final elapsed = clock.elapsedMicroseconds;
          results.add({
            'nodes': count,
            'crossLinks': cross,
            'totalUs': elapsed,
            'layoutUs': layoutUs,
            'measurementUs': measureUs,
            'routingUs': routingUs,
            'routingCalls': routingCalls,
            'labelUs': elapsed - layoutUs - measureUs - routingUs,
            'remainingConflicts': solved.remainingConflicts,
            'routes': {
              for (final e in solved.edges)
                e.id: [
                  for (final p in e.points) [p.dx, p.dy],
                ],
            },
            'labels': {
              for (final e in solved.labels.entries)
                e.key: [
                  e.value.bounds.left,
                  e.value.bounds.top,
                  e.value.bounds.width,
                  e.value.bounds.height,
                ],
            },
          });
          File(output).writeAsStringSync(jsonEncode(results));
          // ignore: avoid_print
          print(
            'Measured $count nodes, crossLinks=$cross, algorithm=${(elapsed - measureUs) / 1000} ms',
          );
        }
      }
    },
    timeout: const Timeout(Duration(minutes: 5)),
  );
}
