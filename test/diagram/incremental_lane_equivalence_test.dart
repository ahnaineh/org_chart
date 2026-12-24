import 'dart:math';
import 'dart:ui';
import 'package:dgramz/dgramz.dart';
import 'package:flutter_test/flutter_test.dart';

void main() => test(
  'fast lane check never keeps a branch the exact check rejects',
  () {
    const n = 160;
    final ids = [for (var i = 0; i < n; i++) 'n$i'];
    final graph = DiagramGraph(
      nodes: ids,
      edges: [
        for (var i = 1; i < n; i++)
          DiagramEdge(id: 'e$i', source: 'n${(i - 1) ~/ 3}', target: 'n$i'),
      ],
    );
    final sizes = {
      for (var i = 0; i < n; i++) 'n$i': Size(80 + i % 4 * 20, 50 + i % 3 * 15),
    };
    final r = const TreeLayout().layout(
      LayoutRequest(graph: graph, sizes: sizes, spacing: 35, runSpacing: 90),
    );
    final nodes = {
      for (final id in ids)
        id: Node<String>(
          data: id,
          size: sizes[id]!,
          position: r.positions[id]!,
          renderPosition: r.positions[id]!,
        ),
    };
    final rel = const TreeRelationships<String>().describe(
      RelationshipContext(
        document: DiagramDocument(
          items: ids,
          idProvider: (s) => s,
          graph: graph,
        ),
        visibleIds: ids.toSet(),
      ),
    );
    final fast = IncrementalBranchRouter(const BranchRouter(clearance: 16)),
        exact = IncrementalBranchRouter(const BranchRouter(clearance: 16));
    final random = Random(3);
    Object dump(IncrementalBranchRouter b) {
      b.beginScene();
      final g =
          RelationshipLayout(
            router: IncrementalRouter(const OrthogonalEdgeRouter()),
            branchRouter: b,
          ).build<String>(
            relationships: rel,
            nodes: nodes,
            orientation: GraphOrientation.topToBottom,
            idProvider: (s) => s,
          );
      b.endScene();
      return [
        for (final e in g) (e.id, '${e.points.map((p) => (p.dx, p.dy))}'),
      ];
    }

    for (var step = 0; step < 120; step++) {
      final node = nodes['n${random.nextInt(n)}']!;
      node.renderPosition = node.position =
          node.position +
          Offset(
            random.nextDouble() * 240 - 120,
            random.nextDouble() * 160 - 80,
          );
      final a = dump(fast);
      exact.restore(exact.snapshot().withoutLanes);
      expect(a, dump(exact), reason: 'step $step');
    }
  },
);
