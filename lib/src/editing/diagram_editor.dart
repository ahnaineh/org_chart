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
    _edges.removeWhere((id) => controller.graph.edgeById(id) == null);
    notifyListeners();
  }

  @override
  void dispose() {
    controller.removeListener(_changed);
    super.dispose();
  }

  void selectEdge(String? id, {bool add = false}) {
    if (id != null && controller.graph.edgeById(id) == null) {
      throw ArgumentError('Unknown edge $id');
    }
    if (!add) {
      _edges.clear();
      controller.clearSelection();
    }
    if (id != null && !_edges.add(id) && add) _edges.remove(id);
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
      if (!edge.style.isVisible) continue;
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

  /// Selects the nodes that [area] touches; see [GraphController.selectWithin].
  void selectWithin(Rect area, {bool add = false}) {
    controller.selectWithin(area, add: add);
    if (!add) _edges.clear();
    notifyListeners();
  }

  void selectAll() => controller.select(controller.visibleIds);

  void deleteSelection() {
    controller.transaction(() {
      controller.setEdges(
        controller.graph.edges.where((e) => !_edges.contains(e.id)),
        relayout: false,
      );
      controller.removeNodes(controller.selection.toSet());
    });
    _edges.clear();
    notifyListeners();
  }

  void nudge(Offset delta) => controller.transaction(() {
    for (final id in controller.selection) {
      controller.moveNode(id, controller.nodeById(id)!.position + delta);
    }
  });
  void group(String id, {String? parentId, String label = ''}) {
    final selected = controller.selection;
    if (selected.isEmpty) throw StateError('Select nodes to group');
    controller.setGroups([
      for (final g in controller.graph.groups)
        g.copyWith(members: g.members.difference(selected)),
      DiagramGroup(id: id, label: label, parentId: parentId, members: selected),
    ]);
  }

  /// Moves nodes into a group, or out of every group when [groupId] is null.
  void moveToGroup(Set<String> nodes, String? groupId) {
    if (groupId != null) _requireGroup(groupId);
    controller.setGroups([
      for (final g in controller.graph.groups)
        g.copyWith(
          members: {
            ...g.members.difference(nodes),
            if (g.id == groupId) ...nodes,
          },
        ),
    ]);
  }

  /// Nests a group inside another, or at the top level.
  void nestGroup(String id, String? parentId) {
    _requireGroup(id);
    controller.setGroups([
      for (final g in controller.graph.groups)
        g.id == id ? g.inside(parentId) : g,
    ]);
  }

  /// Dissolves a group; its contents move to the group around it.
  void ungroup(String id) {
    final group = _requireGroup(id);
    controller.setGroups([
      for (final g in controller.graph.groups)
        if (g.id != id)
          (g.parentId == id ? g.inside(group.parentId) : g).copyWith(
            members: {
              ...g.members,
              if (g.id == group.parentId) ...group.members,
            },
          ),
    ]);
  }

  DiagramGroup _requireGroup(String id) => controller.graph.groups.firstWhere(
    (g) => g.id == id,
    orElse: () => throw ArgumentError('Unknown group $id'),
  );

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
          g.inside(groupIds.contains(g.parentId) ? g.parentId : null),
      ],
      items: [
        for (final item in controller.items)
          if (ids.contains(controller.idOf(item))) item,
      ],
      edges: [
        for (final e in controller.graph.edges)
          if (ids.contains(e.source) && ids.contains(e.target)) e,
      ],
      positions: {for (final id in ids) id: controller.nodeById(id)!.position},
      sizes: {
        for (final id in ids)
          if (controller.nodeById(id) case final node?
              when !(node.requestedSize ?? node.size).isEmpty)
            id: node.requestedSize ?? node.size,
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
        controller.idOf(item): newId(controller.idOf(item)),
    };
    final items = [
      for (final item in fragment.items)
        clone(item, ids[controller.idOf(item)]!),
    ];
    for (var i = 0; i < items.length; i++) {
      if (controller.idOf(items[i]) !=
          ids[controller.idOf(fragment.items[i])]) {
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
      for (final e in ids.entries) {
        controller.moveNode(
          e.value,
          (fragment.positions[e.key] ?? Offset.zero) + offset,
        );
        if (fragment.sizes[e.key] != null) {
          controller.resizeNode(e.value, fragment.sizes[e.key]);
        }
      }
      controller.select(ids.values);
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
