import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  test(
    'branch presentation keeps feedback and self loops outside parent bundles',
    () {
      final c = DiagramController<String>(
        items: ['a', 'b'],
        idProvider: (s) => s,
        edges: const [
          DiagramEdge(id: 'ab', source: 'a', target: 'b'),
          DiagramEdge(id: 'ba', source: 'b', target: 'a'),
          DiagramEdge(id: 'loop', source: 'a', target: 'a'),
        ],
      );
      addTearDown(c.dispose);
      final relationships = const TreeRelationships<String>().describe(
        RelationshipContext(
          document: c.document,
          visibleIds: {'a', 'b'},
          feedbackEdges: {'ba'},
        ),
      );
      expect(
        relationships.singleWhere((e) => e.id == 'ab').bundleId,
        isNotNull,
      );
      expect(relationships.singleWhere((e) => e.id == 'ba').feedback, isTrue);
      expect(relationships.singleWhere((e) => e.id == 'ba').bundleId, isNull);
      expect(relationships.singleWhere((e) => e.id == 'loop').bundleId, isNull);
    },
  );

  test('parent import creates an ordinary editable general graph', () {
    final c = DiagramController<String>.fromParents(
      items: ['a', 'b', 'c'],
      idProvider: (s) => s,
      parentIdProvider: (s) => s == 'c' ? 'a' : null,
    );
    addTearDown(c.dispose);
    c.connect(const DiagramEdge(id: 'bc', source: 'b', target: 'c'));
    expect(c.parentsOf(c.nodeById('c')!).map((n) => n.data).toSet(), {
      'a',
      'b',
    });
    c.connect(const DiagramEdge(id: 'ca', source: 'c', target: 'a'));
    expect(c.isReachable('a', 'a'), isTrue);
    final request = LayoutRequest(
      graph: c.graph,
      sizes: {for (final id in c.graph.nodeIds) id: const Size(100, 50)},
    );
    expect(() => const TreeLayout().layout(request), throwsArgumentError);
    c.layoutAlgorithm = const LayeredLayout();
    expect(c.layoutAlgorithm.layout(request).positions.length, 3);
    expect(c.nodes.every((n) => c.getLevel(n) > 0), isTrue);
  });
  test(
    'reconnect deletion bridges a removed cycle atomically across all parents',
    () {
      final c = DiagramController<String>(
        items: ['a', 'b', 'x', 'y', 'c', 'd'],
        idProvider: (s) => s,
        edges: [
          for (final pair in [
            ('a', 'x'),
            ('b', 'y'),
            ('x', 'y'),
            ('y', 'x'),
            ('x', 'c'),
            ('y', 'd'),
          ])
            DiagramEdge(
              id: '${pair.$1}${pair.$2}',
              source: pair.$1,
              target: pair.$2,
            ),
        ],
      );
      addTearDown(c.dispose);
      var notifications = 0;
      c.addListener(() => notifications++);
      c.removeNodes({'x', 'y'}, policy: NodeRemovalPolicy.reconnect);
      expect(notifications, 1);
      expect(c.graph.edges.map((e) => (e.source, e.target)).toSet(), {
        ('a', 'c'),
        ('a', 'd'),
        ('b', 'c'),
        ('b', 'd'),
      });
      c.undo();
      expect(c.graph.nodeIds.length, 6);
      expect(c.graph.edges.length, 6);
      c.redo();
      expect(c.graph.edges.length, 4);
    },
  );
  test(
    'import rejects dangling references and data edits do not rewrite edges',
    () {
      expect(
        () => DiagramController<String>.fromParents(
          items: ['a'],
          idProvider: (s) => s,
          parentIdProvider: (_) => 'missing',
        ),
        throwsArgumentError,
      );
      final c = DiagramController<({String id, String? parent})>.fromParents(
        items: [(id: 'a', parent: null), (id: 'b', parent: 'a')],
        idProvider: (s) => s.id,
        parentIdProvider: (s) => s.parent,
      );
      addTearDown(c.dispose);
      c.upsertItem((id: 'b', parent: null));
      expect(c.graph.edges.single.source, 'a');
      c.disconnect(c.graph.edges.single.id);
      expect(c.graph.edges, isEmpty);
    },
  );
}
