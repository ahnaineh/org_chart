import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  for (final orientation in GraphOrientation.values) {
    testWidgets('$orientation follows the text direction', (tester) async {
      final controller = DiagramController<String>(
        items: ['source', 'target'],
        idOf: (s) => s,
        orientation: orientation,
        edges: const [
          DiagramEdge(id: 'edge', source: 'source', target: 'target'),
        ],
      );
      for (final direction in [
        TextDirection.ltr,
        TextDirection.rtl,
        TextDirection.ltr,
      ]) {
        await tester.pumpWidget(
          MaterialApp(
            home: Directionality(
              textDirection: direction,
              child: Diagram<String>(
                controller: controller,
                nodeBuilder: (context, d) =>
                    SizedBox(width: 100, height: 50, child: Text(d.data)),
                animation: const DiagramAnimation.none(),
              ),
            ),
          ),
        );
        await tester.pumpAndSettle();
        final delta =
            tester.getCenter(find.text('target')) -
            tester.getCenter(find.text('source'));
        final mirrored =
            direction == TextDirection.rtl && !orientation.isVertical;
        expect(
          (orientation.isVertical ? delta.dy : delta.dx).sign,
          orientation.isReversed != mirrored ? -1 : 1,
        );
        // A previous direction's selection must not make a missed tap pass.
        controller.clearSelection();
        controller.fitView();
        await tester.pumpAndSettle();
        await tester.tap(find.text('target'));
        await tester.pumpAndSettle();
        expect(controller.selection, {'target'});
        expect(tester.takeException(), isNull);
      }
      await tester.pumpWidget(const SizedBox());
      controller.dispose();
    });
  }
}
