import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import '../example_widgets.dart';

const _lanes = {
  'Customer': ['Place order', 'Receive parcel'],
  'Sales': ['Check order', 'Reject order', 'Send invoice'],
  'Warehouse': ['Pick items', 'Pack parcel'],
  'Carrier': ['Collect parcel', 'Deliver'],
};

const _edges = [
  ('Place order', 'Check order', null),
  ('Check order', 'Reject order', 'invalid'),
  ('Check order', 'Pick items', 'valid'),
  ('Check order', 'Send invoice', null),
  ('Pick items', 'Pack parcel', null),
  ('Pack parcel', 'Collect parcel', null),
  ('Collect parcel', 'Deliver', null),
  ('Deliver', 'Receive parcel', null),
];

/// A process across departments. Drop a step in another lane to reassign it.
class SwimlanesExample extends StatefulWidget {
  const SwimlanesExample({super.key});

  @override
  State<SwimlanesExample> createState() => _SwimlanesExampleState();
}

class _SwimlanesExampleState extends State<SwimlanesExample> {
  final controller = DiagramController<String>(
    items: [for (final steps in _lanes.values) ...steps],
    idOf: (step) => step,
    edges: [
      for (final (from, to, label) in _edges)
        DiagramEdge(id: '$from > $to', source: from, target: to, data: label),
    ],
    groups: [
      for (final MapEntry(key: name, value: steps) in _lanes.entries)
        DiagramGroup.lane(id: name, label: name, members: steps),
    ],
    orientation: GraphOrientation.leftToRight,
    levelSpacing: 80,
  );

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => ExampleView(
    controls: [
      SegmentedButton(
        segments: const [
          ButtonSegment(
            value: GraphOrientation.leftToRight,
            label: Text('Rows'),
          ),
          ButtonSegment(
            value: GraphOrientation.topToBottom,
            label: Text('Columns'),
          ),
        ],
        selected: {controller.orientation},
        onSelectionChanged: (selection) =>
            setState(() => controller.orientation = selection.single),
      ),
    ],
    child: Diagram(
      controller: controller,
      edgeStyle: const EdgeStyle(width: 1.5, end: EdgeEnding.arrow),
      edgeLabelBuilder: (context, edge) => switch (edge.data) {
        final String text => Container(
          color: Theme.of(context).colorScheme.surface,
          padding: const EdgeInsets.symmetric(horizontal: 4),
          child: Text(text),
        ),
        _ => null,
      },
      nodeBuilder: (context, node) =>
          NodeCard(width: 130, title: node.data, isSelected: node.isSelected),
    ),
  );
}
