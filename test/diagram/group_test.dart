import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  test('groups reserve bounds and preserve cross-group edges', () {
    final c = DiagramController(
      items: ['a', 'b', 'c'],
      idProvider: (id) => id,
      groups: [
        DiagramGroup(id: 'g', label: 'Team', members: ['a', 'b']),
      ],
      edges: [
        const DiagramEdge(id: 'ab', source: 'a', target: 'b'),
        const DiagramEdge(id: 'bc', source: 'b', target: 'c'),
      ],
    );
    for (final n in c.nodes) {
      n.size = const Size(100, 50);
    }
    c.performLayout();
    final rect = c.lastLayout!.groupBounds['g']!;
    expect(rect.contains(c.nodeById('a')!.position), isTrue);
    expect(rect.contains(c.nodeById('b')!.position), isTrue);
    expect(
      rect.overlaps(c.nodeById('c')!.position & c.nodeById('c')!.size),
      isFalse,
    );
    expect(c.graph.edges.length, 2);
    c.removeNodes({'b'});
    expect(c.graph.groups.single.members, {'a'});
    c.undo();
    expect(c.graph.groups.single.members, {'a', 'b'});
  });
  test('overlapping group membership is rejected', () {
    expect(
      () => DiagramGraph(
        nodes: ['a'],
        groups: [
          DiagramGroup(id: 'x', members: ['a']),
          DiagramGroup(id: 'y', members: ['a']),
        ],
      ),
      throwsArgumentError,
    );
  });
}
