import '../model/graph.dart';

enum ConnectionProblemCode {
  missingPort,
  direction,
  capacity,
  type,
  selfLoop,
  cycle,
}

class ConnectionProblem {
  final ConnectionProblemCode code;
  final String edgeId, message;
  const ConnectionProblem(this.code, this.edgeId, this.message);
  @override
  String toString() => message;
}

class ConnectionRejected implements Exception {
  final ConnectionProblem problem;
  const ConnectionRejected(this.problem);
  @override
  String toString() => problem.message;
}

/// Document-level rules: programmatic edits, tools and imports use the same
/// validation. Port providers must be pure and use stable IDs across resizing.
class ConnectionPolicy {
  final bool requirePorts, allowSelfLoops, allowCycles;
  final bool Function(String? sourceType, String? targetType)? compatible;
  const ConnectionPolicy({
    this.requirePorts = false,
    this.allowSelfLoops = true,
    this.allowCycles = true,
    this.compatible,
  });

  ConnectionProblem? validate(
    DiagramGraph graph,
    Map<String, List<DiagramPort>> ports, {
    bool validatePorts = true,
  }) {
    final definitions = <String, Map<String, DiagramPort>>{};
    for (final id in graph.nodeIds) {
      final entries = <String, DiagramPort>{};
      for (final p in ports[id] ?? <DiagramPort>[]) {
        if (p.id.isEmpty ||
            entries.containsKey(p.id) ||
            p.capacity != null && p.capacity! < 0 ||
            !p.alignment.dx.isFinite ||
            !p.alignment.dy.isFinite ||
            p.alignment.dx < 0 ||
            p.alignment.dx > 1 ||
            p.alignment.dy < 0 ||
            p.alignment.dy > 1 ||
            p.offset != null &&
                (!p.offset!.dx.isFinite || !p.offset!.dy.isFinite)) {
          throw ArgumentError('Invalid or duplicate port ${p.id} on $id');
        }
        entries[p.id] = p;
      }
      definitions[id] = entries;
    }
    final counts = <(String, String), int>{};
    for (final edge in graph.edges) {
      for (final endpoint in [
        (edge.source, edge.sourcePort),
        (edge.target, edge.targetPort),
      ]) {
        if (endpoint.$2 != null) {
          counts.update(
            (endpoint.$1, endpoint.$2!),
            (v) => v + 1,
            ifAbsent: () => 1,
          );
        }
      }
    }
    ConnectionProblem issue(
      ConnectionProblemCode code,
      DiagramEdge edge,
      String detail,
    ) => ConnectionProblem(code, edge.id, 'Connection ${edge.id}: $detail');
    for (final edge in graph.edges) {
      if (!allowSelfLoops && edge.source == edge.target) {
        return issue(
          ConnectionProblemCode.selfLoop,
          edge,
          'self connections are not allowed',
        );
      }
      final source = definitions[edge.source]![edge.sourcePort],
          target = definitions[edge.target]![edge.targetPort];
      if (validatePorts &&
          ((edge.sourcePort != null && source == null) ||
              (edge.targetPort != null && target == null) ||
              requirePorts && (source == null || target == null))) {
        return issue(
          ConnectionProblemCode.missingPort,
          edge,
          'a named port is missing or unknown',
        );
      }
      if (source?.direction == PortDirection.input ||
          target?.direction == PortDirection.output) {
        return issue(
          ConnectionProblemCode.direction,
          edge,
          'connect an output to an input',
        );
      }
      if (!(compatible?.call(source?.dataType, target?.dataType) ??
          (source?.dataType == null ||
              target?.dataType == null ||
              source?.dataType == target?.dataType))) {
        return issue(
          ConnectionProblemCode.type,
          edge,
          'port data types are incompatible',
        );
      }
      for (final pair in [(edge.source, source), (edge.target, target)]) {
        final port = pair.$2;
        if (port?.capacity != null &&
            (counts[(pair.$1, port!.id)] ?? 0) > port.capacity!) {
          return issue(
            ConnectionProblemCode.capacity,
            edge,
            'port ${port.id} is at capacity',
          );
        }
      }
    }
    if (!allowCycles) {
      final degree = {
        for (final id in graph.nodeIds) id: graph.incoming[id]!.length,
      };
      final queue = degree.keys.where((id) => degree[id] == 0).toList();
      for (var i = 0; i < queue.length; i++) {
        for (final e in graph.outgoing[queue[i]]!) {
          degree[e.target] = degree[e.target]! - 1;
          if (degree[e.target] == 0) queue.add(e.target);
        }
      }
      if (queue.length != graph.nodeIds.length) {
        final edge = graph.edges.firstWhere(
          (e) => degree[e.source]! > 0 && degree[e.target]! > 0,
        );
        return issue(
          ConnectionProblemCode.cycle,
          edge,
          'cycles are not allowed',
        );
      }
    }
    return null;
  }
}
