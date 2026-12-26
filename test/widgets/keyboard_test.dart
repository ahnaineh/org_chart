import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  late DiagramController<String> controller;
  late ViewerController camera;
  late FocusNode focus;

  setUp(() {
    controller = DiagramController.tree(
      items: ['root', 'left', 'right'],
      idOf: (id) => id,
      parentIdOf: (id) => id == 'root' ? null : 'root',
      spacing: 100,
      layout: const TreeLayout(),
    );
    camera = ViewerController();
    focus = FocusNode();
  });

  tearDown(() {
    controller.dispose();
    camera.dispose();
    focus.dispose();
  });

  Future<void> open(
    WidgetTester tester, {
    DiagramEditor<String>? editor,
    TextDirection direction = TextDirection.ltr,
    Widget Function(String id)? node,
  }) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Directionality(
          textDirection: direction,
          child: Material(
            child: Diagram<String>(
              controller: controller,
              editor: editor,
              camera: DiagramCamera(controller: camera),
              focusNode: focus,
              nodeBuilder: (_, details) => SizedBox(
                width: 100,
                height: 50,
                child: node?.call(details.id) ?? Text(details.id),
              ),
            ),
          ),
        ),
      ),
    );
    focus.requestFocus();
    await tester.pumpAndSettle();
  }

  Future<void> press(
    WidgetTester tester,
    LogicalKeyboardKey key, {
    LogicalKeyboardKey? holding,
  }) async {
    if (holding != null) await tester.sendKeyDownEvent(holding);
    await tester.sendKeyEvent(key);
    if (holding != null) await tester.sendKeyUpEvent(holding);
    await tester.pumpAndSettle();
  }

  for (final direction in TextDirection.values) {
    testWidgets('arrow keys go from node to node in ${direction.name}', (
      tester,
    ) async {
      await open(tester, direction: direction);
      final start = camera.camera;
      await press(tester, LogicalKeyboardKey.arrowLeft);
      expect(camera.camera, isNot(start), reason: 'nothing is selected');

      controller.select(['root']);
      final moved = camera.camera;
      await press(tester, LogicalKeyboardKey.arrowUp);
      expect(controller.selection, {'root'});
      await press(tester, LogicalKeyboardKey.arrowDown);
      final first = controller.selection.single;
      expect(first, isNot('root'));
      final isLeftmost =
          tester.getCenter(find.text(first)).dx <
          tester.getCenter(find.text('root')).dx;
      await press(
        tester,
        isLeftmost
            ? LogicalKeyboardKey.arrowRight
            : LogicalKeyboardKey.arrowLeft,
      );
      expect(controller.selection.single, isNot(anyOf(first, 'root')));
      await press(tester, LogicalKeyboardKey.arrowUp);
      expect(controller.selection, {'root'});
      expect(camera.camera, moved, reason: 'every node was visible');
    });
  }

  testWidgets('the camera follows the selection, and Home shows all', (
    tester,
  ) async {
    await open(tester);
    await camera.zoomTo(6, duration: Duration.zero);
    await controller.centerNode('root', animate: false);
    controller.select(['root']);
    await press(tester, LogicalKeyboardKey.arrowDown);
    final screen = tester.getRect(find.byType(Diagram<String>));
    final id = controller.selection.single;
    expect(screen.contains(tester.getCenter(find.text(id))), isTrue);
    await press(tester, LogicalKeyboardKey.home);
    expect(camera.camera.scale, 1, reason: 'small diagrams are not blown up');
  });

  testWidgets('an editor moves, copies and deletes with the keyboard', (
    tester,
  ) async {
    final editor = DiagramEditor(controller, clone: (_, id) => id);
    addTearDown(editor.dispose);
    await open(tester, editor: editor);
    const control = LogicalKeyboardKey.controlLeft;
    controller.select(['left']);
    final before = controller.nodeById('left')!.position;
    await press(tester, LogicalKeyboardKey.arrowRight);
    await press(
      tester,
      LogicalKeyboardKey.arrowDown,
      holding: LogicalKeyboardKey.shiftLeft,
    );
    expect(controller.nodeById('left')!.position, before + const Offset(1, 10));
    await press(tester, LogicalKeyboardKey.keyC, holding: control);
    await press(tester, LogicalKeyboardKey.keyV, holding: control);
    await press(tester, LogicalKeyboardKey.keyV, holding: control);
    expect(controller.graph.nodeIds, containsAll(['left 2', 'left 3']));
    expect(controller.selection, {'left 3'});
    await press(tester, LogicalKeyboardKey.delete);
    expect(controller.graph.nodeIds, isNot(contains('left 3')));
    await press(tester, LogicalKeyboardKey.keyZ, holding: control);
    expect(controller.graph.nodeIds, contains('left 3'));
  });

  testWidgets('keys belong to a text field in a node while it has focus', (
    tester,
  ) async {
    final editor = DiagramEditor(controller);
    addTearDown(editor.dispose);
    await open(
      tester,
      editor: editor,
      node: (id) => id == 'left' ? const TextField() : Text(id),
    );
    controller.select(['root']);
    await tester.enterText(find.byType(TextField), 'ab');
    await press(tester, LogicalKeyboardKey.backspace);
    expect(find.text('a'), findsOneWidget);
    expect(controller.graph.nodeIds, contains('root'));
  });

  testWidgets('a node that asks to be shown moves the camera', (tester) async {
    await open(tester);
    await camera.panBy(const Offset(-5000, 0), duration: Duration.zero);
    await tester.pumpAndSettle();
    tester.renderObject(find.text('right')).showOnScreen();
    await tester.pumpAndSettle();
    final screen = tester.getRect(find.byType(Diagram<String>));
    expect(screen.contains(tester.getCenter(find.text('right'))), isTrue);
  });

  testWidgets('the area of the diagram stays on screen', (tester) async {
    await open(tester);
    final screen = Offset.zero & camera.viewport!;
    for (final far in const [Offset(9000, 9000), Offset(-9000, -9000)]) {
      await camera.panBy(far, duration: Duration.zero);
      await tester.pumpAndSettle();
      final area = Rect.fromPoints(
        camera.toViewport(controller.contentBounds.topLeft),
        camera.toViewport(controller.contentBounds.bottomRight),
      );
      final visible = area.intersect(screen);
      expect(visible.width, greaterThan(40));
      expect(visible.height, greaterThan(40));
    }
  });
}
