import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

class _SeparatedLayout extends DiagramLayout {
  const _SeparatedLayout();
  @override
  LayoutResult computeLayout(LayoutRequest r) => LayoutResult(
    positions: {
      for (final id in r.graph.nodeIds)
        id: Offset((int.parse(id) ~/ 2) * 180.0, (int.parse(id) % 2) * 180.0),
    },
    sizes: r.sizes,
  );
}

class _CountingRouter extends OrthogonalEdgeRouter {
  final batches = <Set<String>>[];
  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> r) {
    batches.add(r.keys.toSet());
    return super.routeAll(r);
  }
}

void main() {
  testWidgets('drag after arrangement reuses unrelated accepted routes', (
    tester,
  ) async {
    final router = _CountingRouter();
    final controller = DiagramController<String>(
      items: [for (var i = 0; i < 8; i++) '$i'],
      idOf: (s) => s,
      layout: const _SeparatedLayout(),
      edges: [
        for (var i = 0; i < 8; i += 2)
          DiagramEdge(id: 'e$i', source: '$i', target: '${i + 1}'),
      ],
    );
    addTearDown(controller.dispose);
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram<String>(
          controller: controller,
          nodeBuilder: (context, d) =>
              SizedBox(width: 60, height: 40, child: Text(d.data)),
          animation: DiagramAnimation(
            duration: Duration.zero,
            routeDuration: Duration.zero,
          ),
          routing: RoutingOptions(router: router, backgroundThreshold: null),
          nodeSizeOf: (_) => const Size(60, 40),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(
      await tester.runAsync(() => controller.arrange(maxPasses: 1)),
      isTrue,
    );
    await tester.pumpAndSettle();
    final before = {
      for (final n in controller.visibleNodes) n.data: n.position,
    };
    router.batches.clear();
    controller.draggedNodeId = '0';
    for (var step = 1; step <= 3; step++) {
      controller.moveNode('0', before['0']! + Offset(step * 5.0, 0));
      await tester.pumpAndSettle();
    }
    controller.draggedNodeId = null;
    expect(router.batches.expand((s) => s).toSet(), {'e0'});
    for (final n in controller.visibleNodes) {
      if (n.data != '0') expect(n.position, before[n.data]);
    }
    expect(tester.takeException(), isNull);
  });
}
