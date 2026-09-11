import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';

void main() {
  test('scene rerouting never worsens its geometric objective', () {
    final boxes = [
      for (var i = 0; i < 9; i++)
        Rect.fromLTWH((i % 3) * 240, (i ~/ 3) * 180, 90, 60),
    ];
    final requests = {
      for (var i = 0; i < 6; i++)
        '$i': EdgeRouteRequest(
          source: boxes[i],
          target: boxes[(i + 4) % 9],
          orientation: GraphOrientation.leftToRight,
          obstacles: boxes,
        ),
    };
    final baseline = const OrthogonalEdgeRouter(
      optimizationPasses: 0,
    ).routeAll(requests);
    final improved = const OrthogonalEdgeRouter().routeAll(requests);
    double cost(Map<String, EdgeRoute> routes) =>
        RouteQuality.measure(routes.values.map((r) => r.points)).cost();
    expect(cost(improved), lessThanOrEqualTo(cost(baseline) + 1e-7));
    for (final r in improved.values) {
      if (r.avoidedObstacles) {
        expect(pathAvoidsRectangles(r.points, boxes), isTrue);
      }
    }
    final reverse = const OrthogonalEdgeRouter().routeAll(
      Map.fromEntries(requests.entries.toList().reversed),
    );
    for (final id in requests.keys) {
      expect(improved[id]!.points, reverse[id]!.points);
    }
  });
  test(
    'authored waypoints survive routing and blocked waypoints fail explicitly',
    () {
      const router = OrthogonalEdgeRouter();
      const source = Rect.fromLTWH(0, 0, 80, 60),
          target = Rect.fromLTWH(300, 0, 80, 60);
      const waypoint = Offset(190, 150);
      final route = router.route(
        const EdgeRouteRequest(
          source: source,
          target: target,
          orientation: GraphOrientation.leftToRight,
          waypoints: [waypoint],
        ),
      );
      expect(route.points, contains(waypoint));
      expect(route.avoidedObstacles, isTrue);
      final blocked = router.route(
        const EdgeRouteRequest(
          source: source,
          target: target,
          orientation: GraphOrientation.leftToRight,
          waypoints: [Offset(20, 20)],
        ),
      );
      expect(blocked.avoidedObstacles, isFalse);
    },
  );
  test(
    'long edges normalize without leaking virtual IDs or overlapping nodes',
    () {
      final graph = DiagramGraph(
        nodes: ['a', 'b', 'c', 'd', '__rank:0'],
        edges: const [
          DiagramEdge(id: 'ab', source: 'a', target: 'b'),
          DiagramEdge(id: 'bc', source: 'b', target: 'c'),
          DiagramEdge(id: 'cd', source: 'c', target: 'd'),
          DiagramEdge(id: 'ad', source: 'a', target: 'd'),
        ],
      );
      final sizes = {for (final id in graph.nodeIds) id: const Size(120, 80)};
      final request = LayoutRequest(graph: graph, sizes: sizes);
      final result = const LayeredLayout().layout(request);
      expect(result.positions.keys.toSet(), graph.nodeIds.toSet());
      final rects = [
        for (final e in result.positions.entries) e.value & sizes[e.key]!,
      ];
      for (var i = 0; i < rects.length; i++) {
        for (var j = i + 1; j < rects.length; j++) {
          expect(rects[i].overlaps(rects[j]), isFalse);
        }
      }
      expect(
        const LayeredLayout(maxDummyNodes: 0).layout(request).diagnostics,
        contains(contains('budget')),
      );
    },
  );
  test('explicit pin alignment and ordering constraints hold or fail', () {
    final request = LayoutRequest(
      graph: DiagramGraph(nodes: ['a', 'b', 'c']),
      sizes: {
        for (final id in ['a', 'b', 'c']) id: const Size(80, 40),
      },
    );
    final result = ConstrainedLayout(
      base: const CircularLayout(),
      constraints: LayoutConstraints(
        pinned: {'a': const Offset(100, 100)},
        alignments: [
          AxisConstraint(ConstraintAxis.vertical, ['a', 'b', 'c']),
        ],
        ordering: [
          AxisConstraint(ConstraintAxis.horizontal, ['a', 'b', 'c']),
        ],
        gap: 30,
      ),
    ).layout(request);
    expect(result.positions['a'], const Offset(100, 100));
    expect(result.positions.values.every((p) => p.dy == 100), isTrue);
    expect(result.positions['b']!.dx, greaterThanOrEqualTo(210));
    expect(
      result.positions['c']!.dx - result.positions['b']!.dx,
      greaterThanOrEqualTo(110),
    );
    expect(
      () => ConstrainedLayout(
        base: const CircularLayout(),
        constraints: LayoutConstraints(
          pinned: {'a': Offset.zero, 'b': const Offset(20, 0)},
          ordering: [
            AxisConstraint(ConstraintAxis.horizontal, ['a', 'b']),
          ],
        ),
      ).layout(request),
      throwsArgumentError,
    );
  });
  DiagramController<String> nested() => DiagramController(
    items: ['a', 'b', 'c', 'x'],
    idProvider: (s) => s,
    groupDataBuilder: (g) => g.id,
    edges: const [
      DiagramEdge(id: 'ab', source: 'a', target: 'b'),
      DiagramEdge(id: 'bc', source: 'b', target: 'c'),
      DiagramEdge(id: 'cx', source: 'c', target: 'x'),
    ],
    groups: [
      DiagramGroup(id: 'outer', members: ['a']),
      DiagramGroup(id: 'inner', members: ['b', 'c'], parentId: 'outer'),
    ],
  );
  test(
    'nested groups enclose descendants, collapse redirects and undo restores',
    () {
      final c = nested();
      addTearDown(c.dispose);
      for (final n in c.nodes) {
        n.size = const Size(80, 50);
      }
      c.performLayout();
      final outer = c.lastLayout!.groupBounds['outer']!,
          inner = c.lastLayout!.groupBounds['inner']!;
      expect(outer.contains(inner.topLeft), isTrue);
      expect(outer.contains(inner.bottomRight), isTrue);
      c.setGroupCollapsed('inner', true);
      expect(c.sceneGraph.nodeIds.toSet(), {'a', 'inner', 'x'});
      expect(c.graph.nodeIds.toSet(), {'a', 'b', 'c', 'x'});
      expect(c.sceneGraph.edges.map((e) => (e.source, e.target)).toSet(), {
        ('a', 'inner'),
        ('inner', 'x'),
      });
      c.performLayout();
      final old = c.nodePosition('b');
      c.moveGroup('inner', const Offset(20, 30));
      expect(c.nodePosition('b'), old + const Offset(20, 30));
      c.undo();
      expect(c.nodePosition('b'), old);
      c.undo();
      expect(c.sceneGraph.nodeIds.toSet(), c.graph.nodeIds.toSet());
    },
  );
  test(
    'group hierarchy cycles and invalid proxy data fail before mutation',
    () {
      expect(
        () => DiagramGraph(
          nodes: ['a'],
          groups: [
            DiagramGroup(id: 'g', members: ['a'], parentId: 'h'),
            DiagramGroup(id: 'h', members: [], parentId: 'g'),
          ],
        ),
        throwsArgumentError,
      );
      final c = DiagramController(
        items: ['a'],
        idProvider: (s) => s,
        groups: [
          DiagramGroup(id: 'g', members: ['a']),
        ],
      );
      addTearDown(c.dispose);
      expect(() => c.setGroupCollapsed('g', true), throwsStateError);
      expect(c.graph.groups.single.collapsed, isFalse);
      expect(c.canUndo, isFalse);
    },
  );
  test(
    'versioned archive round trips groups routes geometry and undoable restore',
    () {
      final c = nested();
      addTearDown(c.dispose);
      c.setEdgeWaypoints('cx', [const Offset(200, 150)]);
      c.moveNode('a', const Offset(45, 60));
      c.resizeNode('a', const Size(160, 90));
      c.setGroupCollapsed('inner', true);
      final codec = DiagramCodec<String>(
        idProvider: (s) => s,
        encodeItem: (s) => s,
        decodeItem: (v) => v as String,
      );
      final serialized = codec.encode(c.archive());
      final archive = codec.decode(serialized);
      final target = DiagramController(
        items: ['old'],
        idProvider: (s) => s,
        groupDataBuilder: (g) => g.id,
      );
      addTearDown(target.dispose);
      target.restoreArchive(archive);
      expect(target.nodePosition('a'), const Offset(45, 60));
      expect(target.graph.edges.singleWhere((e) => e.id == 'cx').waypoints, [
        const Offset(200, 150),
      ]);
      expect(target.sceneGraph.nodeIds, contains('inner'));
      target.undo();
      expect(target.graph.nodeIds, ['old']);
      final bad = jsonDecode(serialized) as Map<String, dynamic>;
      bad['version'] = 999;
      expect(() => codec.decode(jsonEncode(bad)), throwsFormatException);
    },
  );
}
