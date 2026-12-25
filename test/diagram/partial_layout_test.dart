import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  const size = Size(40, 40);
  final graph = DiagramGraph(
    nodes: ['root', 'child', 'outside'],
    edges: const [DiagramEdge(id: 'edge', source: 'root', target: 'child')],
  );
  final sizes = {for (final id in graph.nodeIds) id: size};
  LayoutResult at(Map<String, Offset> positions) =>
      LayoutResult(positions: positions, sizes: sizes);

  for (final orientation in GraphOrientation.values) {
    test('a subtree moves on along $orientation to avoid other nodes', () {
      final request = LayoutRequest(
        graph: graph,
        sizes: sizes,
        orientation: orientation,
      );
      final initial = const TreeLayout().layout(
        request.copyWith(graph: graph.induced({'root', 'child'})),
      );
      const root = Offset(-300, -300);
      final child =
          initial.positions['child']! + root - initial.positions['root']!;
      final result = arrangeSubtree(
        layout: const TreeLayout(),
        request: request,
        current: at({'root': root, 'child': child, 'outside': child}),
        root: 'root',
      );
      expect(result.positions['root'], root);
      expect(result.positions['outside'], child);
      final placed = result.positions['child']! & size;
      expect(placed.overlaps((child & size).inflate(request.spacing)), isFalse);
      final rootRect = root & size;
      expect(switch (orientation) {
        GraphOrientation.topToBottom => placed.top - rootRect.bottom,
        GraphOrientation.bottomToTop => rootRect.top - placed.bottom,
        GraphOrientation.leftToRight => placed.left - rootRect.right,
        GraphOrientation.rightToLeft => rootRect.left - placed.right,
      }, greaterThanOrEqualTo(request.levelSpacing));
    });
  }

  test('a region moves to the same place wherever the diagram is', () {
    final request = LayoutRequest(graph: graph, sizes: sizes);
    LayoutResult run(Offset by) => arrangeRegion(
      layout: const TreeLayout(),
      request: request,
      region: {'root', 'child'},
      current: at({
        'root': const Offset(100, 100) + by,
        'child': const Offset(100, 190) + by,
        'outside': const Offset(100, 190) + by,
      }),
    );
    final original = run(Offset.zero);
    const shift = Offset(-1000, -1000);
    final moved = run(shift);
    for (final id in graph.nodeIds) {
      expect(moved.positions[id], original.positions[id]! + shift);
    }
    final outside = original.positions['outside']! & size;
    for (final id in ['root', 'child']) {
      expect((original.positions[id]! & size).overlaps(outside), isFalse);
    }
  });

  test('a region keeps its anchor, other nodes and their feedback edges', () {
    final graph = DiagramGraph(
      nodes: ['a', 'b', 'outside'],
      edges: const [
        DiagramEdge(id: 'ab', source: 'a', target: 'b'),
        DiagramEdge(id: 'cross', source: 'outside', target: 'b'),
      ],
    );
    final sizes = {for (final id in graph.nodeIds) id: size};
    final request = LayoutRequest(graph: graph, sizes: sizes);
    LayoutResult run(Offset outside) => arrangeRegion(
      layout: const TreeLayout(),
      request: request,
      region: {'a', 'b'},
      current: LayoutResult(
        positions: {
          'a': const Offset(20, 20),
          'b': const Offset(300, 300),
          'outside': outside,
        },
        sizes: sizes,
        feedbackEdges: {'cross'},
      ),
      anchor: 'a',
    );
    final result = run(const Offset(700, 200));
    expect(result.positions['outside'], const Offset(700, 200));
    expect(result.positions['a'], const Offset(20, 20));
    expect(result.feedbackEdges, {'cross'});
    expect(() => run(const Offset(20, 100)), throwsStateError);
  });

  test('groups keep their padding around a rearranged subtree', () {
    final graph = DiagramGraph(
      nodes: ['root', 'child'],
      edges: const [DiagramEdge(id: 'edge', source: 'root', target: 'child')],
      groups: [
        DiagramGroup(id: 'group', members: ['child']),
      ],
    );
    final request = LayoutRequest(
      graph: graph,
      sizes: {for (final id in graph.nodeIds) id: size},
    );
    const child = Offset(500, 500);
    final result = arrangeSubtree(
      layout: const TreeLayout(),
      request: request,
      current: LayoutResult(
        positions: {'root': Offset.zero, 'child': child},
        sizes: request.sizes,
        groupBounds: {'group': (child & size).inflate(12)},
      ),
      root: 'root',
    );
    expect(result.positions['child'], isNot(child));
    expect(
      result.groupBounds['group'],
      (result.positions['child']! & size).inflate(12),
    );
  });
}
