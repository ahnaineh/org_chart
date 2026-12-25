import 'dart:math' as math;
import 'dart:ui';
import '../controller/diagram_controller.dart';
import '../controller/graph_controller.dart';
import '../model/graph.dart';
import 'connection_policy.dart';

enum DiagramPointerPhase { tap, start, update, end, cancel }

enum DiagramPointerTarget {
  node,
  resizeHandle,
  port,
  edgeSourceHandle,
  edgeTargetHandle,
  waypoint,
}

/// Coordinates and deltas are already transformed into diagram coordinates.
class DiagramPointerEvent {
  final String nodeId;
  final DiagramPointerPhase phase;
  final DiagramPointerTarget target;
  final Offset delta;
  final Offset position;
  final bool altPressed, shiftPressed;
  final String? portId, edgeId;
  final int? waypointIndex;
  const DiagramPointerEvent({
    required this.nodeId,
    required this.phase,
    this.target = DiagramPointerTarget.node,
    this.delta = Offset.zero,
    this.position = Offset.zero,
    this.altPressed = false,
    this.shiftPressed = false,
    this.portId,
    this.edgeId,
    this.waypointIndex,
  });
}

/// What tools can see and change.
class DiagramToolContext {
  final GraphController<Object?> controller;

  /// Called with a node that was dropped after a drag.
  final void Function(String)? onDrop;
  final String? Function(Offset)? hitTestNode;
  final (String, String)? Function(Offset)? hitTestPort;
  final Offset? Function(String, String)? portPosition;
  final void Function(ConnectionProblem)? onConnectionRejected;
  const DiagramToolContext({
    required this.controller,
    this.onDrop,
    this.hitTestNode,
    this.hitTestPort,
    this.portPosition,
    this.onConnectionRejected,
  });

  /// The controller when it allows connections to be edited.
  DiagramController<Object?>? get connections => switch (controller) {
    final DiagramController<Object?> value => value,
    _ => null,
  };
  Offset nodePosition(String id) => controller.nodeById(id)!.position;
  Rect nodeBounds(String id) => controller.nodeById(id)!.renderBounds;

  /// Where a connection attached to this port, or to the node itself, begins.
  Offset attachment(String nodeId, String? portId) =>
      (portId == null ? null : portPosition?.call(nodeId, portId)) ??
      nodeBounds(nodeId).center;

  /// Use the same port hit region for preview and release.
  Offset connectionPreviewPosition(Offset pointer) {
    final port = hitTestPort?.call(pointer);
    return port == null
        ? pointer
        : portPosition?.call(port.$1, port.$2) ?? pointer;
  }
}

/// One way of interacting with a diagram. The first tool of a diagram's list
/// that accepts a gesture receives all of it. Changes it makes to the
/// controller become one undo step, and are reverted when it is cancelled.
abstract class DiagramTool {
  const DiagramTool();
  bool canStart(DiagramToolContext context, DiagramPointerEvent event);
  void start(DiagramToolContext context, DiagramPointerEvent event) {}
  void update(DiagramToolContext context, DiagramPointerEvent event) {}
  void end(DiagramToolContext context, DiagramPointerEvent event) {}
  void cancel(DiagramToolContext context) {}
  List<List<Offset>> preview(
    DiagramToolContext context,
    DiagramPointerEvent event,
  ) => const [];
}

class SelectNodeTool extends DiagramTool {
  const SelectNodeTool();
  @override
  bool canStart(DiagramToolContext context, DiagramPointerEvent event) =>
      event.phase == DiagramPointerPhase.tap;
  @override
  void start(DiagramToolContext context, DiagramPointerEvent event) =>
      event.shiftPressed
      ? context.controller.toggleSelected(event.nodeId)
      : context.controller.select([event.nodeId]);
}

class MoveNodeTool extends DiagramTool {
  final double gridSize;
  const MoveNodeTool({this.gridSize = 0});
  @override
  bool canStart(DiagramToolContext context, DiagramPointerEvent event) =>
      event.phase == DiagramPointerPhase.start &&
      event.target == DiagramPointerTarget.node;
  @override
  void update(DiagramToolContext context, DiagramPointerEvent event) {
    if (!gridSize.isFinite || gridSize < 0) {
      throw ArgumentError.value(gridSize, 'gridSize');
    }
    for (final id in _moved(context, event.nodeId)) {
      context.controller.moveNode(id, context.nodePosition(id) + event.delta);
    }
  }

