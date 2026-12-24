import 'dart:math';
import 'dart:ui';

import 'package:dgramz/dgramz.dart';
import 'package:flutter_test/flutter_test.dart';

LayoutRequest requestFor(
  DiagramGraph graph, {
  GraphOrientation orientation = GraphOrientation.topToBottom,
}) => LayoutRequest(
  graph: graph,
  orientation: orientation,
  spacing: 17,
  runSpacing: 31,
  sizes: {
    for (var i = 0; i < graph.nodeIds.length; i++)
      graph.nodeIds[i]: Size(30 + (i % 7) * 13, 20 + (i % 5) * 11),
  },
);

void main() {
  test('shuffled simple cycle retains its forward chain', () {
    final graph = DiagramGraph(
      nodes: ['a', 'c', 'e', 'b', 'd', 'isolated'],
      edges: const [
        DiagramEdge(id: 'ab', source: 'a', target: 'b'),
        DiagramEdge(id: 'bc', source: 'b', target: 'c'),
        DiagramEdge(id: 'cd', source: 'c', target: 'd'),
        DiagramEdge(id: 'de', source: 'd', target: 'e'),
        DiagramEdge(id: 'ea', source: 'e', target: 'a'),
        DiagramEdge(id: 'loop', source: 'c', target: 'c'),
      ],
    );
    final result = const LayeredLayout().layout(requestFor(graph));
    expect(result.feedbackEdges, {'ea', 'loop'});
    expect(graph.edges, hasLength(6));
    expect(result.positions.keys.toSet(), graph.nodeIds.toSet());
    for (final edge in graph.edges) {
      if (result.feedbackEdges.contains(edge.id)) continue;
      expect(
        result.positions[edge.source]!.dy,
        lessThan(result.positions[edge.target]!.dy),
      );
    }
  });

  test(
    'cycle selection never increases feedback count; mixed sizes stay apart',
    () {
      for (var seed = 0; seed < 12; seed++) {
        final random = Random(seed);
        final nodes = List.generate(24, (i) => '$i')..shuffle(random);
        final edges = <DiagramEdge>[
          for (var i = 0; i < 24; i++)
            DiagramEdge(id: 'cycle$i', source: '$i', target: '${(i + 1) % 24}'),
          for (var i = 0; i < 45; i++)
            DiagramEdge(
              id: 'extra$i',
              source: '${random.nextInt(24)}',
              target: '${random.nextInt(24)}',
            ),
        ];
        final graph = DiagramGraph(nodes: nodes, edges: edges);
        final order = {for (var i = 0; i < nodes.length; i++) nodes[i]: i};
        final oldFeedback = edges
            .where((e) => order[e.source]! >= order[e.target]!)
            .length;
        for (final direction in GraphOrientation.values) {
          final request = requestFor(graph, orientation: direction);
          final result = const LayeredLayout().layout(request);
          expect(result.feedbackEdges.length, lessThanOrEqualTo(oldFeedback));
          expect(
            const LayeredLayout().layout(request).positions,
            result.positions,
          );
          for (var a = 0; a < nodes.length; a++) {
            final rectangle =
                result.positions[nodes[a]]! & request.sizes[nodes[a]]!;
            for (var b = a + 1; b < nodes.length; b++) {
              expect(
                rectangle.overlaps(
                  result.positions[nodes[b]]! & request.sizes[nodes[b]]!,
                ),
                isFalse,
                reason: '$seed $direction: ${nodes[a]}, ${nodes[b]}',
              );
            }
          }
          // The graph left for ranking must still be acyclic.
          expect(
            DiagramGraph(
              nodes: nodes,
              edges: edges.where((e) => !result.feedbackEdges.contains(e.id)),
            ).topologicalOrder(),
            hasLength(24),
          );
        }
      }
    },
  );

  test('indexed crossing score agrees with independent pairwise count', () {
    for (var seed = 0; seed < 20; seed++) {
      final random = Random(seed);
      final ranks = {
        for (var r = 0; r < 4; r++)
          for (var n = 0; n < 7; n++) '$r:$n': r + 1,
      };
      final edges = <DiagramEdge>[];
      for (var r = 0; r < 3; r++) {
        for (var n = 0; n < 25; n++) {
          edges.add(
            DiagramEdge(
              id: '$r:$n',
              source: '$r:${random.nextInt(7)}',
              target: '${r + 1}:${random.nextInt(7)}',
            ),
          );
        }
      }
      final graph = DiagramGraph(nodes: ranks.keys, edges: edges);
      final result = LayeredLayout(fixedRanks: ranks).layout(requestFor(graph));
      var crossings = 0;
      for (var i = 0; i < edges.length; i++) {
        for (var j = i + 1; j < edges.length; j++) {
          final a = edges[i], b = edges[j];
          if (ranks[a.source] != ranks[b.source]) continue;
          final sourceDelta =
              result.positions[a.source]!.dx - result.positions[b.source]!.dx;
          final targetDelta =
              result.positions[a.target]!.dx - result.positions[b.target]!.dx;
          if (sourceDelta * targetDelta < 0) crossings++;
        }
      }
      expect(result.diagnostics.last, 'Layer crossings: $crossings');
    }
  });

  test('deep sparse layered graphs retain every rank without recursion', () {
    final graph = DiagramGraph(
      nodes: List.generate(6000, (i) => '$i'),
      edges: [
        for (var i = 1; i < 6000; i++)
          DiagramEdge(id: '$i', source: '${i - 1}', target: '$i'),
      ],
    );
    final result = const LayeredLayout().layout(requestFor(graph));
    expect(result.positions.length, 6000);
    expect(result.feedbackEdges, isEmpty);
    expect(result.diagnostics.last, 'Layer crossings: 0');
    expect(
      result.positions['5999']!.dy,
      greaterThan(result.positions['5998']!.dy),
    );
  });

  test('negative budgets name the actual invalid setting', () {
    final request = requestFor(DiagramGraph(nodes: const []));
    for (final entry in {
      'crossingSweeps': const LayeredLayout(crossingSweeps: -1),
      'maxDummyNodes': const LayeredLayout(maxDummyNodes: -1),
      'crossingRefinementBudget': const LayeredLayout(
        crossingRefinementBudget: -1,
      ),
    }.entries) {
      expect(
        () => entry.value.layout(request),
        throwsA(isA<ArgumentError>().having((e) => e.name, 'name', entry.key)),
      );
    }
  });
}
