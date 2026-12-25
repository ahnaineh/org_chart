import '../routing/routing_program.dart';
import '../routing/incremental_router.dart';
import '../worker/routing_protocol.dart';
import 'dart:math' as math;
import 'package:flutter/painting.dart';
import '../model/node.dart';
import '../edges/edge_models.dart';
import '../model/graph.dart';
import '../layout/layout.dart';
import '../routing/edge_router.dart';
import '../routing/orthogonal_router.dart';
import '../routing/branch_router.dart';
import '../routing/group_boundaries.dart';
import '../routing/relationship_branches.dart';
import 'relationships.dart';

/// The relationships to draw, and everything their routes depend on.
class RelationshipScene<E> {
  final List<DiagramRelationship> relationships;
  final Map<String, Node<E>> nodes;

  /// Where the nodes are. By default where they are drawn now.
  final Map<String, Rect> bounds;
  final GraphOrientation orientation;
  final List<DiagramPort> Function(E)? ports;
  final List<Rect> routingObstacles;

  /// The areas of labels, and the relationship that each belongs to.
  final Map<String, Rect> labelObstacles;
  final Map<String, String> labelOwners;
  final List<DiagramGroup> groups;
  final Map<String, Rect> groupBounds;
  final GroupBoundaryRouting? boundaryRouting;

  RelationshipScene({
    required this.relationships,
    required this.nodes,
    Map<String, Rect>? bounds,
    this.orientation = GraphOrientation.topToBottom,
    this.ports,
    this.routingObstacles = const [],
    this.labelObstacles = const {},
    this.labelOwners = const {},
    this.groups = const [],
    this.groupBounds = const {},
    this.boundaryRouting,
  }) : bounds =
           bounds ??
           {for (final e in nodes.entries) e.key: e.value.renderBounds};

  /// What every edge avoids. A list that is the same for all is compared once.
  late final List<Rect> obstacles = List.unmodifiable([
    ...bounds.values,
    ...routingObstacles,
  ]);

  /// What the relationships in [ids] avoid: also the labels of others.
  List<Rect> obstaclesOf(Set<String> ids) => labelObstacles.isEmpty
      ? obstacles
      : List.unmodifiable([
          ...obstacles,
          for (final MapEntry(:key, :value) in labelObstacles.entries)
            if (!ids.contains(labelOwners[key] ?? key)) value,
        ]);
}

