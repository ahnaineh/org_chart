import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

DiagramController<String> controller() =>
    DiagramController(items: ['a', 'b'], idProvider: (v) => v);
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
  test(
    'compound commands commit once and failed commands roll back atomically',
    () {
      final c = controller();
      var notifications = 0;
      c.addListener(() => notifications++);
      c.commands.execute(
        CompoundDiagramCommand([
          const MoveNodeCommand('a', Offset(100, 100)),
          const ResizeNodeCommand('a', Size(120, 80)),
          const CollapseNodeCommand('b', true),
        ]),
      );
      expect(notifications, 1);
      c.undo();
      expect(c.nodePosition('a'), Offset.zero);
      expect(c.requestedNodeSize('a'), null);
      expect(c.collapsedIds, isEmpty);
      expect(c.canUndo, false);
      expect(c.canRedo, true);
      expect(
        () => c.commands.execute(
          CompoundDiagramCommand([
            const MoveNodeCommand('a', Offset(55, 55)),
            RemoveNodesCommand(['b']),
            const ResizeNodeCommand('missing', Size(1, 1)),
          ]),
        ),
        throwsArgumentError,
      );
      expect(c.items, ['a', 'b']);
      expect(c.nodePosition('a'), Offset.zero);
      expect(c.canRedo, true);
      c.redo();
      expect(c.nodePosition('a'), const Offset(100, 100));
    },
  );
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
    c.select('b');
    final tools = DiagramToolManager(
      tools: const [MoveNodeTool()],
      context: DiagramToolContext(commands: c.commands),
    );
    tools.dispatch(event(DiagramPointerPhase.start));
    tools.dispatch(
      event(DiagramPointerPhase.update, delta: const Offset(80, 45)),
    );
    c.select('a');
    tools.cancel();
    expect(c.nodePosition('a'), Offset.zero);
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
          commands: c.commands,
          onDrop: (_) => c.upsertItem('c'),
        ),
      );
      tools.dispatch(event(DiagramPointerPhase.start));
      tools.dispatch(
        event(DiagramPointerPhase.update, delta: const Offset(53, 37)),
      );
      tools.dispatch(event(DiagramPointerPhase.end));
      expect(c.nodePosition('a'), const Offset(60, 40));
      expect(c.items, contains('c'));
      c.undo();
      expect(c.nodePosition('a'), Offset.zero);
      expect(c.items, ['a', 'b']);
      expect(c.canUndo, false);
      final failing = DiagramToolManager(
        tools: const [MoveNodeTool()],
        context: DiagramToolContext(
          commands: c.commands,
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
      expect(c.nodePosition('a'), Offset.zero);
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
          duration: Duration.zero,
          builder: (d) => SizedBox(width: 80, height: 50, child: Text(d.item)),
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
          duration: Duration.zero,
          tools: const [MoveNodeTool(gridSize: 50)],
          builder: (d) => SizedBox(width: 80, height: 50, child: Text(d.item)),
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
    expect(c.nodePosition('a').dx % 50, 0);
    expect(c.nodePosition('a').dy % 50, 0);
    expect(c.canUndo, true);
  });
}
