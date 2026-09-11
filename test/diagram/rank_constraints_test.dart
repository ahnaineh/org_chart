import 'dart:ui';
import 'dart:math';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  test('four directions share placement while constraints keep scene pins', () {
    final graph = DiagramGraph(
      nodes: ['a', 'b'],
      edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
    );
    for (final direction in GraphOrientation.values) {
      final request = LayoutRequest(
        graph: graph,
        sizes: const {'a': Size(80, 40), 'b': Size(80, 40)},
        orientation: direction,
      );
      final result = const LayeredLayout().layout(request);
      final delta = result.positions['b']! - result.positions['a']!;
      final main = direction.isVertical ? delta.dy : delta.dx;
      expect(direction.isReversed ? main < 0 : main > 0, isTrue);
      final pinned = ConstrainedLayout(
        base: const LayeredLayout(),
        constraints: LayoutConstraints(pinned: const {'a': Offset(300, 300)}),
      ).layout(request);
      expect(pinned.positions['a'], const Offset(300, 300));
      final decoded = LayoutProtocol.decode(
        LayoutProtocol.execute(
          LayoutProtocol.encode(const LayeredLayout(), request),
        ),
        request,
      );
      expect(decoded.positions, result.positions);
    }
  });

  test('bounded local refinement never worsens seeded crossing counts', () {
    var improved = 0;
    for (var seed = 0; seed < 40; seed++) {
      final random = Random(seed);
      final edges = <DiagramEdge>[];
      for (var rank = 0; rank < 2; rank++) {
        for (var a = 0; a < 5; a++) {
          for (var b = 0; b < 5; b++) {
            if (random.nextDouble() < .35) {
              edges.add(
                DiagramEdge(
                  id: '${edges.length}',
                  source: '$rank:$a',
                  target: '${rank + 1}:$b',
                ),
              );
            }
          }
        }
      }
      final ranks = {
        for (var r = 0; r < 3; r++)
          for (var n = 0; n < 5; n++) '$r:$n': r + 1,
      };
      final request = LayoutRequest(
        graph: DiagramGraph(nodes: ranks.keys, edges: edges),
        sizes: {for (final id in ranks.keys) id: const Size(30, 30)},
      );
      int crossings(LayoutResult result) =>
          int.parse(result.diagnostics.last.split(': ').last);
      final before = LayeredLayout(
        fixedRanks: ranks,
        crossingRefinementBudget: 0,
      ).layout(request);
      final after = LayeredLayout(fixedRanks: ranks).layout(request);
      expect(
        crossings(after),
        lessThanOrEqualTo(crossings(before)),
        reason: 'seed $seed',
      );
      if (crossings(after) < crossings(before)) improved++;
    }
    expect(improved, greaterThan(0));
  });
  final graph = DiagramGraph(
    nodes: ['a', 'b', 'c', 'd'],
    edges: const [
      DiagramEdge(id: 'ab', source: 'a', target: 'b'),
      DiagramEdge(id: 'bc', source: 'b', target: 'c'),
      DiagramEdge(id: 'dc', source: 'd', target: 'c'),
    ],
  );
  LayoutRequest request(GraphOrientation orientation) => LayoutRequest(
    graph: graph,
    orientation: orientation,
    sizes: {for (final id in graph.nodeIds) id: const Size(50, 50)},
  );
  for (final orientation in GraphOrientation.values) {
    test('explicit ranks align peers and serialize in $orientation', () {
      const algorithm = LayeredLayout(fixedRanks: {'b': 2, 'd': 2, 'c': 3});
      final result = algorithm.layout(request(orientation));
      final b = result.positions['b']!, d = result.positions['d']!;
      if (orientation.isVertical) {
        expect(b.dy, d.dy);
      } else {
        expect(b.dx, d.dx);
      }
      final restored = LayoutProtocol.readAlgorithm(
        LayoutProtocol.algorithm(algorithm),
      );
      expect(restored.layout(request(orientation)).positions, result.positions);
    });
  }
  test('infeasible and unknown constraints fail explicitly', () {
    for (final ranks in [
      {'a': 3, 'c': 3},
      {'missing': 1},
      {'a': 0},
    ]) {
      expect(
        () => LayeredLayout(
          fixedRanks: ranks,
        ).layout(request(GraphOrientation.topToBottom)),
        throwsArgumentError,
      );
    }
  });
  test('unconstrained predecessors fit below an exact upper bound', () {
    final result = const LayeredLayout(
      fixedRanks: {'c': 3},
    ).layout(request(GraphOrientation.topToBottom));
    expect(result.positions['a']!.dy, lessThan(result.positions['b']!.dy));
    expect(result.positions['b']!.dy, lessThan(result.positions['c']!.dy));
  });
}
