import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final virtualize in [false, true]) {
    testWidgets(
      'camera transforms preserve scene widgets: virtualize=$virtualize',
      (tester) async {
        final c = DiagramController<String>(
          items: ['a', 'b'],
          idProvider: (s) => s,
          edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
        );
        final viewer = CustomInteractiveViewerController();
        addTearDown(c.dispose);
        addTearDown(viewer.dispose);
        var nodes = 0, labels = 0;
        await tester.pumpWidget(
          MaterialApp(
            home: Scaffold(
              body: Diagram<String>(
                controller: c,
                viewerController: viewer,
                virtualize: virtualize,
                duration: Duration.zero,
                edgeTransitionDuration: Duration.zero,
                viewportCacheExtent: 200,
                nodeSizeProvider: (_) => const Size(100, 60),
                builder: (d) {
                  nodes++;
                  return SizedBox(
                    key: ValueKey('node:${d.item}'),
                    width: 100,
                    height: 60,
                    child: Text(d.item),
                  );
                },
                edgeLabelBuilder: (e) {
                  labels++;
                  return Text('label:${e.id}');
                },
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
          await viewer.pan(const Offset(5, 0), animate: false);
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
          await viewer.pan(const Offset(-3000, 0), animate: false);
          await tester.pumpAndSettle();
          expect(find.byKey(const ValueKey('node:a')), findsNothing);
          expect(find.text('label:ab'), findsNothing);
          await viewer.pan(const Offset(3000, 0), animate: false);
          await tester.pumpAndSettle();
          expect(find.byKey(const ValueKey('node:a')), findsOneWidget);
          expect(find.text('label:ab'), findsOneWidget);
        }
        final builds = nodes;
        c.select('a');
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
