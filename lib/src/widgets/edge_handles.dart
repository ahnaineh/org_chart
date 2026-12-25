import 'package:flutter/material.dart';
import '../editing/diagram_tools.dart';
import '../edges/edge_models.dart';
import '../model/graph.dart';
import '../model/node.dart';
import '../scene/scene_coordinates.dart';
import 'diagram_pointers.dart';

/// Handles for connecting ports, and for the ends and waypoints of one edge.
class EdgeHandles<E> extends StatelessWidget {
  final SceneCoordinates coordinates;
  final DiagramPointers pointers;
  final bool longPressToDrag;

  /// The nodes whose ports are shown.
  final Iterable<Node<E>> nodes;
  final List<DiagramPort> Function(E)? portsOf;

  /// The edge being edited, as drawn and as authored.
  final EdgeInfo<E>? edge;
  final DiagramEdge? connection;

  const EdgeHandles({
    super.key,
    required this.coordinates,
    required this.pointers,
    required this.longPressToDrag,
    required this.nodes,
    required this.portsOf,
    this.edge,
    this.connection,
  });

  @override
  Widget build(BuildContext context) => Stack(
    clipBehavior: Clip.none,
    children: [
      if (portsOf case final portsOf?)
        for (final node in nodes)
          for (final port in portsOf(node.data))
            _handle(
              node.renderPosition + port.position(node.size),
              node.id,
              DiagramPointerTarget.port,
              'Connect from ${node.id} port ${port.id}',
              portId: port.id,
            ),
      if (edge case final edge? when edge.points.isNotEmpty) ..._ends(edge),
      if ((edge, connection) case (
        final edge?,
        final connection?,
      ) when edge.points.length > 1)
        ..._waypoints(edge, connection.waypoints),
    ],
  );

  List<Widget> _ends(EdgeInfo<E> edge) => [
    _handle(
      edge.points.first,
      edge.source.id,
      DiagramPointerTarget.edgeSourceHandle,
      'Reconnect source of ${edge.id}',
      edgeId: edge.id,
    ),
    _handle(
      edge.points.last,
      edge.source.id,
      DiagramPointerTarget.edgeTargetHandle,
      'Reconnect target of ${edge.id}',
      edgeId: edge.id,
    ),
  ];

  List<Widget> _waypoints(EdgeInfo<E> edge, List<Offset> waypoints) {
    final middle = (edge.points.length - 1) ~/ 2;
    return [
      if (waypoints.isEmpty)
        _handle(
          (edge.points[middle] + edge.points[middle + 1]) / 2,
          edge.source.id,
          DiagramPointerTarget.waypoint,
          'Add waypoint to ${edge.id}',
          edgeId: edge.id,
          waypointIndex: 0,
        ),
      for (final (index, point) in waypoints.indexed)
        _handle(
          point,
          edge.source.id,
          DiagramPointerTarget.waypoint,
          'Move waypoint $index of ${edge.id}',
          edgeId: edge.id,
          waypointIndex: index,
        ),
    ];
  }

  Widget _handle(
    Offset position,
    String nodeId,
    DiagramPointerTarget target,
    String label, {
    String? portId,
    String? edgeId,
    int? waypointIndex,
  }) => Positioned.fromRect(
    // Keeps a gesture in progress when other handles come and go.
    key: ValueKey((nodeId, target, portId, edgeId, waypointIndex)),
    rect: Rect.fromCircle(center: coordinates.toCanvas(position), radius: 10),
    child: Semantics(
      label: label,
      child: MouseRegion(
        cursor: SystemMouseCursors.grab,
        child: ToolRegion(
          pointers: pointers,
          nodeId: nodeId,
          target: target,
          portId: portId,
          edgeId: edgeId,
          waypointIndex: waypointIndex,
          longPressToDrag: longPressToDrag,
          child: const Center(child: _HandleDot()),
        ),
      ),
    ),
  );
}

class _HandleDot extends StatelessWidget {
  const _HandleDot();

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return SizedBox.square(
      dimension: 10,
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: colors.surface,
          shape: BoxShape.circle,
          border: Border.all(color: colors.primary, width: 2),
        ),
      ),
    );
  }
}
