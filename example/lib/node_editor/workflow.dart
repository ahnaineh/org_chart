import 'package:dgramz/dgramz.dart';

enum Operation { number, add, output }

class WorkflowNode {
  final String id;
  final Operation operation;
  final double value;
  const WorkflowNode(this.id, this.operation, {this.value = 1});
  WorkflowNode withId(String id) => WorkflowNode(id, operation, value: value);
  Map<String, Object?> toJson() => {
    'id': id,
    'operation': operation.name,
    'value': value,
  };
  factory WorkflowNode.fromJson(Object? json) {
    final map = json as Map;
    return WorkflowNode(
      map['id'] as String,
      Operation.values.byName(map['operation'] as String),
      value: (map['value'] as num).toDouble(),
    );
  }
}

/// Demonstration domain runtime, intentionally outside the diagram package.
/// Missing inputs and cycles are errors; the renderer never evaluates nodes.
class WorkflowEvaluator {
  Map<String, double> evaluate(List<WorkflowNode> nodes, DiagramGraph graph) {
    final data = {for (final node in nodes) node.id: node};
    final pending = {
      for (final id in graph.nodeIds) id: graph.incoming[id]!.length,
    };
    final queue = [
      for (final id in graph.nodeIds)
        if (pending[id] == 0) id,
    ];
    final values = <String, double>{};
    for (var i = 0; i < queue.length; i++) {
      final id = queue[i], node = data[queue[i]]!;
      double input(String port) {
        final edges = graph.incoming[id]!
            .where((e) => e.targetPort == port)
            .toList();
        if (edges.length != 1 || !values.containsKey(edges.single.source)) {
          throw StateError('$id needs one $port input');
        }
        return values[edges.single.source]!;
      }

      values[id] = switch (node.operation) {
        Operation.number => node.value,
        Operation.add => input('a') + input('b'),
        Operation.output => input('in'),
      };
      if (!values[id]!.isFinite) {
        throw StateError('$id produced a non-finite number');
      }
      for (final edge in graph.outgoing[id]!) {
        pending[edge.target] = pending[edge.target]! - 1;
        if (pending[edge.target] == 0) queue.add(edge.target);
      }
    }
    if (values.length != nodes.length) {
      throw StateError('Workflow contains a cycle');
    }
    return values;
  }
}
