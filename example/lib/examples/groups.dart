import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import '../example_widgets.dart';

const _edges = [
  ('Web app', 'Gateway'),
  ('Mobile app', 'Gateway'),
  ('Gateway', 'Accounts'),
  ('Gateway', 'Orders'),
  ('Orders', 'Billing'),
  ('Accounts', 'Users DB'),
  ('Orders', 'Orders DB'),
  ('Billing', 'Orders DB'),
];

/// Nodes in named groups, which can be nested and collapsed.
class GroupsExample extends StatefulWidget {
  const GroupsExample({super.key});

  @override
  State<GroupsExample> createState() => _GroupsExampleState();
}

class _GroupsExampleState extends State<GroupsExample> {
  final controller = DiagramController<String>(
    items: {
      for (final (a, b) in _edges) ...[a, b],
    }.toList(),
    idOf: (name) => name,
    edges: [
      for (final (a, b) in _edges)
        DiagramEdge(id: '$a > $b', source: a, target: b),
    ],
    groups: [
      DiagramGroup(
        id: 'Clients',
        label: 'Clients',
        members: ['Web app', 'Mobile app'],
      ),
      DiagramGroup(id: 'Platform', label: 'Platform', members: ['Gateway']),
      DiagramGroup(
        id: 'Services',
        label: 'Services',
        parentId: 'Platform',
        members: ['Accounts', 'Orders', 'Billing'],
      ),
      DiagramGroup(
        id: 'Storage',
        label: 'Storage',
        members: ['Users DB', 'Orders DB'],
      ),
    ],
    // The item that stands for a collapsed group.
    groupItemOf: (group) => group.id,
    orientation: GraphOrientation.leftToRight,
    spacing: 40,
    levelSpacing: 60,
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
        for (final group in controller.graph.groups)
          FilterChip(
            label: Text(group.label),
            selected: !group.collapsed,
            onSelected: (expanded) =>
                controller.setGroupCollapsed(group.id, !expanded),
          ),
      ],
      child: Diagram(
        controller: controller,
        edgeStyle: const EdgeStyle(width: 1.5, ending: EdgeEnding.arrow),
        nodeBuilder: (context, node) =>
            NodeCard(width: 130, title: node.data, isSelected: node.isSelected),
      ),
    ),
  );
}
