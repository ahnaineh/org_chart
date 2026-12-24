// Run with flutter test tool/qualify_channel_trial.dart --reporter expanded.
// Algorithm/label experiment, not browser or production surface qualification.
import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'experiments/channel_edge_router.dart';
import 'experiments/channel_fixture.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  test(
    'complete channel trial with measured labels',
    () {
      const align = bool.fromEnvironment('CHANNEL_ALIGN');
      const samples = int.fromEnvironment('CHANNEL_SAMPLES', defaultValue: 3);
      final records = <Object>[];
      for (final count in [30, 100, 250]) {
        for (final crossLinks in [false, true]) {
          // Probe includes lane planning and routing cost; retained in totals.
          final planning = Stopwatch()..start();
          final probe = channelFixture(
            count,
            crossLinks,
            90,
            alignParents: align,
          );
          var gap = 90.0;
          ChannelEdgeRouter(
            onPlan: (_, _, needed) => gap = math.max(gap, needed),
          ).routeAll(probe.requests);
          final planningUs = planning.elapsedMicroseconds;
          for (final spacing in {90.0, gap}) {
            for (final channel in [false, true]) {
              for (
                var sample = 0;
                sample < (count == 30 ? 1 : samples);
                sample++
              ) {
                final clock = Stopwatch()..start();
                final f = channelFixture(
                  count,
                  crossLinks,
                  spacing,
                  alignParents: align,
                );
                final layoutUs = clock.elapsedMicroseconds;
                var fast = 0, total = 0, calls = 0;
                final EdgeRouter router = channel
                    ? ChannelEdgeRouter(
                        onPlan: (a, b, _) {
                          fast += a;
                          total += b;
                          calls++;
                        },
                      )
                    : const OrthogonalEdgeRouter();
                final nodes = {
                  for (final id in f.graph.nodeIds)
                    id: Node(
                      data: id,
                      size: f
                          .obstacles[f.graph.nodeIds.toList().indexOf(id)]
                          .size,
                      renderPosition: f.placed.positions[id]!,
                    ),
                };
                List<EdgeInfo<String>> info(Map<String, EdgeRoute> routes) => [
                  for (final e in f.graph.edges)
                    EdgeInfo(
                      id: e.id,
                      type: EdgeType.diagram,
                      baseStyle: const EdgeStyle(),
                      source: nodes[e.source]!,
                      target: nodes[e.target]!,
                      orientation: GraphOrientation.topToBottom,
                      points: routes[e.id]!.points,
                    ),
                ];
                final initial = info(router.routeAll(f.requests));
                final routingUs = clock.elapsedMicroseconds - layoutUs;
                final sizes = <String, Size>{};
                for (final e in f.graph.edges) {
                  final painter = TextPainter(
                    text: TextSpan(
                      text: 'Relation ${e.id}',
                      style: const TextStyle(fontSize: 12),
                    ),
                    textDirection: TextDirection.ltr,
                  )..layout();
                  sizes[e.id] = painter.size;
                  painter.dispose();
                }
                final result = LabelRoutingOptimizer.solve<String>(
                  initial: initial,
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
                final totalUs = clock.elapsedMicroseconds;
                final q = RouteQuality.measure(
                  result.edges.map((e) => e.points),
                );
                expect(result.labels.length, f.graph.edges.length);
                expect(result.routeConflicts, 0);
                if (count != 30) {
                  records.add({
                    'alignedParents': align,
                    'nodes': count,
                    'crossLinks': crossLinks,
                    'spacing': spacing,
                    'router': channel ? 'channel' : 'orthogonal',
                    'sample': sample,
                    'layoutUs': layoutUs,
                    'routingUs': routingUs,
                    'measurementAndLabelSolveUs':
                        totalUs - layoutUs - routingUs,
                    'totalUs': totalUs,
                    'spacePlanningUs': spacing == 90 ? 0 : planningUs,
                    'boundsWidth': f.placed.bounds.width,
                    'boundsHeight': f.placed.bounds.height,
                    'fastEdgesAcrossPasses': fast,
                    'totalEdgesAcrossPasses': total,
                    'routingCalls': calls,
                    'labelConflicts': result.placementConflicts,
                    'remainingConflicts': result.remainingConflicts,
                    'routeConflicts': result.routeConflicts,
                    'labelPasses': result.passes,
                    'crossings': q.crossings,
                    'overlap': q.overlap,
                    'length': q.length,
                    'bends': q.bends,
                  });
                }
              }
            }
          }
          // ignore: avoid_print
          print(
            'Completed $count nodes crossLinks=$crossLinks, reserved gap=$gap',
          );
        }
      }
      File(
        align
            ? '/tmp/dgramz-channel-aligned-trial.json'
            : '/tmp/dgramz-channel-full-trial.json',
      ).writeAsStringSync(
        const JsonEncoder.withIndent('  ').convert({
          'scope':
              'Flutter test VM, warmed with 30-node fixtures. $samples samples per scenario. Actual TextPainter measurements using test fonts; layout, routing, and bounded joint label solver included. No widgets, transport, animation, or browser frames. Planning probe is separate and must be added for reserved-space totals.',
          'results': records,
        }),
      );
    },
    timeout: const Timeout(Duration(minutes: 10)),
  );
}
