import 'dart:ui';
import '../graph.dart';
import '../connections/connection_policy.dart';

/// Model-editing capability used by commands and tools. No widget/viewer types.
abstract interface class DiagramEditTarget {
  bool get isInteracting;
  Set<String> get selection;
  Offset nodePosition(String id);
  Size nodeSize(String id);
  Size? requestedNodeSize(String id);
  void moveNode(String id, Offset position, {bool recordHistory = true});
  void resizeNode(String id, Size? size);
  void select(String? id, {bool additive = false});
  void setCollapsed(String id, bool collapsed, {bool center = false});
  void removeNodes(Set<String> ids);
  void transaction(void Function() edit);
  void beginInteraction();
  void endInteraction();
  void cancelInteraction();
  void undo();
  void redo();
}

abstract class DiagramCommand {
  const DiagramCommand();
  void apply(DiagramEditTarget target);
}

class DiagramCommands {
  final DiagramEditTarget target;
  const DiagramCommands(this.target);
  void execute(DiagramCommand command) =>
      target.transaction(() => command.apply(target));
  void undo() => target.undo();
  void redo() => target.redo();
}

class MoveNodeCommand extends DiagramCommand {
  final String id;
  final Offset position;
  const MoveNodeCommand(this.id, this.position);
  @override
  void apply(DiagramEditTarget target) => target.moveNode(id, position);
}

class ResizeNodeCommand extends DiagramCommand {
  final String id;
  final Size? size;
  const ResizeNodeCommand(this.id, this.size);
  @override
  void apply(DiagramEditTarget target) => target.resizeNode(id, size);
}

class SelectNodeCommand extends DiagramCommand {
  final String? id;
  final bool additive;
  const SelectNodeCommand(this.id, {this.additive = false});
  @override
  void apply(DiagramEditTarget target) => target.select(id, additive: additive);
}

class CollapseNodeCommand extends DiagramCommand {
  final String id;
  final bool collapsed;
  const CollapseNodeCommand(this.id, this.collapsed);
  @override
  void apply(DiagramEditTarget target) => target.setCollapsed(id, collapsed);
}

class RemoveNodesCommand extends DiagramCommand {
  final Set<String> ids;
  RemoveNodesCommand(Iterable<String> ids) : ids = Set.unmodifiable(ids);
  @override
  void apply(DiagramEditTarget target) => target.removeNodes(ids);
}

class CompoundDiagramCommand extends DiagramCommand {
  final List<DiagramCommand> commands;
  CompoundDiagramCommand(Iterable<DiagramCommand> commands)
    : commands = List.unmodifiable(commands);
  @override
  void apply(DiagramEditTarget target) {
    for (final command in commands) {
      command.apply(target);
    }
  }
}

/// Optional capability: domain controllers need not permit arbitrary links.
abstract interface class DiagramConnectionTarget implements DiagramEditTarget {
  ConnectionProblem? connectionProblem(DiagramEdge edge, {String? replacingId});
  Set<String> get connectionIds;
  DiagramEdge edgeById(String id);
  void setEdgeWaypoints(String id, List<Offset> points);
  void connect(DiagramEdge edge);
  void reconnect(
    String edgeId, {
    required String source,
    required String target,
    String? sourcePort,
    String? targetPort,
  });
}

class ConnectNodesCommand extends DiagramCommand {
  final DiagramEdge edge;
  const ConnectNodesCommand(this.edge);
  @override
  void apply(DiagramEditTarget target) {
    if (target is! DiagramConnectionTarget) {
      throw StateError('This document does not support arbitrary connections');
    }
    target.connect(edge);
  }
}

class ReconnectEdgeCommand extends DiagramCommand {
  final String id, source, target;
  final String? sourcePort, targetPort;
  const ReconnectEdgeCommand(
    this.id, {
    required this.source,
    required this.target,
    this.sourcePort,
    this.targetPort,
  });
  @override
  void apply(DiagramEditTarget target) {
    if (target is! DiagramConnectionTarget) {
      throw StateError('Target does not support connections');
    }
    target.reconnect(
      id,
      source: source,
      target: this.target,
      sourcePort: sourcePort,
      targetPort: targetPort,
    );
  }
}

class SetEdgeWaypointsCommand extends DiagramCommand {
  final String id;
  final List<Offset> points;
  SetEdgeWaypointsCommand(this.id, Iterable<Offset> points)
    : points = List.unmodifiable(points);
  @override
  void apply(DiagramEditTarget target) {
    if (target is! DiagramConnectionTarget) {
      throw StateError('Target does not support connections');
    }
    target.setEdgeWaypoints(id, points);
  }
}
