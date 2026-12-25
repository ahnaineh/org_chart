import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import '../example_widgets.dart';

const _task = NodeShape.rectangle(radius: 10);
const _steps = {
  'Order received': NodeShape.terminator(),
  'In stock?': NodeShape.decision(),
  'Reorder parts': NodeShape.manualInput(),
  'Reserve items': NodeShape.database(),
  'Payment': NodeShape.decision(),
  'Contact customer': NodeShape.document(),
  'Pack': _task,
  'Ship': _task,
  'Close order': NodeShape.terminator(),
};

const _links = [
  ('Order received', 'In stock?', ''),
  ('Order received', 'Payment', ''),
  ('In stock?', 'Reserve items', 'yes'),
  ('In stock?', 'Reorder parts', 'no'),
  ('Reorder parts', 'In stock?', 'delivered'),
  ('Payment', 'Pack', 'paid'),
  ('Payment', 'Contact customer', 'declined'),
  ('Contact customer', 'Payment', 'new card'),
  ('Contact customer', 'Close order', 'cancelled'),
  ('Reserve items', 'Pack', ''),
  ('Pack', 'Ship', ''),
  ('Ship', 'Close order', ''),
];

/// A flowchart with loops, labelled edges and a choice of layouts.
class ProcessExample extends StatefulWidget {
  const ProcessExample({super.key});

  @override
  State<ProcessExample> createState() => _ProcessExampleState();
}

class _ProcessExampleState extends State<ProcessExample> {
  final controller = DiagramController<String>(
    items: _steps.keys.toList(),
    idOf: (step) => step,
    edges: [
      for (final (source, target, label) in _links)
        DiagramEdge(
          id: '$source > $target',
          source: source,
          target: target,
          data: label,
        ),
    ],
    spacing: 50,
    levelSpacing: 70,
  );
  var _crossings = EdgeCrossingStyle.bridge;
  var _routing = const RoutingOptions();
  bool _animated = false;

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return ExampleView(
      controls: [
        DropdownMenu<DiagramLayout>(
          label: const Text('Layout'),
          initialSelection: const LayeredLayout(),
          onSelected: (layout) => controller.layout = layout,
          dropdownMenuEntries: const [
            DropdownMenuEntry(value: LayeredLayout(), label: 'Layered'),
            DropdownMenuEntry(value: CircularLayout(), label: 'Circular'),
            DropdownMenuEntry(
              value: ForceDirectedLayout(idealLength: 240),
              label: 'Force directed',
            ),
          ],
        ),
        DropdownMenu<EdgeRouter>(
          label: const Text('Lines'),
          initialSelection: _routing.router,
          onSelected: (router) =>
              setState(() => _routing = RoutingOptions(router: router!)),
          dropdownMenuEntries: const [
            DropdownMenuEntry(value: OrthogonalEdgeRouter(), label: 'Angled'),
            DropdownMenuEntry(value: CurvedEdgeRouter(), label: 'Curved'),
            DropdownMenuEntry(value: PolylineEdgeRouter(), label: 'Shortest'),
            DropdownMenuEntry(value: StraightEdgeRouter(), label: 'Straight'),
          ],
        ),
        SegmentedButton(
          segments: [
            for (final style in EdgeCrossingStyle.values)
              ButtonSegment(value: style, label: Text(style.name)),
          ],
          selected: {_crossings},
          onSelectionChanged: (value) =>
              setState(() => _crossings = value.single),
        ),
        FilterChip(
          label: const Text('Animate'),
          selected: _animated,
          onSelected: (value) => setState(() => _animated = value),
        ),
      ],
      child: Diagram(
        controller: controller,
        edgeStyle: const EdgeStyle(width: 1.5, end: EdgeEnding.arrow),
        crossings: EdgeCrossings(style: _crossings),
        routing: _routing,
        edgeMotionOf: _animated
            ? (edge) => EdgeMotion(color: colors.primary)
            : null,
        edgeLabelBuilder: (context, edge) => switch (edge.data) {
          final String label when label.isNotEmpty => Container(
            color: colors.surface,
            padding: const EdgeInsets.symmetric(horizontal: 4),
            child: Text(label, style: Theme.of(context).textTheme.labelMedium),
          ),
          _ => null,
        },
        nodeBuilder: (context, node) => ShapeNode(
          shape: _steps[node.data]!,
          isSelected: node.isSelected,
          child: Text(node.data),
        ),
      ),
    );
  }
}
