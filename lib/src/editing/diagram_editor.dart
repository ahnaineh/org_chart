import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../controller/diagram_controller.dart';
import '../model/graph.dart';
import '../edges/edge_models.dart';

/// An application-independent editing session. Topology and geometry changes
/// use the controller's transaction history; edge selection is presentation state.
class DiagramEditor<E> extends ChangeNotifier {
  final DiagramController<E> controller;
  final Set<String> _edges = {};
  Set<String> get selectedEdges => Set.unmodifiable(_edges);
  DiagramEditor(this.controller) {
    controller.addListener(_changed);
  }
  void _changed() {
    _edges.removeWhere((id) => !controller.connectionIds.contains(id));
    notifyListeners();
  }

  @override
  void dispose() {
    controller.removeListener(_changed);
    super.dispose();
  }

  void selectEdge(String? id, {bool additive = false}) {
    if (id != null && !controller.connectionIds.contains(id)) {
      throw ArgumentError('Unknown edge $id');
    }
    if (!additive) {
      _edges.clear();
      controller.select(null);
    }
    if (id != null && !_edges.add(id) && additive) _edges.remove(id);
    notifyListeners();
  }

  /// Picks the nearest visible route, including shared stems. Equal-distance
  /// shared paths resolve deterministically by edge ID; applications can cycle
  /// through [edgesAt] when several semantic connections own the same stroke.
  List<String> edgesAt(
    Offset point,
    Iterable<EdgeInfo<E>> edges, {
    double tolerance = 6,
    Map<String, List<PathMetric>>? renderedPaths,
  }) {
    if (!tolerance.isFinite || tolerance < 0) {
      throw ArgumentError.value(tolerance, 'tolerance');
    }
    final hits = <String, double>{};
    for (final edge in edges) {
      if (edge.baseStyle.isHidden) continue;
      var distance = double.infinity;
      if (renderedPaths != null && !renderedPaths.containsKey(edge.id)) {
        continue;
      }
      final measured = renderedPaths?[edge.id];
      if (measured != null) {
        for (final metric in measured) {
          if (!metric
              .extractPath(0, metric.length)
              .getBounds()
              .inflate(tolerance)
              .contains(point)) {
            continue;
          }
          final steps = (metric.length / 2).ceil().clamp(1, 10000);
          for (var i = 0; i <= steps; i++) {
            final tangent = metric.getTangentForOffset(
              metric.length * i / steps,
            );
            if (tangent != null) {
              final d = (point - tangent.position).distance;
              if (d < distance) distance = d;
            }
          }
        }
      }
      for (final path
          in measured != null
              ? <List<Offset>>[]
              : [edge.points, ...edge.sharedPaths.map((p) => p.points)]) {
        for (var i = 1; i < path.length; i++) {
          final d = path[i] - path[i - 1];
          final t = d.distanceSquared == 0
              ? 0.0
              : (((point - path[i - 1]).dx * d.dx +
                            (point - path[i - 1]).dy * d.dy) /
                        d.distanceSquared)
                    .clamp(0.0, 1.0);
          final next = (point - (path[i - 1] + d * t)).distance;
          if (next < distance) distance = next;
        }
      }
      if (distance <= tolerance) hits[edge.id] = distance;
    }
    return hits.keys.toList()..sort((a, b) {
      final c = hits[a]!.compareTo(hits[b]!);
      return c == 0 ? a.compareTo(b) : c;
    });
  }

  void marquee(
    Rect area, {
    bool additive = false,
    bool fullyContained = false,
  }) {
    final selected = <String>{if (additive) ...controller.selection};
    for (final id in controller.visibleIds) {
      final bounds = controller.nodePosition(id) & controller.nodeSize(id);
      if (fullyContained
          ? area.contains(bounds.topLeft) && area.contains(bounds.bottomRight)
          : area.overlaps(bounds)) {
        selected.add(id);
      }
    }
    controller.transaction(() {
      controller.select(null);
      for (final id in selected) {
        controller.select(id, additive: true);
      }
    });
    if (!additive) _edges.clear();
    notifyListeners();
  }

  void selectAll() {
    controller.transaction(() {
      controller.select(null);
      for (final id in controller.visibleIds) {
        controller.select(id, additive: true);
      }
    });
  }

  void deleteSelection() {
    controller.transaction(() {
      controller.replaceEdges(
        controller.graph.edges.where((e) => !_edges.contains(e.id)).toList(),
        relayout: false,
      );
      controller.removeNodes(controller.selection);
    });
    _edges.clear();
    notifyListeners();
  }

  void nudge(Offset delta) => controller.transaction(() {
    for (final id in controller.selection) {
      controller.moveNode(id, controller.nodePosition(id) + delta);
    }
  });
  void group(String id, {String? parentId, String label = ''}) {
    final selected = controller.selection;
    if (selected.isEmpty) throw StateError('Select nodes to group');
    final groups = [
      for (final g in controller.graph.groups)
        DiagramGroup(
          id: g.id,
          label: g.label,
          parentId: g.parentId,
          collapsed: g.collapsed,
          members: g.members.difference(selected),
        ),
      DiagramGroup(id: id, label: label, parentId: parentId, members: selected),
    ];
    controller.replaceGroups(groups);
  }

  void reparentNodes(Set<String> nodes, String? groupId) {
    if (!nodes.every(controller.graph.nodeIds.contains)) {
      throw ArgumentError('Unknown node');
    }
    if (groupId != null &&
        !controller.graph.groups.any((g) => g.id == groupId)) {
      throw ArgumentError('Unknown group');
    }
    controller.replaceGroups([
      for (final g in controller.graph.groups)
        DiagramGroup(
          id: g.id,
          label: g.label,
          parentId: g.parentId,
          collapsed: g.collapsed,
          members: {
            ...g.members.difference(nodes),
            if (g.id == groupId) ...nodes,
          },
        ),
    ]);
  }

