import 'dart:math';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

typedef Item = ({String id, String? parent});
DiagramController<Item> tree(List<Item> items, {int columns = 2}) =>
    DiagramController.tree(
      items: items,
      idOf: (e) => e.id,
      parentIdOf: (e) => e.parent,
      layout: TreeLayout(leafColumns: columns),
    );
void main() {
  group('Immutable topology', () {
    test('rejects duplicate IDs and dangling endpoints', () {
      expect(() => DiagramGraph(nodes: ['a', 'a']), throwsArgumentError);
      expect(
        () => DiagramGraph(
          nodes: ['a'],
          edges: [const DiagramEdge(id: 'e', source: 'a', target: 'b')],
        ),
        throwsArgumentError,
      );
      final graph = DiagramGraph(nodes: ['a']);
      expect(() => graph.nodeIds.add('b'), throwsUnsupportedError);
    });
    test('cycles are legal, and trees are laid out without them', () {
      final c = tree([(id: 'a', parent: null), (id: 'b', parent: 'a')]);
      c.connect(const DiagramEdge(id: 'ba', source: 'b', target: 'a'));
      expect(c.graph.edges.length, 2);
      final positions = const TreeLayout()
          .layout(
            LayoutRequest(
              graph: c.graph,
              sizes: {
                for (final id in c.graph.nodeIds) id: const Size(100, 50),
              },
            ),
          )
          .positions;
      expect(positions['b']!.dy, greaterThan(positions['a']!.dy));
      expect(
        () => const LayeredLayout().layout(
          LayoutRequest(
            graph: c.graph,
            sizes: {for (final id in c.graph.nodeIds) id: const Size(100, 50)},
          ),
        ),
        returnsNormally,
      );
      c.undo();
      expect(c.graph.edges.length, 1);
    });
    test('collapse preserves shared descendants through another parent', () {
      final graph = DiagramGraph(
        nodes: ['a', 'b', 'c'],
        edges: [
          const DiagramEdge(id: 'ac', source: 'a', target: 'c'),
          const DiagramEdge(id: 'bc', source: 'b', target: 'c'),
        ],
      );
      expect(graph.visibleNodes({'a'}), contains('c'));
      expect(graph.visibleNodes({'a', 'b'}), isNot(contains('c')));
    });
    test('rootless cycles stay finite and visible', () {
      final graph = DiagramGraph(
        nodes: ['a', 'b'],
        edges: [
          const DiagramEdge(id: 'ab', source: 'a', target: 'b'),
          const DiagramEdge(id: 'ba', source: 'b', target: 'a'),
        ],
      );
      expect(graph.visibleNodes({}), {'a', 'b'});
      expect(graph.visibleNodes({'a'}), {'a'});
    });
  });
  group('State transactions', () {
    test('removal updates children and undo restores topology', () {
      final c = tree([(id: 'a', parent: null), (id: 'b', parent: 'a')]);
      c.removeNodes({'b'}, policy: NodeRemovalPolicy.descendants);
      expect(c.childrenOf(c.nodes.first.id), isEmpty);
      c.undo();
      expect(c.childrenOf(c.nodes.first.id).length, 1);
      c.redo();
      expect(c.nodes.length, 1);
    });
    test('batch insertion notifies once and preserves node geometry', () {
      final c = tree([(id: 'a', parent: null)]);
      c.nodes.first.size = const Size(123, 45);
      var changes = 0;
      c.addListener(() => changes++);
      c.upsertItems([
        (id: 'a', parent: null),
        (id: 'b', parent: 'a'),
        (id: 'c', parent: 'a'),
      ]);
      expect(changes, 1);
      expect(c.nodes.first.size, const Size(123, 45));
      expect(() => c.nodes.clear(), throwsUnsupportedError);
    });
    test('reordering updates sibling order', () {
      final c = tree([
        (id: 'a', parent: null),
        (id: 'b', parent: 'a'),
        (id: 'c', parent: 'a'),
      ]);
      c.reorderItem(c.nodes.last.id, 1);
      expect(c.childrenOf(c.nodes.first.id).map((n) => n.data.id), ['c', 'b']);
    });
    test('drag gesture is one undo operation', () {
      final c = DiagramController(items: ['a'], idOf: (id) => id);
      c.beginInteraction();
      c.moveNode('a', const Offset(10, 20));
      c.moveNode('a', const Offset(30, 40));
      c.endInteraction();
      c.undo();
      expect(c.nodes.first.position, Offset.zero);
      expect(c.canUndo, isFalse);
      c.redo();
      expect(c.nodes.first.position, const Offset(30, 40));
    });
    test(
      'edge reconnect validates before replacing; undo restores edge identity',
      () {
        final c = DiagramController(
          items: ['a', 'b', 'c'],
          idOf: (id) => id,
          edges: [const DiagramEdge(id: 'e', source: 'a', target: 'b')],
        );
        expect(
          () => c.reconnect('e', source: 'a', target: 'missing'),
          throwsArgumentError,
        );
        c.reconnect('e', source: 'a', target: 'c');
        expect(c.graph.edges.single.target, 'c');
        c.undo();
        expect(c.graph.edges.single.target, 'b');
      },
    );
  });
  test(
    'resize has one history entry and restores measured and requested size',
    () {
      final c = DiagramController(items: ['a'], idOf: (id) => id);
      c.nodes.single.size = const Size(100, 50);
      c.beginInteraction();
      c.resizeNode('a', const Size(150, 80));
      c.resizeNode('a', const Size(180, 90));
      c.endInteraction();
      expect(c.nodes.single.requestedSize, const Size(180, 90));
      c.undo();
      expect(c.nodes.single.requestedSize, isNull);
      expect(c.nodes.single.size, const Size(100, 50));
      c.redo();
      expect(c.nodes.single.requestedSize, const Size(180, 90));
    },
  );
  group('Layout geometry', () {
    for (final orientation in GraphOrientation.values) {
      test('wide tree parents reserve space in $orientation', () {
        final graph = DiagramGraph(
          nodes: ['a', 'b', 'c'],
          edges: [const DiagramEdge(id: 'ab', source: 'a', target: 'b')],
        );
        final sizes = {
          'a': const Size(400, 400),
          'b': const Size(50, 50),
          'c': const Size(100, 100),
        };
        final result = const TreeLayout().layout(
          LayoutRequest(graph: graph, sizes: sizes, orientation: orientation),
        );
        expect(result.positions['a']!.dx, greaterThanOrEqualTo(0));
        expect(result.positions['a']!.dy, greaterThanOrEqualTo(0));
        expect(
          (result.positions['a']! & sizes['a']!).overlaps(
            result.positions['c']! & sizes['c']!,
          ),
          isFalse,
        );
      });
    }
    test(
      'generated forests have no overlaps with mixed sizes and leaf grids',
      () {
        final random = Random(17);
        for (final orientation in GraphOrientation.values) {
          for (var sample = 0; sample < 20; sample++) {
            final ids = List.generate(35, (i) => '$i');
            final graph = DiagramGraph(
              nodes: ids,
              edges: [
                for (var i = 1; i < 35; i++)
                  if (i % 7 != 0)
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
                  20 + random.nextDouble() * 300,
                  20 + random.nextDouble() * 150,
                ),
            };
            final result = TreeLayout(leafColumns: 1 + sample % 4).layout(
              LayoutRequest(
                graph: graph,
                sizes: sizes,
                orientation: orientation,
              ),
            );
            for (var i = 0; i < ids.length; i++) {
              for (var j = i + 1; j < ids.length; j++) {
                expect(
                  (result.positions[ids[i]]! & sizes[ids[i]]!).overlaps(
                    result.positions[ids[j]]! & sizes[ids[j]]!,
                  ),
                  isFalse,
                  reason: '$orientation sample $sample: ${ids[i]},${ids[j]}',
                );
              }
            }
          }
        }
      },
    );
    test(
      'layered layout keeps every node and edge through cycles, loops and parallel edges',
      () {
        final graph = DiagramGraph(
          nodes: ['a', 'b', 'c', 'isolated'],
          edges: [
            const DiagramEdge(id: 'ab', source: 'a', target: 'b'),
            const DiagramEdge(id: 'ab2', source: 'a', target: 'b'),
            const DiagramEdge(id: 'bc', source: 'b', target: 'c'),
            const DiagramEdge(id: 'ca', source: 'c', target: 'a'),
            const DiagramEdge(id: 'loop', source: 'b', target: 'b'),
          ],
        );
        final request = LayoutRequest(
          graph: graph,
          sizes: {for (final id in graph.nodeIds) id: const Size(100, 50)},
        );
        final result = const LayeredLayout().layout(request);
        expect(result.positions.length, 4);
        expect(graph.edges.length, 5);
        expect(result.feedbackEdges, containsAll(['ca', 'loop']));
        expect(
          const LayeredLayout().layout(request).positions,
          result.positions,
        );
      },
    );
    test('deep trees do not depend on the call stack', () {
      final graph = DiagramGraph(
        nodes: List.generate(4000, (i) => '$i'),
        edges: [
          for (var i = 1; i < 4000; i++)
            DiagramEdge(id: 'e$i', source: '${i - 1}', target: '$i'),
        ],
      );
      expect(
        const TreeLayout()
            .layout(
              LayoutRequest(
                graph: graph,
                sizes: {for (final id in graph.nodeIds) id: const Size(10, 10)},
              ),
            )
            .positions
            .length,
        4000,
      );
    });
    test('invalid layout settings fail usefully', () {
      final r = LayoutRequest(
        graph: DiagramGraph(nodes: ['a']),
        sizes: {'a': const Size(10, 10)},
      );
      expect(
        () => const TreeLayout(leafColumns: 0).layout(r),
        throwsArgumentError,
      );
      expect(
        () =>
            LayoutRequest(graph: r.graph, sizes: r.sizes, spacing: double.nan),
        throwsArgumentError,
      );
    });
  });
  group('Spatial index', () {});
  group('Routing', () {
    test('orthogonal path avoids intermediate rectangles', () {
      const a = Rect.fromLTWH(100, 0, 100, 50),
          b = Rect.fromLTWH(100, 250, 100, 50),
          obstacle = Rect.fromLTWH(80, 100, 140, 70);
      final route = const OrthogonalEdgeRouter().route(
        const EdgeRouteRequest(
          source: a,
          target: b,
          obstacles: [a, b, obstacle],
        ),
      );
      expect(route.avoidedObstacles, isTrue);
      for (var i = 1; i < route.points.length; i++) {
        final p = route.points[i - 1], q = route.points[i];
        expect(p.dx == q.dx || p.dy == q.dy, isTrue);
        final middle = Offset.lerp(p, q, .5)!;
        expect(obstacle.contains(middle), isFalse);
      }
    });
    test('self loops have multiple segments', () {
      final route = const OrthogonalEdgeRouter().route(
        const EdgeRouteRequest(
          source: Rect.fromLTWH(0, 0, 100, 50),
          target: Rect.fromLTWH(0, 0, 100, 50),
          selfLoop: true,
        ),
      );
      expect(route.points.length, greaterThan(3));
    });
  });
}