  @override
  void end(DiagramToolContext context, DiagramPointerEvent event) {
    if (gridSize > 0) {
      final p = context.nodePosition(event.nodeId);
      final delta = Offset(
        (p.dx / gridSize).round() * gridSize - p.dx,
        (p.dy / gridSize).round() * gridSize - p.dy,
      );
      update(
        context,
        DiagramPointerEvent(
          nodeId: event.nodeId,
          phase: DiagramPointerPhase.update,
          delta: delta,
        ),
      );
    }
    _changeLane(context, event.nodeId);
    context.onDrop?.call(event.nodeId);
  }

  /// Nodes belong to the lane that they are dropped in.
  void _changeLane(DiagramToolContext context, String dragged) {
    final controller = context.connections;
    if (controller == null) return;
    final center = context.nodeBounds(dragged).center;
    final bounds = controller.groupBounds;
    final moved = _moved(
      context,
      dragged,
    ).where(controller.graph.nodeIds.contains).toSet();
    for (final lane in controller.graph.groups) {
      if (lane.isLane &&
          bounds[lane.id]?.contains(center) == true &&
          !lane.members.containsAll(moved)) {
        controller.moveToGroup(moved, lane.id);
        return;
      }
    }
  }

  static Iterable<String> _moved(DiagramToolContext context, String dragged) {
    final selection = context.controller.selection;
    return selection.contains(dragged) ? selection.toList() : [dragged];
  }
}

class ResizeNodeTool extends DiagramTool {
  final Size minimumSize;
  const ResizeNodeTool({this.minimumSize = const Size(48, 48)});
  @override
  bool canStart(DiagramToolContext context, DiagramPointerEvent event) =>
      event.phase == DiagramPointerPhase.start &&
      event.target == DiagramPointerTarget.resizeHandle;
  @override
  void update(DiagramToolContext context, DiagramPointerEvent event) {
    if (!minimumSize.width.isFinite ||
        !minimumSize.height.isFinite ||
        minimumSize.width <= 0 ||
        minimumSize.height <= 0) {
      throw ArgumentError.value(minimumSize, 'minimumSize');
    }
    final node = context.controller.nodeById(event.nodeId)!;
    final size = node.requestedSize ?? node.size;
    context.controller.resizeNode(
      node.id,
      Size(
        math.max(minimumSize.width, size.width + event.delta.dx),
        math.max(minimumSize.height, size.height + event.delta.dy),
      ),
    );
  }
}

/// Alt-drag between nodes to add a directed connection. Install before MoveNodeTool.
class ConnectNodesTool extends DiagramTool {
  final bool allowSelfLoops, requireAlt;
  const ConnectNodesTool({this.allowSelfLoops = false, this.requireAlt = true});
  @override
  bool canStart(DiagramToolContext context, DiagramPointerEvent event) =>
      event.phase == DiagramPointerPhase.start &&
      (event.target == DiagramPointerTarget.node ||
          event.target == DiagramPointerTarget.port) &&
      (!requireAlt ||
          event.altPressed ||
          event.target == DiagramPointerTarget.port) &&
      context.connections != null &&
      context.hitTestNode != null;
  @override
  void end(DiagramToolContext context, DiagramPointerEvent event) {
    final port = context.hitTestPort?.call(event.position);
    final targetId = port?.$1 ?? context.hitTestNode!(event.position);
    if (targetId == null || (!allowSelfLoops && targetId == event.nodeId)) {
      return;
    }
    final controller = context.connections!;
    var index = 0;
    while (controller.graph.edgeById('connection:$index') != null) {
      index++;
    }
    final edge = DiagramEdge(
      id: 'connection:$index',
      source: event.nodeId,
      target: targetId,
      sourcePort: event.portId,
      targetPort: port?.$2,
    );
    final problem = controller.connectionProblem(edge);
    if (problem != null) {
      context.onConnectionRejected?.call(problem);
      return;
    }
    controller.connect(edge);
  }

  @override
  List<List<Offset>> preview(
    DiagramToolContext context,
    DiagramPointerEvent event,
  ) => [
    [
      context.attachment(event.nodeId, event.portId),
      context.connectionPreviewPosition(event.position),
    ],
  ];
}

class ReconnectEdgeTool extends DiagramTool {
  const ReconnectEdgeTool();
  @override
  bool canStart(DiagramToolContext context, DiagramPointerEvent event) =>
      event.phase == DiagramPointerPhase.start &&
      event.edgeId != null &&
      (event.target == DiagramPointerTarget.edgeSourceHandle ||
          event.target == DiagramPointerTarget.edgeTargetHandle) &&
      context.connections != null;
  @override
  void end(DiagramToolContext context, DiagramPointerEvent event) {
    final port = context.hitTestPort?.call(event.position);
    final node = port?.$1 ?? context.hitTestNode?.call(event.position);
    if (node == null) return;
    final edge = context.connections!.graph.edgeById(event.edgeId!)!;
    final source = event.target == DiagramPointerTarget.edgeSourceHandle;
    final candidate = edge.between(
      source ? node : edge.source,
      source ? edge.target : node,
      sourcePort: source ? port?.$2 : edge.sourcePort,
      targetPort: source ? edge.targetPort : port?.$2,
    );
    final problem = context.connections!.connectionProblem(
      candidate,
      replacing: edge.id,
    );
    if (problem != null) {
      context.onConnectionRejected?.call(problem);
      return;
    }
    context.connections!.reconnect(
      edge.id,
      source: candidate.source,
      target: candidate.target,
      sourcePort: candidate.sourcePort,
      targetPort: candidate.targetPort,
    );
  }

