import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import '../example_widgets.dart';

enum Operation { number, add, multiply }

class CalculationNode {
  final String id;
  final Operation operation;
  final int value;
  const CalculationNode(this.id, this.operation, [this.value = 1]);
}

List<DiagramPort> _portsOf(CalculationNode node) => [
  if (node.operation != Operation.number) ...const [
    DiagramPort(
      'a',
      direction: PortDirection.input,
      alignment: Offset(0, .3),
      capacity: 1,
    ),
    DiagramPort(
      'b',
      direction: PortDirection.input,
      alignment: Offset(0, .7),
      capacity: 1,
    ),
  ],
  const DiagramPort(
    'out',
    direction: PortDirection.output,
    alignment: Offset(1, .5),
  ),
];

/// Ports, connections, selection, copy and paste, and undo.
class NodeEditorExample extends StatefulWidget {
  const NodeEditorExample({super.key});

  @override
  State<NodeEditorExample> createState() => _NodeEditorExampleState();
}

class _NodeEditorExampleState extends State<NodeEditorExample> {
  final controller = DiagramController(
    items: const [
      CalculationNode('two', Operation.number, 2),
      CalculationNode('three', Operation.number, 3),
      CalculationNode('sum', Operation.add),
      CalculationNode('four', Operation.number, 4),
      CalculationNode('product', Operation.multiply),
    ],
    idOf: (node) => node.id,
    portsOf: _portsOf,
    connectionPolicy: const ConnectionPolicy(
      requirePorts: true,
      allowCycles: false,
    ),
    edges: const [
      DiagramEdge(
        id: '1',
        source: 'two',
        sourcePort: 'out',
        target: 'sum',
        targetPort: 'a',
      ),
      DiagramEdge(
        id: '2',
        source: 'three',
        sourcePort: 'out',
        target: 'sum',
        targetPort: 'b',
      ),
      DiagramEdge(
        id: '3',
        source: 'sum',
        sourcePort: 'out',
        target: 'product',
        targetPort: 'a',
      ),
      DiagramEdge(
        id: '4',
        source: 'four',
        sourcePort: 'out',
        target: 'product',
        targetPort: 'b',
      ),
    ],
    orientation: GraphOrientation.leftToRight,
    spacing: 40,
    levelSpacing: 90,
  );
  late final editor = DiagramEditor(
    controller,
    clone: (node, id) => CalculationNode(id, node.operation, node.value),
    newId: _newId,
  );
  bool _marquee = false;
  int _serial = 0;

  @override
  void dispose() {
    editor.dispose();
    controller.dispose();
    super.dispose();
  }

  String _newId([String? _]) => 'new ${_serial++}';

  void _add(Operation operation, Offset position) =>
      controller.insertItem(CalculationNode(_newId(), operation), position);

  /// The result of a node, or null while an input is missing.
  int? _evaluate(String id) {
    final node = controller.document.itemById(id)!;
    if (node.operation == Operation.number) return node.value;
    int? input(String port) {
      for (final edge in controller.graph.incoming[id]!) {
        if (edge.targetPort == port) return _evaluate(edge.source);
      }
      return null;
    }

    final a = input('a'), b = input('b');
    if (a == null || b == null) return null;
    return node.operation == Operation.add ? a + b : a * b;
  }

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: editor,
    builder: (context, _) => ExampleView(
      controls: [
        for (final operation in Operation.values)
          Draggable(
            data: operation,
            feedback: Material(
              type: MaterialType.transparency,
              child: NodeCard(title: operation.name, width: 150),
            ),
            child: ActionChip(
              avatar: const Icon(Icons.drag_indicator),
              label: Text(operation.name),
              onPressed: () => _add(
                operation,
                controller.contentBounds.bottomLeft + const Offset(0, 30),
              ),
            ),
          ),
        IconButton(
          tooltip: 'Undo',
          icon: const Icon(Icons.undo),
          onPressed: controller.canUndo ? controller.undo : null,
        ),
        IconButton(
          tooltip: 'Redo',
          icon: const Icon(Icons.redo),
          onPressed: controller.canRedo ? controller.redo : null,
        ),
        IconButton(
          tooltip: 'Delete selection',
          icon: const Icon(Icons.delete_outline),
          onPressed:
              controller.selection.isEmpty && editor.selectedEdges.isEmpty
              ? null
              : editor.deleteSelection,
        ),
        FilterChip(
          label: const Text('Select by dragging'),
          selected: _marquee,
          onSelected: (value) => setState(() => _marquee = value),
        ),
      ],
      child: Diagram(
        controller: controller,
        editor: editor,
        onInsert: (data, position) => _add(data as Operation, position),
        edgeStyle: const EdgeStyle(width: 2, end: EdgeEnding.none),
        routing: const RoutingOptions(router: CurvedEdgeRouter()),
        interaction: DiagramInteraction(
          showPorts: true,
          marqueeSelection: _marquee,
          editableEdgeId: editor.selectedEdges.firstOrNull,
          tools: [
            const ReconnectEdgeTool(),
            const EdgeWaypointTool(),
            const ConnectNodesTool(),
            AlignmentMoveTool(),
            const SelectNodeTool(),
          ],
          onConnectionRejected: (problem) => ScaffoldMessenger.of(
            context,
          ).showSnackBar(SnackBar(content: Text(problem.message))),
        ),
        nodeBuilder: (context, node) => _CalculationCard(
          node: node,
          result: _evaluate(node.id),
          onChanged: (value) => controller.upsertItem(
            CalculationNode(node.id, node.data.operation, value),
            relayout: false,
          ),
        ),
      ),
    ),
  );
}

class _CalculationCard extends StatelessWidget {
  final NodeDetails<CalculationNode> node;
  final int? result;
  final ValueChanged<int> onChanged;
  const _CalculationCard({
    required this.node,
    required this.result,
    required this.onChanged,
  });

  @override
  Widget build(BuildContext context) => NodeCard(
    title: node.data.operation.name,
    width: 150,
    isSelected: node.isSelected,
    child: SizedBox(
      height: 44,
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(
            '${result ?? '–'}',
            style: Theme.of(context).textTheme.titleLarge,
          ),
          if (node.data.operation == Operation.number)
            Row(
              children: [
                IconButton(
                  tooltip: 'Less',
                  icon: const Icon(Icons.remove, size: 16),
                  onPressed: () => onChanged(node.data.value - 1),
                ),
                IconButton(
                  tooltip: 'More',
                  icon: const Icon(Icons.add, size: 16),
                  onPressed: () => onChanged(node.data.value + 1),
                ),
              ],
            ),
        ],
      ),
    ),
  );
}
