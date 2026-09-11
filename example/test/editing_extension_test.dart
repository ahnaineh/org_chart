import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz_example/editing_extensions/align_selection.dart';

void main() {
  for (final axis in Axis.values) {
    test(
      'selection alignment on $axis preserves other nodes and undoes atomically',
      () {
        final controller = DiagramController<String>(
          items: ['a', 'b', 'c'],
          idProvider: (value) => value,
          edges: const [],
        );
        addTearDown(controller.dispose);
        controller.transaction(() {
          controller.moveNode('a', const Offset(30, 100));
          controller.moveNode('b', const Offset(150, 20));
          controller.moveNode('c', const Offset(300, 250));
          controller.select('a');
          controller.select('b', additive: true);
        });
        controller.commands.execute(AlignSelectionStart(axis));
        expect(
          controller.nodePosition('a'),
          axis == Axis.horizontal
              ? const Offset(30, 100)
              : const Offset(30, 20),
        );
        expect(
          controller.nodePosition('b'),
          axis == Axis.horizontal
              ? const Offset(30, 20)
              : const Offset(150, 20),
        );
        expect(controller.nodePosition('c'), const Offset(300, 250));
        controller.undo();
        expect(controller.nodePosition('a'), const Offset(30, 100));
        expect(controller.nodePosition('b'), const Offset(150, 20));
        expect(controller.selection, {'a', 'b'});
        controller.redo();
        expect(controller.nodePosition('a').dx, 30);
        expect(controller.nodePosition('b').dy, 20);
      },
    );
  }
}
