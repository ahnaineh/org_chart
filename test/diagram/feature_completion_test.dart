import 'dart:math' as math;
import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  test(
    'public arrange commits coordinated pins without adding padding',
    () async {
      final controller = DiagramController<String>(
        items: ['a', 'b'],
        idOf: (s) => s,
        edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
      );
      for (final node in controller.nodes) {
        node.size = const Size(40, 40);
      }
      controller.layout = ConstrainedLayout(
        base: const TreeLayout(),
        constraints: LayoutConstraints(pinned: const {'a': Offset(100, 120)}),
      );
      controller.layoutScheduler = LayoutScheduler(
        start: (layout, request) =>
            BackgroundJob(Future.value(layout.layout(request)), () {}),
      );
      expect(await controller.arrange(), isTrue);
      expect(controller.nodeById('a')!.position, const Offset(100, 120));
      controller.dispose();
    },
  );

  test('coordinated layout retains exact pins', () async {
    final graph = DiagramGraph(
      nodes: ['a', 'b'],
      edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
    );
    final request = LayoutRequest(
      graph: graph,
      sizes: {'a': const Size(40, 40), 'b': const Size(40, 40)},
    );
    final result = await arrangeForRouting(
      maxPasses: 4,
      layout: ConstrainedLayout(
        base: const TreeLayout(),
        constraints: LayoutConstraints(pinned: {'a': const Offset(100, 120)}),
      ),
      request: request,
      place: (layout, request) async => layout.layout(request),
      evaluate: (_) async =>
          const RoutingFeedback(conflicts: 1, cost: 0, isCrowded: true),
      isCancelled: () => false,
    );
    expect(result!.positions['a'], const Offset(100, 120));
  });
  test('nested groups survive clipboard remapping and undo', () {
    final c = DiagramController<String>(
      items: ['a', 'b'],
      idOf: (s) => s,
      groups: [
        DiagramGroup(id: 'inner', members: ['a'], parentId: 'outer'),
        DiagramGroup(id: 'outer', members: ['b']),
      ],
    );
    final editor = DiagramEditor(c);
    c.select(['a']);
    c.select(['b'], add: true);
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
      final c = DiagramController<String>(items: ['a', 'b'], idOf: (s) => s);
      c.resizeNode('a', const Size(10, 10));
      c.resizeNode('b', const Size(10, 10));
      c.moveNode('a', const Offset(10, 10));
      c.moveNode('b', const Offset(42, 60));
      c.select(['a']);
      final context = DiagramToolContext(controller: c);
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
      expect(c.nodeById('a')!.position.dx, 42);
      tool.end(
        context,
        const DiagramPointerEvent(nodeId: 'a', phase: DiagramPointerPhase.end),
      );
      expect(c.nodeById('a')!.position.dx, 40);
      c.endInteraction();
      c.dispose();
    },
  );
  final strokes = {
    'a': const CrossingStroke([Offset(0, 100), Offset(200, 100)], {'a'}),
    'b': const CrossingStroke([Offset(100, 0), Offset(100, 200)], {'b'}),
  };
  EdgePathRenderer renderer([List<Rect> obstacles = const []]) =>
      EdgePathRenderer(cornerRadius: 10, obstacles: obstacles);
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
      EdgePathRenderer(cornerRadius: 0),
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
        idOf: (s) => s,
        edges: const [DiagramEdge(id: 'a', source: 'x', target: 'y')],
      );
      final editor = DiagramEditor(c), resolver = EdgeCrossingResolver();
      final edge = EdgeInfo<String>(
        id: 'a',
        type: EdgeType.connection,
        source: c.nodes.first,
        target: c.nodes.last,
        orientation: GraphOrientation.topToBottom,
        points: strokes['a']!.points,
        style: const EdgeStyle(),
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
  test('crossings are limited in number and touching ends stay whole', () {
    var resolver = EdgeCrossingResolver(maxComparisons: 0);
    resolver.resolve(
      strokes,
      renderer(),
      const EdgeCrossings(style: EdgeCrossingStyle.gap),
    );
    expect(resolver.crossings, 0);
    resolver = EdgeCrossingResolver();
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
    final result = BranchRequest(
      source: 's',
      targetIds: {'a': 'a', 'b': 'b'},
      origin: source.bottomCenter,
      parentBounds: source,
      targets: targets,
      targetPorts: {for (final e in targets.entries) e.key: e.value.topCenter},
      obstacles: [source, ...targets.values],
      orientation: GraphOrientation.topToBottom,
      boundary: const GroupBoundaryRouting(),
      groups: groups,
      groupBounds: bounds,
    ).route(const OrthogonalEdgeRouter(clearance: 8), const BranchRouter());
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
        decodeLayout(encodeLayout(algorithm)).layout(request).positions,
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
  test('arranging tries more room while crowded and keeps the best', () async {
    final request = LayoutRequest(
      graph: DiagramGraph(nodes: ['a', 'b']),
      sizes: {'a': const Size(40, 40), 'b': const Size(40, 40)},
    );
    final results = <LayoutResult>[];
    final best = await arrangeForRouting(
      layout: const TreeLayout(),
      request: request,
      maxPasses: 3,
      place: (layout, request) async => layout.layout(request),
      evaluate: (layout) async {
        results.add(layout);
        return RoutingFeedback(
          conflicts: results.length == 2 ? 0 : 1,
          cost: 10,
          isCrowded: true,
        );
      },
      isCancelled: () => false,
    );
    expect(results, hasLength(3));
    expect(best, same(results[1]));
    expect(results[2].bounds.width, greaterThan(results[1].bounds.width));
  });
}
