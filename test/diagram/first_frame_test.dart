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
          camera: const DiagramCamera(zoom: ZoomConfig(minScale: .5)),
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
}
