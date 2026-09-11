import 'package:flutter/gestures.dart' show PointerScaleEvent;
import 'dart:ui' show PointerDeviceKind;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz_example/screens/node_editor_screen.dart';
import 'package:dgramz_example/node_editor/workflow.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  test('workflow evaluator is separate and diagnoses missing inputs', () {
    const nodes = [
      WorkflowNode('a', Operation.number, value: 4),
      WorkflowNode('b', Operation.number, value: 7),
      WorkflowNode('sum', Operation.add),
    ];
    final graph = DiagramGraph(
      nodes: nodes.map((n) => n.id),
      edges: const [
        DiagramEdge(
          id: 'a',
          source: 'a',
          target: 'sum',
          sourcePort: 'out',
          targetPort: 'a',
        ),
        DiagramEdge(
          id: 'b',
          source: 'b',
          target: 'sum',
          sourcePort: 'out',
          targetPort: 'b',
        ),
      ],
    );
    expect(WorkflowEvaluator().evaluate(nodes, graph)['sum'], 11);
    expect(
      () => WorkflowEvaluator().evaluate(
        nodes,
        DiagramGraph(nodes: nodes.map((n) => n.id)),
      ),
      throwsStateError,
    );
  });
  testWidgets('finger moves nodes and mouse pans empty canvas', (tester) async {
    await tester.binding.setSurfaceSize(const Size(1500, 900));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await tester.pumpWidget(const MaterialApp(home: NodeEditorScreen()));
    await tester.pumpAndSettle();
    final diagram = tester.widget<Diagram<WorkflowNode>>(
      find.byType(Diagram<WorkflowNode>),
    );
    final nodeBefore = diagram.controller.nodePosition('sum');
    final camera = diagram.viewerController!;
    final cameraBefore = camera.offset;
    await tester.drag(find.text('ADD · sum'), const Offset(80, 30));
    await tester.pumpAndSettle();
    expect(diagram.controller.nodePosition('sum'), isNot(nodeBefore));
    expect(camera.offset, cameraBefore);
    final canvas = tester.getRect(find.byType(Diagram<WorkflowNode>));
    final gesture = await tester.startGesture(
      canvas.topLeft + const Offset(30, 30),
      kind: PointerDeviceKind.mouse,
    );
    await gesture.moveBy(const Offset(25, 0));
    await tester.pump();
    await gesture.moveBy(const Offset(60, 30));
    await tester.pump();
    await gesture.up();
    await tester.pumpAndSettle();
    expect(camera.offset, isNot(cameraBefore));
    await tester.tap(find.text('Marquee'));
    await tester.pumpAndSettle();
    final beforeSpacePan = camera.offset;
    await tester.sendKeyDownEvent(LogicalKeyboardKey.space);
    await tester.pump();
    final pan = await tester.startGesture(
      canvas.topLeft + const Offset(30, 30),
      kind: PointerDeviceKind.mouse,
    );
    await pan.moveBy(const Offset(25, 0));
    await tester.pump();
    await pan.moveBy(const Offset(60, 0));
    await tester.pump();
    expect(find.byKey(const ValueKey('diagram-marquee')), findsNothing);
    await pan.up();
    await tester.sendKeyUpEvent(LogicalKeyboardKey.space);
    await tester.pumpAndSettle();
    expect(camera.offset, isNot(beforeSpacePan));
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
  });
  testWidgets('mouse pans gaps inside the editor edge surface', (tester) async {
    await tester.binding.setSurfaceSize(const Size(1500, 900));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await tester.pumpWidget(const MaterialApp(home: NodeEditorScreen()));
    await tester.pumpAndSettle();
    final diagram = tester.widget<Diagram<WorkflowNode>>(
      find.byType(Diagram<WorkflowNode>),
    );
    Rect card(String title) => tester.getRect(
      find
          .ancestor(
            of: find.text(title),
            matching: find.byWidgetPredicate(
              (w) =>
                  w is Container &&
                  w.constraints?.maxWidth == 240 &&
                  w.constraints?.maxHeight == 160,
            ),
          )
          .first,
    );
    Offset gap() {
      final one = card('NUMBER · one');
      final two = card('NUMBER · two');
      return Offset(one.center.dx, (one.bottom + two.top) / 2);
    }

    final camera = diagram.viewerController!;
    for (final override in [false, true]) {
      if (override) {
        await tester.tap(find.text('Marquee'));
        await tester.sendKeyDownEvent(LogicalKeyboardKey.space);
        await tester.pumpAndSettle();
      }
      final before = camera.offset;
      final drag = await tester.startGesture(
        gap(),
        kind: PointerDeviceKind.mouse,
      );
      await drag.moveBy(const Offset(25, 0));
      await tester.pump();
      await drag.moveBy(const Offset(60, 0));
      await tester.pump();
      await drag.up();
      await tester.pumpAndSettle();
      expect(camera.offset, isNot(before));
      expect(find.byKey(const ValueKey('diagram-marquee')), findsNothing);
      if (override) await tester.sendKeyUpEvent(LogicalKeyboardKey.space);
    }
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
  });
  testWidgets(
    'browser pinch signals reach the viewer without Ctrl key events',
    (tester) async {
      await tester.binding.setSurfaceSize(const Size(1500, 900));
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await tester.pumpWidget(const MaterialApp(home: NodeEditorScreen()));
      await tester.pumpAndSettle();
      final diagram = tester.widget<Diagram<WorkflowNode>>(
        find.byType(Diagram<WorkflowNode>),
      );
      final camera = diagram.viewerController!;
      final point = tester.getCenter(find.text('ADD · sum'));
      final beforeScale = camera.scale;
      tester.binding.handlePointerEvent(
        PointerScaleEvent(position: point, scale: 1.2),
      );
      await tester.pumpAndSettle();
      expect(camera.scale, closeTo(beforeScale * 1.2, .0001));
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox());
    },
  );
  testWidgets('camera gestures over nodes coexist with marquee', (
    tester,
  ) async {
    await tester.binding.setSurfaceSize(const Size(1500, 900));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await tester.pumpWidget(const MaterialApp(home: NodeEditorScreen()));
    await tester.pumpAndSettle();
    final diagram = tester.widget<Diagram<WorkflowNode>>(
      find.byType(Diagram<WorkflowNode>),
    );
    final camera = diagram.viewerController!;
    await tester.tap(find.text('Marquee'));
    await tester.pumpAndSettle();
    var center = tester.getCenter(find.text('ADD · sum'));
    final before = camera.scale;
    final trackpad = await tester.createGesture(
      kind: PointerDeviceKind.trackpad,
    );
    await trackpad.panZoomStart(center);
    await trackpad.panZoomUpdate(center, scale: 1.05, pan: const Offset(10, 0));
    await tester.pump();
    await trackpad.panZoomUpdate(center, scale: 1.4, pan: const Offset(60, 20));
    await tester.pump();
    await trackpad.panZoomEnd();
    await tester.pumpAndSettle();
    expect(camera.scale, greaterThan(before));
    center = tester.getCenter(find.text('ADD · sum'));
    final scale = camera.scale;
    final first = await tester.startGesture(
      center - const Offset(30, 0),
      pointer: 10,
    );
    final second = await tester.startGesture(
      center + const Offset(30, 0),
      pointer: 11,
    );
    await first.moveBy(const Offset(-15, 0));
    await second.moveBy(const Offset(15, 0));
    await tester.pump();
    await first.moveBy(const Offset(-25, 0));
    await second.moveBy(const Offset(25, 0));
    await tester.pump();
    await first.up();
    await second.up();
    await tester.pumpAndSettle();
    expect(camera.scale, greaterThan(scale));
    expect(diagram.controller.selection, isEmpty);
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
  });
  testWidgets('editor remains interactive while dragging and arranging', (
    tester,
  ) async {
    await tester.binding.setSurfaceSize(const Size(1500, 900));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await tester.pumpWidget(const MaterialApp(home: NodeEditorScreen()));
    await tester.pumpAndSettle();
    final diagram = tester.widget<Diagram<WorkflowNode>>(
      find.byType(Diagram<WorkflowNode>),
    );
    for (var round = 0; round < 3; round++) {
      await tester.tap(find.text('Marquee'));
      await tester.pumpAndSettle();
      final gesture = await tester.startGesture(
        tester.getCenter(find.text('ADD · sum')),
        kind: PointerDeviceKind.mouse,
      );
      for (var step = 0; step < 12; step++) {
        await gesture.moveBy(Offset(round.isEven ? 5 : -5, 4));
        await tester.pump(const Duration(milliseconds: 16));
        expect(tester.takeException(), isNull);
        expect(find.byType(ErrorWidget), findsNothing);
      }
      await gesture.up();
      diagram.controller.requestLayout(center: false);
      for (var frame = 0; frame < 30; frame++) {
        await tester.pump(const Duration(milliseconds: 16));
        expect(tester.takeException(), isNull);
        expect(find.byType(ErrorWidget), findsNothing);
      }
    }
    await tester.pumpWidget(const SizedBox());
  });
  testWidgets('editor controls and marquee change the shared diagram', (
    tester,
  ) async {
    await tester.binding.setSurfaceSize(const Size(1500, 900));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await tester.pumpWidget(const MaterialApp(home: NodeEditorScreen()));
    await tester.pumpAndSettle();
    Diagram<WorkflowNode> diagram() =>
        tester.widget(find.byType(Diagram<WorkflowNode>));
    expect(diagram().edgeMotionProvider, isNull);
    await tester.tap(find.text('Flow animation'));
    await tester.pump(const Duration(milliseconds: 100));
    expect(diagram().edgeMotionProvider, isNotNull);
    await tester.tap(find.text('Flow animation'));
    await tester.tap(find.text('Layout animation'));
    await tester.pumpAndSettle();
    expect(diagram().duration, Duration.zero);
    expect(diagram().edgeTransitionDuration, Duration.zero);
    await tester.tap(find.text('Marquee'));
    await tester.pumpAndSettle();
    final card = find
        .ancestor(of: find.text('ADD · sum'), matching: find.byType(Container))
        .first;
    final rect = tester.getRect(card);
    final gesture = await tester.startGesture(
      rect.topLeft - const Offset(12, 12),
      kind: PointerDeviceKind.mouse,
    );
    await gesture.moveTo(rect.topLeft - const Offset(4, 4));
    await tester.pump();
    await gesture.moveTo(rect.bottomRight + const Offset(12, 12));
    await tester.pump();
    expect(find.byKey(const ValueKey('diagram-marquee')), findsOneWidget);
    final overlay = tester.widget<DecoratedBox>(
      find.byKey(const ValueKey('diagram-marquee')),
    );
    expect((overlay.decoration as BoxDecoration).border, isNotNull);
    await gesture.up();
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('diagram-marquee')), findsNothing);
    expect(diagram().controller.selection, contains('sum'));
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
  });
  testWidgets(
    'editable values, evaluation, selection and undo share one document',
    (tester) async {
      await tester.binding.setSurfaceSize(const Size(1500, 900));
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await tester.pumpWidget(const MaterialApp(home: NodeEditorScreen()));
      await tester.pumpAndSettle();
      await tester.enterText(find.byType(TextFormField).first, '9');
      await tester.testTextInput.receiveAction(TextInputAction.done);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Evaluate'));
      await tester.pumpAndSettle();
      expect(find.text('Result: 12.0'), findsNWidgets(2));
      await tester.tap(find.text('ADD · sum'));
      await tester.pumpAndSettle();
      expect(find.text('Result: 12.0'), findsNWidgets(2));
      await tester.tap(find.byTooltip('Undo'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Evaluate'));
      await tester.pumpAndSettle();
      expect(find.text('Result: 5.0'), findsNWidgets(2));
      await tester.tap(find.byType(TextFormField).first);
      await tester.sendKeyEvent(LogicalKeyboardKey.arrowLeft);
      await tester.sendKeyEvent(LogicalKeyboardKey.backspace);
      await tester.pump();
      expect(find.byType(TextFormField), findsNWidgets(2));
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox());
    },
  );
}
