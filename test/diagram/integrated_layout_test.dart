import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/base/base_graph.dart';

class _Router extends OrthogonalEdgeRouter {
  int calls = 0;
  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    calls++;
    return super.routeAll(requests);
  }
}

class _Layout extends DiagramLayout {
  const _Layout();
  @override
  LayoutResult computeLayout(LayoutRequest r) => LayoutResult(
    positions: const {'a': Offset(100, 100), 'b': Offset(100, 300)},
    sizes: r.sizes,
    geometry: LayoutGeometry(
      routes: const {
        'e': [Offset(130, 140), Offset(130, 300)],
      },
    ),
  );
}

void main() {
  test(
    'joint geometry owns immutable input and rejects invalid dimensions',
    () {
      final points = [Offset.zero, const Offset(10, 0)];
      final result = LayoutGeometry(routes: {'e': points});
      points.clear();
      expect(result.routes['e'], hasLength(2));
      expect(() => result.routes['e']!.clear(), throwsUnsupportedError);
      expect(
        () => LayoutGeometry(
          routes: {
            'e': [Offset.zero],
          },
        ),
        throwsArgumentError,
      );
      expect(
        () => LayoutGeometry(
          routes: {},
          labels: {'e': const Rect.fromLTWH(0, 0, 10, 20)},
          labelSizes: {'e': const Size(20, 20)},
        ),
        throwsArgumentError,
      );
    },
  );

  test('direction reflection also transforms integrated geometry', () {
    final result = const _Layout().layout(
      LayoutRequest(
        graph: DiagramGraph(
          nodes: ['a', 'b'],
          edges: const [DiagramEdge(id: 'e', source: 'a', target: 'b')],
        ),
        sizes: const {'a': Size(60, 40), 'b': Size(60, 40)},
        orientation: GraphOrientation.bottomToTop,
      ),
    );
    expect(result.positions['a'], const Offset(100, 200));
    expect(result.geometry!.routes['e'], [
      const Offset(130, 200),
      const Offset(130, 40),
    ]);
  });

  test('worker protocol preserves integrated geometry', () {
    LayoutProtocol.registry.register(
      LayoutCodec<_Layout>(
        id: 'joint-test',
        encode: (_) => {},
        decode: (_) => const _Layout(),
      ),
    );
    final request = LayoutRequest(
      graph: DiagramGraph(
        nodes: ['a', 'b'],
        edges: const [DiagramEdge(id: 'e', source: 'a', target: 'b')],
      ),
      sizes: const {'a': Size(60, 40), 'b': Size(60, 40)},
    );
    final decoded = LayoutProtocol.decode(
      LayoutProtocol.execute(LayoutProtocol.encode(const _Layout(), request)),
      request,
    );
    expect(decoded.geometry!.routes['e'], [
      const Offset(130, 140),
      const Offset(130, 300),
    ]);
  });

  test('late integrated result cannot overwrite a local edit', () async {
    final controller = DiagramController<String>(
      items: ['a', 'b'],
      idProvider: (s) => s,
      edges: const [DiagramEdge(id: 'e', source: 'a', target: 'b')],
    );
    addTearDown(controller.dispose);
    final pending = Completer<LayoutResult>();
    final scheduler = LayoutScheduler(executor: (_, r) => pending.future);
    addTearDown(scheduler.dispose);
    final arranging = controller.arrange(
      scheduler: scheduler,
      coordinator: const LayoutRoutingCoordinator(maxPasses: 1),
    );
    controller.moveNode('a', const Offset(400, 400));
    pending.complete(
      LayoutResult(
        positions: const {'a': Offset.zero, 'b': Offset(0, 100)},
        sizes: {for (final n in controller.nodes) n.data: n.size},
        geometry: LayoutGeometry(
          routes: const {
            'e': [Offset.zero, Offset(0, 100)],
          },
        ),
      ),
    );
    expect(await arranging, isFalse);
    expect(controller.nodeById('a')!.position, const Offset(400, 400));
  });

  testWidgets(
    'arrangement consumes and retains jointly solved routes and labels',
    (tester) async {
      final controller = DiagramController<String>(
        items: ['a', 'b'],
        idProvider: (s) => s,
        edges: const [DiagramEdge(id: 'e', source: 'a', target: 'b')],
      );
      final key = GlobalKey<BaseGraphState>();
      final router = _Router();
      addTearDown(controller.dispose);
      await tester.pumpWidget(
        MaterialApp(
          home: Diagram<String>(
            key: key,
            controller: controller,
            router: router,
            duration: Duration.zero,
            edgeTransitionDuration: Duration.zero,
            backgroundRoutingThreshold: null,
            nodeSizeProvider: (_) => const Size(60, 40),
            builder: (d) =>
                SizedBox(width: 60, height: 40, child: Text(d.item)),
            edgeLabelBuilder: (_) =>
                const SizedBox(width: 40, height: 20, child: Text('Label')),
          ),
        ),
      );
      await tester.pumpAndSettle();
      final scheduler = LayoutScheduler(
        executor: (_, r) async => LayoutResult(
          positions: const {'a': Offset(100, 100), 'b': Offset(100, 300)},
          sizes: r.sizes,
          geometry: LayoutGeometry(
            routes: const {
              'e': [Offset(130, 140), Offset(130, 300)],
            },
            labels: const {'e': Rect.fromLTWH(110, 210, 40, 20)},
            labelSizes: key.currentState!.measuredLabelSizes,
          ),
        ),
      );
      addTearDown(scheduler.dispose);
      router.calls = 0;
      expect(
        await tester.runAsync(
          () => controller.arrange(
            scheduler: scheduler,
            coordinator: const LayoutRoutingCoordinator(maxPasses: 1),
          ),
        ),
        isTrue,
      );
      await tester.pumpAndSettle();
      expect(
        router.calls,
        0,
        reason: 'The surface must not overwrite integrated routes.',
      );
      expect(controller.lastArrangement!.feedback.conflicts, 0);
      expect(controller.lastLayout!.geometry, isNotNull);
      expect(
        key.currentState!
            .preparedEdgeGeometry(controller.contentSize)!
            .labels['e']!
            .bounds
            .size,
        const Size(40, 20),
      );
      expect(tester.takeException(), isNull);
    },
  );
}
