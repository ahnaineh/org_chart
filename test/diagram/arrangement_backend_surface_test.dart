import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/base/base_graph.dart';

class _Router extends OrthogonalEdgeRouter {
  int calls = 0;
  final routed = <String>[];
  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    calls++;
    routed.addAll(requests.keys);
    return super.routeAll(requests);
  }
}

class _ParallelBackend extends _Backend {
  @override
  LayoutResult solution(ArrangementRequest request) => LayoutResult(
    positions: const {
      'a': Offset(0, 0),
      'b': Offset(0, 200),
      'c': Offset(300, 0),
      'd': Offset(300, 200),
    },
    sizes: request.layout.sizes,
    geometry: LayoutGeometry(
      routes: const {
        'ab': [Offset(30, 40), Offset(30, 200)],
        'cd': [
          Offset(330, 40),
          Offset(330, 60),
          Offset(250, 60),
          Offset(250, 180),
          Offset(330, 180),
          Offset(330, 200),
        ],
      },
    ),
  );
}

class _Backend extends ArrangementBackend {
  final requests = <ArrangementRequest>[];
  final pending = <Completer<LayoutResult>>[];
  int cancellations = 0;
  bool hold = false;
  @override
  LayoutExecution start(ArrangementRequest request) {
    requests.add(request);
    final result = Completer<LayoutResult>();
    pending.add(result);
    if (!hold) result.complete(solution(request));
    return LayoutExecution(result.future, () {
      cancellations++;
    });
  }

  LayoutResult solution(ArrangementRequest request) => LayoutResult(
    positions: const {'a': Offset(100, 100), 'b': Offset(100, 300)},
    sizes: request.layout.sizes,
    geometry: LayoutGeometry(
      routes: const {
        'e': [Offset(130, 140), Offset(130, 300)],
      },
      labels: {
        for (final e in request.labelSizes.entries)
          e.key: Rect.fromCenter(
            center: const Offset(130, 210),
            width: e.value.width,
            height: e.value.height,
          ),
      },
      labelSizes: request.labelSizes,
    ),
  );
}

