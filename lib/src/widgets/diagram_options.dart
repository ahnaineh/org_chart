import 'package:custom_interactive_viewer/custom_interactive_viewer.dart';
import 'package:flutter/widgets.dart';
import '../editing/connection_policy.dart';
import '../editing/diagram_tools.dart';

/// What people can do to a diagram.
@immutable
class DiagramInteraction {
  final bool dragNodes;

  /// Shows a resize handle on selected nodes.
  final bool resizeNodes;

  /// Shows the ports of every node, from which connections can be dragged.
  final bool showPorts;

  /// On touch screens, start dragging after a long press, so that an ordinary
  /// drag pans even when it begins on a node.
  final bool longPressToDrag;

  /// Dragging the background selects nodes instead of panning. Panning stays
  /// available while the space bar is held.
  final bool marqueeSelection;

  /// The edge that shows handles for its ends and waypoints.
  final String? editableEdgeId;

  /// The first tool that accepts a gesture handles it.
  final List<DiagramTool> tools;

  /// Added to the built-in shortcuts, or in place of them.
  final Map<ShortcutActivator, Intent> shortcuts;
  final Map<Type, Action<Intent>> actions;
  final void Function(ConnectionProblem problem)? onConnectionRejected;

  const DiagramInteraction({
    this.dragNodes = true,
    this.resizeNodes = false,
    this.showPorts = false,
    this.longPressToDrag = false,
    this.marqueeSelection = false,
    this.editableEdgeId,
    this.tools = const [
      ResizeNodeTool(),
      ReconnectEdgeTool(),
      EdgeWaypointTool(),
      ConnectNodesTool(),
      MoveNodeTool(),
      SelectNodeTool(),
    ],
    this.shortcuts = const {},
    this.actions = const {},
    this.onConnectionRejected,
  });

  /// Nodes can be looked at, but not selected or moved.
  const DiagramInteraction.none() : this(dragNodes: false, tools: const []);
}

/// How a diagram is panned and zoomed.
@immutable
class DiagramCamera {
  /// Moves the camera from code. The diagram makes its own when this is null.
  final ViewerController? controller;

  /// How far people can zoom and pan. By default, part of the area of the
  /// diagram stays on screen; [ViewerBounds.none] removes that limit.
  final ViewerLimits limits;
  final ViewerGestures gestures;

  /// The arrow keys move the camera while no node is selected.
  final ViewerKeyboard keyboard;

  const DiagramCamera({
    this.controller,
    this.limits = const ViewerLimits(bounds: ViewerBounds.keepVisible()),
    this.gestures = const ViewerGestures(),
    this.keyboard = const ViewerKeyboard(),
  });
}

/// How a diagram moves to a new layout. The platform's setting to reduce
/// motion turns all of this off.
@immutable
class DiagramAnimation {
  /// How long nodes take to reach their new position, appear or disappear.
  final Duration duration;
  final Curve curve;

  /// How long edges take to change from one route to another. By default they
  /// change at once.
  final Duration routeDuration;

  const DiagramAnimation({
    this.duration = const Duration(milliseconds: 300),
    this.curve = Curves.easeInOutCubic,
    this.routeDuration = Duration.zero,
  });

  const DiagramAnimation.none() : this(duration: Duration.zero);
}

/// Builds only the nodes, edges and labels near the visible part of a diagram.
/// Selected, focused and dragged nodes always stay mounted.
@immutable
class Virtualization {
  /// Distance around the visible area that is built in advance.
  final double cacheExtent;

  /// A fixed visible area in document coordinates, instead of what the camera
  /// shows.
  final Rect? viewport;

  const Virtualization({this.cacheExtent = 200, this.viewport})
    : assert(cacheExtent >= 0 && cacheExtent < double.infinity);

  @override
  bool operator ==(Object other) =>
      other is Virtualization &&
      other.cacheExtent == cacheExtent &&
      other.viewport == viewport;

  @override
  int get hashCode => Object.hash(cacheExtent, viewport);
}
