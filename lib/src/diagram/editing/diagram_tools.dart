import 'dart:math' as math;
import 'dart:ui';
import 'diagram_commands.dart';
import '../graph.dart';
import '../connections/connection_policy.dart';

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

class DiagramToolContext {
  final DiagramCommands commands;
  final void Function(String)? onDrop;
  final String? Function(Offset)? hitTestNode;
  final Rect Function(String)? nodeBounds;
  final Iterable<String> Function()? nodeIds;
  final (String, String)? Function(Offset)? hitTestPort;
  final Offset? Function(String, String)? portPosition;
  final void Function(ConnectionProblem)? onConnectionRejected;
  const DiagramToolContext({
    required this.commands,
    this.onDrop,
    this.hitTestNode,
    this.nodeBounds,
    this.nodeIds,
    this.hitTestPort,
    this.portPosition,
    this.onConnectionRejected,
  });
  DiagramEditTarget get target => commands.target;

  /// Use the same port hit region for preview and release.
  Offset connectionPreviewPosition(Offset pointer) {
    final port = hitTestPort?.call(pointer);
    return port == null
        ? pointer
        : portPosition?.call(port.$1, port.$2) ?? pointer;
  }

  /// A tool manager already owns the rollback boundary. Avoid copying the
  /// entire document on every pointer update inside that gesture.
  void apply(DiagramCommand command) {
    if (!target.isInteracting) throw StateError('No tool transaction');
    command.apply(target);
  }
}

/// Ordered tool policies replace interaction behavior without subclassing a
/// widget. The manager owns transaction boundaries, rollback and dispatch.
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
  void start(DiagramToolContext context, DiagramPointerEvent event) => context
      .commands
      .execute(SelectNodeCommand(event.nodeId, additive: event.shiftPressed));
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
    final ids = context.target.selection.contains(event.nodeId)
        ? context.target.selection
        : {event.nodeId};
    final delta = event.delta;
    for (final id in ids) {
      context.apply(
        MoveNodeCommand(id, context.target.nodePosition(id) + delta),
      );
    }
  }

  @override
  void end(DiagramToolContext context, DiagramPointerEvent event) {
    if (gridSize > 0) {
      final p = context.target.nodePosition(event.nodeId);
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
    context.onDrop?.call(event.nodeId);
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
    final size =
        context.target.requestedNodeSize(event.nodeId) ??
        context.target.nodeSize(event.nodeId);
    context.apply(
      ResizeNodeCommand(
        event.nodeId,
        Size(
          math.max(minimumSize.width, size.width + event.delta.dx),
          math.max(minimumSize.height, size.height + event.delta.dy),
        ),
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
      context.target is DiagramConnectionTarget &&
      context.hitTestNode != null;
  @override
  void end(DiagramToolContext context, DiagramPointerEvent event) {
    final port = context.hitTestPort?.call(event.position);
    final targetId = port?.$1 ?? context.hitTestNode!(event.position);
    if (targetId == null || (!allowSelfLoops && targetId == event.nodeId)) {
      return;
    }
    final target = context.target as DiagramConnectionTarget;
    var index = 0;
    final ids = target.connectionIds;
    while (ids.contains('connection:$index')) {
      index++;
    }
    final edge = DiagramEdge(
      id: 'connection:$index',
      source: event.nodeId,
      target: targetId,
      sourcePort: event.portId,
      targetPort: port?.$2,
    );
    final problem = target.connectionProblem(edge);
    if (problem != null) {
      context.onConnectionRejected?.call(problem);
      return;
    }
    context.apply(ConnectNodesCommand(edge));
  }

  @override
  List<List<Offset>> preview(
    DiagramToolContext context,
    DiagramPointerEvent event,
  ) => [
    [
      (event.portId == null
              ? null
              : context.portPosition?.call(event.nodeId, event.portId!)) ??
          context.nodeBounds?.call(event.nodeId).center ??
          context.target.nodePosition(event.nodeId),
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
      context.target is DiagramConnectionTarget;
  @override
  void end(DiagramToolContext context, DiagramPointerEvent event) {
    final port = context.hitTestPort?.call(event.position);
    final node = port?.$1 ?? context.hitTestNode?.call(event.position);
    if (node == null) return;
    final edge = (context.target as DiagramConnectionTarget).edgeById(
      event.edgeId!,
    );
    final source = event.target == DiagramPointerTarget.edgeSourceHandle;
    final candidate = DiagramEdge(
      id: edge.id,
      source: source ? node : edge.source,
      target: source ? edge.target : node,
      sourcePort: source ? port?.$2 : edge.sourcePort,
      targetPort: source ? edge.targetPort : port?.$2,
    );
    final problem = (context.target as DiagramConnectionTarget)
        .connectionProblem(candidate, replacingId: edge.id);
    if (problem != null) {
      context.onConnectionRejected?.call(problem);
      return;
    }
    context.apply(
      ReconnectEdgeCommand(
        edge.id,
        source: candidate.source,
        target: candidate.target,
        sourcePort: candidate.sourcePort,
        targetPort: candidate.targetPort,
      ),
    );
  }

  @override
  List<List<Offset>> preview(
    DiagramToolContext context,
    DiagramPointerEvent event,
  ) {
    final edge = (context.target as DiagramConnectionTarget).edgeById(
      event.edgeId!,
    );
    final fixed = event.target == DiagramPointerTarget.edgeSourceHandle
        ? edge.target
        : edge.source;
    final fixedPort = event.target == DiagramPointerTarget.edgeSourceHandle
        ? edge.targetPort
        : edge.sourcePort;
    return [
      [
        (fixedPort == null
                ? null
                : context.portPosition?.call(fixed, fixedPort)) ??
            context.nodeBounds?.call(fixed).center ??
            context.target.nodePosition(fixed),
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
      context.target is DiagramConnectionTarget;
  @override
  void update(DiagramToolContext context, DiagramPointerEvent event) {
    final edge = (context.target as DiagramConnectionTarget).edgeById(
      event.edgeId!,
    );
    final points = [...edge.waypoints], index = event.waypointIndex!;
    if (index < 0 || index > points.length) {
      throw ArgumentError('Invalid waypoint index');
    }
    if (index == points.length) {
      points.add(event.position);
    } else {
      points[index] = event.position;
    }
    context.apply(SetEdgeWaypointsCommand(edge.id, points));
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
        context.target.beginInteraction();
        _active = tool;
        _nodeId = event.nodeId;
        _target = event.target;
        tool.start(context, event);
      } else if (event.phase == DiagramPointerPhase.update) {
        _active!.update(context, event);
      } else if (event.phase == DiagramPointerPhase.end) {
        _active!.end(context, event);
        context.target.endInteraction();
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
        context.target.cancelInteraction();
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
