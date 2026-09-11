import 'dart:convert';
import 'dart:math' as math;
import 'package:flutter/painting.dart';
import '../common/edge_models.dart';
import '../diagram/relationships/relationships.dart';
import 'genogram_edge_config.dart';
import 'genogram_enums.dart';

/// Family semantics only: partners, union attachments, and grouped children.
/// All coordinate resolution, routing, rounding and labels belong to the core.
class GenogramRelationships<E> extends DiagramRelationships<E> {
  final String? Function(E) fatherProvider, motherProvider;
  final List<String>? Function(E) spousesProvider;
  final MarriageStatus Function(E, E)? marriageStatusProvider;
  final GenogramEdgeConfig config;
  const GenogramRelationships({
    required this.fatherProvider,
    required this.motherProvider,
    required this.spousesProvider,
    this.marriageStatusProvider,
    this.config = const GenogramEdgeConfig(),
  });

  @override
  List<DiagramRelationship> describe(RelationshipContext<E> context) {
    String key(String a, String b) => jsonEncode([a, b]..sort());
    final document = context.document;
    final pairs = <String, (String, String)>{};
    for (final id in context.visibleIds) {
      for (final other
          in spousesProvider(document.itemById(id) as E) ?? <String>[]) {
        if (id == other || !context.visibleIds.contains(other)) continue;
        final ids = [id, other]..sort();
        pairs[key(id, other)] = (ids.first, ids.last);
      }
    }
    final result = <DiagramRelationship>[];
    final incidence = <String, int>{};
    final colors = <String, Color?>{};
    final junctions = <String, RelationshipJunction>{};
    final keys = pairs.keys.toList()..sort();
    for (var i = 0; i < keys.length; i++) {
      final unionKey = keys[i];
      final (a, b) = pairs[unionKey]!;
      final slot = math.max(incidence[a] ?? 0, incidence[b] ?? 0);
      incidence[a] = (incidence[a] ?? 0) + 1;
      incidence[b] = (incidence[b] ?? 0) + 1;
      final color = config.marriageColors.isEmpty
          ? null
          : config.marriageColors[i % config.marriageColors.length];
      colors[unionKey] = color;
      final status =
          marriageStatusProvider?.call(
            document.itemById(a) as E,
            document.itemById(b) as E,
          ) ??
          MarriageStatus.married;
      final appearance = config.getMarriageStyle(status);
      final relationId = 'marriage:$unionKey';
      junctions[unionKey] = RelationshipJunction(
        id: 'union:$unionKey',
        members: [a, b],
        anchor: RouteAttachment(
          relationId,
          distanceFromEnd: config.marriageAnchorDistance,
        ),
      );
      result.add(
        DiagramRelationship(
          id: relationId,
          source: a,
          target: b,
          type: EdgeType.genogramMarriage,
          direct: true,
          drawArrow: false,
          orderOnCrossAxis: true,
          sourceAnchor: NodeAttachment(
            AttachmentSide.crossEnd,
            flowOffset: -config.unionLaneSpacing * slot,
          ),
          targetAnchor: NodeAttachment(
            AttachmentSide.crossStart,
            flowOffset: -config.unionLaneSpacing * slot,
          ),
          style: EdgeStyle(
            color: color,
            strokeWidth: appearance.lineStyle.strokeWidth,
            paintStyle: appearance.lineStyle.paintStyle,
          ),
          decoration: appearance.decorator == null
              ? null
              : (canvas, points, paint) => appearance.decorator!.paint(
                  canvas,
                  points.first,
                  points.last,
                  strokeWidth: paint.strokeWidth,
                ),
          data: {
            'marriageKey': unionKey,
            'spouseIndex': slot,
            'marriageStatus': status,
          },
        ),
      );
    }
    for (final child in document.graph.nodeIds.where(
      context.visibleIds.contains,
    )) {
      final item = document.itemById(child) as E;
      final parents = {fatherProvider(item), motherProvider(item)}
          .whereType<String>()
          .where(
            (id) =>
                context.visibleIds.contains(id) &&
                !context.collapsedIds.contains(id),
          )
          .toList();
      final unionKey = parents.length == 2 ? key(parents[0], parents[1]) : null;
      final junction = junctions[unionKey];
      if (junction != null) {
        result.add(
          DiagramRelationship(
            id: 'pc:$unionKey:$child',
            source: parents.first,
            target: child,
            type: EdgeType.genogramParentChild,
            sourceJunction: junction,
            bundleId: junction.id,
            targetAnchor: const NodeAttachment(AttachmentSide.flowStart),
            style: EdgeStyle(
              color: colors[unionKey],
              strokeWidth: config.childStrokeWidth,
              paintStyle: PaintingStyle.stroke,
            ),
            data: {
              'marriageKey': unionKey,
              'parents': parents,
              'isSingleParent': false,
            },
          ),
        );
      } else {
        for (final parent in parents) {
          result.add(
            DiagramRelationship(
              id: 'pc:$parent:$child',
              source: parent,
              target: child,
              type: EdgeType.genogramParentChild,
              bundleId: 'parent:$parent',
              sourceAnchor: const NodeAttachment(AttachmentSide.flowEnd),
              targetAnchor: const NodeAttachment(AttachmentSide.flowStart),
              style: EdgeStyle(
                color: config.childSingleParentColor,
                strokeWidth: config.childSingleParentStrokeWidth,
                paintStyle: PaintingStyle.stroke,
              ),
              data: {'isSingleParent': true},
            ),
          );
        }
      }
    }
    return result;
  }
}
