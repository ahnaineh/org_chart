import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  for (final axis in GraphAxis.values) {
    for (final flow in GraphFlow.values) {
      testWidgets('$axis $flow follows live app direction', (tester) async {
        final controller = DiagramController<String>(
          items: ['source', 'target'],
          idProvider: (s) => s,
          axis: axis,
          flow: flow,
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
                  duration: Duration.zero,
                  builder: (d) =>
                      SizedBox(width: 100, height: 50, child: Text(d.item)),
                ),
              ),
            ),
          );
          await tester.pumpAndSettle();
          final a = tester.getCenter(find.text('source'));
          final b = tester.getCenter(find.text('target'));
          final physical = resolveGraphOrientation(
            axis,
            flow,
            rightToLeft: direction == TextDirection.rtl,
          );
          final delta = axis == GraphAxis.horizontal
              ? b.dx - a.dx
              : b.dy - a.dy;
          expect(delta.sign, physical.isReversed ? -1 : 1);
          // A previous direction's selection must not make a missed tap pass.
          controller.select(null);
          controller.centerGraph();
          await tester.pumpAndSettle();
          expect(controller.selection, isEmpty);
          await tester.tap(find.text('target'));
          await tester.pumpAndSettle();
          expect(controller.selection, contains('target'));
          expect(tester.takeException(), isNull);
        }
        controller.flow = flow == GraphFlow.startToEnd
            ? GraphFlow.endToStart
            : GraphFlow.startToEnd;
        await tester.pumpAndSettle();
        final a = tester.getCenter(find.text('source'));
        final b = tester.getCenter(find.text('target'));
        final delta = axis == GraphAxis.horizontal ? b.dx - a.dx : b.dy - a.dy;
        expect(delta.sign, flow == GraphFlow.startToEnd ? -1 : 1);
        await tester.pumpWidget(const SizedBox());
        controller.dispose();
      });
    }
  }
}
