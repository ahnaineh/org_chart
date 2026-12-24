import 'dart:math' as math;
import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/common/edge_crossings.dart';
import 'package:dgramz/src/common/edge_path_renderer.dart';
import 'package:dgramz/src/diagram/routing/boundary_branch_router.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';

void main() {
  test(
    'public arrange commits coordinated pins without adding padding',
    () async {
      final controller = DiagramController<String>(
        items: ['a', 'b'],
        idProvider: (s) => s,
        edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
      );
      for (final node in controller.nodes) {
        node.size = const Size(40, 40);
      }
      controller.layoutOverride = ConstrainedLayout(
        base: const TreeLayout(),
        constraints: LayoutConstraints(pinned: const {'a': Offset(100, 120)}),
      );
      final scheduler = LayoutScheduler(
        executor: (algorithm, request) async => algorithm.layout(request),
      );
      expect(await controller.arrange(scheduler: scheduler), isTrue);
      expect(controller.nodePosition('a'), const Offset(100, 120));
      expect(controller.lastArrangement, isNotNull);
      expect(
        controller.lastArrangement!.layout.positions['a'],
        controller.nodePosition('a'),
      );
      scheduler.dispose();
      controller.dispose();
    },
  );

  test('coordinated layout retains exact pins', () {
    final graph = DiagramGraph(
      nodes: ['a', 'b'],
      edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
    );
    final request = LayoutRequest(
      graph: graph,
      sizes: {'a': const Size(40, 40), 'b': const Size(40, 40)},
    );
    final result = const LayoutRoutingCoordinator().solve(
      base: ConstrainedLayout(
        base: const TreeLayout(),
        constraints: LayoutConstraints(pinned: {'a': const Offset(100, 120)}),
      ),
      request: request,
    );
    expect(result.layout.positions['a'], const Offset(100, 120));
  });
  test('nested groups survive clipboard remapping and undo', () {
    final c = DiagramController<String>(
      items: ['a', 'b'],
      idProvider: (s) => s,
      groups: [
        DiagramGroup(id: 'inner', members: ['a'], parentId: 'outer'),
        DiagramGroup(id: 'outer', members: ['b']),
      ],
    );
    final editor = DiagramEditor(c);
    c.select('a');
    c.select('b', additive: true);
    final clipboard = editor.copy();
    editor.paste(clipboard, clone: (item, id) => id, newId: (id) => 'copy:$id');
    final inner = c.graph.groups.firstWhere((g) => g.id == 'copy:inner');
    expect(inner.parentId, 'copy:outer');
    expect(inner.members, {'copy:a'});
    c.undo();
    expect(c.graph.nodeIds, ['a', 'b']);
    expect(c.graph.groups.length, 2);
    editor.dispose();
    c.dispose();
  });
  test(
    'alignment snapping and final grid snapping do not apply pointer motion twice',
    () {
      final c = DiagramController<String>(
        items: ['a', 'b'],
        idProvider: (s) => s,
      );
      c.resizeNode('a', const Size(10, 10));
      c.resizeNode('b', const Size(10, 10));
      c.moveNode('a', const Offset(10, 10));
      c.moveNode('b', const Offset(42, 60));
      c.select('a');
      final context = DiagramToolContext(
        commands: c.commands,
        nodeBounds: (id) => c.nodePosition(id) & c.nodeSize(id),
        nodeIds: () => c.graph.nodeIds,
      );
      final tool = AlignmentMoveTool(gridSize: 10);
      c.beginInteraction();
      tool.start(
        context,
        const DiagramPointerEvent(
          nodeId: 'a',
          phase: DiagramPointerPhase.start,
        ),
      );
      tool.update(
        context,
        const DiagramPointerEvent(
          nodeId: 'a',
          phase: DiagramPointerPhase.update,
          delta: Offset(29, 0),
        ),
      );
      expect(c.nodePosition('a').dx, 42);
      tool.end(
        context,
        const DiagramPointerEvent(nodeId: 'a', phase: DiagramPointerPhase.end),
      );
      expect(c.nodePosition('a').dx, 40);
      c.endInteraction();
      c.dispose();
    },
  );
  final strokes = {
    'a': const CrossingStroke([Offset(0, 100), Offset(200, 100)], {'a'}),
    'b': const CrossingStroke([Offset(100, 0), Offset(100, 200)], {'b'}),
  };
  EdgePathRenderer renderer([List<Rect> obstacles = const []]) =>
      EdgePathRenderer(
        linePaint: Paint(),
        cornerRadius: 10,
        arrowStyle: const SolidGraphArrow(),
        obstacles: obstacles,
      );
  test('gaps are missing geometry and cached; unrelated crossings only', () {
    final resolver = EdgeCrossingResolver();
    final paths = resolver.resolve(
      strokes,
      renderer(),
      const EdgeCrossings(style: EdgeCrossingStyle.gap),
    );
    expect(resolver.crossings, 1);
    expect(paths['b']!.computeMetrics().single.length, closeTo(200, .01));
    expect(
      paths['a']!.computeMetrics().fold<double>(0, (n, m) => n + m.length),
      closeTo(190, .1),
      reason: 'The horizontal edge gives way',
    );
    expect(
      identical(
        paths,
        resolver.resolve(
          strokes,
          renderer(),
          const EdgeCrossings(style: EdgeCrossingStyle.gap),
        ),
      ),
      isTrue,
    );
    resolver.resolve(
      {
        'a': strokes['a']!,
        'b': const CrossingStroke([Offset(100, 0), Offset(100, 200)], {'a'}),
      },
      renderer(),
      const EdgeCrossings(style: EdgeCrossingStyle.gap),
    );
    expect(resolver.crossings, 0);
  });
  test('hops go up and over, flip beside a node, and never break a line', () {
    final resolver = EdgeCrossingResolver();
    const settings = EdgeCrossings(style: EdgeCrossingStyle.bridge);
    double length(Map<String, Path> paths) =>
        paths['a']!.computeMetrics().fold<double>(0, (n, m) => n + m.length);
    final paths = resolver.resolve(strokes, renderer(), settings);
    // A semicircle of radius 5 replaces 10 units of the straight line.
    final hop = 190 + 5 * math.pi;
    expect(length(paths), closeTo(hop, .6));
    expect(paths['a']!.getBounds().top, closeTo(95, .1));
    expect(paths['b']!.computeMetrics().single.length, closeTo(200, .01));
    expect(
      resolver.hitPaths['a']!.fold<double>(0, (n, m) => n + m.length),
      closeTo(length(paths), .01),
    );
    const above = Rect.fromLTWH(97, 90, 6, 7);
    const below = Rect.fromLTWH(97, 103, 6, 7);
    final flipped = resolver.resolve(strokes, renderer([above]), settings);
    expect(flipped['a']!.getBounds().bottom, closeTo(105, .1));
    final blocked = resolver.resolve(
      strokes,
      renderer([above, below]),
      settings,
    );
    expect(length(blocked), closeTo(200, .01));
  });
  test('a crossing beside a corner moves to the edge that has room', () {
    final paths = EdgeCrossingResolver().resolve(
      {
        'a': const CrossingStroke(
          [Offset(98, 20), Offset(98, 100), Offset(200, 100)],
          {'a'},
        ),
        'b': const CrossingStroke([Offset(100, 0), Offset(100, 200)], {'b'}),
      },
      EdgePathRenderer(
        linePaint: Paint(),
        cornerRadius: 0,
        arrowStyle: const SolidGraphArrow(),
      ),
      const EdgeCrossings(style: EdgeCrossingStyle.bridge),
    );
    expect(paths['a']!.computeMetrics().single.length, closeTo(182, .01));
    expect(paths['b']!.getBounds().right, closeTo(105, .1));
  });
  test(
    'picking follows gaps and bridges rather than the underlying segment',
    () {
      final c = DiagramController<String>(
        items: ['x', 'y'],
        idProvider: (s) => s,
        edges: const [DiagramEdge(id: 'a', source: 'x', target: 'y')],
      );
      final editor = DiagramEditor(c), resolver = EdgeCrossingResolver();
      final edge = EdgeInfo<String>(
        id: 'a',
        type: EdgeType.diagram,
        source: c.nodes.first,
        target: c.nodes.last,
        orientation: GraphOrientation.topToBottom,
        points: strokes['a']!.points,
        baseStyle: const EdgeStyle(),
      );
      resolver.resolve(
        strokes,
        renderer(),
        const EdgeCrossings(style: EdgeCrossingStyle.gap),
      );
      expect(
        editor.edgesAt(
          const Offset(100, 100),
          [edge],
          tolerance: 1,
          renderedPaths: resolver.hitPaths,
        ),
        isEmpty,
      );
      resolver.resolve(
        strokes,
        renderer(),
        const EdgeCrossings(style: EdgeCrossingStyle.bridge),
      );
      expect(
        editor.edgesAt(
          const Offset(100, 95),
          [edge],
          tolerance: 1,
          renderedPaths: resolver.hitPaths,
        ),
        ['a'],
      );
      editor.dispose();
      c.dispose();
    },
  );
  test('crossing budget is explicit and touching ends stay whole', () {
    final resolver = EdgeCrossingResolver();
    resolver.resolve(
      strokes,
      renderer(),
      const EdgeCrossings(style: EdgeCrossingStyle.gap, comparisonBudget: 0),
    );
    expect(resolver.budgetExceeded, isTrue);
    resolver.resolve(
      {
        'a': strokes['a']!,
        'b': const CrossingStroke([Offset(100, 100), Offset(100, 200)], {'b'}),
      },
      renderer(),
      const EdgeCrossings(style: EdgeCrossingStyle.bridge),
    );
    expect(resolver.crossings, 0);
  });
  test('nested boundary bundles preserve a safe shared stem', () {
    const source = Rect.fromLTWH(60, 50, 40, 40);
    const targets = {
      'a': Rect.fromLTWH(20, 300, 40, 40),
      'b': Rect.fromLTWH(150, 300, 40, 40),
    };
    final groups = [
      DiagramGroup(id: 'inner', members: ['s'], parentId: 'outer'),
      DiagramGroup(id: 'outer', members: []),
    ];
    const bounds = {
      'inner': Rect.fromLTWH(20, 20, 160, 120),
      'outer': Rect.fromLTWH(0, 0, 220, 200),
    };
    final result = routeBoundaryBundle(
      source: 's',
      targetIds: {'a': 'a', 'b': 'b'},
      origin: source.bottomCenter,
      parentBounds: source,
      targets: targets,
      targetPorts: {for (final e in targets.entries) e.key: e.value.topCenter},
      obstacles: [source, ...targets.values],
      orientation: GraphOrientation.topToBottom,
      router: const OrthogonalEdgeRouter(clearance: 8),
      boundary: const GroupBoundaryRouting(),
      groups: groups,
      groupBounds: bounds,
    );
    expect(result.avoidedObstacles, isTrue);
    for (final id in targets.keys) {
      expect(result.paths[id]!.take(result.stem.length), result.stem);
      final plan = const GroupBoundaryRouting().plan(
        groups: groups,
        bounds: bounds,
        source: 's',
        target: id,
        sourcePoint: source.bottomCenter,
        targetPoint: targets[id]!.topCenter,
        clearance: 8,
      );
      expect(pathAvoidsRectangles(result.paths[id]!, plan.walls), isTrue);
      for (final p in [...plan.exits, ...plan.entries]) {
        expect(result.paths[id], contains(p));
      }
    }
  });
  test(
    'reflection keeps edge semantics and automatic ports face the target',
    () {
      final graph = DiagramGraph(
        nodes: ['a', 'root'],
        edges: const [DiagramEdge(id: 'e', source: 'a', target: 'root')],
      );
      final request = LayoutRequest(
        graph: graph,
        sizes: {'a': const Size(60, 40), 'root': const Size(100, 60)},
      );
      const algorithm = ReflectedLayout(base: LayeredLayout());
      final result = algorithm.layout(request);
      expect(result.positions['root']!.dy, lessThan(result.positions['a']!.dy));
      expect(
        LayoutProtocol.readAlgorithm(
          LayoutProtocol.algorithm(algorithm),
        ).layout(request).positions,
        result.positions,
      );
      final a = result.positions['a']! & request.sizes['a']!,
          b = result.positions['root']! & request.sizes['root']!;
      final route = const OrthogonalEdgeRouter().route(
        EdgeRouteRequest(source: a, target: b, obstacles: [a, b]),
      );
      expect(route.points.first, a.topCenter);
      expect(route.points.last, b.bottomCenter);
      expect(route.avoidedObstacles, isTrue);
    },
  );
  test(
    'coordinator accepts only better feedback and preserves a best candidate',
    () {
      final request = LayoutRequest(
        graph: DiagramGraph(nodes: ['a'], edges: const []),
        sizes: {'a': const Size(40, 40)},
      );
      var calls = 0;
      final result = const LayoutRoutingCoordinator(maxPasses: 3).solve(
        base: const TreeLayout(),
        request: request,
        evaluate: (layout) => RoutingFeedback(
          conflicts: ++calls == 2 ? 0 : 1,
          cost: 10,
          reservations: {'a': const RoutingReservation(bottom: 20)},
        ),
      );
      expect(result.passes, 3);
      expect(result.feedback.conflicts, 0);
      expect(calls, 3);
    },
  );
}
