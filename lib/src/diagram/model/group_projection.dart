import '../graph.dart';

/// A reversible view of collapsed groups. The canonical document is unchanged.
/// Only outermost collapsed groups become proxy nodes; original edge IDs survive
/// boundary redirection and internal edges are omitted from this view.
class GroupProjection {
  final DiagramGraph graph;
  final Map<String, DiagramGroup> proxies;
  final Map<String, String> representative;
  GroupProjection._(this.graph, this.proxies, this.representative);
  factory GroupProjection(DiagramGraph document) {
    final groups = {for (final g in document.groups) g.id: g};
    bool hiddenByAncestor(DiagramGroup group) {
      var parent = group.parentId;
      while (parent != null) {
        if (groups[parent]!.collapsed) return true;
        parent = groups[parent]!.parentId;
      }
      return false;
    }

    final proxies = {
      for (final g in groups.values)
        if (g.collapsed && !hiddenByAncestor(g)) g.id: g,
    };
    final representative = {for (final id in document.nodeIds) id: id};
    for (final g in proxies.values) {
      for (final id in document.groupMembers(g.id)) {
        representative[id] = g.id;
      }
    }
    final visibleGroups = groups.values
        .where((g) => !g.collapsed && !hiddenByAncestor(g))
        .toList();
    final nodes = representative.values.toSet().toList();
    return GroupProjection._(
      DiagramGraph(
        nodes: nodes,
        edges: [
          for (final e in document.edges)
            if (representative[e.source] == e.source &&
                    representative[e.target] == e.target ||
                representative[e.source] != representative[e.target])
              DiagramEdge(
                id: e.id,
                source: representative[e.source]!,
                target: representative[e.target]!,
                sourcePort: representative[e.source] == e.source
                    ? e.sourcePort
                    : null,
                targetPort: representative[e.target] == e.target
                    ? e.targetPort
                    : null,
                data: e.data,
                waypoints: e.waypoints,
              ),
        ],
        groups: [
          for (final g in visibleGroups)
            DiagramGroup(
              id: g.id,
              label: g.label,
              parentId: g.parentId,
              members: [
                ...g.members,
                for (final proxy in proxies.values)
                  if (proxy.parentId == g.id) proxy.id,
              ],
            ),
        ],
      ),
      Map.unmodifiable(proxies),
      Map.unmodifiable(representative),
    );
  }
}
