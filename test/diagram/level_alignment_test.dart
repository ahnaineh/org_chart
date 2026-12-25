import 'package:flutter_test/flutter_test.dart';
import 'package:flutter/painting.dart';
import '../internals.dart';

void main() {
  final graph = DiagramGraph(
    nodes: ['root', 'a', 'b', 'c'],
    edges: const [
      DiagramEdge(id: 'a', source: 'root', target: 'a'),
      DiagramEdge(id: 'b', source: 'root', target: 'b'),
      DiagramEdge(id: 'c', source: 'a', target: 'c'),
    ],
  );
  const sizes = {
    'root': Size(90, 90),
    'a': Size(40, 30),
    'b': Size(120, 100),
    'c': Size(25, 25),
  };
  for (final layout in <DiagramLayout>[
    const LayeredLayout(ranking: LayerRanking.sources),
    const TreeLayout(),
    const GenogramLayout(marriages: [('a', 'b')]),
  ]) {
    for (final direction in GraphOrientation.values) {
      for (final alignment in LevelAlignment.values) {
        test('${layout.runtimeType} $direction $alignment', () {
          final request = LayoutRequest(
            graph: graph,
            sizes: sizes,
            orientation: direction,
            levelAlignment: alignment,
            levelSpacing: 40,
          );
          final result = layout.layout(request);
          double anchor(String id) {
            final p = result.positions[id]!;
            final start = direction.isVertical ? p.dy : p.dx;
            final fraction = direction.isReversed
                ? 1 - alignment.fraction
                : alignment.fraction;
            return start + fraction * request.main(id);
          }

          expect(anchor('a'), closeTo(anchor('b'), 1e-8));
          for (final a in graph.nodeIds) {
            for (final b in graph.nodeIds.where((b) => b != a)) {
              expect(
                (result.positions[a]! & sizes[a]!).overlaps(
                  result.positions[b]! & sizes[b]!,
                ),
                isFalse,
              );
            }
          }
          final worker = LayoutProtocol.execute(
            LayoutProtocol.encode(layout, request),
          );
          expect(decodeMap(worker['positions'], decodePoint), result.positions);
        });
      }
    }
  }
  test('tree leaf grid aligns each row and reserves the next row', () {
    final graph = DiagramGraph(
      nodes: ['r', 'a', 'b', 'c'],
      edges: [
        for (final id in ['a', 'b', 'c'])
          DiagramEdge(id: id, source: 'r', target: id),
      ],
    );
    final result = const TreeLayout().layout(
      LayoutRequest(
        graph: graph,
        sizes: const {
          'r': Size(20, 20),
          'a': Size(20, 30),
          'b': Size(20, 100),
          'c': Size(20, 40),
        },
        levelSpacing: 40,
      ),
    );
    expect(result.positions['a']!.dy + 15, result.positions['b']!.dy + 50);
    expect(result.positions['c']!.dy, result.positions['b']!.dy + 120);
    expect(result.positions['a']!.dx + 20 + 40, result.positions['b']!.dx);
  });
}
