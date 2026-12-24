import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/widgets/base_graph.dart';

class _CountingRouter extends OrthogonalEdgeRouter {
  int calls = 0;
  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    calls++;
    return super.routeAll(requests);
  }
}

void main() {
  testWidgets('label-only refresh reuses routes; moved nodes invalidate them', (
    tester,
  ) async {
    final router = _CountingRouter();
    final c = DiagramController<String>(
      items: ['a', 'b'],
      idProvider: (s) => s,
      runSpacing: 200,
      edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
    );
    addTearDown(c.dispose);
    final key = GlobalKey<BaseGraphState<String, Diagram<String>>>();
    late StateSetter rebuild;
    var width = 30.0;
    await tester.pumpWidget(
      MaterialApp(
        home: StatefulBuilder(
          builder: (_, update) {
            rebuild = update;
            return Diagram<String>(
              key: key,
              controller: c,
              router: router,
              backgroundRoutingThreshold: 0,
              incrementalRouting: false,
              duration: Duration.zero,
              edgeTransitionDuration: Duration.zero,
              nodeSizeProvider: (_) => const Size(80, 50),
              builder: (n) =>
                  SizedBox(width: 80, height: 50, child: Text(n.item)),
              edgeLabelBuilder: (_) => SizedBox(
                width: width,
                height: 20,
                child: const Text('Label'),
              ),
            );
          },
        ),
      ),
    );
    Future<void> settle() async {
      for (var i = 0; i < 6; i++) {
        await tester.pump();
        await tester.runAsync(
          () async => await key.currentState!.pendingEdgeGeometry,
        );
        await tester.pump();
      }
    }

    await settle();
    final before = router.calls;
    expect(before, greaterThan(0));
    rebuild(() => width = 70);
    await settle();
    expect(
      router.calls,
      before,
      reason: 'Measuring a label must not rebuild unchanged routes',
    );
    final result = key.currentState!.preparedEdgeGeometry(Size.zero)!;
    expect(result.labels.values.single.bounds.width, 70);
    expect(result.routeConflicts, 0);
    expect(result.placementConflicts, 0);
    c.moveNode('b', c.nodePosition('b') + const Offset(120, 40));
    await settle();
    expect(
      router.calls,
      greaterThan(before),
      reason: 'Changed endpoint geometry must invalidate route reuse',
    );
    expect(tester.takeException(), isNull);
  });
}
