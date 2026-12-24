import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/widgets/base_graph.dart';

void main() {
  testWidgets('background surface settles labels and follows signed edits', (
    tester,
  ) async {
    final controller = DiagramController<String>(
      items: ['a', 'b'],
      idProvider: (s) => s,
      edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
    );
    final key = GlobalKey<BaseGraphState<String, Diagram<String>>>();
    addTearDown(controller.dispose);
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram<String>(
          key: key,
          controller: controller,
          backgroundRoutingThreshold: 0,
          duration: Duration.zero,
          edgeTransitionDuration: Duration.zero,
          nodeSizeProvider: (_) => const Size(80, 50),
          builder: (node) =>
              SizedBox(width: 80, height: 50, child: Text(node.item)),
          edgeLabelBuilder: (_) => const Text('Connection'),
        ),
      ),
    );
    Future<void> settle() async {
      for (var i = 0; i < 5; i++) {
        var done = false;
        key.currentState!.pendingEdgeGeometry.then((_) => done = true);
        final deadline = Stopwatch()..start();
        while (!done && deadline.elapsed < const Duration(seconds: 5)) {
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
    expect(find.text('Connection'), findsOneWidget);
    controller.moveNode('b', const Offset(-200, 120));
    await tester.pump(const Duration(milliseconds: 1));
    final state = key.currentState!;
    final retained = state.resolveEdgeGeometry(const Size(800, 600));
    expect(retained, isNotEmpty);
    for (var frame = 0; frame < 5; frame++) {
      expect(
        state.resolveEdgeGeometry(const Size(800, 600)),
        same(retained),
        reason: 'Redraws reuse the retained scene while geometry is pending',
      );
    }
    await settle();
    expect(controller.nodeById('b')!.position, const Offset(-200, 120));
    expect(find.text('Connection'), findsOneWidget);
    // Supersede a solve before its result can be applied.
    controller.moveNode('b', const Offset(300, 100));
    await tester.pump(const Duration(milliseconds: 1));
    controller.moveNode('b', const Offset(-140, -90));
    await tester.pump(const Duration(milliseconds: 1));
    // Capture starts with the newest solve still pending. Export must await
    // that geometry instead of capturing the retained, obsolete paths.
    await tester.runAsync(() async {
      final export = controller.exportAsImage();
      for (var i = 0; i < 20; i++) {
        await tester.pump(const Duration(milliseconds: 1));
        await Future<void>.delayed(const Duration(milliseconds: 10));
      }
      final bytes = await export;
      expect(bytes!.take(4), [137, 80, 78, 71]);
    });
    await settle();
    expect(controller.nodeById('b')!.position, const Offset(-140, -90));
    expect(tester.takeException(), isNull);
  });
}
