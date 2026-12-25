import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import '../example_widgets.dart';

/// Thousands of nodes. [Diagram.nodeSizeOf] and [Diagram.virtualization] let
/// the diagram skip everything that is not on screen.
class LargeChartExample extends StatefulWidget {
  const LargeChartExample({super.key});

  @override
  State<LargeChartExample> createState() => _LargeChartExampleState();
}

class _LargeChartExampleState extends State<LargeChartExample> {
  static List<int> _items(int count) => List.generate(count, (index) => index);

  final controller = DiagramController.tree(
    items: _items(2000),
    idOf: (index) => '$index',
    parentIdOf: (index) => index == 0 ? null : '${(index - 1) ~/ 4}',
  );

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: controller,
    builder: (context, _) => ExampleView(
      controls: [
        SegmentedButton(
          segments: const [
            ButtonSegment(value: 500, label: Text('500')),
            ButtonSegment(value: 2000, label: Text('2,000')),
            ButtonSegment(value: 5000, label: Text('5,000')),
          ],
          selected: {controller.items.length},
          onSelectionChanged: (value) =>
              controller.setItems(_items(value.single), center: true),
        ),
        OutlinedButton(
          onPressed: () => controller.centerNode('0'),
          child: const Text('Go to the top'),
        ),
        OutlinedButton(
          onPressed: controller.fitView,
          child: const Text('Show everything'),
        ),
      ],
      child: Diagram(
        controller: controller,
        edgeStyle: const EdgeStyle(ending: EdgeEnding.none),
        virtualization: const Virtualization(),
        nodeSizeOf: (_) => const Size(120, 44),
        nodeBuilder: (context, node) => SizedBox(
          height: 44,
          child: NodeCard(
            width: 120,
            title: 'Person ${node.data}',
            isSelected: node.isSelected,
          ),
        ),
      ),
    ),
  );
}
