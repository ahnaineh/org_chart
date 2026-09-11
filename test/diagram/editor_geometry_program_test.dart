import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';
import 'package:dgramz/src/common/edge_path_renderer.dart';

void main() {
  test('cleared transitions never replay geometry from disabled animation', () {
    final transitions = EdgeRouteTransitions();
    const old = [Offset.zero, Offset(100, 0)];
    const current = [Offset(30, 30), Offset(100, 30)];
    transitions.path('edge', old, 0, const Duration(seconds: 1), []);
    transitions.clear();
    expect(
      transitions.path('edge', current, 2, const Duration(seconds: 1), []),
      current,
    );
    expect(transitions.isAnimating, isFalse);
  });
  test('corner rendering cannot round a safe path through a node', () {
    const path = [Offset.zero, Offset(100, 0), Offset(100, 100)];
    final free = EdgePathRenderer(
      linePaint: Paint(),
      cornerRadius: 20,
      arrowStyle: const SolidGraphArrow(),
    );
    final blocked = EdgePathRenderer(
      linePaint: Paint(),
      cornerRadius: 20,
      arrowStyle: const SolidGraphArrow(),
      obstacles: const [Rect.fromLTWH(90, 0, 10, 10)],
    );
    expect(free.buildPath(path).computeMetrics().single.length, lessThan(200));
    expect(
      blocked.buildPath(path).computeMetrics().single.length,
      closeTo(200, .001),
    );
  });
  test(
    'route transitions avoid unsafe intermediate geometry and expire offscreen',
    () {
      final transitions = EdgeRouteTransitions();
      const before = [Offset.zero, Offset(100, 0), Offset(100, 100)],
          after = [Offset.zero, Offset(0, 100), Offset(100, 100)];
      const duration = Duration(seconds: 1),
          obstacles = [Rect.fromLTWH(40, 40, 20, 20)];
      transitions.path('edge', before, 0, duration, obstacles);
      transitions.path('edge', after, 0, duration, obstacles);
      expect(transitions.path('edge', after, .5, duration, obstacles), after);
      expect(transitions.isAnimating, isFalse);
      transitions.path('edge', before, .6, duration, const []);
      expect(transitions.isAnimating, isTrue);
      transitions.expire(2, duration);
      expect(transitions.isAnimating, isFalse);
    },
  );
  test('regional layout preserves outside geometry and container metadata', () {
    final graph = DiagramGraph(
      nodes: ['a', 'b', 'outside'],
      edges: const [
        DiagramEdge(id: 'ab', source: 'a', target: 'b'),
        DiagramEdge(id: 'cross', source: 'outside', target: 'b'),
      ],
    );
    final request = LayoutRequest(
      graph: graph,
      sizes: {for (final id in graph.nodeIds) id: const Size(40, 40)},
    );
    final algorithm = RegionalLayout(
      base: const TreeLayout(),
      region: {'a', 'b'},
      positions: {
        'a': const Offset(20, 20),
        'b': const Offset(300, 300),
        'outside': const Offset(700, 200),
      },
      anchor: 'a',
      feedbackEdges: {'cross'},
    );
    final result = algorithm.layout(request);
    expect(result.positions['outside'], const Offset(700, 200));
    expect(result.positions['a'], const Offset(20, 20));
    expect(result.feedbackEdges, contains('cross'));
    expect(
      LayoutProtocol.readAlgorithm(
        LayoutProtocol.algorithm(algorithm),
      ).layout(request).positions,
      result.positions,
    );
  });
  testWidgets(
    'focused editable nodes remain mounted outside the virtual viewport',
    (tester) async {
      final c = DiagramController(
        items: ['a', 'b'],
        idProvider: (String s) => s,
      );
      var viewport = const Rect.fromLTWH(0, 0, 300, 200);
      late StateSetter rebuild;
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: StatefulBuilder(
              builder: (context, setState) {
                rebuild = setState;
                return Diagram<String>(
                  controller: c,
                  duration: Duration.zero,
                  viewportBounds: viewport,
                  viewportCacheExtent: 0,
                  nodeSizeProvider: (_) => const Size(100, 60),
                  builder: (d) => SizedBox(
                    width: 100,
                    height: 60,
                    child: TextField(key: ValueKey('field-${d.item}')),
                  ),
                );
              },
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      c.moveNode('a', const Offset(20, 20));
      c.moveNode('b', const Offset(1000, 20));
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(const ValueKey('field-a')));
      await tester.pumpAndSettle();
      rebuild(() => viewport = const Rect.fromLTWH(900, 0, 300, 200));
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('field-a')), findsOneWidget);
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox());
      c.dispose();
    },
  );

  test('clipboard edits, groups and reparenting are atomic and undoable', () {
    final c = DiagramController(
      items: ['a', 'b', 'c'],
      idProvider: (String s) => s,
      edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
    );
    for (final id in c.graph.nodeIds) {
      c.resizeNode(id, const Size(40, 40));
    }
    c.moveNode('a', const Offset(50, 50));
    c.moveNode('b', const Offset(150, 50));
    c.moveNode('c', const Offset(350, 50));
    final editor = DiagramEditor(c);
    editor.marquee(const Rect.fromLTWH(40, 40, 200, 60));
    expect(c.selection, {'a', 'b'});
    final clip = editor.copy();
    var serial = 0;
    final pasted = editor.paste(
      clip,
      clone: (item, id) => id,
      newId: (id) => '$id-${serial++}',
    );
    expect(pasted, {'a-0', 'b-1'});
    expect(c.graph.edges.length, 2);
    c.commands.undo();
    expect(c.graph.nodeIds, ['a', 'b', 'c']);
    c.select('a');
    c.select('b', additive: true);
    editor.group('g');
    expect(c.graph.groups.single.members, {'a', 'b'});
    editor.reparentNodes({'b'}, null);
    expect(c.graph.groups.single.members, {'a'});
    c.commands.undo();
    expect(c.graph.groups.single.members, {'a', 'b'});
    final before = c.document;
    expect(() => editor.reparentGroup('g', 'g'), throwsArgumentError);
    expect(c.document, same(before));
    editor.ungroup('g');
    expect(c.graph.groups, isEmpty);
    c.commands.undo();
    expect(c.graph.groups.length, 1);
    editor.selectEdge('ab');
    editor.deleteSelection();
    expect(c.graph.edges, isEmpty);
    c.commands.undo();
    expect(c.graph.edges.length, 1);
    editor.dispose();
    c.dispose();
  });
  test('shape sockets lie on the chosen boundary', () {
    const size = Size(200, 100);
    final port = const DiagramPort(
      'ellipse',
      alignment: Offset(1, 1),
      boundary: EllipseBoundary(),
    ).position(size);
    expect(
      ((port.dx - 100) / 100) * ((port.dx - 100) / 100) +
          ((port.dy - 50) / 50) * ((port.dy - 50) / 50),
      closeTo(1, 1e-8),
    );
    final diamond = PolygonBoundary(const [
      Offset(.5, 0),
      Offset(1, .5),
      Offset(.5, 1),
      Offset(0, .5),
    ]);
    expect(
      diamond.project(size, const Offset(200, 100)),
      const Offset(150, 75),
    );
    expect(
      () => PolygonBoundary(const [
        Offset.zero,
        Offset(1, 0),
        Offset(.2, .2),
        Offset(0, 1),
      ]),
      throwsArgumentError,
    );
  });
  test(
    'reserved geometry survives serialization and provides a label corridor',
    () {
      final graph = DiagramGraph(
        nodes: ['a', 'b'],
        edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
      );
      final request = LayoutRequest(
        graph: graph,
        sizes: {'a': const Size(100, 50), 'b': const Size(100, 50)},
        runSpacing: 0,
      );
      final algorithm = RoutingLayout(
        base: const TreeLayout(),
        clearance: 30,
        labels: {
          'ab': [const Size(60, 24), const Size(40, 20)],
        },
      );
      final result = algorithm.layout(request);
      expect(
        result.positions['b']!.dy - result.positions['a']!.dy - 50,
        greaterThanOrEqualTo(60 + 44),
      );
      expect(
        LayoutProtocol.readAlgorithm(
          LayoutProtocol.algorithm(algorithm),
        ).layout(request).positions,
        result.positions,
      );
    },
  );
  test(
    'nested walls use ordered portals and retain common-ancestor boundaries',
    () {
      final groups = [
        DiagramGroup(id: 'inner', parentId: 'outer', members: ['a']),
        DiagramGroup(id: 'outer', members: []),
      ];
      const bounds = {
        'inner': Rect.fromLTWH(0, 0, 100, 100),
        'outer': Rect.fromLTWH(-40, -40, 200, 180),
      };
      final constraints = const GroupBoundaryRouting().plan(
        groups: groups,
        bounds: bounds,
        source: 'a',
        target: 'b',
        sourcePoint: const Offset(40, 40),
        targetPoint: const Offset(300, 50),
        clearance: 8,
      );
      expect(constraints.exits.length, 2);
      expect(constraints.exits.first.dx, 100);
      expect(constraints.exits.last.dx, 160);
      final request = EdgeRouteRequest(
        source: const Rect.fromLTWH(20, 20, 40, 40),
        target: const Rect.fromLTWH(280, 30, 40, 40),
        orientation: GraphOrientation.leftToRight,
        waypoints: constraints.exits,
        obstacles: constraints.walls,
      );
      final route = const OrthogonalEdgeRouter(clearance: 8).route(request);
      expect(route.avoidedObstacles, isTrue);
      expect(pathAvoidsRectangles(route.points, constraints.walls), isTrue);
    },
  );
  test(
    'visibility and spline routes avoid measured obstacles and preserve waypoints',
    () {
      const obstacle = Rect.fromLTWH(130, -20, 70, 110);
      final request = EdgeRouteRequest(
        source: const Rect.fromLTWH(0, 0, 40, 40),
        target: const Rect.fromLTWH(300, 80, 40, 40),
        orientation: GraphOrientation.leftToRight,
        obstacles: const [obstacle],
      );
      for (final router in [
        const PolylineEdgeRouter(clearance: 8),
        const SplineEdgeRouter(base: PolylineEdgeRouter(clearance: 8)),
      ]) {
        final result = router.route(request);
        expect(result.avoidedObstacles, isTrue);
        expect(
          pathAvoidsRectangles(result.points, [
            request.source,
            request.target,
            obstacle,
          ]),
          isTrue,
        );
      }
      final explicit = EdgeRouteRequest(
        source: request.source,
        target: request.target,
        orientation: request.orientation,
        obstacles: request.obstacles,
        waypoints: const [Offset(240, -60)],
      );
      expect(
        const SplineEdgeRouter().route(explicit).points,
        contains(const Offset(240, -60)),
      );
    },
  );
  testWidgets(
    'multiple measured labels use distinct IDs and avoid node bounds',
    (tester) async {
      final c = DiagramController(
        items: ['a', 'b'],
        idProvider: (String s) => s,
        edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
        runSpacing: 160,
      );
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: Diagram<String>(
              controller: c,
              duration: Duration.zero,
              nodeSizeProvider: (_) => const Size(100, 60),
              builder: (d) => const SizedBox(width: 100, height: 60),
              edgeLabels: (_) => const [
                EdgeLabelSpec(
                  'source',
                  config: EdgeLabelConfig(
                    anchor: EdgeLabelAnchor.start,
                    avoidOverlaps: true,
                  ),
                ),
                EdgeLabelSpec(
                  'target',
                  config: EdgeLabelConfig(
                    anchor: EdgeLabelAnchor.end,
                    avoidOverlaps: true,
                  ),
                ),
              ],
              edgeLabelBuilder: (e) => Text(e.label!.id),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('source'), findsOneWidget);
      expect(find.text('target'), findsOneWidget);
      expect(
        tester
            .getRect(find.text('source'))
            .overlaps(tester.getRect(find.text('target'))),
        isFalse,
      );
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox());
      c.dispose();
    },
  );
}
