import 'dart:ui' as ui;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  test('signed positions survive archive restore and history', () {
    final controller = DiagramController<String>(items: ['a'], idOf: (s) => s);
    final target = DiagramController<String>(items: ['old'], idOf: (s) => s);
    addTearDown(controller.dispose);
    addTearDown(target.dispose);
    controller.moveNode('a', const Offset(-450, -250));
    final codec = DiagramCodec<String>(
      idOf: (s) => s,
      encodeItem: (s) => s,
      decodeItem: (v) => v as String,
    );
    target.restoreArchive(codec.decode(codec.encode(controller.archive())));
    expect(target.nodeById('a')!.position, const Offset(-450, -250));
    target.undo();
    expect(target.graph.nodeIds, ['old']);
    target.redo();
    expect(target.nodeById('a')!.position, const Offset(-450, -250));
  });

  testWidgets('paint and export bounds include signed authored routes', (
    tester,
  ) async {
    final controller = DiagramController<String>(
      items: ['a', 'b'],
      idOf: (s) => s,
      edges: const [
        DiagramEdge(
          id: 'ab',
          source: 'a',
          target: 'b',
          waypoints: [Offset(-400, -300), Offset(300, -300)],
        ),
      ],
    );
    addTearDown(controller.dispose);
    controller.moveNode('a', const Offset(-100, -100));
    controller.moveNode('b', const Offset(200, -100));
    controller.consumeLayoutRequest();
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram<String>(
          controller: controller,
          nodeBuilder: (context, d) =>
              SizedBox(width: 100, height: 60, child: Text(d.data)),
          animation: DiagramAnimation(
            duration: Duration.zero,
            routeDuration: Duration.zero,
          ),
          nodeSizeOf: (_) => const Size(100, 60),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(controller.contentBounds.left, lessThanOrEqualTo(-400));
    expect(controller.contentBounds.top, lessThanOrEqualTo(-300));
    final bounds = controller.contentBounds;
    await tester.runAsync(() async {
      final pending = controller.exportImage();
      await tester.pumpAndSettle();
      final bytes = await pending;
      final codec = await ui.instantiateImageCodec(bytes);
      final frame = await codec.getNextFrame();
      expect(frame.image.width, greaterThanOrEqualTo(bounds.width.ceil()));
      expect(frame.image.height, greaterThanOrEqualTo(bounds.height.ceil()));
      frame.image.dispose();
      codec.dispose();
    });
    expect(tester.takeException(), isNull);
  });

  testWidgets('marquee starts beyond the content canvas', (tester) async {
    final controller = DiagramController<String>(items: ['a'], idOf: (s) => s);
    final editor = DiagramEditor(controller);
    addTearDown(editor.dispose);
    addTearDown(controller.dispose);
    controller.moveNode('a', const Offset(40, 40));
    controller.consumeLayoutRequest();
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram<String>(
          controller: controller,
          nodeBuilder: (context, d) =>
              SizedBox(width: 100, height: 60, child: Text(d.data)),
          animation: DiagramAnimation(duration: Duration.zero),
          interaction: DiagramInteraction(marqueeSelection: true),
          nodeSizeOf: (_) => const Size(100, 60),
          editor: editor,
        ),
      ),
    );
    await tester.pumpAndSettle();
    final gesture = await tester.startGesture(
      const Offset(700, 500),
      kind: ui.PointerDeviceKind.mouse,
    );
    await gesture.moveTo(const Offset(20, 20));
    await tester.pump();
    expect(find.byKey(const ValueKey('diagram-marquee')), findsOneWidget);
    await gesture.up();
    await tester.pumpAndSettle();
    expect(controller.selection, contains('a'));
    expect(tester.takeException(), isNull);
  });

  for (final direction in TextDirection.values) {
    test(
      'scene projection is reversible and camera-independent in $direction',
      () {
        for (final bounds in [
          const Rect.fromLTWH(-300, -200, 600, 500),
          const Rect.fromLTWH(-800, -500, 1200, 900),
        ]) {
          final coordinates = SceneCoordinates(bounds, direction);
          const point = Offset(-120, 40);
          const rect = Rect.fromLTWH(-120, 40, 100, 60);
          expect(coordinates.toDocument(coordinates.toCanvas(point)), point);
          expect(
            coordinates.rectToDocument(coordinates.rectToCanvas(rect)),
            rect,
          );
          expect(
            coordinates.canvasOrigin + coordinates.toCanvas(point),
            direction == TextDirection.ltr ? point : const Offset(120, 40),
          );
        }
      },
    );

    testWidgets(
      'negative positions preserve camera and unrelated nodes in $direction',
      (tester) async {
        final controller = DiagramController<String>(
          items: ['a', 'b'],
          idOf: (id) => id,
          edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
          orientation: GraphOrientation.leftToRight,
        );
        final viewer = ViewerController();
        addTearDown(controller.dispose);
        addTearDown(viewer.dispose);
        controller.moveNode('a', const Offset(30, 40));
        controller.moveNode('b', const Offset(240, 40));
        controller.consumeLayoutRequest();
        await tester.pumpWidget(
          MaterialApp(
            home: Directionality(
              textDirection: direction,
              child: Diagram<String>(
                controller: controller,
                nodeBuilder: (context, details) => SizedBox(
                  key: ValueKey('card:${details.data}'),
                  width: 100,
                  height: 60,
                  child: Text(details.data),
                ),
                animation: DiagramAnimation(
                  duration: Duration.zero,
                  routeDuration: Duration.zero,
                ),
                edgeLabelBuilder: (context, _) => const Text('connection'),
                camera: DiagramCamera(controller: viewer),
                nodeSizeOf: (_) => const Size(100, 60),
              ),
            ),
          ),
        );
        await tester.pumpAndSettle();
        final before = tester.getTopLeft(find.byKey(const ValueKey('card:b')));
        controller.moveNode('a', const Offset(-220, -120));
        await tester.pumpAndSettle();
        expect(controller.nodeById('a')!.position, const Offset(-220, -120));
        expect(tester.getTopLeft(find.byKey(const ValueKey('card:b'))), before);
        expect(find.text('connection'), findsOneWidget);
        expect(tester.takeException(), isNull);
        controller.fitView();
        await tester.pumpAndSettle();
        final target = find.byKey(const ValueKey('card:a'));
        await tester.tap(target);
        await tester.pumpAndSettle();
        expect(controller.selection, contains('a'));
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets('the bounds of a diagram do not reach for the origin', (
    tester,
  ) async {
    final c = DiagramController<String>(items: ['a'], idOf: (id) => id);
    addTearDown(c.dispose);
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram(
          controller: c,
          nodeBuilder: (_, _) => const SizedBox(width: 100, height: 50),
        ),
      ),
    );
    for (final place in const [Offset(5000, 4000), Offset(-3000, -2000)]) {
      c.moveNode('a', place);
      await tester.pumpAndSettle();
      expect(c.contentBounds, place & const Size(100, 50));
    }
  });
}
