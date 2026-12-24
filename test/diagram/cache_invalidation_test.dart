import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/edges/edge_stroke_plan.dart';
import 'package:dgramz/src/geometry/route_geometry.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

class _Item {
  final String id;
  final String? parentId;
  _Item(this.id, [this.parentId]);
}

class _FlaggedLayout extends DiagramLayout {
  int phase = 0;
  final List<Map<String, Offset>> scripts;
  _FlaggedLayout(this.scripts);

  @override
  LayoutResult computeLayout(LayoutRequest request) {
    final pos = scripts[phase.clamp(0, scripts.length - 1)];
    return LayoutResult(
      positions: {
        for (final id in request.graph.nodeIds) id: pos[id] ?? Offset.zero,
      },
      sizes: request.sizes,
    );
  }
}

void main() {
  test('a port never slides into an obstacle', () {
    const router = OrthogonalEdgeRouter(clearance: 12);
    final request = EdgeRouteRequest(
      source: const Rect.fromLTWH(0, 0, 100, 40),
      target: const Rect.fromLTWH(20, 120, 100, 40),
      orientation: GraphOrientation.topToBottom,
      obstacles: const [Rect.fromLTWH(60, 40, 50, 40)],
    );
    final route = router.route(request);
    expect(
      route.avoidedObstacles,
      isTrue,
      reason:
          'Slid port ${router.resolveEndpoints(request).$1} into obstacle; route=${route.points}',
    );
    expect(
      pathAvoidsRectangles(route.points, [
        request.source,
        request.target,
        ...request.obstacles,
      ]),
      isTrue,
    );
  });

  test('an edited relationship list is described again', () {
    final nodes = {
      'a': Node<String>(
        id: 'a',
        data: 'a',
        position: Offset.zero,
        renderPosition: Offset.zero,
        size: const Size(80, 40),
      ),
      'b': Node<String>(
        id: 'b',
        data: 'b',
        position: const Offset(0, 120),
        renderPosition: const Offset(0, 120),
        size: const Size(80, 40),
      ),
      'c': Node<String>(
        id: 'c',
        data: 'c',
        position: const Offset(140, 120),
        renderPosition: const Offset(140, 120),
        size: const Size(80, 40),
      ),
    };
    final rels = <DiagramRelationship>[
      const DiagramRelationship(id: 'e1', source: 'a', target: 'b'),
    ];
    const layout = RelationshipLayout();
    final out1 = layout.build<String>(
      relationships: rels,
      nodes: nodes,
      orientation: GraphOrientation.topToBottom,
    );
    expect(out1.length, 1);

    rels.add(const DiagramRelationship(id: 'e2', source: 'a', target: 'c'));
    final out2 = layout.build<String>(
      relationships: rels,
      nodes: nodes,
      orientation: GraphOrientation.topToBottom,
    );
    expect(out2.length, 2);
  });

  testWidgets('a new layout drops detours of the previous one', (tester) async {
    final layout = _FlaggedLayout([
      {
        'a': const Offset(0, 0),
        'b': const Offset(0, 200),
        'c': const Offset(0, 100), // blocks straight A->B
      },
      {
        'a': const Offset(0, 0),
        'b': const Offset(0, 200),
        'c': const Offset(400, 100), // moved far away in Layout 2
      },
    ]);
    final controller = DiagramController<_Item>(
      items: [_Item('a'), _Item('b'), _Item('c')],
      idProvider: (i) => i.id,
      edges: const [DiagramEdge(id: 'e1', source: 'a', target: 'b')],
      layout: layout,
    );
    addTearDown(controller.dispose);

    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: SizedBox(
            width: 800,
            height: 600,
            child: Diagram<_Item>(
              controller: controller,
              duration: Duration.zero,
              backgroundRoutingThreshold: 1000,
              nodeSizeProvider: (_) => const Size(80, 40),
              builder: (d) =>
                  SizedBox(width: 80, height: 40, child: Text(d.item.id)),
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();

    final state = tester.state(find.byType(Diagram<_Item>)) as dynamic;
    final e1 =
        state.resolveEdgeGeometry(const Size(800, 600))
            as List<EdgeInfo<_Item>>;
    expect(e1.single.points.length, greaterThan(2));

    layout.phase = 1;
    controller.requestLayout();
    await tester.pumpAndSettle();

    final e2 =
        state.resolveEdgeGeometry(const Size(800, 600))
            as List<EdgeInfo<_Item>>;
    expect(
      e2.single.points.length,
      2,
      reason:
          'New layout resurrected Layout 1 detour around empty space: ${e2.single.points}',
    );
  });

  testWidgets('another controller does not inherit routes', (tester) async {
    final c1 = DiagramController<_Item>(
      items: [_Item('a'), _Item('b'), _Item('c')],
      idProvider: (i) => i.id,
      edges: const [DiagramEdge(id: 'e1', source: 'a', target: 'b')],
      layout: _FlaggedLayout([
        {
          'a': const Offset(0, 0),
          'b': const Offset(0, 200),
          'c': const Offset(0, 100),
        },
      ]),
    );
    final c2 = DiagramController<_Item>(
      items: [_Item('a'), _Item('b')],
      idProvider: (i) => i.id,
      edges: const [DiagramEdge(id: 'e1', source: 'a', target: 'b')],
      layout: _FlaggedLayout([
        {'a': const Offset(0, 0), 'b': const Offset(0, 200)},
      ]),
    );
    addTearDown(c1.dispose);
    addTearDown(c2.dispose);

    Widget build(DiagramController<_Item> ctrl) => MaterialApp(
      home: Scaffold(
        body: SizedBox(
          width: 800,
          height: 600,
          child: Diagram<_Item>(
            controller: ctrl,
            duration: Duration.zero,
            backgroundRoutingThreshold: 1000,
            nodeSizeProvider: (_) => const Size(80, 40),
            builder: (d) =>
                SizedBox(width: 80, height: 40, child: Text(d.item.id)),
          ),
        ),
      ),
    );

    await tester.pumpWidget(build(c1));
    await tester.pumpAndSettle();
    final state = tester.state(find.byType(Diagram<_Item>)) as dynamic;
    final e1 =
        state.resolveEdgeGeometry(const Size(800, 600))
            as List<EdgeInfo<_Item>>;
    expect(e1.single.points.length, greaterThan(2));

    await tester.pumpWidget(build(c2));
    await tester.pumpAndSettle();
    final e2 =
        state.resolveEdgeGeometry(const Size(800, 600))
            as List<EdgeInfo<_Item>>;
    expect(
      e2.single.points.length,
      2,
      reason:
          'Controller 2 (without C) inherited Controller 1 detour: ${e2.single.points}',
    );
  });

  test('removing a lane invalidates the branch beside it', () {
    final branchRouter = IncrementalBranchRouter(
      const BranchRouter(clearance: 12),
    );
    const edgeRouter = OrthogonalEdgeRouter(clearance: 12);
    final pB = const Rect.fromLTWH(140, 20, 80, 40);
    final cB1 = const Rect.fromLTWH(140, 160, 80, 40);
    final cB2 = const Rect.fromLTWH(240, 160, 80, 40);
    final obs = [pB, cB1, cB2];
    final farLane = <Offset>[const Offset(-500, 0), const Offset(-500, 100)];
    final overlappingLane = <Offset>[
      const Offset(180, 72),
      const Offset(180, 160),
    ];

    // Scene 1 populates cache; Scene 2 populates _sceneLanes & validated; Scene 3 drops overlappingLane.
    for (var s = 0; s < 2; s++) {
      branchRouter.beginScene();
      branchRouter.route(
        origin: pB.bottomCenter,
        parentBounds: pB,
        targets: {'b1': cB1, 'b2': cB2},
        obstacles: obs,
        orientation: GraphOrientation.topToBottom,
        router: edgeRouter,
        occupiedRoutes: [farLane, overlappingLane],
      );
      branchRouter.endScene();
    }

    // Scene 3: overlappingLane removed -> occupied shrinks from 2 to 1.
    branchRouter.beginScene();
    final r3 = branchRouter.route(
      origin: pB.bottomCenter,
      parentBounds: pB,
      targets: {'b1': cB1, 'b2': cB2},
      obstacles: obs,
      orientation: GraphOrientation.topToBottom,
      router: edgeRouter,
      occupiedRoutes: [farLane],
    );
    branchRouter.endScene();

    final fresh = const BranchRouter(clearance: 12).route(
      origin: pB.bottomCenter,
      parentBounds: pB,
      targets: {'b1': cB1, 'b2': cB2},
      obstacles: obs,
      orientation: GraphOrientation.topToBottom,
      router: edgeRouter,
      occupiedRoutes: [farLane],
    );
    expect(
      branchRouter.reused,
      0,
      reason:
          '_lanesUnchanged stopped at occupied.length (1) and never checked removed accepted[1]',
    );
    expect(r3.branches['b1'], equals(fresh.branches['b1']));
  });

  testWidgets('shared strokes follow an edited line paint', (tester) async {
    final items = [_Item('r'), _Item('c1', 'r'), _Item('c2', 'r')];
    final ctrl = DiagramController<_Item>.fromParents(
      items: items,
      idProvider: (i) => i.id,
      parentIdProvider: (i) => i.parentId,
    );
    addTearDown(ctrl.dispose);

    final paint = Paint()
      ..color = Colors.black
      ..strokeWidth = 2
      ..style = PaintingStyle.stroke;

    Widget build() => MaterialApp(
      home: Scaffold(
        body: SizedBox(
          width: 600,
          height: 400,
          child: Diagram<_Item>(
            controller: ctrl,
            relationships: TreeRelationships<_Item>(),
            linePaint: paint,
            duration: Duration.zero,
            backgroundRoutingThreshold: 1000,
            nodeSizeProvider: (_) => const Size(80, 40),
            builder: (d) =>
                SizedBox(width: 80, height: 40, child: Text(d.item.id)),
          ),
        ),
      ),
    );
    await tester.pumpWidget(build());
    await tester.pumpAndSettle();

    paint.color = Colors.red;
    await tester.pumpWidget(build());
    await tester.pumpAndSettle();

    final edgePainter =
        tester
                .widgetList<CustomPaint>(find.byType(CustomPaint))
                .map((w) => w.painter)
                .firstWhere(
                  (p) =>
                      p != null &&
                      p.runtimeType.toString().contains('EdgeScenePainter'),
                )
            as dynamic;
    final plan =
        edgePainter.scene(const Size(600, 400)) as EdgeStrokePlan<_Item>;
    expect(plan.sharedStrokes, isNotEmpty);
    expect(
      plan.sharedStrokes.first.$2.color.toARGB32(),
      Colors.red.toARGB32(),
      reason: 'Shared tree stem stayed black after linePaint.color = red',
    );
  });

  test('reused strokes keep scene order when families interleave', () {
    final nA = Node<String>(id: 'a', data: 'a', size: const Size(80, 40));
    final nB = Node<String>(id: 'b', data: 'b', size: const Size(80, 40));
    final nC = Node<String>(id: 'c', data: 'c', size: const Size(80, 40));
    final nD = Node<String>(id: 'd', data: 'd', size: const Size(80, 40));
    EdgeInfo<String> mk(
      String id,
      Node<String> s,
      Node<String> t,
      Offset tap,
      List<SharedEdgePath> sp,
    ) => EdgeInfo<String>(
      id: id,
      type: EdgeType.parentChild,
      source: s,
      target: t,
      orientation: GraphOrientation.topToBottom,
      points: [tap, tap + const Offset(0, 10)],
      branchPoints: [tap, tap + const Offset(0, 10)],
      sharedPaths: sp,
      baseStyle: const EdgeStyle(),
    );

    final s0 = SharedEdgePath(
      id: 's0',
      points: const [Offset(0, 0), Offset(40, 0)],
    );
    final s2 = SharedEdgePath(
      id: 's2',
      points: const [Offset(0, 80), Offset(40, 80)],
    );
    final a1 = mk('a1', nA, nB, const Offset(0, 0), [s0]);
    final a2 = mk('a2', nA, nB, const Offset(0, 0), [s0]);
    final a3 = mk('a3', nA, nB, const Offset(40, 0), [s0, s2]);
    final a4 = mk('a4', nA, nB, const Offset(40, 0), [s0]);
    final a5 = mk('a5', nA, nB, const Offset(0, 80), [s2]);
    final a6 = mk('a6', nA, nB, const Offset(0, 80), [s2]);
    final a7 = mk('a7', nA, nB, const Offset(40, 80), [s2]);
    final a8 = mk('a8', nA, nB, const Offset(40, 80), [s2]);

    final s1a = SharedEdgePath(
      id: 's1a',
      points: const [Offset(100, 0), Offset(140, 0)],
    );
    final s1b = SharedEdgePath(
      id: 's1b',
      points: const [Offset(100, 40), Offset(140, 40)],
    );
    final s1c = SharedEdgePath(
      id: 's1c',
      points: const [Offset(100, 60), Offset(140, 60)],
    );
    List<EdgeInfo<String>> bus(String pfx, double y, SharedEdgePath sp) => [
      mk('${pfx}1', nC, nD, Offset(100, y), [sp]),
      mk('${pfx}2', nC, nD, Offset(100, y), [sp]),
      mk('${pfx}3', nC, nD, Offset(140, y), [sp]),
      mk('${pfx}4', nC, nD, Offset(140, y), [sp]),
    ];

    final paint = Paint()
      ..color = Colors.black
      ..style = PaintingStyle.stroke;
    final plan1 = EdgeStrokePlan<String>.build(
      geometry: [a1, a2, ...bus('b', 0, s1a), a3, a4, a5, a6, a7, a8],
      linePaint: paint,
    );
    final frame2 = [
      a1,
      a2,
      ...bus('b', 0, s1a),
      ...bus('c', 40, s1b),
      ...bus('d', 60, s1c),
      a3,
      a4,
      a5,
      a6,
      a7,
      a8,
    ];
    final plan2Cached = EdgeStrokePlan<String>.build(
      geometry: frame2,
      linePaint: paint,
      previous: plan1,
    );
    final plan2Fresh = EdgeStrokePlan<String>.build(
      geometry: frame2,
      linePaint: paint,
    );
    final idsCached = [
      for (final s in plan2Cached.sharedStrokes)
        plan2Cached.sharedOwners[s.$1]!.$1,
    ];
    final idsFresh = [
      for (final s in plan2Fresh.sharedStrokes)
        plan2Fresh.sharedOwners[s.$1]!.$1,
    ];
    expect(idsCached, equals(idsFresh));
  });

  test('background routing replaces provisional routes', () async {
    const delegate = OrthogonalEdgeRouter(
      clearance: 12,
      searchLimit: 12000,
      optimizationPasses: 2,
    );
    final inc = IncrementalRouter(delegate);
    final reqs = {
      'e1': const EdgeRouteRequest(
        source: Rect.fromLTWH(0, 0, 80, 40),
        target: Rect.fromLTWH(0, 200, 80, 40),
        obstacles: [Rect.fromLTWH(-20, 90, 120, 40)],
      ),
    };

    inc.provisional = true;
    inc.routeAll(reqs);
    expect(inc.recomputed, 1);

    await inc.routeAllAsync(reqs, RoutingSession());

    expect(
      inc.recomputed,
      1,
      reason: 'Background work must not reuse a provisional route',
    );
  });
}
