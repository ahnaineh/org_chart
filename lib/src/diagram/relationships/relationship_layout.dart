import '../routing/routing_program.dart';
import '../routing/incremental_router.dart';
import '../worker/routing_protocol.dart';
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
  static final _sorted =
      Expando<(List<DiagramRelationship>, List<DiagramRelationship>)>();

  /// Relationships by ID. Surfaces pass the same description while topology is
  /// unchanged; a list whose elements were edited since is sorted again.
  static List<DiagramRelationship> _byId(List<DiagramRelationship> input) {
    final cached = _sorted[input];
    if (cached != null && cached.$1.length == input.length) {
      var same = true;
      for (var i = 0; same && i < input.length; i++) {
        same = identical(cached.$1[i], input[i]);
      }
      if (same) return cached.$2;
    }
    final sorted = input.toList()..sort((a, b) => a.id.compareTo(b.id));
    _sorted[input] = (List.of(input, growable: false), sorted);
    return sorted;
  }

  final EdgeRouter router;
  final BranchRouter? _branchRouter;
  BranchRouter get branchRouter =>
      _branchRouter ?? BranchRouter(clearance: router.preferredClearance);
  const RelationshipLayout({
    this.router = const OrthogonalEdgeRouter(),
    BranchRouter? branchRouter,
  }) : _branchRouter = branchRouter;

  /// Builds scene geometry and optionally hands accepted external routes to an
  /// [IncrementalRouter]. [seededRoutes] uses node/render coordinates before RTL
  /// mirroring. Supply it only for the initial handoff, not on every local edit.
  /// Only independent routed relationships are seeded; direct links, bundles
  /// and route-dependent attachments retain their usual domain behavior.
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
    Map<String, EdgeRoute>? seededRoutes,
  }) {
    late List<EdgeInfo<E>> result;
    for (final step in _steps<E>(
      relationships: relationships,
      nodes: nodes,
      orientation: orientation,
      idProvider: idProvider,
      canvasSize: canvasSize,
      textDirection: textDirection,
      ports: ports,
      routingObstacles: routingObstacles,
      labelObstacles: labelObstacles,
      labelOwners: labelOwners,
      groupBounds: groupBounds,
      groups: groups,
      boundaryRouting: boundaryRouting,
      seededRoutes: seededRoutes,
      complete: (value) => result = value,
    )) {
      step.run();
    }
    return result;
  }

  /// Async counterpart of [build], with the same optional route handoff.
  Future<List<EdgeInfo<E>>> buildAsync<E>({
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
    Map<String, EdgeRoute>? seededRoutes,
    required RoutingSession session,
  }) async {
    late List<EdgeInfo<E>> result;
    for (final step in _steps<E>(
      relationships: relationships,
      nodes: nodes,
      orientation: orientation,
      idProvider: idProvider,
      canvasSize: canvasSize,
      textDirection: textDirection,
      ports: ports,
      routingObstacles: routingObstacles,
      labelObstacles: labelObstacles,
      labelOwners: labelOwners,
      groupBounds: groupBounds,
      groups: groups,
      boundaryRouting: boundaryRouting,
      seededRoutes: seededRoutes,
      complete: (value) => result = value,
    )) {
      await session.run(step);
    }
    return result;
  }

  Iterable<RoutingStep<dynamic>> _steps<E>({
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
    Map<String, EdgeRoute>? seededRoutes,
    required void Function(List<EdgeInfo<E>>) complete,
  }) sync* {
    if (seededRoutes != null && router is! IncrementalRouter) {
      throw ArgumentError('Seeded routes require an IncrementalRouter');
    }
    var seedsPending = seededRoutes != null;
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
    final commonObstacles = List<Rect>.unmodifiable([
      ...rectangles.values,
      ...routingObstacles,
    ]);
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

    final pending = List.of(_byId(relationships));
    while (pending.isNotEmpty) {
      bool ready(DiagramRelationship spec) =>
          dependencies(spec).every(result.containsKey);
      final readiness = {for (final spec in pending) spec: ready(spec)};
      final blockedBundles = {
        for (final spec in pending)
          if (spec.bundleId != null && !readiness[spec]!) spec.bundleId!,
      };
      final batch = pending
          .where(
            (spec) =>
                readiness[spec]! && !blockedBundles.contains(spec.bundleId),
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
      final outgoingByNode = <String, List<DiagramRelationship>>{};
      final incomingByNode = <String, List<DiagramRelationship>>{};
      for (final spec in forward) {
        outgoingByNode.putIfAbsent(spec.source, () => []).add(spec);
        incomingByNode.putIfAbsent(spec.target, () => []).add(spec);
      }
      Map<DiagramRelationship, int> orderPorts(
        Map<String, List<DiagramRelationship>> groups,
        bool atSource,
      ) {
        final indices = <DiagramRelationship, int>{};
        for (final group in groups.values) {
          group.sort((a, b) {
            final ar = rectangles[atSource ? a.target : a.source]!;
            final br = rectangles[atSource ? b.target : b.source]!;
            final order = (vertical ? ar.center.dx : ar.center.dy).compareTo(
              vertical ? br.center.dx : br.center.dy,
            );
            return order == 0 ? a.id.compareTo(b.id) : order;
          });
          for (var i = 0; i < group.length; i++) {
            indices[group[i]] = i;
          }
        }
        return indices;
      }

      final outgoingIndices = orderPorts(outgoingByNode, true);
      final incomingIndices = orderPorts(incomingByNode, false);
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
          final outgoing = outgoingByNode[sourceId];
          final incoming = incomingByNode[targetId];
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
            sourceIndex: spec.source == sourceId
                ? outgoingIndices[spec] ?? 0
                : 0,
            sourceCount: math.max(1, outgoing?.length ?? 0),
            targetIndex: spec.target == targetId
                ? incomingIndices[spec] ?? 0
                : 0,
            targetCount: math.max(1, incoming?.length ?? 0),
            obstacles:
                labelObstacles.isEmpty && (boundaries?.walls.isEmpty ?? true)
                ? commonObstacles
                : List<Rect>.unmodifiable([
                    ...commonObstacles,
                    ...?boundaries?.walls,
                    for (final e in labelObstacles.entries)
                      if ((labelOwners[e.key] ?? e.key) != spec.id) e.value,
                  ]),
            occupiedRoutes: occupied,
            waypoints: [
              ...?boundaries?.exits,
              ...spec.waypoints,
              ...?boundaries?.entries,
            ],
          );
        }
      }
      void adoptSeeds() {
        if (!seedsPending) return;
        seedsPending = false;
        final independent = {
          for (final entry in requests.entries)
            if (dependencies(specs[entry.key]!).isEmpty &&
                specs[entry.key]!.sourceJunction == null)
              entry.key: entry.value,
        };
        if (independent.isNotEmpty) {
          (router as IncrementalRouter).adopt(independent, seededRoutes!);
        }
      }

      final step = RoutingStep<Map<String, EdgeRoute>>(
        () {
          adoptSeeds();
          return router.routeAll(requests);
        },
        () => RoutingProtocol.encode(router, requests),
        (reply) => RoutingProtocol.decode(reply, requests.keys),
        remote: router is IncrementalRouter
            ? (session) {
                adoptSeeds();
                return (router as IncrementalRouter).routeAllAsync(
                  requests,
                  session,
                );
              }
            : null,
      );
      if (requests.isNotEmpty) {
        yield step;
      } else {
        step.result = {};
      }
      final routes = step.result;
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
      late List<EdgeInfo<E>> branchEdges;
      yield* relationshipBranchSteps<E>(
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
        complete: (value) => branchEdges = value,
      );
      for (final edge in branchEdges) {
        result[edge.id] = edge;
        occupied.addAll([
          edge.branchPoints!,
          ...edge.sharedPaths.map((p) => p.points),
        ]);
      }
      pending.removeWhere((s) => result.containsKey(s.id));
    }
    final ordered = relationships.map((s) => result[s.id]!).toList();
    complete(
      textDirection == TextDirection.rtl
          ? ordered.map((e) => mirrorRelationship(e, canvasSize.width)).toList()
          : ordered,
    );
  }
}
