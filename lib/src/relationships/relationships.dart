import 'dart:ui';
import '../edges/edge_models.dart';
import '../model/diagram_document.dart';
import '../model/graph.dart';

enum AttachmentSide { flowStart, flowEnd, crossStart, crossEnd }

sealed class RelationshipAnchor {
  const RelationshipAnchor();
}

class NodeAttachment extends RelationshipAnchor {
  final AttachmentSide side;
  final double fraction, flowOffset;
  const NodeAttachment(this.side, {this.fraction = 0.5, this.flowOffset = 0});
}

class PortAttachment extends RelationshipAnchor {
  final String portId;
  const PortAttachment(this.portId);
}

/// A connection to an expanded container boundary. The semantic endpoint
/// remains a document node; the presentation adapter selects its group port.
class GroupAttachment extends RelationshipAnchor {
  final String groupId;
  final Offset alignment;
  const GroupAttachment(this.groupId, {this.alignment = const Offset(1, .5)});
}

class RouteAttachment extends RelationshipAnchor {
  final String relationshipId;
  final double distanceFromEnd;
  const RouteAttachment(this.relationshipId, {this.distanceFromEnd = 16});
}

class RelationshipJunction {
  final String id;
  final List<String> members;
  final RouteAttachment anchor;
  RelationshipJunction({
    required this.id,
    required Iterable<String> members,
    required this.anchor,
  }) : members = List.unmodifiable(members);
}

/// Domain meaning and attachment intent, without measured coordinates, canvas,
/// widget state or a chosen routing algorithm.
class DiagramRelationship {
  final String id, source, target;
  final EdgeType type;
  final RelationshipAnchor? sourceAnchor, targetAnchor;
  final RelationshipJunction? sourceJunction;
  final String? bundleId;
  final bool direct, feedback, orderOnCrossAxis;
  final EdgeStyle style;
  final EdgeDecoration? decoration;
  final Object? data;
  final List<Offset> waypoints;
  const DiagramRelationship({
    required this.id,
    required this.source,
    required this.target,
    this.type = EdgeType.connection,
    this.sourceAnchor,
    this.targetAnchor,
    this.sourceJunction,
    this.bundleId,
    this.direct = false,
    this.feedback = false,
    this.orderOnCrossAxis = false,
    this.style = const EdgeStyle(),
    this.decoration,
    this.data,
    this.waypoints = const [],
  });
}

class RelationshipContext<E> {
  final DiagramDocument<E> document;
  final Set<String> visibleIds, collapsedIds, feedbackEdges;
  RelationshipContext({
    required this.document,
    required Set<String> visibleIds,
    Set<String> collapsedIds = const {},
    Set<String> feedbackEdges = const {},
  }) : visibleIds = Set.unmodifiable(visibleIds),
       collapsedIds = Set.unmodifiable(collapsedIds),
       feedbackEdges = Set.unmodifiable(feedbackEdges);
}

abstract class DiagramRelationships<E> {
  const DiagramRelationships();
  List<DiagramRelationship> describe(RelationshipContext<E> context);
}

DiagramRelationship _plain<E>(
  DiagramEdge edge,
  EdgeType type,
  RelationshipContext<E> context,
) => DiagramRelationship(
  id: edge.id,
  source: edge.source,
  target: edge.target,
  type: type,
  sourceAnchor: switch (edge.sourcePort) {
    null => null,
    final port => PortAttachment(port),
  },
  targetAnchor: switch (edge.targetPort) {
    null => null,
    final port => PortAttachment(port),
  },
  feedback: context.feedbackEdges.contains(edge.id),
  data: edge.data,
  waypoints: edge.waypoints,
);

class GraphRelationships<E> extends DiagramRelationships<E> {
  const GraphRelationships();
  @override
  List<DiagramRelationship> describe(RelationshipContext<E> context) => [
    for (final edge in context.document.graph.edges)
      if (context.visibleIds.contains(edge.source) &&
          context.visibleIds.contains(edge.target) &&
          !context.collapsedIds.contains(edge.source))
        _plain(edge, EdgeType.connection, context),
  ];
}

class TreeRelationships<E> extends DiagramRelationships<E> {
  /// Shared branches preserve a single parent stem. Independent links use the
  /// router's automatic attachment policy, including distributed ports.
  final bool bundleChildren;
  const TreeRelationships({this.bundleChildren = true});
  @override
  List<DiagramRelationship> describe(RelationshipContext<E> context) {
    final branches = context.document.graph.forest;
    return [
      for (final edge in context.document.graph.edges)
        if (context.visibleIds.contains(edge.source) &&
            context.visibleIds.contains(edge.target))
          if (branches.edgeById(edge.id) == null)
            _plain(edge, EdgeType.connection, context)
          else if (!bundleChildren ||
              edge.waypoints.isNotEmpty ||
              context.feedbackEdges.contains(edge.id))
            _plain(edge, EdgeType.parentChild, context)
          else
            DiagramRelationship(
              id: edge.id,
              source: edge.source,
              target: edge.target,
              type: EdgeType.parentChild,
              bundleId: 'parent:${edge.source}',
              sourceAnchor: const NodeAttachment(AttachmentSide.flowEnd),
              targetAnchor: const NodeAttachment(AttachmentSide.flowStart),
              data: edge.data,
            ),
    ];
  }
}
