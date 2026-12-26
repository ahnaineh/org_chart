import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('a virtualized diagram never builds what is out of sight', (
    tester,
  ) async {
    final controller = DiagramController<int>.tree(
      items: List.generate(3000, (i) => i),
      idOf: (i) => '$i',
      parentIdOf: (i) => i == 0 ? null : '${(i - 1) ~/ 4}',
    );
    addTearDown(controller.dispose);
    final built = <int>{};
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram(
          controller: controller,
          virtualization: const Virtualization(),
          camera: const DiagramCamera(limits: ViewerLimits(minScale: .5)),
          nodeSizeOf: (_) => const Size(120, 44),
          nodeBuilder: (context, node) {
            built.add(node.data);
            return const SizedBox(width: 120, height: 44);
          },
        ),
      ),
    );
    await tester.pumpAndSettle();
    await controller.centerNode('0', duration: Duration.zero);
    await tester.pumpAndSettle();
    expect(built, contains(0));
    expect(built.length, lessThan(200));
  });

  testWidgets('the diagram is centered again when its direction changes', (
    tester,
  ) async {
    final controller = DiagramController<int>.tree(
      items: List.generate(12, (i) => i),
      idOf: (i) => '$i',
      parentIdOf: (i) => i == 0 ? null : '${i - 1}',
      orientation: GraphOrientation.leftToRight,
    );
    addTearDown(controller.dispose);
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram(
          controller: controller,
          nodeBuilder: (_, node) =>
              SizedBox(width: 90, height: 40, child: Text('${node.data}')),
        ),
      ),
    );
    await tester.pumpAndSettle();
    controller.orientation = GraphOrientation.topToBottom;
    await tester.pumpAndSettle();
    final first = tester.getRect(find.byKey(const ValueKey('0')));
    final last = tester.getRect(find.byKey(const ValueKey('11')));
    final view = tester.getRect(find.byType(Diagram<int>));
    final center = first.expandToInclude(last).center;
    expect(center.dx, closeTo(view.center.dx, 1));
    expect(center.dy, closeTo(view.center.dy, 1));
  });
}
