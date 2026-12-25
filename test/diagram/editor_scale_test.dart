import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

DiagramController<String> document() => DiagramController(
  items: ['a', 'b', 'c'],
  idOf: (s) => s,
  edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
  portsOf: (_) => const [DiagramPort('out')],
);

void main() {
  test('connection previews snap to the release port hit region', () {
    final c = document();
    final context = DiagramToolContext(
      controller: c,
      hitTestPort: (p) => p.dx > 90 ? ('b', 'in') : null,
      portPosition: (node, port) =>
          node == 'b' ? const Offset(100, 20) : const Offset(20, 20),
    );
    const event = DiagramPointerEvent(
      nodeId: 'a',
      portId: 'out',
      phase: DiagramPointerPhase.update,
      position: Offset(96, 23),
    );
    expect(const ConnectNodesTool().preview(context, event).single, [
      const Offset(20, 20),
      const Offset(100, 20),
    ]);
    expect(
      context.connectionPreviewPosition(const Offset(50, 23)),
      const Offset(50, 23),
    );
    c.dispose();
  });
  test('a newer layout request cancels the one before it', () async {
    final work = <Completer<LayoutResult>>[];
    final scheduler = LayoutScheduler(
      start: (_, _) {
        final completer = Completer<LayoutResult>();
        work.add(completer);
        return BackgroundJob(
          completer.future,
          () => completer.completeError(const GeometryCancelled()),
        );
      },
    );
    final request = LayoutRequest(
      graph: DiagramGraph(nodes: ['a']),
      sizes: {'a': const Size(20, 20)},
    );
    final first = scheduler.schedule(const LayeredLayout(), request);
    final second = scheduler.schedule(const LayeredLayout(), request);
    final third = scheduler.schedule(const LayeredLayout(), request);
    expect(await first, isNull);
    expect(await second, isNull);
    expect(work.length, 3);
    work.last.complete(const LayeredLayout().layout(request));
    expect((await third)!.positions.keys, ['a']);
  });

  test('async layout cannot overwrite a move made while it runs', () async {
    final c = document();
    final pending = Completer<LayoutResult>();
    LayoutRequest? captured;
    final scheduler = LayoutScheduler(
      start: (_, request) {
        captured = request;
        return BackgroundJob(pending.future, () {});
      },
    );
    c.layoutScheduler = scheduler;
    final job = c.arrange();
    c.moveNode('a', const Offset(430, 210));
    pending.complete(const LayeredLayout().layout(captured!));
    expect(await job, isFalse);
    expect(c.nodeById('a')!.position, const Offset(430, 210));
    c.dispose();
  });

  test('native compute layout produces a usable result', () async {
    final c = document();
    expect(await c.arrange(), isTrue);
    expect(c.lastLayout!.positions.length, 3);
    c.dispose();
  });

  test('multi-node snapping preserves relative positions and one undo', () {
    final c = document();
    c.moveNode('a', const Offset(23, 40));
    c.moveNode('b', const Offset(113, 95));
    c.select(['a']);
    c.select(['b'], add: true);
    final tools = DiagramToolManager(
      tools: const [MoveNodeTool(gridSize: 20)],
      context: DiagramToolContext(controller: c),
    );
    tools.dispatch(
      const DiagramPointerEvent(nodeId: 'a', phase: DiagramPointerPhase.start),
    );
    tools.dispatch(
      const DiagramPointerEvent(
        nodeId: 'a',
        phase: DiagramPointerPhase.update,
        delta: Offset(12, 7),
      ),
    );
    tools.dispatch(
      const DiagramPointerEvent(nodeId: 'a', phase: DiagramPointerPhase.end),
    );
    expect(c.nodeById('a')!.position, const Offset(40, 40));
    expect(
      c.nodeById('b')!.position - c.nodeById('a')!.position,
      const Offset(90, 55),
    );
    c.undo();
    expect(c.nodeById('a')!.position, const Offset(23, 40));
    expect(c.nodeById('b')!.position, const Offset(113, 95));
    tools.dispose();
    c.dispose();
  });

  test('reconnect and waypoint cancellation use document transactions', () {
    final c = document();
    final tools = DiagramToolManager(
      tools: const [ReconnectEdgeTool(), EdgeWaypointTool()],
      context: DiagramToolContext(controller: c, hitTestNode: (_) => 'c'),
    );
    for (final phase in [DiagramPointerPhase.start, DiagramPointerPhase.end]) {
      tools.dispatch(
        DiagramPointerEvent(
          nodeId: 'a',
          edgeId: 'ab',
          target: DiagramPointerTarget.edgeTargetHandle,
          phase: phase,
        ),
      );
    }
    expect(c.graph.edgeById('ab')!.target, 'c');
    c.undo();
    expect(c.graph.edgeById('ab')!.target, 'b');
    for (final phase in [
      DiagramPointerPhase.start,
      DiagramPointerPhase.update,
      DiagramPointerPhase.cancel,
    ]) {
      tools.dispatch(
        DiagramPointerEvent(
          nodeId: 'a',
          edgeId: 'ab',
          waypointIndex: 0,
          position: const Offset(150, 160),
          target: DiagramPointerTarget.waypoint,
          phase: phase,
        ),
      );
    }
    expect(c.graph.edgeById('ab')!.waypoints, isEmpty);
    tools.dispose();
    c.dispose();
  });

  test('expanded group ports route from their container boundary', () {
    final edge = const RelationshipLayout()
        .build(
          RelationshipScene<String>(
            relationships: const [
              DiagramRelationship(
                id: 'ab',
                source: 'a',
                target: 'b',
                sourceAnchor: GroupAttachment('group'),
              ),
            ],
            nodes: {
              'a': Node(
                id: 'a',
                data: 'a',
                renderPosition: const Offset(30, 40),
                size: const Size(80, 60),
              ),
              'b': Node(
                id: 'b',
                data: 'b',
                renderPosition: const Offset(300, 40),
                size: const Size(80, 60),
              ),
            },
            groupBounds: {'group': const Rect.fromLTWH(0, 0, 160, 140)},
            orientation: GraphOrientation.leftToRight,
          ),
        )
        .single;
    expect(edge.points.first, const Offset(160, 70));
    expect(edge.points.last.dx, 300);
    expect(edge.avoidedObstacles, isTrue);
  });

  testWidgets('viewport culls widgets without deleting scene nodes', (
    tester,
  ) async {
    final c = document();
    Widget surface(Rect? viewport) => MaterialApp(
      home: Scaffold(
        body: Diagram<String>(
          controller: c,
          nodeBuilder: (context, d) =>
              SizedBox(width: 90, height: 60, child: Text(d.data)),
          animation: DiagramAnimation(duration: Duration.zero),
          virtualization: Virtualization(cacheExtent: 0, viewport: viewport),
        ),
      ),
    );
    await tester.pumpWidget(surface(null));
    await tester.pumpAndSettle();
    c.moveNode('a', const Offset(10, 10));
    c.moveNode('b', const Offset(500, 500));
    c.moveNode('c', const Offset(700, 700));
    await tester.pumpAndSettle();
    await tester.pumpWidget(surface(const Rect.fromLTWH(0, 0, 150, 150)));
    await tester.pumpAndSettle();
    expect(find.text('a'), findsOneWidget);
    expect(find.text('b'), findsNothing);
    expect(c.visibleNodes.length, 3);
    expect(c.graph.nodeIds.length, 3);
    expect(c.contentBounds.size.width, greaterThanOrEqualTo(790));
    expect(c.contentBounds.size.height, greaterThanOrEqualTo(760));
    await tester.runAsync(() async {
      final exported = c.exportImage();
      await tester.pumpAndSettle();
      expect(find.text('b'), findsOneWidget);
      final png = await exported;
      expect(png, isNotNull);
      expect(png.take(4), [137, 80, 78, 71]);
    });
    await tester.pumpAndSettle();
    expect(find.text('b'), findsNothing);
    c.select(['b']);
    await tester.pumpAndSettle();
    expect(find.text('b'), findsOneWidget);
    await tester.pumpWidget(const SizedBox());
    c.dispose();
  });

  testWidgets('ports and authored-route handles are exposed on the surface', (
    tester,
  ) async {
    final c = document();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Diagram<String>(
            controller: c,
            nodeBuilder: (context, d) =>
                SizedBox(width: 90, height: 60, child: Text(d.data)),
            animation: DiagramAnimation(duration: Duration.zero),
            interaction: DiagramInteraction(
              showPorts: true,
              editableEdgeId: 'ab',
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.bySemanticsLabel('Connect from a port out'), findsOneWidget);
    expect(find.bySemanticsLabel('Reconnect target of ab'), findsOneWidget);
    expect(find.bySemanticsLabel('Add waypoint to ab'), findsOneWidget);
    await tester.drag(
      find.bySemanticsLabel('Add waypoint to ab'),
      const Offset(35, 30),
    );
    await tester.pumpAndSettle();
    expect(c.graph.edgeById('ab')!.waypoints, hasLength(1));
    c.undo();
    await tester.pumpAndSettle();
    expect(c.graph.edgeById('ab')!.waypoints, isEmpty);
    final targetPort = tester.getCenter(
      find.bySemanticsLabel('Connect from c port out'),
    );
    final reconnect = find.bySemanticsLabel('Reconnect target of ab');
    await tester.drag(reconnect, targetPort - tester.getCenter(reconnect));
    await tester.pumpAndSettle();
    expect(c.graph.edgeById('ab')!.target, 'c');
    expect(c.graph.edgeById('ab')!.targetPort, 'out');
    c.undo();
    await tester.pumpAndSettle();
    final sourcePort = find.bySemanticsLabel('Connect from a port out');
    await tester.drag(sourcePort, targetPort - tester.getCenter(sourcePort));
    await tester.pumpAndSettle();
    expect(c.graph.edges, hasLength(2));
    final created = c.graph.edges.singleWhere((edge) => edge.id != 'ab');
    expect(created.sourcePort, 'out');
    expect(created.targetPort, 'out');
    expect(created.source, 'a');
    expect(created.target, 'c');
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
    c.dispose();
  });
}
