import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  test(
    'branch presentation keeps feedback and self loops outside parent bundles',
    () {
      final c = DiagramController<String>(
        items: ['a', 'b'],
        idOf: (s) => s,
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
    final c = DiagramController<String>.tree(
      items: ['a', 'b', 'c'],
      idOf: (s) => s,
      parentIdOf: (s) => s == 'c' ? 'a' : null,
    );
    addTearDown(c.dispose);
    c.connect(const DiagramEdge(id: 'bc', source: 'b', target: 'c'));
    expect(c.parentsOf('c').map((n) => n.data).toSet(), {'a', 'b'});
    c.connect(const DiagramEdge(id: 'ca', source: 'c', target: 'a'));
    expect(c.isReachable('a', 'a'), isTrue);
    final request = LayoutRequest(
      graph: c.graph,
      sizes: {for (final id in c.graph.nodeIds) id: const Size(100, 50)},
    );
    expect(() => const TreeLayout().layout(request), throwsArgumentError);
    c.layout = const LayeredLayout();
    expect(c.layout.layout(request).positions.length, 3);
    expect(c.nodes.every((n) => c.levelOf(n.id) > 0), isTrue);
  });
  test(
    'reconnect deletion bridges a removed cycle atomically across all parents',
    () {
      final c = DiagramController<String>(
        items: ['a', 'b', 'x', 'y', 'c', 'd'],
        idOf: (s) => s,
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
    'a tree follows its items and keeps connections edited in the diagram',
    () {
      final c =
          DiagramController<({String id, String? parent, int version})>.tree(
            items: [
              (id: 'a', parent: null, version: 0),
              (id: 'b', parent: 'a', version: 0),
              (id: 'c', parent: 'missing', version: 0),
            ],
            idOf: (s) => s.id,
            parentIdOf: (s) => s.parent,
          );
      addTearDown(c.dispose);
      expect(c.graph.edges.single.source, 'a');
      c.upsertItem((id: 'missing', parent: null, version: 0));
      expect(c.parentsOf('c').single.id, 'missing');
      c.disconnect(c.graph.incoming['b']!.single.id);
      c.upsertItem((id: 'b', parent: 'a', version: 1));
      expect(c.parentsOf('b'), isEmpty);
      c.upsertItem((id: 'b', parent: 'c', version: 1));
      expect(c.parentsOf('b').single.id, 'c');
      c.upsertItem((id: 'b', parent: null, version: 1));
      expect(c.parentsOf('b'), isEmpty);
    },
  );
}
