import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

DiagramController<String> controller() =>
    DiagramController(items: ['a', 'b'], idOf: (v) => v);
DiagramPointerEvent event(
  DiagramPointerPhase phase, {
  Offset delta = Offset.zero,
  DiagramPointerTarget target = DiagramPointerTarget.node,
}) => DiagramPointerEvent(
  nodeId: 'a',
  phase: phase,
  target: target,
  delta: delta,
);

void main() {
  test('transactions commit once and failed ones roll back', () {
    final c = controller();
    var notifications = 0;
    c.addListener(() => notifications++);
    c.transaction(() {
      c.moveNode('a', const Offset(100, 100));
      c.resizeNode('a', const Size(120, 80));
      c.setCollapsed('b', true);
    });
    expect(notifications, 1);
    c.undo();
    expect(c.nodeById('a')!.position, Offset.zero);
    expect(c.nodeById('a')!.requestedSize, null);
    expect(c.collapsedIds, isEmpty);
    expect(c.canUndo, false);
    expect(c.canRedo, true);
    expect(
      () => c.transaction(() {
        c.moveNode('a', const Offset(55, 55));
        c.removeNodes({'b'});
        c.resizeNode('missing', const Size(1, 1));
      }),
      throwsArgumentError,
    );
    expect(c.items, ['a', 'b']);
    expect(c.nodeById('a')!.position, Offset.zero);
    expect(c.canRedo, true);
    c.redo();
    expect(c.nodeById('a')!.position, const Offset(100, 100));
  });
  test('nested rollback retains outer pending layout and one undo step', () {
    final c = controller();
    c.consumeLayoutRequest();
    c.transaction(() {
      c.upsertItem('c');
      expect(
        () => c.transaction(() {
          c.removeNodes({'a'});
          throw StateError('abort inner');
        }),
        throwsStateError,
      );
      expect(c.items, ['a', 'b', 'c']);
      expect(c.isLayoutRequested, true);
    });
    c.undo();
    expect(c.items, ['a', 'b']);
    expect(c.canUndo, false);
  });
  test('tool cancellation restores movement, selection, and history', () {
    final c = controller();
    c.select(['b']);
    final tools = DiagramToolManager(
      tools: const [MoveNodeTool()],
      context: DiagramToolContext(controller: c),
    );
    tools.dispatch(event(DiagramPointerPhase.start));
    tools.dispatch(
      event(DiagramPointerPhase.update, delta: const Offset(80, 45)),
    );
    c.select(['a']);
    tools.cancel();
    expect(c.nodeById('a')!.position, Offset.zero);
    expect(c.selection, {'b'});
    expect(c.canUndo, false);
    expect(tools.isActive, false);
  });
  test(
    'drag plus domain drop is one transaction; drop failure restores both',
    () {
      final c = controller();
      final tools = DiagramToolManager(
        tools: const [MoveNodeTool(gridSize: 20)],
        context: DiagramToolContext(
          controller: c,
          onDrop: (_) => c.upsertItem('c'),
        ),
      );
      tools.dispatch(event(DiagramPointerPhase.start));
      tools.dispatch(
        event(DiagramPointerPhase.update, delta: const Offset(53, 37)),
      );
      tools.dispatch(event(DiagramPointerPhase.end));
      expect(c.nodeById('a')!.position, const Offset(60, 40));
      expect(c.items, contains('c'));
      c.undo();
      expect(c.nodeById('a')!.position, Offset.zero);
      expect(c.items, ['a', 'b']);
      expect(c.canUndo, false);
      final failing = DiagramToolManager(
        tools: const [MoveNodeTool()],
        context: DiagramToolContext(
          controller: c,
          onDrop: (_) {
            c.upsertItem('c');
            throw StateError('drop rejected');
          },
        ),
      );
      failing.dispatch(event(DiagramPointerPhase.start));
      failing.dispatch(
        event(DiagramPointerPhase.update, delta: const Offset(10, 10)),
      );
      expect(
        () => failing.dispatch(event(DiagramPointerPhase.end)),
        throwsStateError,
      );
      expect(c.items, ['a', 'b']);
      expect(c.nodeById('a')!.position, Offset.zero);
      expect(failing.isActive, false);
    },
  );
  testWidgets('connection tool uses scene hit testing and one undo step', (
    tester,
  ) async {
    final c = controller();
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram<String>(
          controller: c,
          nodeBuilder: (context, d) =>
              SizedBox(width: 80, height: 50, child: Text(d.data)),
          animation: DiagramAnimation(duration: Duration.zero),
        ),
      ),
    );
    await tester.pumpAndSettle();
    final before = c.nodes.map((n) => n.position).toList();
    await tester.sendKeyDownEvent(LogicalKeyboardKey.altLeft);
    await tester.dragFrom(
      tester.getCenter(find.text('a')),
      tester.getCenter(find.text('b')) - tester.getCenter(find.text('a')),
    );
    await tester.sendKeyUpEvent(LogicalKeyboardKey.altLeft);
    await tester.pumpAndSettle();
    expect(c.graph.edges.single.source, 'a');
    expect(c.graph.edges.single.target, 'b');
    c.undo();
    await tester.pumpAndSettle();
    expect(c.graph.edges, isEmpty);
    expect(c.nodes.map((n) => n.position).toList(), before);
    expect(c.canUndo, false);
  });
  testWidgets('surface installs replacement tools without subclassing', (
    tester,
  ) async {
    final c = controller();
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram<String>(
          controller: c,
          nodeBuilder: (context, d) =>
              SizedBox(width: 80, height: 50, child: Text(d.data)),
          animation: DiagramAnimation(duration: Duration.zero),
          interaction: DiagramInteraction(
            tools: const [MoveNodeTool(gridSize: 50)],
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('a'));
    expect(
      c.selection,
      isEmpty,
      reason: 'Selection tool was deliberately omitted',
    );
    await tester.drag(find.text('a'), const Offset(73, 63));
    await tester.pumpAndSettle();
    expect(c.nodeById('a')!.position.dx % 50, 0);
    expect(c.nodeById('a')!.position.dy % 50, 0);
    expect(c.canUndo, true);
  });
}