void main() {
  late DiagramController<String> controller;
  late _Backend backend;
  late _Router router;
  late GlobalKey<BaseGraphState> key;
  setUp(() {
    controller = DiagramController<String>(
      items: ['a', 'b'],
      idProvider: (s) => s,
      edges: const [DiagramEdge(id: 'e', source: 'a', target: 'b')],
    );
    backend = _Backend();
    router = _Router();
    key = GlobalKey<BaseGraphState>();
  });
  tearDown(() => controller.dispose());
  Widget scene({bool enable = true, Rect? viewport, double labelWidth = 40}) =>
      MaterialApp(
        home: Diagram<String>(
          key: key,
          controller: controller,
          arrangementBackend: enable ? backend : null,
          router: router,
          viewportBounds: viewport,
          viewportCacheExtent: 0,
          duration: Duration.zero,
          edgeTransitionDuration: Duration.zero,
          backgroundRoutingThreshold: null,
          builder: (d) => SizedBox(width: 60, height: 40, child: Text(d.item)),
          edgeLabelBuilder: (_) => SizedBox(
            width: labelWidth,
            height: 20,
            child: const Text('Label'),
          ),
        ),
      );

  testWidgets(
    'cold scene measures actual labels and never calls native router',
    (tester) async {
      await tester.pumpWidget(scene());
      await tester.pumpAndSettle();
      expect(backend.requests, hasLength(1));
      expect(backend.requests.single.layout.sizes, {
        'a': const Size(60, 40),
        'b': const Size(60, 40),
      });
      expect(backend.requests.single.labelSizes, {'e': const Size(40, 20)});
      expect(backend.requests.single.labelEdges, {'e': 'e'});
      expect(router.calls, 0);
      expect(controller.lastArrangement, isNotNull);
      expect(tester.takeException(), isNull);
      final job = controller.arrange();
      await tester.pumpAndSettle();
      expect(await job, isTrue);
      expect(backend.requests, hasLength(2));
      expect(router.calls, 0);
    },
  );

  testWidgets('offscreen label measurements remain valid as observed subset', (
    tester,
  ) async {
    await tester.pumpWidget(
      scene(viewport: const Rect.fromLTWH(1000, 1000, 100, 100)),
    );
    await tester.pumpAndSettle();
    expect(backend.requests.single.labelSizes, {'e': const Size(40, 20)});
    expect(key.currentState!.measuredLabelSizes, {'e': const Size(40, 20)});
    expect(
      key.currentState!.preparedEdgeGeometry(controller.contentSize),
      isNotNull,
    );
    expect(router.calls, 0);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'removing backend cancels pending work without accepting stale geometry',
    (tester) async {
      backend.hold = true;
      await tester.pumpWidget(scene());
      await tester.pumpAndSettle();
      expect(backend.requests, hasLength(1));
      await tester.pumpWidget(scene(enable: false));
      await tester.pumpAndSettle();
      expect(backend.cancellations, greaterThan(0));
      backend.pending.single.complete(
        backend.solution(backend.requests.single),
      );
      await tester.pumpAndSettle();
      expect(controller.lastArrangement, isNull);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('selection does not restart accepted integrated arrangement', (
    tester,
  ) async {
    await tester.pumpWidget(scene());
    await tester.pumpAndSettle();
    controller.select('a');
    await tester.pumpAndSettle();
    expect(backend.requests, hasLength(1));
    expect(router.calls, 0);
    expect(tester.takeException(), isNull);
  });

  testWidgets('failed cold backend does not fall back and can be retried', (
    tester,
  ) async {
    backend.hold = true;
    await tester.pumpWidget(scene());
    await tester.pumpAndSettle();
    backend.pending.single.completeError(StateError('backend unavailable'));
    await tester.pumpAndSettle();
    expect(tester.takeException(), isStateError);
    expect(router.routed, isEmpty);
    expect(controller.lastArrangement, isNull);
    await expectLater(key.currentState!.pendingEdgeGeometry, throwsStateError);
    backend.hold = false;
    final retry = controller.arrange();
    await tester.pumpAndSettle();
    expect(await retry, isTrue);
    expect(controller.lastArrangement, isNotNull);
    expect(router.routed, isEmpty);
  });

  testWidgets(
    'local edit adopts unchanged backend paths without rerouting them',
    (tester) async {
      controller.dispose();
      controller = DiagramController<String>(
        items: ['a', 'b', 'c', 'd'],
        idProvider: (s) => s,
        edges: const [
          DiagramEdge(id: 'ab', source: 'a', target: 'b'),
          DiagramEdge(id: 'cd', source: 'c', target: 'd'),
        ],
      );
      backend = _ParallelBackend();
      await tester.pumpWidget(
        MaterialApp(
          home: Diagram<String>(
            key: key,
            controller: controller,
            arrangementBackend: backend,
            router: router,
            duration: Duration.zero,
            edgeTransitionDuration: Duration.zero,
            backgroundRoutingThreshold: null,
            builder: (d) =>
                SizedBox(width: 60, height: 40, child: Text(d.item)),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(router.routed, isEmpty);
      controller.moveNode('a', const Offset(20, 0));
      await tester.pumpAndSettle();
      expect(router.routed, contains('ab'));
      expect(router.routed, isNot(contains('cd')));
      expect(controller.nodeById('c')!.position, const Offset(300, 0));
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('a relayout during the first arrangement does not lose edges', (
    tester,
  ) async {
    backend.hold = true;
    await tester.pumpWidget(scene());
    await tester.pumpAndSettle();
    backend.hold = false;
    controller.requestLayout();
    await tester.pumpAndSettle();
    expect(backend.requests, hasLength(2));
    expect(controller.lastArrangement, isNotNull);
    expect(
      key.currentState!.resolveEdgeGeometry(controller.contentSize),
      hasLength(1),
    );
  });

  testWidgets('the first automatic arrangement is not an undo step', (
    tester,
  ) async {
    await tester.pumpWidget(scene());
    await tester.pumpAndSettle();
    expect(controller.lastArrangement, isNotNull);
    expect(controller.canUndo, isFalse);
    final job = controller.arrange();
    await tester.pumpAndSettle();
    expect(await job, isTrue);
  });
}
