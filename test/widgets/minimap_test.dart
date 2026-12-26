import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final direction in TextDirection.values) {
    testWidgets('the minimap moves the camera in ${direction.name}', (
      tester,
    ) async {
      final controller = DiagramController<int>.tree(
        items: List.generate(60, (i) => i),
        idOf: (i) => '$i',
        parentIdOf: (i) => i == 0 ? null : '${(i - 1) ~/ 2}',
      );
      final camera = ViewerController();
      addTearDown(controller.dispose);
      addTearDown(camera.dispose);
      await tester.pumpWidget(
        MaterialApp(
          home: Directionality(
            textDirection: direction,
            child: Stack(
              children: [
                Diagram(
                  controller: controller,
                  camera: DiagramCamera(controller: camera),
                  nodeSizeOf: (_) => const Size(100, 50),
                  nodeBuilder: (_, node) => Text(node.id),
                ),
                Positioned(
                  left: 0,
                  top: 0,
                  child: DiagramMinimap(controller: controller, camera: camera),
                ),
              ],
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      final map = tester.getRect(find.byType(DiagramMinimap<int>));
      expect(map.size, const Size(200, 140));
      await camera.zoomTo(1, duration: Duration.zero);

      final bounds = controller.contentBounds;
      final isMirrored = direction == TextDirection.rtl;
      Offset scenePoint(Offset document) =>
          isMirrored ? Offset(-document.dx, document.dy) : document;
      Offset shown() => camera.toScene(camera.viewport!.center(Offset.zero));

      await tester.tapAt(map.center);
      await tester.pumpAndSettle();
      expect(
        (shown() - scenePoint(bounds.center)).distance,
        lessThan(1),
        reason: 'the middle of the map is the middle of the diagram',
      );

      final scale = 180 / bounds.width;
      await tester.dragFrom(map.center, const Offset(-60, 0));
      await tester.pumpAndSettle();
      expect(shown().dx, closeTo(scenePoint(bounds.center).dx - 60 / scale, 1));
    });
  }

  for (final lanes in [false, true]) {
    testWidgets('things dragged onto a diagram become nodes, lanes: $lanes', (
      tester,
    ) async {
      final controller = DiagramController<String>(
        items: ['a', 'b'],
        idOf: (id) => id,
        groups: [
          if (lanes) ...[
            DiagramGroup.lane(id: 'one', label: 'One', members: ['a']),
            DiagramGroup.lane(id: 'two', label: 'Two', members: ['b']),
          ],
        ],
      );
      addTearDown(controller.dispose);
      await tester.pumpWidget(
        MaterialApp(
          home: Column(
            children: [
              const Draggable(
                data: 'new',
                feedback: SizedBox(width: 80, height: 40),
                child: SizedBox(width: 80, height: 40, child: Text('palette')),
              ),
              Expanded(
                child: Diagram<String>(
                  controller: controller,
                  onInsert: (data, position) =>
                      controller.insertItem(data as String, position),
                  nodeBuilder: (_, node) =>
                      SizedBox(width: 80, height: 40, child: Text(node.id)),
                ),
              ),
            ],
          ),
        ),
      );
      await tester.pumpAndSettle();
      final palette = tester.getCenter(find.text('palette'));
      final target =
          tester.getRect(find.text('b')).center + const Offset(5, 30);
      await tester.dragFrom(palette, target - palette);
      await tester.pumpAndSettle();
      expect(controller.selection, {'new'});
      if (lanes) {
        expect(controller.graph.groups.last.members, {'b', 'new'});
      } else {
        expect(
          (tester.getCenter(find.text('new')) - target).distance,
          lessThan(1),
        );
      }
      controller.undo();
      expect(controller.items, ['a', 'b']);
      expect(controller.canUndo, isFalse);
    });
  }
}
