import 'dart:convert';
import 'dart:io';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

DiagramController<String> tree() => DiagramController<String>(
  items: ['a', 'b', 'c', 'd', 'x'],
  idOf: (s) => s,
  edges: const [
    DiagramEdge(id: 'ab', source: 'a', target: 'b'),
    DiagramEdge(id: 'ac', source: 'a', target: 'c'),
    DiagramEdge(id: 'bd', source: 'b', target: 'd'),
  ],
  layout: const TreeLayout(),
  orientation: GraphOrientation.leftToRight,
);

void main() {
  test(
    'subtree preserves root and outsiders, packs safely and undoes atomically',
    () {
      final c = tree();
      for (final n in c.nodes) {
        n.size = const Size(80, 50);
      }
      c.performLayout();
      c.moveNode('b', const Offset(200, 100));
      c.moveNode('d', const Offset(20, 400));
      c.moveNode('x', const Offset(320, 100));
      final before = {for (final n in c.nodes) n.data: n.position};
      c.arrangeSubtree('b');
      for (final id in ['a', 'b', 'c', 'x']) {
        expect(c.nodeById(id)!.position, before[id]);
      }
      expect(
        (c.nodeById('d')!.position & c.nodeById('d')!.size).overlaps(
          c.nodeById('x')!.position & c.nodeById('x')!.size,
        ),
        isFalse,
      );
      expect(c.nodeById('d')!.position, isNot(before['d']));
      c.undo();
      expect({for (final n in c.nodes) n.data: n.position}, before);
      c.dispose();
    },
  );

  test('subtree rejects ambiguous shared descendants before mutation', () {
    final c = tree();
    c.connect(const DiagramEdge(id: 'xd', source: 'x', target: 'd'));
    final before = c.document;
    expect(() => c.arrangeSubtree('b'), throwsArgumentError);
    expect(c.document, same(before));
    c.dispose();
  });

  test('clearance changes shared stems in both orientations', () {
    for (final orientation in GraphOrientation.values) {
      final vertical = orientation.isVertical;
      final parent = const Rect.fromLTWH(0, 0, 80, 50);
      final targets = {
        'b': vertical
            ? const Rect.fromLTWH(0, 250, 80, 50)
            : const Rect.fromLTWH(280, 0, 80, 50),
        'c': vertical
            ? const Rect.fromLTWH(180, 250, 80, 50)
            : const Rect.fromLTWH(280, 180, 80, 50),
      };
      BranchRoute route(double clearance) =>
          BranchRouter(clearance: clearance).route(
            origin: vertical ? parent.bottomCenter : parent.centerRight,
            parentBounds: parent,
            targets: targets,
            obstacles: [parent, ...targets.values],
            orientation: orientation,
            router: OrthogonalEdgeRouter(clearance: clearance),
          );
      final small = route(8), large = route(48);
      expect(large.stem.last, isNot(small.stem.last));
      expect(large.avoidedObstacles, isTrue);
    }
  });

  test(
    'worker protocol preserves nested group bounds and constraints',
    () async {
      final request = LayoutRequest(
        graph: DiagramGraph(
          nodes: ['a', 'b', 'c'],
          edges: const [DiagramEdge(id: 'ac', source: 'a', target: 'c')],
          groups: [
            DiagramGroup(id: 'inner', parentId: 'outer', members: ['a', 'b']),
            DiagramGroup(id: 'outer', members: []),
          ],
        ),
        sizes: {
          for (final id in ['a', 'b', 'c']) id: const Size(60, 40),
        },
      );
      for (final algorithm in [
        const GroupedLayout(),
        ConstrainedLayout(
          base: const LayeredLayout(),
          constraints: LayoutConstraints(pinned: {'a': const Offset(100, 100)}),
        ),
      ]) {
        final process = await Process.start('node', ['test/worker_host.cjs']);
        process.stdin.write(
          jsonEncode(LayoutProtocol.encode(algorithm, request)),
        );
        await process.stdin.close();
        final stderr = process.stderr.transform(utf8.decoder).join();
        final output = await process.stdout.transform(utf8.decoder).join();
        expect(await process.exitCode, 0, reason: await stderr);
        final result = LayoutProtocol.decode(
              jsonDecode(output) as Map,
              request,
            ),
            expected = algorithm.layout(request);
        expect(result.positions, expected.positions);
        expect(result.groupBounds, expected.groupBounds);
      }
      expect(
        () => executeGeometryMessage({'version': 99}),
        throwsFormatException,
      );
      expect(
        () => LayoutProtocol.decode({'positions': {}}, request),
        throwsFormatException,
      );
    },
  );

  testWidgets('known sizes avoid mounting a thousand offscreen nodes', (
    tester,
  ) async {
    final c = DiagramController<String>(
      items: List.generate(1000, (i) => '$i'),
      idOf: (s) => s,
      layout: const TreeLayout(),
    );
    final built = <String>{};
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Diagram<String>(
            controller: c,
            nodeBuilder: (context, d) {
              built.add(d.data);
              return SizedBox(width: 80, height: 50, child: Text(d.data));
            },
            animation: DiagramAnimation(duration: Duration.zero),
            virtualization: Virtualization(
              cacheExtent: 0,
              viewport: const Rect.fromLTWH(0, 0, 200, 200),
            ),
            nodeSizeOf: (_) => const Size(80, 50),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(built.length, lessThan(10));
    expect(c.lastLayout!.positions.length, 1000);
    await tester.pumpWidget(const SizedBox());
    c.dispose();
  });

  testWidgets('moving an offscreen node into the viewport mounts it', (
    tester,
  ) async {
    final c = tree();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Diagram<String>(
            controller: c,
            nodeBuilder: (context, d) =>
                SizedBox(width: 80, height: 50, child: Text(d.data)),
            animation: DiagramAnimation(duration: Duration.zero),
            virtualization: Virtualization(
              cacheExtent: 0,
              viewport: const Rect.fromLTWH(0, 0, 160, 160),
            ),
            nodeSizeOf: (_) => const Size(80, 50),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('d'), findsNothing);
    c.moveNode('d', const Offset(10, 10));
    await tester.pumpAndSettle();
    expect(find.text('d'), findsOneWidget);
    c.moveNode('d', const Offset(1000, 1000));
    await tester.pumpAndSettle();
    expect(find.text('d'), findsNothing);
    await tester.pumpWidget(const SizedBox());
    c.dispose();
  });

  testWidgets('full export mounts and measures previously virtualized labels', (
    tester,
  ) async {
    final c = tree();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Diagram<String>(
            controller: c,
            nodeBuilder: (context, d) =>
                SizedBox(width: 80, height: 50, child: Text(d.data)),
            animation: DiagramAnimation(duration: Duration.zero),
            edgeLabelBuilder: (context, e) => Text('label:${e.id}'),
            virtualization: Virtualization(
              cacheExtent: 0,
              viewport: const Rect.fromLTWH(9000, 9000, 100, 100),
            ),
            nodeSizeOf: (_) => const Size(80, 50),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.textContaining('label:'), findsNothing);
    await tester.runAsync(() async {
      final exported = c.exportImage();
      await tester.pumpAndSettle();
      final bytes = await exported;
      expect(bytes, isNotNull);
      expect(bytes.take(4), [137, 80, 78, 71]);
    });
    await tester.pumpAndSettle();
    expect(find.textContaining('label:'), findsNothing);
    await tester.pumpWidget(const SizedBox());
    c.dispose();
  });

  test('scene index keeps crossing strokes with offscreen endpoints', () {
    final index = SceneIndex<String>({
      'cross': SceneIndex.pathBounds([
        const Offset(-100, 10),
        const Offset(1000, 10),
      ]),
      'outside': const Rect.fromLTWH(500, 500, 30, 30),
    });
    expect(index.query(const Rect.fromLTWH(0, 0, 100, 100)), ['cross']);
  });

  test('joint optimization reroutes around a measured foreign label', () {
    final a = Node(
          id: 'a',
          data: 'a',
          renderPosition: Offset.zero,
          size: const Size(20, 20),
        ),
        b = Node(
          id: 'b',
          data: 'b',
          renderPosition: const Offset(200, 0),
          size: const Size(20, 20),
        );
    EdgeInfo<String> edge(String id, List<Offset> points) => EdgeInfo(
      id: id,
      type: EdgeType.parentChild,
      source: a,
      target: b,
      orientation: GraphOrientation.leftToRight,
      points: points,
      style: const EdgeStyle(),
    );
    final owner = edge('label', [const Offset(20, 50), const Offset(200, 50)]);
    final crossing = edge('cross', [
      const Offset(110, 0),
      const Offset(110, 100),
    ]);
    final result =
        LabelRoutingOptimizer<String>(
          initial: [owner, crossing],

          labelSizes: {'label': const Size(50, 18)},
          nodeBounds: [],
          placement: const LabelPlacement(avoidOverlaps: false),
        ).solve((obstacles) {
          expect(obstacles.keys, ['label']);
          return [
            owner,
            edge('cross', [
              const Offset(110, 0),
              const Offset(160, 0),
              const Offset(160, 100),
              const Offset(110, 100),
            ]),
          ];
        });
    expect(result.passes, 1);
    expect(result.conflicts, 0);
  });

  testWidgets(
    'collapse retains departing nodes then expansion starts at parent',
    (tester) async {
      final c = tree();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: Diagram<String>(
              controller: c,
              nodeBuilder: (context, d) =>
                  SizedBox(width: 80, height: 50, child: Text(d.data)),
              animation: DiagramAnimation(
                duration: const Duration(milliseconds: 400),
                curve: Curves.linear,
              ),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      c.setCollapsed('b', true);
      await tester.pump();
      expect(find.text('d'), findsOneWidget);
      await tester.pump(const Duration(milliseconds: 200));
      expect(find.text('d'), findsOneWidget);
      await tester.pumpAndSettle();
      expect(find.text('d'), findsNothing);
      c.setCollapsed('b', false);
      expect(c.nodeById('d')!.renderPosition, c.nodeById('b')!.renderPosition);
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 200));
      expect(c.nodeById('d')!.renderPosition, isNot(c.nodeById('d')!.position));
      await tester.pumpAndSettle();
      expect(c.nodeById('d')!.renderPosition, c.nodeById('d')!.position);
      await tester.pumpWidget(const SizedBox());
      c.dispose();
    },
  );

  testWidgets('viewport culls labels and strokes without rerouting on pan', (
    tester,
  ) async {
    final c = tree(), router = _CountingRouter();
    Widget labelBuilder(EdgeInfo<String> edge) => Text('label:${edge.id}');
    Widget surface(Rect viewport) => MaterialApp(
      home: Scaffold(
        body: Diagram<String>(
          controller: c,
          nodeBuilder: (context, d) =>
              SizedBox(width: 80, height: 50, child: Text(d.data)),
          animation: DiagramAnimation(duration: Duration.zero),
          edgeLabelBuilder: (_, node) => labelBuilder(node),
          routing: RoutingOptions(router: router),
          virtualization: Virtualization(cacheExtent: 0, viewport: viewport),
        ),
      ),
    );
    await tester.pumpWidget(surface(const Rect.fromLTWH(0, 0, 10000, 10000)));
    await tester.pumpAndSettle();
    final calls = router.calls;
    await tester.pumpWidget(surface(const Rect.fromLTWH(9000, 9000, 100, 100)));
    await tester.pumpAndSettle();
    expect(find.textContaining('label:'), findsNothing);
    expect(router.calls, calls);
    final painters = tester
        .widgetList<CustomPaint>(find.byType(CustomPaint))
        .map((p) => p.painter)
        .whereType<EdgeScenePainter<String>>();
    expect(painters.single.plan().edges, isEmpty);
    await tester.pumpWidget(const SizedBox());
    c.dispose();
  });

  test(
    'shipped worker matches native placement across built-in algorithms',
    () async {
      final graph = DiagramGraph(
        nodes: ['a', 'b', 'c'],
        edges: const [
          DiagramEdge(id: 'ab', source: 'a', target: 'b'),
          DiagramEdge(id: 'ac', source: 'a', target: 'c'),
        ],
      );
      final request = LayoutRequest(
        graph: graph,
        sizes: {
          'a': const Size(110, 70),
          'b': const Size(50, 40),
          'c': const Size(80, 90),
        },
        orientation: GraphOrientation.rightToLeft,
      );
      for (final algorithm in <DiagramLayout>[
        const TreeLayout(),
        const LayeredLayout(),
        const CircularLayout(),
        const RadialTreeLayout(),
        const ForceDirectedLayout(iterations: 10),
        const GenogramLayout(marriages: []),
      ]) {
        final process = await Process.start('node', ['test/worker_host.cjs']);
        process.stdin.write(
          jsonEncode(LayoutProtocol.encode(algorithm, request)),
        );
        await process.stdin.close();
        final errors = process.stderr.transform(utf8.decoder).join();
        final output = await process.stdout.transform(utf8.decoder).join();
        expect(await process.exitCode, 0, reason: await errors);
        final result = LayoutProtocol.decode(
              jsonDecode(output) as Map,
              request,
            ),
            expected = algorithm.layout(request);
        for (final id in graph.nodeIds) {
          expect(
            (result.positions[id]! - expected.positions[id]!).distance,
            lessThan(0.00001),
            reason: algorithm.runtimeType.toString(),
          );
        }
        expect(result.feedbackEdges, expected.feedbackEdges);
      }
    },
  );
}

class _CountingRouter extends OrthogonalEdgeRouter {
  int calls = 0;
  @override
  EdgeRoute route(EdgeRouteRequest request) {
    calls++;
    return super.route(request);
  }
}