  @override
  List<List<Offset>> preview(
    DiagramToolContext context,
    DiagramPointerEvent event,
  ) {
    final edge = context.connections!.graph.edgeById(event.edgeId!)!;
    final fixed = event.target == DiagramPointerTarget.edgeSourceHandle
        ? edge.target
        : edge.source;
    final fixedPort = event.target == DiagramPointerTarget.edgeSourceHandle
        ? edge.targetPort
        : edge.sourcePort;
    return [
      [
        context.attachment(fixed, fixedPort),
        context.connectionPreviewPosition(event.position),
      ],
    ];
  }
}

class EdgeWaypointTool extends DiagramTool {
  const EdgeWaypointTool();
  // A short drag can cross the gesture threshold on its final move, yielding
  // start/end without an intermediate update. Commit the release coordinate.
  @override
  void end(DiagramToolContext context, DiagramPointerEvent event) =>
      update(context, event);
  @override
  bool canStart(DiagramToolContext context, DiagramPointerEvent event) =>
      event.phase == DiagramPointerPhase.start &&
      event.target == DiagramPointerTarget.waypoint &&
      event.edgeId != null &&
      event.waypointIndex != null &&
      context.connections != null;
  @override
  void update(DiagramToolContext context, DiagramPointerEvent event) {
    final edge = context.connections!.graph.edgeById(event.edgeId!)!;
    final points = [...edge.waypoints], index = event.waypointIndex!;
    if (index < 0 || index > points.length) {
      throw ArgumentError('Invalid waypoint index');
    }
    if (index == points.length) {
      points.add(event.position);
    } else {
      points[index] = event.position;
    }
    context.connections!.setEdgeWaypoints(edge.id, points);
  }
}

class DiagramToolManager {
  final List<DiagramTool> tools;
  final DiagramToolContext context;
  final void Function()? onChanged;
  DiagramTool? _active;
  String? _nodeId;
  DiagramPointerTarget? _target;
  DiagramPointerEvent? _lastEvent;
  List<List<Offset>> get previewPaths => _active == null || _lastEvent == null
      ? const []
      : _active!.preview(context, _lastEvent!);
  bool _disposed = false;
  DiagramToolManager({
    required Iterable<DiagramTool> tools,
    required this.context,
    this.onChanged,
  }) : tools = List.unmodifiable(tools);
  bool get isActive => _active != null;
  String? get activeNodeId => _nodeId;

  void dispatch(DiagramPointerEvent event) {
    if (_disposed) throw StateError('Tool manager is disposed');
    if (event.phase == DiagramPointerPhase.cancel) {
      cancel();
      return;
    }
    if (isActive && (event.nodeId != _nodeId || event.target != _target)) {
      return;
    }
    _lastEvent = event;
    try {
      if (!isActive) {
        if (event.phase != DiagramPointerPhase.tap &&
            event.phase != DiagramPointerPhase.start) {
          return;
        }
        final candidates = tools.where((tool) => tool.canStart(context, event));
        if (candidates.isEmpty) return;
        final tool = candidates.first;
        if (event.phase == DiagramPointerPhase.tap) {
          tool.start(context, event);
          return;
        }
        context.controller.beginInteraction();
        _active = tool;
        _nodeId = event.nodeId;
        _target = event.target;
        tool.start(context, event);
      } else if (event.phase == DiagramPointerPhase.update) {
        _active!.update(context, event);
      } else if (event.phase == DiagramPointerPhase.end) {
        _active!.end(context, event);
        context.controller.endInteraction();
        _clear();
      }
    } catch (_) {
      cancel();
      rethrow;
    }
    onChanged?.call();
  }

  void _clear() {
    _active = null;
    _nodeId = null;
    _target = null;
    _lastEvent = null;
  }

  void cancel() {
    if (!isActive) return;
    final tool = _active!;
    try {
      tool.cancel(context);
    } finally {
      try {
        context.controller.cancelInteraction();
      } finally {
        _clear();
        if (!_disposed) onChanged?.call();
      }
    }
  }

  void dispose() {
    _disposed = true;
    cancel();
  }
}
