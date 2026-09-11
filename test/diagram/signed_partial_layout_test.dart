import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  final graph = DiagramGraph(
    nodes: ['root', 'child', 'outside'],
    edges: const [DiagramEdge(id: 'edge', source: 'root', target: 'child')],
  );
  for (final orientation in GraphOrientation.values) {
    test('subtree recovery respects signed $orientation flow', () {
      final request = LayoutRequest(
        graph: graph,
        sizes: {for (final id in graph.nodeIds) id: const Size(40, 40)},
        orientation: orientation,
      );
      final initial = const TreeLayout().layout(
        LayoutRequest(
          graph: graph.induced({'root', 'child'}),
          sizes: request.sizes,
          orientation: orientation,
        ),
      );
      const root = Offset(-300, -300);
      final child =
          initial.positions['child']! + root - initial.positions['root']!;
      final positions = {'root': root, 'child': child, 'outside': child};
      final result = SubtreeLayout.arrange(
        request: request,
        positions: positions,
        root: 'root',
        algorithm: const TreeLayout(),
      );
      expect(result.positions['root'], root);
      expect(result.positions['outside'], child);
      final placed = result.positions['child']! & const Size(40, 40);
      expect(
        placed.overlaps((child & const Size(40, 40)).inflate(request.spacing)),
        isFalse,
      );
      final rootRect = root & const Size(40, 40);
      expect(switch (orientation) {
        GraphOrientation.topToBottom =>
          placed.top >= rootRect.bottom + request.runSpacing,
        GraphOrientation.bottomToTop =>
          placed.bottom <= rootRect.top - request.runSpacing,
        GraphOrientation.leftToRight =>
          placed.left >= rootRect.right + request.runSpacing,
        GraphOrientation.rightToLeft =>
          placed.right <= rootRect.left - request.runSpacing,
      }, isTrue);
    });
  }
  test('regional layout is translation invariant across the origin', () {
    final request = LayoutRequest(
      graph: graph,
      sizes: {for (final id in graph.nodeIds) id: const Size(40, 40)},
    );
    LayoutResult run(Offset translation) => RegionalLayout(
      base: const TreeLayout(),
      region: {'root', 'child'},
      positions: {
        'root': const Offset(100, 100) + translation,
        'child': const Offset(100, 190) + translation,
        'outside': const Offset(100, 190) + translation,
      },
    ).layout(request);
    final original = run(Offset.zero);
    const shift = Offset(-1000, -1000);
    final translated = run(shift);
    for (final id in graph.nodeIds) {
      expect(translated.positions[id], original.positions[id]! + shift);
    }
  });
}
