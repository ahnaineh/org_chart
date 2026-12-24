// flutter test tool/qualify_elk_reference.dart --reporter expanded
// Exports actual test-font label measurements and a fresh Dgramz baseline.
import 'dart:convert';
import 'dart:io';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'experiments/channel_fixture.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  test(
    'export matched ELK fixtures and Dgramz baseline',
    () {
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
          final solved = LabelRoutingOptimizer.solve<String>(
            initial: info(router.routeAll(f.requests)),
            reroute: (labels) => info(
              router.routeAll({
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
          final ids = f.graph.nodeIds.toList();
          final inputNodes = [
            for (var i = 0; i < ids.length; i++)
              {
                'id': ids[i],
                'width': f.obstacles[i].width,
                'height': f.obstacles[i].height,
              },
          ];
          final inputEdges = [
            for (final e in f.graph.edges)
              {
                'id': e.id,
                'source': e.source,
                'target': e.target,
                'sourcePortX':
                    f.requests[e.id]!.source.width *
                    (f.requests[e.id]!.sourceIndex + 1) /
                    (f.requests[e.id]!.sourceCount + 1),
                'targetPortX':
                    f.requests[e.id]!.target.width *
                    (f.requests[e.id]!.targetIndex + 1) /
                    (f.requests[e.id]!.targetCount + 1),
                'labelWidth': sizes[e.id]!.width,
                'labelHeight': sizes[e.id]!.height,
              },
          ];
          results.add({
            'count': count,
            'crossLinks': cross,
            'warmup': count == 30,
            'nodes': inputNodes,
            'edges': inputEdges,
            'baseline': {
              'totalUs': elapsed,
              'measurementUs': measureUs,
              'layoutUs': layoutUs,
              'algorithmUs': elapsed - measureUs,
              'remainingConflicts': solved.remainingConflicts,
              'nodes': [
                for (var i = 0; i < ids.length; i++)
                  {
                    ...inputNodes[i],
                    'x': f.obstacles[i].left,
                    'y': f.obstacles[i].top,
                  },
              ],
              'edges': [
                for (final e in solved.edges)
                  {
                    'id': e.id,
                    'points': [
                      for (final p in e.points) {'x': p.dx, 'y': p.dy},
                    ],
                    'label': {
                      'x': solved.labels[e.id]!.bounds.left,
                      'y': solved.labels[e.id]!.bounds.top,
                      'width': solved.labels[e.id]!.bounds.width,
                      'height': solved.labels[e.id]!.bounds.height,
                    },
                  },
              ],
            },
          });
          // Persist completed fixtures so an interrupted benchmark retains evidence.
          File(
            '/tmp/dgramz-elk-fixtures.json',
          ).writeAsStringSync(jsonEncode({'fixtures': results}));
          // ignore: avoid_print
          print(
            'Exported $count nodes, crossLinks=$cross, algorithm=${(elapsed - measureUs) / 1000} ms',
          );
        }
      }
    },
    timeout: const Timeout(Duration(minutes: 5)),
  );
}
