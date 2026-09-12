import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:isolate';
import 'package:dgramz/src/diagram/worker/executor_native.dart' as native;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/routing_program.dart';
import 'package:dgramz/src/diagram/routing/branch_request.dart';
import 'package:dgramz/src/diagram/worker/branch_protocol.dart';

class CustomRouter extends OrthogonalEdgeRouter {
  int calls = 0;
  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    calls++;
    return super.routeAll(requests);
  }
}

class PayloadCheckingLayout extends TreeLayout {
  const PayloadCheckingLayout();
  @override
  LayoutResult computeLayout(LayoutRequest request) {
    if (request.graph.edges.any((edge) => edge.data != null)) {
      throw StateError('Application payload entered layout worker');
    }
    return super.computeLayout(request);
  }
}

void compare(List<EdgeInfo<String>> a, List<EdgeInfo<String>> b) {
  expect(a.map((e) => e.id), b.map((e) => e.id));
  for (var i = 0; i < a.length; i++) {
    expect(a[i].points, b[i].points);
    expect(a[i].branchPoints, b[i].branchPoints);
    expect(a[i].sourceJunction?.position, b[i].sourceJunction?.position);
    expect(
      a[i].sharedPaths.map((p) => p.id),
      b[i].sharedPaths.map((p) => p.id),
    );
    for (var j = 0; j < a[i].sharedPaths.length; j++) {
      expect(a[i].sharedPaths[j].points, b[i].sharedPaths[j].points);
    }
  }
}

