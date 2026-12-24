import 'dart:ui';
import 'package:dgramz/dgramz.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  LayoutResult place(int count, List<(int, int)> links) {
    final ids = [for (var i = 0; i < count; i++) '$i'];
    return const LayeredLayout().layout(
      LayoutRequest(
        graph: DiagramGraph(
          nodes: ids,
          edges: [
            for (final (a, b) in links)
              DiagramEdge(id: '$a-$b', source: '$a', target: '$b'),
          ],
        ),
        sizes: {for (final id in ids) id: const Size(80, 40)},
      ),
    );
  }

  test('a chain is straight and a parent sits over its children', () {
    final chain = place(4, [(0, 1), (1, 2), (2, 3)]);
    expect({for (final p in chain.positions.values) p.dx}, hasLength(1));
    final family = place(4, [(0, 1), (0, 2), (0, 3)]);
    expect(family.positions['0']!.dx, closeTo(family.positions['2']!.dx, 1e-6));
  });

  test('uneven trees keep every parent within its children', () {
    // Packing each layer independently pushed these parents far sideways.
    final links = [for (var i = 1; i < 121; i++) ((i - 1) ~/ 3, i)];
    final result = place(121, links);
    double x(int i) => result.positions['$i']!.dx;
    for (var i = 0; i * 3 + 3 < 121; i++) {
      expect(x(i), inInclusiveRange(x(i * 3 + 1) - 1, x(i * 3 + 3) + 1));
    }
    expect(result.diagnostics.last, 'Layer crossings: 0');
  });

  test('shuffled tree input still reaches a planar order', () {
    final result = place(13, const [
      (12, 3), (12, 7), (12, 1), (3, 9), (3, 0), (7, 5), //
      (7, 11), (1, 2), (1, 10), (9, 4), (5, 8), (2, 6),
    ]);
    expect(result.diagnostics.last, 'Layer crossings: 0');
  });

  test('collision handling respects negative scene coordinates', () {
    final nodes = [
      Node(
        id: 'a',
        data: 'a',
        position: const Offset(-500, -300),
        size: const Size(80, 40),
      ),
      Node(
        id: 'b',
        data: 'b',
        position: const Offset(-480, -295),
        size: const Size(80, 40),
      ),
    ];
    CollisionAvoidance.resolveGlobal(nodes: nodes);
    final a = nodes[0].position & nodes[0].size;
    final b = nodes[1].position & nodes[1].size;
    expect(a.overlaps(b), isFalse);
    expect(a.left, lessThan(-400));
    expect(b.left, lessThan(-400));
  });
}