/// Resolves the attachments of relationships and routes them.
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

  /// Routes every relationship, in the order of [RelationshipScene.relationships].
  List<EdgeInfo<E>> build<E>(RelationshipScene<E> scene) {
    late List<EdgeInfo<E>> result;
    for (final step in _steps(scene, (edges) => result = edges)) {
      step.run();
    }
    return result;
  }

  /// Counterpart of [build] that may route in the background.
  Future<List<EdgeInfo<E>>> buildAsync<E>(
    RelationshipScene<E> scene,
    RoutingSession session,
  ) async {
    late List<EdgeInfo<E>> result;
    for (final step in _steps(scene, (edges) => result = edges)) {
      await session.run(step);
    }
    return result;
  }

  Iterable<RoutingStep<dynamic>> _steps<E>(
    RelationshipScene<E> scene,
    void Function(List<EdgeInfo<E>>) complete,
  ) sync* {
    final RelationshipScene(
      :relationships,
      :nodes,
      :bounds,
      :orientation,
      :ports,
      :groupBounds,
      :groups,
      :boundaryRouting,
    ) = scene;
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
    final rectangles = bounds;
    final vertical = orientation.isVertical;
    final result = <String, EdgeInfo<E>>{};
    final occupied = <List<Offset>>[];
    // The relationships whose routes others are attached to. Most have none.
    final dependencies = <String, Set<String>>{};
    for (final spec in relationships) {
      for (final anchor in [
        spec.sourceAnchor,
        spec.targetAnchor,
        spec.sourceJunction?.anchor,
      ]) {
        if (anchor is! RouteAttachment) continue;
        if (!specs.containsKey(anchor.relationshipId)) {
          throw ArgumentError('Unknown attachment relationship: ${spec.id}');
        }
        (dependencies[spec.id] ??= {}).add(anchor.relationshipId);
      }
    }
    // Edges from a junction cannot do without the line that leads to it.
    String? bundleOf(DiagramRelationship spec) =>
        router.sharesStems || spec.sourceJunction != null
        ? spec.bundleId
        : null;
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
        final offset = found.single.position(rect.size);
        // The size of a rectangle at a fractional position has rounding errors.
        if (!offset.isFinite ||
            !(Offset.zero & rect.size).inflate(.001).contains(offset)) {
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
      bool isBlocked(DiagramRelationship spec) =>
          dependencies[spec.id]?.any((id) => !result.containsKey(id)) ?? false;
      final blockedBundles = {
        for (final spec in pending)
          if (bundleOf(spec) != null && isBlocked(spec)) bundleOf(spec)!,
      };
      final batch = [
        for (final spec in pending)
          if (!isBlocked(spec) && !blockedBundles.contains(bundleOf(spec)))
            spec,
      ];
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
                bundleOf(s) == null &&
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
          style: spec.style,
          decoration: spec.decoration,
          data: spec.data,
        );
        initial[spec.id] = edge;
        if (bundleOf(spec) case final bundle?) {
          final group = bundles.putIfAbsent(bundle, () => []);
          if (group.isNotEmpty &&
              (group.first.points.first != edge.points.first ||
                  (group.first.sourceJunction?.id ?? group.first.source.id) !=
                      (edge.sourceJunction?.id ?? sourceId))) {
            throw ArgumentError(
              'Bundle members must share an attachment: $bundle',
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
          final obstacles = scene.obstaclesOf({spec.id});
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
            obstacles: boundaries == null || boundaries.walls.isEmpty
                ? obstacles
                : List.unmodifiable([...obstacles, ...boundaries.walls]),
            occupiedRoutes: occupied,
            waypoints: [
              ...?boundaries?.exits,
              ...spec.waypoints,
              ...?boundaries?.entries,
            ],
          );
        }
      }
      final step = RoutingStep<Map<String, EdgeRoute>>(
        () => router.routeAll(requests),
        () => RoutingProtocol.encode(router, requests),
        (reply) => RoutingProtocol.decode(reply, requests.keys),
        remote: router is IncrementalRouter
            ? (session) =>
                  (router as IncrementalRouter).routeAllAsync(requests, session)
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
          avoidedObstacles: entry.value.avoidedObstacles,
        );
        occupied.add(entry.value.points);
      }
      late List<EdgeInfo<E>> branchEdges;
      yield* relationshipBranchSteps(
        bundles,
        scene,
        occupied,
        router: router,
        branchRouter: branchRouter,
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
    complete([
      for (final spec in relationships)
        _touchingShapes(result[spec.id]!, rectangles),
    ]);
  }
}

/// Extends an edge from the border of its nodes to the outlines inside them.
EdgeInfo<E> _touchingShapes<E>(EdgeInfo<E> edge, Map<String, Rect> bounds) {
  final path = edge.points;
  Offset touching(Node<E> node, Offset end, Offset before) {
    final shape = node.shape, rect = bounds[node.id]!;
    return shape == null || !rect.inflate(.01).contains(end)
        ? end
        : shape.outlinePoint(rect, end, end - before) ?? end;
  }

  if (path.length < 2 ||
      edge.source.shape == null && edge.target.shape == null) {
    return edge;
  }
  final start = edge.sourceJunction == null
      ? touching(edge.source, path.first, path[1])
      : path.first;
  final end = touching(edge.target, path.last, path[path.length - 2]);
  // Shared stems and branches start and end where the whole edge does.
  List<Offset> extended(List<Offset> points) => [
    points.first == path.first ? start : points.first,
    ...points.sublist(1, points.length - 1),
    points.last == path.last ? end : points.last,
  ];
  return edge.copyWith(
    points: extended(path),
    branchPoints: switch (edge.branchPoints) {
      final points? when points.length > 1 => extended(points),
      _ => null,
    },
    sharedPaths: [
      for (final shared in edge.sharedPaths)
        SharedEdgePath(
          id: shared.id,
          points: extended(shared.points),
          style: shared.style,
        ),
    ],
  );
}
