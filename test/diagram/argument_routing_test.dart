import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  test('sink ranking places a short argument immediately above its root', () {
    final graph = DiagramGraph(
      nodes: ['a', 'b', 'c', 'd', 'short', 'qualifies', 'root'],
      edges: const [
        DiagramEdge(id: 'ab', source: 'a', target: 'b'),
        DiagramEdge(id: 'bc', source: 'b', target: 'c'),
        DiagramEdge(id: 'cd', source: 'c', target: 'd'),
        DiagramEdge(id: 'dr', source: 'd', target: 'root'),
        DiagramEdge(id: 'sq', source: 'short', target: 'qualifies'),
        DiagramEdge(id: 'qr', source: 'qualifies', target: 'root'),
      ],
    );
    final r = LayoutRequest(
      graph: graph,
      sizes: {for (final id in graph.nodeIds) id: const Size(60, 40)},
      runSpacing: 30,
    );
    final source = const LayeredLayout(ranking: LayerRanking.sources).layout(r);
    const sinkAlgorithm = LayeredLayout(ranking: LayerRanking.sinks);
    final sink = sinkAlgorithm.layout(r),
        compact = const LayeredLayout().layout(r);
    expect(
      sink.positions['root']!.dy - sink.positions['qualifies']!.dy,
      closeTo(70, 1e-7),
    );
    expect(
      compact.positions['root']!.dy - compact.positions['qualifies']!.dy,
      lessThan(
        source.positions['root']!.dy - source.positions['qualifies']!.dy,
      ),
    );
    expect(
      LayoutProtocol.readAlgorithm(
        LayoutProtocol.algorithm(sinkAlgorithm),
      ).layout(r).positions,
      sink.positions,
    );
    for (final e in graph.edges) {
      expect(
        sink.positions[e.target]!.dy,
        greaterThan(sink.positions[e.source]!.dy),
      );
    }
  });

  test(
    'ambiguous bend contacts cost more than a proper crossing; shared tips are legal',
    () {
      final ambiguous = RouteQuality.measure([
        [const Offset(0, 50), const Offset(50, 50), const Offset(50, 100)],
        [const Offset(50, 0), const Offset(50, 50), const Offset(100, 50)],
      ]);
      expect(ambiguous.contacts, 1);
      final shared = RouteQuality.measure([
        [const Offset(0, 50), const Offset(50, 50)],
        [const Offset(50, 0), const Offset(50, 50)],
      ]);
      expect(shared.contacts, 0);
      final near = RouteQuality.measure([
        [Offset.zero, const Offset(100, 0)],
        [const Offset(0, 2), const Offset(100, 2)],
      ]);
      expect(near.overlap, 0);
      expect(near.proximity, greaterThan(0));
    },
  );
  test(
    'argument-map bottleneck routes remain safe and improve the scene objective',
    () {
      // Approximation of the supplied screenshot: pills are modeled as nodes.
      // This tests geometry, not the application's unknown semantic topology.
      final boxes = <String, Rect>{
        for (var i = 0; i < 6; i++)
          'top$i': Rect.fromLTWH(63 + i * 203, 99, 185, 68),
        'q1': const Rect.fromLTWH(456, 210, 60, 40),
        'q2': const Rect.fromLTWH(533, 210, 60, 40),
        'c1': const Rect.fromLTWH(611, 210, 69, 40),
        'c2': const Rect.fromLTWH(714, 210, 69, 40),
        'c3': const Rect.fromLTWH(800, 210, 69, 40),
        'left': const Rect.fromLTWH(477, 292, 185, 68),
        'right': const Rect.fromLTWH(697, 292, 185, 68),
        'lc': const Rect.fromLTWH(578, 403, 85, 51),
        'rc': const Rect.fromLTWH(697, 403, 85, 51),
        'support': const Rect.fromLTWH(641, 497, 60, 40),
        'root': const Rect.fromLTWH(571, 579, 185, 87),
      };
      final pairs = [
        ('top0', 'q1'),
        ('top1', 'q2'),
        ('top2', 'c1'),
        ('top3', 'support'),
        ('top4', 'c2'),
        ('top5', 'c3'),
        ('q1', 'root'),
        ('q2', 'left'),
        ('c1', 'left'),
        ('c2', 'right'),
        ('c3', 'right'),
        ('left', 'lc'),
        ('right', 'rc'),
        ('lc', 'support'),
        ('lc', 'root'),
        ('support', 'root'),
        ('rc', 'root'),
      ];
      final requests = <String, EdgeRouteRequest>{};
      for (var i = 0; i < pairs.length; i++) {
        final pair = pairs[i];
        final outgoing = pairs.where((p) => p.$1 == pair.$1).toList()
          ..sort(
            (a, b) => boxes[a.$2]!.center.dx.compareTo(boxes[b.$2]!.center.dx),
          );
        final incoming = pairs.where((p) => p.$2 == pair.$2).toList()
          ..sort(
            (a, b) => boxes[a.$1]!.center.dx.compareTo(boxes[b.$1]!.center.dx),
          );
        requests['e$i'] = EdgeRouteRequest(
          source: boxes[pair.$1]!,
          target: boxes[pair.$2]!,
          obstacles: boxes.values.toList(),
          sourceCount: outgoing.length,
          sourceIndex: outgoing.indexOf(pair),
          targetCount: incoming.length,
          targetIndex: incoming.indexOf(pair),
        );
      }
      final baseline = const OrthogonalEdgeRouter(
        clearance: 8,
        optimizationPasses: 0,
      ).routeAll(requests);
      final improved = const OrthogonalEdgeRouter(
        clearance: 8,
      ).routeAll(requests);
      expect(improved.values.every((r) => r.avoidedObstacles), isTrue);
      double cost(Map<String, EdgeRoute> routes) =>
          RouteQuality.measure(routes.values.map((r) => r.points)).cost();
      expect(cost(improved), lessThanOrEqualTo(cost(baseline) + 1e-6));
      final reversed = const OrthogonalEdgeRouter(
        clearance: 8,
      ).routeAll(Map.fromEntries(requests.entries.toList().reversed));
      for (final id in requests.keys) {
        expect(reversed[id]!.points, improved[id]!.points);
      }
    },
  );
}