  void reparentGroup(String id, String? parentId) {
    if (!controller.graph.groups.any((g) => g.id == id)) {
      throw ArgumentError('Unknown group');
    }
    controller.replaceGroups([
      for (final g in controller.graph.groups)
        DiagramGroup(
          id: g.id,
          label: g.label,
          parentId: g.id == id ? parentId : g.parentId,
          collapsed: g.collapsed,
          members: g.members,
        ),
    ]);
  }

  void ungroup(String id) {
    final group = controller.graph.groups.firstWhere((g) => g.id == id);
    controller.replaceGroups([
      for (final g in controller.graph.groups)
        if (g.id != id)
          DiagramGroup(
            id: g.id,
            label: g.label,
            parentId: g.parentId == id ? group.parentId : g.parentId,
            collapsed: g.collapsed,
            members: {
              ...g.members,
              if (g.id == group.parentId) ...group.members,
            },
          ),
    ]);
  }

  DiagramFragment<E> copy() {
    final ids = <String>{
      for (final id in controller.selection)
        if (controller.graph.nodeIds.contains(id))
          id
        else
          ...controller.graph.groupMembers(id),
    };
    final groups = controller.graph.groups.where((g) {
      final members = controller.graph.groupMembers(g.id);
      return members.isNotEmpty && ids.containsAll(members);
    }).toList();
    final groupIds = groups.map((g) => g.id).toSet();
    return DiagramFragment(
      groups: [
        for (final g in groups)
          DiagramGroup(
            id: g.id,
            label: g.label,
            parentId: groupIds.contains(g.parentId) ? g.parentId : null,
            collapsed: g.collapsed,
            members: g.members,
          ),
      ],
      items: [
        for (final item in controller.items)
          if (ids.contains(controller.idProvider(item))) item,
      ],
      edges: [
        for (final e in controller.graph.edges)
          if (ids.contains(e.source) && ids.contains(e.target)) e,
      ],
      positions: {for (final id in ids) id: controller.nodePosition(id)},
      sizes: {
        for (final id in ids)
          if ((controller.requestedNodeSize(id) ?? controller.nodeSize(id))
                      .width >
                  0 &&
              (controller.requestedNodeSize(id) ?? controller.nodeSize(id))
                      .height >
                  0)
            id: controller.requestedNodeSize(id) ?? controller.nodeSize(id),
      },
    );
  }

  /// [clone] must copy application data and assign the supplied stable ID.
  /// ID allocation and validation happen before the atomic paste transaction.
  Set<String> paste(
    DiagramFragment<E> fragment, {
    required E Function(E, String) clone,
    required String Function(String) newId,
    Offset offset = const Offset(24, 24),
  }) {
    final ids = {
      for (final item in fragment.items)
        controller.idProvider(item): newId(controller.idProvider(item)),
    };
    final items = [
      for (final item in fragment.items)
        clone(item, ids[controller.idProvider(item)]!),
    ];
    for (var i = 0; i < items.length; i++) {
      if (controller.idProvider(items[i]) !=
          ids[controller.idProvider(fragment.items[i])]) {
        throw ArgumentError('Clone did not assign requested ID');
      }
    }
    final groupIds = {
      for (final group in fragment.groups) group.id: newId(group.id),
    };
    final pastedGroups = [
      for (final g in fragment.groups)
        DiagramGroup(
          id: groupIds[g.id]!,
          label: g.label,
          parentId: groupIds[g.parentId],
          collapsed: g.collapsed,
          members: g.members.map((id) => ids[id]!),
        ),
    ];
    final edges = [
      ...controller.graph.edges,
      for (final e in fragment.edges)
        DiagramEdge(
          id: newId(e.id),
          source: ids[e.source]!,
          target: ids[e.target]!,
          sourcePort: e.sourcePort,
          targetPort: e.targetPort,
          data: e.data,
          waypoints: [for (final p in e.waypoints) p + offset],
        ),
    ];
    final graph = DiagramGraph(
      nodes: [...controller.graph.nodeIds, ...ids.values],
      edges: edges,
      groups: [...controller.graph.groups, ...pastedGroups],
    );
    controller.transaction(() {
      controller.commitGraph(
        [...controller.items, ...items],
        graph,
        relayout: false,
      );
      controller.select(null);
      for (final e in ids.entries) {
        controller.moveNode(
          e.value,
          (fragment.positions[e.key] ?? Offset.zero) + offset,
        );
        if (fragment.sizes[e.key] != null) {
          controller.resizeNode(e.value, fragment.sizes[e.key]);
        }
        controller.select(e.value, additive: true);
      }
    });
    return ids.values.toSet();
  }
}

class DiagramFragment<E> {
  final List<E> items;
  final List<DiagramEdge> edges;
  final List<DiagramGroup> groups;
  final Map<String, Offset> positions;
  final Map<String, Size> sizes;
  DiagramFragment({
    required Iterable<E> items,
    required Iterable<DiagramEdge> edges,
    Iterable<DiagramGroup> groups = const [],
    required Map<String, Offset> positions,
    required Map<String, Size> sizes,
  }) : items = List.unmodifiable(items),
       edges = List.unmodifiable(edges),
       groups = List.unmodifiable(groups),
       positions = Map.unmodifiable(positions),
       sizes = Map.unmodifiable(sizes);
}