void main() {
  final nodes = {
    'a': Node(
      data: 'a',
      renderPosition: const Offset(-150, -120),
      size: const Size(80, 60),
    ),
    'b': Node(
      data: 'b',
      renderPosition: const Offset(-150, 60),
      size: const Size(80, 60),
    ),
    'c': Node(
      data: 'c',
      renderPosition: const Offset(200, -100),
      size: const Size(80, 60),
    ),
    'd': Node(
      data: 'd',
      renderPosition: const Offset(200, 100),
      size: const Size(80, 60),
    ),
  };
  final junction = RelationshipJunction(
    id: 'union',
    members: ['a', 'b'],
    anchor: const RouteAttachment('partners', distanceFromEnd: 60),
  );
  final family = [
    for (final id in ['c', 'd'])
      DiagramRelationship(
        id: 'child:$id',
        source: 'a',
        target: id,
        sourceJunction: junction,
        bundleId: 'family',
      ),
    const DiagramRelationship(
      id: 'partners',
      source: 'a',
      target: 'b',
      direct: true,
      sourceAnchor: NodeAttachment(AttachmentSide.crossEnd),
      targetAnchor: NodeAttachment(AttachmentSide.crossStart),
    ),
  ];
  test(
    'awaited family pipeline preserves dependency order and shared branches',
    () async {
      const layout = RelationshipLayout();
      final session = RoutingSession();
      addTearDown(session.cancel);
      final result = await layout.buildAsync(
        relationships: family,
        nodes: nodes,
        orientation: GraphOrientation.leftToRight,
        idProvider: (s) => s,
        session: session,
      );
      compare(
        result,
        layout.build(
          relationships: family,
          nodes: nodes,
          orientation: GraphOrientation.leftToRight,
          idProvider: (s) => s,
        ),
      );
      expect(session.remoteOperations, 1);
      expect(session.synchronousOperations, 0);
    },
  );
  test(
    'custom synchronous routers retain their override in async execution',
    () async {
      final router = CustomRouter();
      final session = RoutingSession();
      final result = await RelationshipLayout(router: router).buildAsync(
        relationships: const [
          DiagramRelationship(id: 'edge', source: 'a', target: 'c'),
        ],
        nodes: nodes,
        orientation: GraphOrientation.leftToRight,
        idProvider: (s) => s,
        session: session,
      );
      expect(result.single.points, isNotEmpty);
      expect(router.calls, 1);
      expect(session.remoteOperations, 0);
      expect(session.synchronousOperations, 1);
    },
  );
  test('cancelled relationship sessions never start or accept work', () async {
    final session = RoutingSession()..cancel();
    await expectLater(
      const RelationshipLayout().buildAsync(
        relationships: family,
        nodes: nodes,
        orientation: GraphOrientation.leftToRight,
        idProvider: (s) => s,
        session: session,
      ),
      throwsA(isA<GeometryCancelled>()),
    );
    expect(session.remoteOperations, 0);
  });
  test(
    'coordinator awaits feedback and discards a cancelled evaluation',
    () async {
      final graph = DiagramGraph(nodes: ['a'], edges: const []);
      final pending = Completer<RoutingFeedback>();
      var cancelled = false, finished = false;
      final future = const LayoutRoutingCoordinator().solveAsync(
        base: const TreeLayout(),
        request: LayoutRequest(graph: graph, sizes: {'a': const Size(80, 60)}),
        place: (algorithm, request) async => algorithm.layout(request),
        evaluate: (_) => pending.future,
        cancelled: () => cancelled,
      );
      future.then((_) => finished = true);
      await Future<void>.delayed(Duration.zero);
      expect(finished, isFalse);
      cancelled = true;
      pending.complete(const RoutingFeedback(conflicts: 0, cost: 0));
      expect(await future, isNull);
    },
  );
  testWidgets(
    'attached surface arrangement awaits relationship and label routing',
    (tester) async {
      final controller = DiagramController<String>(
        items: ['a', 'b', 'c'],
        idProvider: (s) => s,
        edges: const [
          DiagramEdge(id: 'ab', source: 'a', target: 'b'),
          DiagramEdge(id: 'ac', source: 'a', target: 'c'),
        ],
      );
      addTearDown(controller.dispose);
      await tester.pumpWidget(
        MaterialApp(
          home: Diagram<String>(
            controller: controller,
            relationships: const TreeRelationships(),
            duration: Duration.zero,
            edgeTransitionDuration: Duration.zero,
            nodeSizeProvider: (_) => const Size(80, 60),
            edgeLabelBuilder: (edge) => Text('Label ${edge.id}'),
            builder: (details) =>
                SizedBox(width: 80, height: 60, child: Text(details.item)),
          ),
        ),
      );
      await tester.pumpAndSettle();
      final accepted = await tester.runAsync(
        () => controller.arrange(
          coordinator: const LayoutRoutingCoordinator(maxPasses: 1),
        ),
      );
      expect(accepted, isTrue);
      await tester.pumpAndSettle();
      expect(controller.lastArrangement, isNotNull);
      expect(find.textContaining('Label '), findsNWidgets(2));
      expect(tester.takeException(), isNull);
    },
  );
  testWidgets(
    'accepted geometry is painted without repeating synchronous routing',
    (tester) async {
      final router = CustomRouter();
      final controller = DiagramController<String>(
        items: ['a', 'b', 'c'],
        idProvider: (s) => s,
        edges: const [
          DiagramEdge(id: 'ab', source: 'a', target: 'b'),
          DiagramEdge(id: 'ac', source: 'a', target: 'c'),
        ],
      );
      addTearDown(controller.dispose);
      await tester.pumpWidget(
        MaterialApp(
          home: Diagram<String>(
            controller: controller,
            router: router,
            incrementalRouting: false,
            duration: Duration.zero,
            edgeTransitionDuration: Duration.zero,
            nodeSizeProvider: (_) => const Size(80, 60),
            edgeLabelBuilder: (edge) => Text('Label ${edge.id}'),
            builder: (details) =>
                SizedBox(width: 80, height: 60, child: Text(details.item)),
          ),
        ),
      );
      await tester.pumpAndSettle();
      final accepted = await tester.runAsync(
        () => controller.arrange(
          coordinator: const LayoutRoutingCoordinator(maxPasses: 1),
        ),
      );
      expect(accepted, isTrue);
      final calls = router.calls;
      expect(calls, greaterThan(0));
      await tester.pumpAndSettle();
      expect(controller.lastArrangement, isNotNull);
      expect(router.calls, calls);
      expect(find.textContaining('Label '), findsNWidgets(2));
      expect(tester.takeException(), isNull);
    },
  );
  test(
    'native custom layout receives geometry without application resources',
    () async {
      final resource = ReceivePort();
      addTearDown(resource.close);
      final request = LayoutRequest(
        graph: DiagramGraph(
          nodes: ['a', 'b'],
          edges: [
            DiagramEdge(id: 'ab', source: 'a', target: 'b', data: resource),
          ],
        ),
        sizes: {'a': const Size(80, 60), 'b': const Size(90, 50)},
      );
      final result = await native.executeLayout(
        const PayloadCheckingLayout(),
        request,
      );
      expect(result.positions, const TreeLayout().layout(request).positions);
      expect(request.graph.edges.single.data, same(resource));
    },
  );
  test(
    'async label pass awaits rerouting and preserves measured placement',
    () async {
      final node = Node(data: 'a', size: const Size(20, 20));
      EdgeInfo<String> edge(String id, List<Offset> points) => EdgeInfo(
        id: id,
        baseStyle: const EdgeStyle(),
        type: EdgeType.diagram,
        source: node,
        target: node,
        orientation: GraphOrientation.leftToRight,
        points: points,
      );
      final owner = edge('label', const [Offset(20, 50), Offset(200, 50)]);
      final crossing = edge('cross', const [Offset(110, 0), Offset(110, 100)]);
      final pending = Completer<List<EdgeInfo<String>>>();
      var finished = false;
      final result = LabelRoutingOptimizer.solveAsync<String>(
        initial: [owner, crossing],
        reroute: (obstacles) {
          expect(obstacles.keys, ['label']);
          return pending.future;
        },
        labelSizes: {'label': const Size(50, 18)},
        nodeBounds: [],
        graphSize: const Size(300, 200),
        config: const EdgeLabelConfig(avoidOverlaps: false),
        linePaint: Paint(),
      );
      result.then((_) => finished = true);
      await Future<void>.delayed(Duration.zero);
      expect(finished, isFalse);
      pending.complete([
        owner,
        edge('cross', const [
          Offset(110, 0),
          Offset(160, 0),
          Offset(160, 100),
          Offset(110, 100),
        ]),
      ]);
      final accepted = await result;
      expect(accepted.passes, 1);
      expect(accepted.remainingConflicts, 0);
      expect(accepted.labels.keys, ['label']);
    },
  );
  test(
    'cancellation interrupts a crowded label search before rerouting',
    () async {
      final node = Node(data: 'a', size: const Size(20, 20));
      var checkpoints = 0, reroutes = 0;
      final operation = LabelRoutingOptimizer.solveAsync<String>(
        initial: [
          EdgeInfo(
            id: 'label',
            baseStyle: const EdgeStyle(),
            type: EdgeType.diagram,
            source: node,
            target: node,
            orientation: GraphOrientation.leftToRight,
            points: const [Offset.zero, Offset(200, 0)],
          ),
        ],
        labelSizes: {'label': const Size(80, 25)},
        nodeBounds: const [Rect.fromLTWH(-100, -100, 400, 200)],
        graphSize: const Size(300, 200),
        config: const EdgeLabelConfig(),
        linePaint: Paint(),
        checkCancelled: () {
          if (++checkpoints == 4) throw const GeometryCancelled();
        },
        reroute: (_) async {
          reroutes++;
          return [];
        },
      );
      await expectLater(operation, throwsA(isA<GeometryCancelled>()));
      expect(checkpoints, 4);
      expect(reroutes, 0);
    },
  );
  test('active remote operation is terminated by its session', () async {
    final session = RoutingSession();
    final request = BranchRequest(
      source: 'a',
      targetIds: {'b': 'b'},
      origin: const Offset(0, 0),
      parentBounds: const Rect.fromLTWH(-80, -60, 80, 60),
      targets: const {'b': Rect.fromLTWH(200, 100, 80, 60)},
      targetPorts: const {'b': Offset(200, 130)},
      obstacles: const [],
      orientation: GraphOrientation.leftToRight,
    );
    final step = RoutingStep<BranchRoute>(
      () => request.route(const OrthogonalEdgeRouter(), const BranchRouter()),
      () => BranchProtocol.encode(
        const OrthogonalEdgeRouter(),
        const BranchRouter(),
        request,
      ),
      (reply) => BranchProtocol.decode(reply, {'b'}),
    );
    final result = session.run(step);
    session.cancel();
    await expectLater(result, throwsA(isA<GeometryCancelled>()));
    expect(session.remoteOperations, 1);
  });
  test(
    'compiled worker routes shared bundles through container boundaries',
    () async {
      final request = BranchRequest(
        source: 'a',
        targetIds: {'c': 'c', 'd': 'd'},
        origin: const Offset(-70, -90),
        parentBounds: const Rect.fromLTWH(-150, -120, 80, 60),
        targets: {
          'c': const Rect.fromLTWH(200, -100, 80, 60),
          'd': const Rect.fromLTWH(200, 100, 80, 60),
        },
        targetPorts: {'c': const Offset(200, -70), 'd': const Offset(200, 130)},
        obstacles: nodes.values.map((n) => n.renderPosition & n.size).toList(),
        orientation: GraphOrientation.leftToRight,
        boundary: const GroupBoundaryRouting(),
        groups: [
          DiagramGroup(id: 'container', members: ['a', 'b']),
        ],
        groupBounds: const {'container': Rect.fromLTWH(-190, -150, 160, 300)},
      );
      const router = OrthogonalEdgeRouter();
      const branches = BranchRouter();
      final message = BranchProtocol.encode(router, branches, request);
      final process = await Process.start('node', [
        'tool/worker_host.cjs',
        'assets/diagram_worker.js',
      ]);
      process.stdin.write(jsonEncode(message));
      await process.stdin.close();
      final stdout = utf8.decoder.bind(process.stdout).join();
      final stderr = utf8.decoder.bind(process.stderr).join();
      expect(
        await process.exitCode.timeout(
          const Duration(seconds: 30),
          onTimeout: () {
            process.kill();
            throw StateError('Branch worker timed out');
          },
        ),
        0,
        reason: await stderr,
      );
      final result = BranchProtocol.decode(jsonDecode(await stdout) as Map, {
        'c',
        'd',
      });
      final expected = request.route(router, branches);
      expect(result.stem, expected.stem);
      expect(result.bus, expected.bus);
      expect(result.branches, expected.branches);
      expect(result.paths, expected.paths);
      expect(result.avoidedObstacles, expected.avoidedObstacles);
    },
  );
}
