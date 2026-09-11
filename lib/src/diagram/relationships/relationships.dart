import 'dart:ui';
import '../../common/edge_models.dart';
import '../model/diagram_document.dart';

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
  final bool direct, feedback, drawArrow, orderOnCrossAxis;
  final EdgeStyle style;
  final EdgeDecoration? decoration;
  final Map<String, Object?> data;
  final List<Offset> waypoints;
  const DiagramRelationship({
    required this.id,
    required this.source,
    required this.target,
    this.type = EdgeType.diagram,
    this.sourceAnchor,
    this.targetAnchor,
    this.sourceJunction,
    this.bundleId,
    this.direct = false,
    this.feedback = false,
    this.drawArrow = true,
    this.orderOnCrossAxis = false,
    this.style = const EdgeStyle(),
    this.decoration,
    this.data = const {},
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

class GraphRelationships<E> extends DiagramRelationships<E> {
  const GraphRelationships();
  @override
  List<DiagramRelationship> describe(RelationshipContext<E> context) => [
    for (final edge in context.document.graph.edges)
      if (context.visibleIds.contains(edge.source) &&
          context.visibleIds.contains(edge.target) &&
          !context.collapsedIds.contains(edge.source))
        DiagramRelationship(
          id: edge.id,
          source: edge.source,
          target: edge.target,
          sourceAnchor: edge.sourcePort == null
              ? null
              : PortAttachment(edge.sourcePort!),
          targetAnchor: edge.targetPort == null
              ? null
              : PortAttachment(edge.targetPort!),
          feedback: context.feedbackEdges.contains(edge.id),
          data: {'edge': edge},
          waypoints: edge.waypoints,
        ),
  ];
}

class TreeRelationships<E> extends DiagramRelationships<E> {
  /// Shared branches preserve a single parent stem. Independent links use the
  /// router's automatic attachment policy, including distributed ports.
  final bool bundleChildren;
  const TreeRelationships({this.bundleChildren = true});
  @override
  List<DiagramRelationship> describe(RelationshipContext<E> context) => [
    for (final edge in GraphRelationships<E>().describe(context))
      DiagramRelationship(
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: EdgeType.parentChild,
        bundleId:
            bundleChildren &&
                edge.waypoints.isEmpty &&
                !edge.feedback &&
                edge.source != edge.target
            ? 'parent:${edge.source}'
            : null,
        feedback: edge.feedback,
        data: edge.data,
        waypoints: edge.waypoints,
        sourceAnchor:
            bundleChildren &&
                edge.waypoints.isEmpty &&
                !edge.feedback &&
                edge.source != edge.target
            ? const NodeAttachment(AttachmentSide.flowEnd)
            : edge.sourceAnchor,
        targetAnchor:
            bundleChildren &&
                edge.waypoints.isEmpty &&
                !edge.feedback &&
                edge.source != edge.target
            ? const NodeAttachment(AttachmentSide.flowStart)
            : edge.targetAnchor,
      ),
  ];
}
