import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  for (final withEditor in [false, true]) {
    for (final kind in [PointerDeviceKind.mouse, PointerDeviceKind.touch]) {
      testWidgets(
        'node dragging and background panning: editor=$withEditor $kind',
        (tester) async {
          final controller = DiagramController<String>(
            items: ['a'],
            idProvider: (s) => s,
          );
          controller.moveNode('a', const Offset(100, 100));
          controller.consumeLayoutRequest();
          final editor = withEditor ? DiagramEditor(controller) : null;
          addTearDown(controller.dispose);
          if (editor != null) addTearDown(editor.dispose);
          await tester.pumpWidget(
            MaterialApp(
              home: Scaffold(
                body: Diagram<String>(
                  controller: controller,
                  editor: editor,
                  duration: Duration.zero,
                  edgeTransitionDuration: Duration.zero,
                  nodeSizeProvider: (_) => const Size(100, 60),
                  builder: (_) => const SizedBox(
                    key: ValueKey('card'),
                    width: 100,
                    height: 60,
                    child: Text('a'),
                  ),
                ),
              ),
            ),
          );
          await tester.pumpAndSettle();
          final node = find.byKey(const ValueKey('card'));
          final before = controller.nodePosition('a');
          final drag = await tester.startGesture(
            tester.getCenter(node),
            kind: kind,
          );
          await drag.moveBy(const Offset(40, 30));
          await tester.pump();
          await drag.moveBy(const Offset(20, 10));
          await drag.up();
          await tester.pumpAndSettle();
          expect(controller.nodePosition('a'), isNot(before));
          final documentPosition = controller.nodePosition('a');
          final paintPosition = tester.getTopLeft(node);
          final pan = await tester.startGesture(
            const Offset(650, 450),
            kind: kind,
          );
          await pan.moveBy(const Offset(-40, -30));
          await tester.pump();
          await pan.moveBy(const Offset(-40, -30));
          await pan.up();
          await tester.pumpAndSettle();
          expect(controller.nodePosition('a'), documentPosition);
          expect(tester.getTopLeft(node), isNot(paintPosition));
          expect(tester.takeException(), isNull);
        },
      );
    }
  }
}
