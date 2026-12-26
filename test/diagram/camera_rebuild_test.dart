import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  for (final virtualize in [false, true]) {
    testWidgets(
      'camera transforms preserve scene widgets: virtualize=$virtualize',
      (tester) async {
        final c = DiagramController<String>(
          items: ['a', 'b'],
          idOf: (s) => s,
          edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
        );
        final viewer = ViewerController();
        addTearDown(c.dispose);
        addTearDown(viewer.dispose);
        var nodes = 0, labels = 0;
        await tester.pumpWidget(
          MaterialApp(
            home: Scaffold(
              body: Diagram<String>(
                controller: c,
                nodeBuilder: (context, d) {
                  nodes++;
                  return SizedBox(
                    key: ValueKey('node:${d.data}'),
                    width: 100,
                    height: 60,
                    child: Text(d.data),
                  );
                },
                animation: DiagramAnimation(
                  duration: Duration.zero,
                  routeDuration: Duration.zero,
                ),
                edgeLabelBuilder: (context, e) {
                  labels++;
                  return Text('label:${e.id}');
                },
                camera: DiagramCamera(
                  controller: viewer,
                  limits: const ViewerLimits(),
                ),
                virtualization: virtualize ? const Virtualization() : null,
                nodeSizeOf: (_) => const Size(100, 60),
              ),
            ),
          ),
        );
        await tester.pumpAndSettle();
        final beforeNodes = nodes, beforeLabels = labels;
        final position = tester.getTopLeft(
          find.byKey(const ValueKey('node:a')),
        );
        for (var i = 0; i < 3; i++) {
          await viewer.panBy(const Offset(5, 0), duration: Duration.zero);
          await tester.pumpAndSettle();
        }
        expect(
          tester.getTopLeft(find.byKey(const ValueKey('node:a'))).dx,
          closeTo(position.dx + 15, .01),
        );
        expect(
          nodes,
          beforeNodes,
          reason: 'Camera-only changes must not rebuild node content',
        );
        expect(
          labels,
          beforeLabels,
          reason: 'Camera-only changes must not rebuild label content',
        );
        if (virtualize) {
          await viewer.panBy(const Offset(-3000, 0), duration: Duration.zero);
          await tester.pumpAndSettle();
          expect(find.byKey(const ValueKey('node:a')), findsNothing);
          expect(find.text('label:ab'), findsNothing);
          await viewer.panBy(const Offset(3000, 0), duration: Duration.zero);
          await tester.pumpAndSettle();
          expect(find.byKey(const ValueKey('node:a')), findsOneWidget);
          expect(find.text('label:ab'), findsOneWidget);
        }
        final builds = nodes;
        c.select(['a']);
        await tester.pumpAndSettle();
        expect(
          nodes,
          greaterThan(builds),
          reason: 'Document state must still rebuild content',
        );
        expect(tester.takeException(), isNull);
      },
    );
  }
}
