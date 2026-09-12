import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

class CountingRouter extends OrthogonalEdgeRouter {
  int calls = 0;
  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    calls++;
    return super.routeAll(requests);
  }
}

void main() {
  testWidgets(
    'label content rebuild only reroutes when measured geometry changes',
    (tester) async {
      final router = CountingRouter();
      final controller = DiagramController<String>(
        items: ['a', 'b'],
        idProvider: (s) => s,
        edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
      );
      addTearDown(controller.dispose);
      late StateSetter rebuild;
      var label = 'First', width = 50.0;
      await tester.pumpWidget(
        MaterialApp(
          home: StatefulBuilder(
            builder: (_, setState) {
              rebuild = setState;
              return Diagram<String>(
                controller: controller,
                router: router,
                incrementalRouting: false,
                duration: Duration.zero,
                edgeTransitionDuration: Duration.zero,
                nodeSizeProvider: (_) => const Size(80, 50),
                builder: (node) =>
                    SizedBox(width: 80, height: 50, child: Text(node.item)),
                edgeLabelBuilder: (_) =>
                    SizedBox(width: width, height: 20, child: Text(label)),
              );
            },
          ),
        ),
      );
      await tester.pumpAndSettle();
      final initial = router.calls;
      rebuild(() => label = 'Second');
      await tester.pumpAndSettle();
      expect(find.text('Second'), findsOneWidget);
      expect(
        router.calls,
        initial,
        reason: 'Widget builder identity is not geometry',
      );
      rebuild(() => width = 100);
      await tester.pumpAndSettle();
      expect(router.calls, greaterThan(initial));
      expect(tester.takeException(), isNull);
    },
  );
}
