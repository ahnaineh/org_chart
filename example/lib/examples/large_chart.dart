import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import '../example_widgets.dart';

/// Thousands of nodes. [Diagram.nodeSizeOf] and [Diagram.virtualization] let
/// the diagram skip everything that is not on screen, and a minimap shows where
/// that is.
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

  final camera = ViewerController();

  @override
  void dispose() {
    controller.dispose();
    camera.dispose();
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
      ],
      child: Stack(
        children: [
          Positioned.fill(
            child: Diagram(
              controller: controller,
              camera: DiagramCamera(
                controller: camera,
                limits: const ViewerLimits(
                  minScale: .3,
                  bounds: ViewerBounds.keepVisible(),
                ),
              ),
              edgeStyle: const EdgeStyle(end: EdgeEnding.none),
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
          PositionedDirectional(
            end: 16,
            bottom: 16,
            child: DiagramMinimap(controller: controller, camera: camera),
          ),
        ],
      ),
    ),
  );
}
