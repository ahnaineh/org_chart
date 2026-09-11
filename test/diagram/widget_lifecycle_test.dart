import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  Widget view(
    DiagramController<String> c, {
    TextDirection direction = TextDirection.ltr,
    double width = 100,
  }) => MaterialApp(
    home: Scaffold(
      body: Directionality(
        textDirection: direction,
        child: Diagram<String>(
          controller: c,
          duration: Duration.zero,
          builder: (d) =>
              SizedBox(width: width, height: 50, child: Text(d.item)),
        ),
      ),
    ),
  );
  testWidgets(
    'default size changes preserve positions when no overlap exists',
    (tester) async {
      final c = DiagramController(items: ['a', 'b'], idProvider: (e) => e);
      await tester.pumpWidget(view(c));
      await tester.pumpAndSettle();
      final positions = c.nodes.map((n) => n.position).toList();
      final layout = c.lastLayout;
      await tester.pumpWidget(view(c, width: 110));
      await tester.pumpAndSettle();
      expect(c.nodes.map((n) => n.position).toList(), positions);
      expect(c.nodes.first.size.width, 110);
      expect(identical(c.lastLayout, layout), true);
      c.moveNode('a', const Offset(400, 300));
      await tester.pumpAndSettle();
      await tester.pumpWidget(view(c, width: 120));
      await tester.pumpAndSettle();
      expect(c.nodes.first.position, const Offset(400, 300));
    },
  );
  testWidgets(
    'controller replacement detaches old state and attaches new state',
    (tester) async {
      final a = DiagramController(items: ['a'], idProvider: (e) => e),
          b = DiagramController(items: ['b'], idProvider: (e) => e);
      await tester.pumpWidget(view(a));
      await tester.pumpAndSettle();
      await tester.pumpWidget(view(b));
      await tester.pumpAndSettle();
      b.upsertItem('c');
      await tester.pumpAndSettle();
      expect(find.text('c'), findsOneWidget);
      a.upsertItem('old');
      await tester.pumpAndSettle();
      expect(find.text('old'), findsNothing);
      await tester.pumpWidget(const SizedBox());
      b.requestLayout();
      expect(tester.takeException(), isNull);
      a.dispose();
      b.dispose();
    },
  );
  testWidgets('opt-in relayout reflows measured size changes', (tester) async {
    final c = DiagramController(
      items: ['a', 'b'],
      idProvider: (e) => e,
      sizeChangeAction: SizeChangeAction.relayout,
    );
    await tester.pumpWidget(view(c));
    await tester.pumpAndSettle();
    final before = c.nodes[1].position;
    await tester.pumpWidget(view(c, width: 300));
    await tester.pumpAndSettle();
    expect(c.nodes[1].position.dx, greaterThan(before.dx));
    expect(
      (c.nodes[0].position & c.nodes[0].size).overlaps(
        c.nodes[1].position & c.nodes[1].size,
      ),
      isFalse,
    );
  });
  testWidgets('RTL hit testing selects the visually correct node', (
    tester,
  ) async {
    final c = DiagramController(items: ['a', 'b'], idProvider: (e) => e);
    await tester.pumpWidget(view(c, direction: TextDirection.rtl));
    await tester.pumpAndSettle();
    await tester.tap(find.text('a'));
    await tester.pumpAndSettle();
    expect(c.selection, {'a'});
    expect(tester.takeException(), isNull);
  });
  testWidgets('dragging updates geometry and undo restores it', (tester) async {
    final c = DiagramController(items: ['a', 'b'], idProvider: (e) => e);
    await tester.pumpWidget(view(c));
    await tester.pumpAndSettle();
    final before = c.nodes.first.position;
    final gesture = await tester.startGesture(tester.getCenter(find.text('a')));
    await gesture.moveBy(const Offset(20, 20));
    await tester.pump();
    for (var i = 0; i < 4; i++) {
      await gesture.moveBy(const Offset(30, 20));
      await tester.pump();
    }
    await gesture.up();
    await tester.pumpAndSettle();
    expect(c.nodes.first.position, isNot(before));
    c.undo();
    await tester.pumpAndSettle();
    expect(c.nodes.first.position, before);
  });
  testWidgets('collapse renders shared descendants only while reachable', (
    tester,
  ) async {
    final c = DiagramController(
      items: ['a', 'b', 'c'],
      idProvider: (e) => e,
      edges: [
        const DiagramEdge(id: 'ac', source: 'a', target: 'c'),
        const DiagramEdge(id: 'bc', source: 'b', target: 'c'),
      ],
    );
    await tester.pumpWidget(view(c));
    await tester.pumpAndSettle();
    c.setCollapsed('a', true);
    await tester.pumpAndSettle();
    expect(find.text('c'), findsOneWidget);
    c.setCollapsed('b', true);
    await tester.pumpAndSettle();
    expect(find.text('c'), findsNothing);
    c.undo();
    await tester.pumpAndSettle();
    expect(find.text('c'), findsOneWidget);
  });
  testWidgets('exports produce PNG and PDF bytes', (tester) async {
    final c = DiagramController(items: ['a'], idProvider: (e) => e);
    await tester.pumpWidget(view(c));
    await tester.pumpAndSettle();
    await tester.runAsync(() async {
      final imageExport = c.exportAsImage();
      await tester.pumpAndSettle();
      final png = await imageExport;
      expect(png, isNotNull);
      expect(png!.take(4), [137, 80, 78, 71]);
      final pdfExport = c.exportAsPdf();
      await tester.pumpAndSettle();
      final pdf = await pdfExport;
      expect(pdf, isNotNull);
      final bytes = await pdf!.save();
      expect(String.fromCharCodes(bytes.take(4)), '%PDF');
    });
  });
  testWidgets(
    'resize constrains the actual widget and undo restores intrinsic size',
    (tester) async {
      final c = DiagramController(items: ['a'], idProvider: (e) => e);
      await tester.pumpWidget(view(c));
      await tester.pumpAndSettle();
      c.resizeNode('a', const Size(220, 90));
      await tester.pumpAndSettle();
      expect(c.nodes.single.size, const Size(220, 90));
      c.undo();
      await tester.pumpAndSettle();
      expect(c.nodes.single.size, const Size(100, 50));
    },
  );
  testWidgets('keyboard undo invokes diagram history', (tester) async {
    final c = DiagramController(items: ['a'], idProvider: (e) => e);
    await tester.pumpWidget(view(c));
    await tester.pumpAndSettle();
    c.upsertItem('b');
    await tester.pumpAndSettle();
    await tester.tap(find.text('a'));
    await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
    await tester.sendKeyEvent(LogicalKeyboardKey.keyZ);
    await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
    await tester.pumpAndSettle();
    expect(find.text('b'), findsNothing);
  });
}
