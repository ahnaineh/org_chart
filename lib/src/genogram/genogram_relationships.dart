import 'dart:convert';
import 'dart:math' as math;
import 'package:flutter/painting.dart';
import '../edges/edge_models.dart';
import '../relationships/relationships.dart';
import 'genogram_style.dart';

/// Draws marriages between spouses, and children from their parents' marriage
/// or from a lone parent.
class GenogramRelationships<E> extends DiagramRelationships<E> {
  final String? Function(E) fatherOf, motherOf;
  final List<String>? Function(E) spousesOf;
  final MarriageStatus Function(E person, E spouse)? marriageStatusOf;
  final GenogramStyle style;
  const GenogramRelationships({
    required this.fatherOf,
    required this.motherOf,
    required this.spousesOf,
    this.marriageStatusOf,
    this.style = const GenogramStyle(),
  });

  static String _marriageId(String a, String b) => jsonEncode([a, b]..sort());

  @override
  List<DiagramRelationship> describe(RelationshipContext<E> context) {
    final document = context.document, visible = context.visibleIds;
    E person(String id) => document.itemById(id) as E;
    final couples = <String, (String, String)>{
      for (final id in visible)
        for (final other in spousesOf(person(id)) ?? const <String>[])
          if (id != other && visible.contains(other))
            _marriageId(id, other): id.compareTo(other) < 0
                ? (id, other)
                : (other, id),
    };
    final result = <DiagramRelationship>[];
    final marriages = <String, ({RelationshipJunction branch, Color? color})>{};
    final slots = <String, int>{};
    for (final (index, id) in (couples.keys.toList()..sort()).indexed) {
      final (a, b) = couples[id]!;
      // Lines of several marriages of one person run side by side.
      final slot = math.max(slots[a] ?? 0, slots[b] ?? 0);
      slots.update(a, (n) => n + 1, ifAbsent: () => 1);
      slots.update(b, (n) => n + 1, ifAbsent: () => 1);
      final color = style.marriageColors.isEmpty
          ? null
          : style.marriageColors[index % style.marriageColors.length];
      final status =
          marriageStatusOf?.call(person(a), person(b)) ??
          MarriageStatus.married;
      marriages[id] = (
        color: color,
        branch: RelationshipJunction(
          id: 'union:$id',
          members: [a, b],
          anchor: RouteAttachment(
            'marriage:$id',
            distanceFromEnd: style.childBranchDistance,
          ),
        ),
      );
      result.add(
        DiagramRelationship(
          id: 'marriage:$id',
          source: a,
          target: b,
          type: EdgeType.marriage,
          direct: true,
          orderOnCrossAxis: true,
          sourceAnchor: NodeAttachment(
            AttachmentSide.crossEnd,
            flowOffset: -style.marriageSpacing * slot,
          ),
          targetAnchor: NodeAttachment(
            AttachmentSide.crossStart,
            flowOffset: -style.marriageSpacing * slot,
          ),
          style: EdgeStyle(
            color: color,
            ending: EdgeEnding.none,
          ).merge(style.marriage(status)),
          decoration: status.slashes == 0
              ? null
              : _Slashes(status.slashes, style.slashLength).paint,
          data: status,
        ),
      );
    }
    for (final child in document.graph.nodeIds.where(visible.contains)) {
      final parents = [
        for (final id in {
          fatherOf(person(child)),
          motherOf(person(child)),
        }.nonNulls)
          if (visible.contains(id) && !context.collapsedIds.contains(id)) id,
      ];
      final id = parents.length == 2
          ? _marriageId(parents[0], parents[1])
          : null;
      if (marriages[id] case (:final branch, :final color)?) {
        result.add(
          DiagramRelationship(
            id: 'child:$id:$child',
            source: parents.first,
            target: child,
            type: EdgeType.parentChild,
            sourceJunction: branch,
            bundleId: branch.id,
            targetAnchor: const NodeAttachment(AttachmentSide.flowStart),
            style: EdgeStyle(
              color: color,
              ending: EdgeEnding.none,
            ).merge(style.child),
          ),
        );
        continue;
      }
      for (final parent in parents) {
        result.add(
          DiagramRelationship(
            id: 'child:$parent:$child',
            source: parent,
            target: child,
            type: EdgeType.parentChild,
            bundleId: 'parent:$parent',
            sourceAnchor: const NodeAttachment(AttachmentSide.flowEnd),
            targetAnchor: const NodeAttachment(AttachmentSide.flowStart),
            style: const EdgeStyle(
              ending: EdgeEnding.none,
            ).merge(style.singleParentChild),
          ),
        );
      }
    }
    return result;
  }
}

/// Slashes across the middle of a marriage line: one for a separation, two for
/// a divorce.
class _Slashes {
  final int count;
  final double length;
  const _Slashes(this.count, this.length);

  void paint(Canvas canvas, List<Offset> points, Paint paint) {
    // The middle of the longest segment, which is never at a corner.
    var start = points.first, end = points.last, longest = 0.0;
    for (var i = 1; i < points.length; i++) {
      final distance = (points[i] - points[i - 1]).distance;
      if (distance > longest) {
        longest = distance;
        (start, end) = (points[i - 1], points[i]);
      }
    }
    if (longest == 0) return;
    final along = (end - start) / longest, middle = (start + end) / 2;
    final slash = Offset.fromDirection(
      along.direction - math.pi / 3,
      length / 2,
    );
    for (var i = 0; i < count; i++) {
      final center = middle + along * (5.0 * (i - (count - 1) / 2));
      canvas.drawLine(center - slash, center + slash, paint);
    }
  }
}
