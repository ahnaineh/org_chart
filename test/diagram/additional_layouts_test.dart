import 'dart:math';
import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  for (final layout in <DiagramLayout>[
    const RadialTreeLayout(),
    const ForceDirectedLayout(iterations: 40),
  ]) {
    test(
      '${layout.runtimeType} produces deterministic nonoverlapping variable-size geometry',
      () {
        final random = Random(72);
        for (var sample = 0; sample < 8; sample++) {
          final ids = List.generate(35, (i) => '$i');
          final graph = DiagramGraph(
            nodes: ids,
            edges: [
              for (var i = 1; i < ids.length; i++)
                DiagramEdge(
                  id: 'e$i',
                  source: '${random.nextInt(i)}',
                  target: '$i',
                ),
            ],
          );
          final sizes = {
            for (final id in ids)
              id: Size(
                30 + random.nextDouble() * 180,
                25 + random.nextDouble() * 120,
              ),
          };
          final request = LayoutRequest(graph: graph, sizes: sizes);
          final result = layout.layout(request);
          expect(layout.layout(request).positions, result.positions);
          expect(result.positions.length, ids.length);
          for (var i = 0; i < ids.length; i++) {
            final first = result.positions[ids[i]]! & sizes[ids[i]]!;
            expect(first.left >= 0 && first.top >= 0, true);
            for (var j = i + 1; j < ids.length; j++) {
              expect(
                first.overlaps(result.positions[ids[j]]! & sizes[ids[j]]!),
                false,
                reason:
                    '${layout.runtimeType}: overlap $i/$j in sample $sample',
              );
            }
          }
        }
      },
    );
  }
  test('radial tree ignores connections that close a cycle', () {
    final graph = DiagramGraph(
      nodes: ['a', 'b'],
      edges: [
        const DiagramEdge(id: 'ab', source: 'a', target: 'b'),
        const DiagramEdge(id: 'ba', source: 'b', target: 'a'),
      ],
    );
    final positions = const RadialTreeLayout()
        .layout(
          LayoutRequest(
            graph: graph,
            sizes: {'a': const Size(100, 50), 'b': const Size(100, 50)},
          ),
        )
        .positions;
    expect((positions['a']! - positions['b']!).distance, greaterThan(100));
  });
  test('force layout accepts cycles, self loops and disconnected nodes', () {
    final graph = DiagramGraph(
      nodes: ['a', 'b', 'c'],
      edges: [
        const DiagramEdge(id: 'ab', source: 'a', target: 'b'),
        const DiagramEdge(id: 'ba', source: 'b', target: 'a'),
        const DiagramEdge(id: 'aa', source: 'a', target: 'a'),
      ],
    );
    final result = const ForceDirectedLayout().layout(
      LayoutRequest(
        graph: graph,
        sizes: {for (final id in graph.nodeIds) id: const Size(100, 50)},
      ),
    );
    expect(result.positions.keys.toSet(), {'a', 'b', 'c'});
  });
}
