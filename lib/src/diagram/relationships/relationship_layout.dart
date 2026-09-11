import 'dart:math' as math;
import 'package:flutter/painting.dart';
import '../../common/node.dart';
import '../../common/edge_models.dart';
import '../graph.dart';
import '../layout.dart';
import '../routing/edge_router.dart';
import '../routing/branch_router.dart';
import '../routing/group_boundaries.dart';
import '../routing/relationship_branches.dart';
import 'relationships.dart';

/// Resolves declarative attachments, routes links/bundles and applies the scene
/// transform. Every domain adapter uses this pipeline.
class RelationshipLayout {
  final EdgeRouter router;
  final BranchRouter? _branchRouter;
  BranchRouter get branchRouter =>
      _branchRouter ?? BranchRouter(clearance: router.preferredClearance);
  const RelationshipLayout({
    this.router = const OrthogonalEdgeRouter(),
    BranchRouter? branchRouter,
  }) : _branchRouter = branchRouter;

  List<EdgeInfo<E>> build<E>({
    required List<DiagramRelationship> relationships,
    required Map<String, Node<E>> nodes,
    required GraphOrientation orientation,
    required String Function(E) idProvider,
    Size canvasSize = Size.zero,
    TextDirection textDirection = TextDirection.ltr,
    List<DiagramPort> Function(E)? ports,
    List<Rect> routingObstacles = const [],
    Map<String, Rect> labelObstacles = const {},
    Map<String, String> labelOwners = const {},
    Map<String, Rect> groupBounds = const {},
    List<DiagramGroup> groups = const [],
    GroupBoundaryRouting? boundaryRouting,
  }) {
    final specs = <String, DiagramRelationship>{};
    for (final spec in relationships) {
      if (spec.id.isEmpty || specs.containsKey(spec.id)) {
        throw ArgumentError('Duplicate/empty relationship ID: ${spec.id}');
      }
      if (!nodes.containsKey(spec.source) || !nodes.containsKey(spec.target)) {
        throw ArgumentError('Unknown relationship endpoint: ${spec.id}');
      }
      specs[spec.id] = spec;
    }
    final rectangles = {
      for (final e in nodes.entries)
        e.key: e.value.renderPosition & e.value.size,
    };
    final vertical = orientation.isVertical;
    final result = <String, EdgeInfo<E>>{};
    final occupied = <List<Offset>>[];
    Set<String> dependencies(DiagramRelationship spec) => {
      for (final anchor in [
        spec.sourceAnchor,
        spec.targetAnchor,
        spec.sourceJunction?.anchor,
      ])
        if (anchor is RouteAttachment) anchor.relationshipId,
    };
    for (final spec in relationships) {
      if (!dependencies(spec).every(specs.containsKey)) {
        throw ArgumentError('Unknown attachment relationship: ${spec.id}');
      }
    }
    Offset? resolve(RelationshipAnchor? anchor, String nodeId) {
      if (anchor == null) return null;
      final rect = rectangles[nodeId]!;
      if (anchor is GroupAttachment) {
        final bounds = groupBounds[anchor.groupId];
        final p = anchor.alignment;
        if (bounds == null ||
            !bounds.isFinite ||
            !p.dx.isFinite ||
            !p.dy.isFinite ||
            p.dx < 0 ||
            p.dx > 1 ||
            p.dy < 0 ||
            p.dy > 1 ||
            (p.dx != 0 && p.dx != 1 && p.dy != 0 && p.dy != 1)) {
          throw ArgumentError('Unknown group or invalid boundary port');
        }
        return bounds.topLeft +
            Offset(p.dx * bounds.width, p.dy * bounds.height);
      }
      if (anchor is PortAttachment) {
        final found = (ports?.call(nodes[nodeId]!.data) ?? [])
            .where((p) => p.id == anchor.portId)
            .toList();
        if (found.length != 1) {
          throw ArgumentError(
            'Unknown or ambiguous port ${anchor.portId} on $nodeId',
          );
        }
        final p = found.single.alignment;
        if (!p.dx.isFinite ||
            !p.dy.isFinite ||
            p.dx < 0 ||
            p.dx > 1 ||
            p.dy < 0 ||
            p.dy > 1) {
          throw ArgumentError('Port alignment must lie within 0..1');
        }
        // Validate in node-local coordinates. Subtracting translated rectangle
        // endpoints can shrink an exact boundary by a rounding error mid-motion.
        final size = nodes[nodeId]!.size;
        final offset = found.single.position(size);
        if (!offset.dx.isFinite ||
            !offset.dy.isFinite ||
            offset.dx < 0 ||
            offset.dy < 0 ||
            offset.dx > size.width ||
            offset.dy > size.height) {
          throw ArgumentError('Port lies outside its node');
        }
        return rect.topLeft + offset;
      }
      if (anchor is RouteAttachment) {
        if (!anchor.distanceFromEnd.isFinite || anchor.distanceFromEnd < 0) {
          throw ArgumentError('Invalid route attachment distance');
        }
        final points = result[anchor.relationshipId]!.points;
        var length = 0.0;
        for (var i = 1; i < points.length; i++) {
          length += (points[i] - points[i - 1]).distance;
        }
        var remaining = math.min(anchor.distanceFromEnd, length / 2);
        for (var i = points.length - 1; i > 0; i--) {
          final delta = points[i - 1] - points[i];
          if (delta.distance >= remaining && delta.distance > 0) {
            return points[i] + delta * (remaining / delta.distance);
          }
          remaining -= delta.distance;
        }
        return points.first;
      }
      final attachment = anchor as NodeAttachment;
      if (!attachment.fraction.isFinite ||
          attachment.fraction < 0 ||
          attachment.fraction > 1 ||
          !attachment.flowOffset.isFinite) {
        throw ArgumentError('Invalid node attachment');
      }
      final f = attachment.fraction;
      final point = switch (attachment.side) {
        AttachmentSide.flowStart =>
          vertical
              ? Offset(rect.left + f * rect.width, rect.top)
              : Offset(rect.left, rect.top + f * rect.height),
        AttachmentSide.flowEnd =>
          vertical
              ? Offset(rect.left + f * rect.width, rect.bottom)
              : Offset(rect.right, rect.top + f * rect.height),
        AttachmentSide.crossStart =>
          vertical
              ? Offset(rect.left, rect.top + f * rect.height)
              : Offset(rect.left + f * rect.width, rect.top),
        AttachmentSide.crossEnd =>
          vertical
              ? Offset(rect.right, rect.top + f * rect.height)
              : Offset(rect.left + f * rect.width, rect.bottom),
      };
      final shifted =
          point +
          (vertical
              ? Offset(0, attachment.flowOffset)
              : Offset(attachment.flowOffset, 0));
      if (!orientation.isReversed) return shifted;
      return vertical
          ? Offset(shifted.dx, rect.top + rect.bottom - shifted.dy)
          : Offset(rect.left + rect.right - shifted.dx, shifted.dy);
    }

    final pending = relationships.toList()
      ..sort((a, b) => a.id.compareTo(b.id));
    while (pending.isNotEmpty) {
      bool ready(DiagramRelationship spec) =>
          dependencies(spec).every(result.containsKey);
      final batch = pending
          .where(
            (s) =>
                ready(s) &&
                (s.bundleId == null ||
                    pending
                        .where((other) => other.bundleId == s.bundleId)
                        .every(ready)),
          )
          .toList();
      if (batch.isEmpty) {
        throw ArgumentError('Cyclic relationship attachment dependencies');
      }
      final requests = <String, EdgeRouteRequest>{};
      final initial = <String, EdgeInfo<E>>{};
      final bundles = <String, List<EdgeInfo<E>>>{};
      final parallel = <(String, String), int>{};
      final forward = batch
          .where(
            (s) =>
                !s.feedback &&
                s.source != s.target &&
                s.bundleId == null &&
                !s.direct,
          )
          .toList();
      for (final spec in batch) {
        var sourceId = spec.source, targetId = spec.target;
        if (spec.orderOnCrossAxis &&
            (vertical
                ? rectangles[sourceId]!.center.dx >
                      rectangles[targetId]!.center.dx
                : rectangles[sourceId]!.center.dy >
                      rectangles[targetId]!.center.dy)) {
          final old = sourceId;
          sourceId = targetId;
          targetId = old;
        }
        final source = nodes[sourceId]!, target = nodes[targetId]!;
        final junction = spec.sourceJunction;
        if (junction != null && !junction.members.every(nodes.containsKey)) {
          throw ArgumentError('Unknown junction member');
        }
        final start = resolve(junction?.anchor ?? spec.sourceAnchor, sourceId);
        final end = resolve(spec.targetAnchor, targetId);
        final reverse = vertical
            ? rectangles[targetId]!.center.dy < rectangles[sourceId]!.center.dy
            : rectangles[targetId]!.center.dx < rectangles[sourceId]!.center.dx;
        final edge = EdgeInfo<E>(
          id: spec.id,
          type: spec.type,
          source: source,
          target: target,
          sourceJunction: junction == null
              ? null
              : EdgeJunction(
                  id: junction.id,
                  position: start!,
                  members: junction.members,
                ),
          orientation: orientation,
          points: [
            start ??
                (vertical
                    ? (reverse
                          ? rectangles[sourceId]!.topCenter
                          : rectangles[sourceId]!.bottomCenter)
                    : (reverse
                          ? rectangles[sourceId]!.centerLeft
                          : rectangles[sourceId]!.centerRight)),
            end ??
                (vertical
                    ? (reverse
                          ? rectangles[targetId]!.bottomCenter
                          : rectangles[targetId]!.topCenter)
                    : (reverse
                          ? rectangles[targetId]!.centerRight
                          : rectangles[targetId]!.centerLeft)),
          ],
          baseStyle: spec.style,
          drawArrow: spec.drawArrow,
          decoration: spec.decoration,
          data: spec.data,
        );
        initial[spec.id] = edge;
        if (spec.bundleId != null) {
          final group = bundles.putIfAbsent(spec.bundleId!, () => []);
          if (group.isNotEmpty &&
              (group.first.points.first != edge.points.first ||
                  (group.first.sourceJunction?.id ??
                          idProvider(group.first.source.data)) !=
                      (edge.sourceJunction?.id ?? sourceId))) {
            throw ArgumentError(
              'Bundle members must share an attachment: ${spec.bundleId}',
            );
          }
          group.add(edge);
        } else if (spec.direct) {
          result[spec.id] = edge;
          occupied.add(edge.points);
        } else {
          final key = (sourceId, targetId), index = parallel[key] ?? 0;
          parallel[key] = index + 1;
          int geometricOrder(
            DiagramRelationship a,
            DiagramRelationship b,
            bool atSource,
          ) {
            final ar = rectangles[atSource ? a.target : a.source]!;
            final br = rectangles[atSource ? b.target : b.source]!;
            final order = (vertical ? ar.center.dx : ar.center.dy).compareTo(
              vertical ? br.center.dx : br.center.dy,
            );
            return order == 0 ? a.id.compareTo(b.id) : order;
          }

          final outgoing = forward.where((s) => s.source == sourceId).toList()
            ..sort((a, b) => geometricOrder(a, b, true));
          final incoming = forward.where((s) => s.target == targetId).toList()
            ..sort((a, b) => geometricOrder(a, b, false));
          final boundaries = boundaryRouting?.plan(
            groups: groups,
            bounds: groupBounds,
            source: sourceId,
            target: targetId,
            sourcePoint: start ?? rectangles[sourceId]!.center,
            targetPoint: end ?? rectangles[targetId]!.center,
            clearance: router.preferredClearance,
          );
          requests[spec.id] = EdgeRouteRequest(
            source: spec.sourceAnchor is GroupAttachment
                ? groupBounds[(spec.sourceAnchor as GroupAttachment).groupId]!
                : rectangles[sourceId]!,
            target: spec.targetAnchor is GroupAttachment
                ? groupBounds[(spec.targetAnchor as GroupAttachment).groupId]!
                : rectangles[targetId]!,
            sourcePort: start,
            targetPort: end,
            orientation: orientation,
            selfLoop: sourceId == targetId,
            feedback: spec.feedback,
            parallelIndex: index,
            sourceIndex: math.max(0, outgoing.indexOf(spec)),
            sourceCount: math.max(1, outgoing.length),
            targetIndex: math.max(0, incoming.indexOf(spec)),
            targetCount: math.max(1, incoming.length),
            obstacles: [
              ...rectangles.values,
              ...routingObstacles,
              ...?boundaries?.walls,
              for (final e in labelObstacles.entries)
                if ((labelOwners[e.key] ?? e.key) != spec.id) e.value,
            ],
            occupiedRoutes: occupied,
            waypoints: [
              ...?boundaries?.exits,
              ...spec.waypoints,
              ...?boundaries?.entries,
            ],
          );
        }
      }
      final routes = router.routeAll(requests);
      for (final entry in routes.entries) {
        final edge = initial[entry.key]!;
        result[entry.key] = edge.copyWith(
          points: entry.value.points,
          data: {
            ...edge.data,
            'avoidedObstacles': entry.value.avoidedObstacles,
          },
        );
        occupied.add(entry.value.points);
      }
      for (final edge in routeRelationshipBranches(
        groups: bundles,
        boundaryRouting: boundaryRouting,
        containers: groups,
        groupBounds: groupBounds,
        routingObstacles: routingObstacles,
        labelObstacles: labelObstacles,
        labelOwners: labelOwners,
        rectangles: rectangles,
        branchRouter: branchRouter,
        router: router,
        idProvider: idProvider,
        occupiedRoutes: occupied,
      )) {
        result[edge.id] = edge;
        occupied.addAll([
          edge.branchPoints!,
          ...edge.sharedPaths.map((p) => p.points),
        ]);
      }
      pending.removeWhere((s) => result.containsKey(s.id));
    }
    final ordered = relationships.map((s) => result[s.id]!).toList();
    return textDirection == TextDirection.rtl
        ? ordered.map((e) => mirrorRelationship(e, canvasSize.width)).toList()
        : ordered;
  }
}
