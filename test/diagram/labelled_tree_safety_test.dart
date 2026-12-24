import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/widgets/base_graph.dart';

void main() {
  testWidgets('labelled tree routing safety', (tester) async {
    final controller = DiagramController<String>(
      items: [for (var i = 0; i < 100; i++) 'n$i'],
      spacing: 35,
      runSpacing: 90,
      idProvider: (s) => s,
      edges: [
        for (var i = 1; i < 100; i++)
          DiagramEdge(id: 'e$i', source: 'n${(i - 1) ~/ 3}', target: 'n$i'),
      ],
    );
    final key = GlobalKey<BaseGraphState<String, Diagram<String>>>();
    addTearDown(controller.dispose);
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Diagram<String>(
            key: key,
            controller: controller,
            backgroundRoutingThreshold: 0,
            duration: Duration.zero,
            edgeTransitionDuration: Duration.zero,
            nodeSizeProvider: (_) => const Size(80, 50),
            builder: (node) =>
                SizedBox(width: 80, height: 50, child: Text(node.item)),
            edgeLabelBuilder: (e) => Text('Relation ${e.id}'),
          ),
        ),
      ),
    );
    Future<void> settle() async {
      for (var i = 0; i < 5; i++) {
        var done = false;
        key.currentState!.pendingEdgeGeometry.then((_) => done = true);
        final deadline = Stopwatch()..start();
        while (!done && deadline.elapsed < const Duration(seconds: 30)) {
          await tester.runAsync(
            () => Future<void>.delayed(const Duration(milliseconds: 10)),
          );
          await tester.pump(const Duration(milliseconds: 1));
        }
        expect(done, isTrue, reason: 'Background solve must complete');
        await tester.pump(const Duration(milliseconds: 1));
      }
    }

    await settle();
    final geometry = key.currentState!.preparedEdgeGeometry(Size.zero)!;
    expect(geometry.routeConflicts, 0);
    expect(geometry.placementConflicts, 0);
    // This dense fixture permits a small explicit residual foreign-route budget.
    expect(geometry.remainingConflicts, lessThan(10));
  });
}
