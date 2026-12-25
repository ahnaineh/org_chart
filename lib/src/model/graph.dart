import 'dart:collection';
import '../geometry/geometry.dart';
import '../geometry/node_boundary.dart';

/// A named connection point on a node, expressed as a fraction of its bounds.
enum PortDirection { input, output, bidirectional }

class DiagramPort {
  final String id;
  final Offset alignment;
  final PortDirection direction;
  final String? dataType;

  /// Maximum incident endpoints, or null for unlimited connections.
  final int? capacity;

  /// Optional pixel offset from node top-left for dynamic socket rows.
  final Offset? offset;
  final NodeBoundary? boundary;
  const DiagramPort(
    this.id, {
    this.alignment = const Offset(1, .5),
    this.direction = PortDirection.bidirectional,
    this.dataType,
    this.capacity,
    this.offset,
    this.boundary,
  });
  Offset position(Size size) {
    final point =
        offset ?? Offset(size.width * alignment.dx, size.height * alignment.dy);
    return boundary?.project(size, point) ?? point;
  }
}

/// Topology is independent of widget instances, positions, and animation.
class DiagramEdge {
  final String id;
  final String source;
  final String target;
  final String? sourcePort;
  final String? targetPort;
  final Object? data;
  final List<Offset> waypoints;
  const DiagramEdge({
    required this.id,
    required this.source,
    required this.target,
    this.sourcePort,
    this.targetPort,
    this.data,
    this.waypoints = const [],
  });

  /// This edge attached to other endpoints, keeping its identity, data and
  /// waypoints. Ports that are not given are cleared.
  DiagramEdge between(
    String source,
    String target, {
    String? sourcePort,
    String? targetPort,
  }) => DiagramEdge(
    id: id,
    source: source,
    target: target,
    sourcePort: sourcePort,
    targetPort: targetPort,
    data: data,
    waypoints: waypoints,
  );

  DiagramEdge withWaypoints(Iterable<Offset> waypoints) => DiagramEdge(
    id: id,
    source: source,
    target: target,
    sourcePort: sourcePort,
    targetPort: targetPort,
    data: data,
    waypoints: List.unmodifiable(waypoints),
  );
}

/// A named set of nodes with a border around it. Groups can be nested.
class DiagramGroup {
  final String id;
  final String label;
  final String? parentId;
  final bool collapsed;

  /// Whether the group is a band along the whole diagram.
  final bool isLane;
  final Set<String> members;
  DiagramGroup({
    required this.id,
    required Iterable<String> members,
    this.label = '',
    this.parentId,
    this.collapsed = false,
    this.isLane = false,
  }) : members = Set.unmodifiable(members);

  /// A swimlane, such as for one department in a process. Lanes lie side by side
  /// in the order of their list, can be empty, and cannot be mixed with groups.
  DiagramGroup.lane({
    required String id,
    Iterable<String> members = const [],
    String label = '',
  }) : this(id: id, members: members, label: label, isLane: true);

  DiagramGroup copyWith({
    String? label,
    bool? collapsed,
    Iterable<String>? members,
  }) => DiagramGroup(
    id: id,
    label: label ?? this.label,
    parentId: parentId,
    collapsed: collapsed ?? this.collapsed,
    isLane: isLane,
    members: members ?? this.members,
  );

  /// This group nested under [parentId], or at the top level when null.
  DiagramGroup inside(String? parentId) => DiagramGroup(
    id: id,
    label: label,
    parentId: parentId,
    collapsed: collapsed,
    isLane: isLane,
    members: members,
  );
}

/// An immutable, indexed graph revision. Parallel edges and self loops are legal.
class DiagramGraph {
  final List<String> nodeIds;
  final List<DiagramEdge> edges;
  final List<DiagramGroup> groups;
  final Map<String, List<DiagramEdge>> incoming;
  final Map<String, List<DiagramEdge>> outgoing;

  factory DiagramGraph({
    required Iterable<String> nodes,
    Iterable<DiagramEdge> edges = const [],
    Iterable<DiagramGroup> groups = const [],
  }) {
    final ids = List<String>.of(nodes);
    final unique = ids.toSet();
    if (unique.length != ids.length || ids.any((id) => id.isEmpty)) {
      throw ArgumentError('Node IDs must be nonempty and unique.');
    }
    final links = [
      for (final e in edges)
        e.waypoints.isEmpty ? e : e.withWaypoints(e.waypoints),
    ];
    final edgeIds = <String>{};
    final incoming = {for (final id in ids) id: <DiagramEdge>[]};
    final outgoing = {for (final id in ids) id: <DiagramEdge>[]};
    for (final edge in links) {
      if (edge.waypoints.any((p) => !p.dx.isFinite || !p.dy.isFinite)) {
        throw ArgumentError('Invalid edge waypoint');
      }
      if (edge.id.isEmpty || !edgeIds.add(edge.id)) {
        throw ArgumentError('Edge IDs must be nonempty and unique: ${edge.id}');
      }
      if (!unique.contains(edge.source) || !unique.contains(edge.target)) {
        throw ArgumentError('Edge ${edge.id} refers to an unknown endpoint.');
      }
      outgoing[edge.source]!.add(edge);
      incoming[edge.target]!.add(edge);
    }
    final groupList = List<DiagramGroup>.of(groups);
    final groupIds = <String>{}, membership = <String>{};
    for (final group in groupList) {
      if (group.id.isEmpty ||
          !groupIds.add(group.id) ||
          unique.contains(group.id)) {
        throw ArgumentError(
          'Groups require unique IDs distinct from node IDs.',
        );
      }
      for (final id in group.members) {
        if (!unique.contains(id) || !membership.add(id)) {
          throw ArgumentError(
            'Group membership must reference existing nodes in only one group.',
          );
        }
      }
    }
    final byGroup = {for (final g in groupList) g.id: g};
    for (final group in groupList) {
      if (group.parentId != null && !byGroup.containsKey(group.parentId)) {
        throw ArgumentError('Unknown parent group');
      }
      final seen = <String>{group.id};
      var parent = group.parentId;
      while (parent != null) {
        if (!seen.add(parent)) throw ArgumentError('Cyclic group hierarchy');
        parent = byGroup[parent]!.parentId;
      }
      if (group.isLane != groupList.first.isLane ||
          group.isLane && group.parentId != null) {
        throw ArgumentError('Lanes cannot be mixed with groups or be nested');
      }
      if (!group.isLane &&
          group.members.isEmpty &&
          !groupList.any((g) => g.parentId == group.id)) {
        throw ArgumentError('Empty group');
      }
    }
    return DiagramGraph._(
      List.unmodifiable(groupList),
      List.unmodifiable(ids),
      List.unmodifiable(links),
      Map.unmodifiable(
        incoming.map((k, v) => MapEntry(k, List<DiagramEdge>.unmodifiable(v))),
      ),
      Map.unmodifiable(
        outgoing.map((k, v) => MapEntry(k, List<DiagramEdge>.unmodifiable(v))),
      ),
    );
  }
  DiagramGraph._(
    this.groups,
    this.nodeIds,
    this.edges,
    this.incoming,
    this.outgoing,
  );

  late final Map<String, DiagramEdge> _edgesById = {
    for (final edge in edges) edge.id: edge,
  };
  DiagramEdge? edgeById(String id) => _edgesById[id];

  /// Stable topological order; throws for ancestry cycles instead of hanging.
  List<String> topologicalOrder() {
    final degree = {for (final id in nodeIds) id: incoming[id]!.length};
    final ready = Queue<String>.of(nodeIds.where((id) => degree[id] == 0));
    final result = <String>[];
    while (ready.isNotEmpty) {
      final id = ready.removeFirst();
      result.add(id);
      for (final edge in outgoing[id]!) {
        degree[edge.target] = degree[edge.target]! - 1;
        if (degree[edge.target] == 0) ready.add(edge.target);
      }
    }
    if (result.length != nodeIds.length) {
      throw ArgumentError(
        'Ancestry contains a cycle involving ${degree.keys.where((id) => degree[id]! > 0).join(', ')}.',
      );
    }
    return result;
  }

  Map<String, int> levels() {
    final result = <String, int>{};
    for (final id in topologicalOrder()) {
      var level = 1;
      for (final edge in incoming[id]!) {
        final candidate = result[edge.source]! + 1;
        if (candidate > level) level = candidate;
      }
      result[id] = level;
    }
    return Map.unmodifiable(result);
  }

  /// This graph with a single parent for every node, and without cycles: the
  /// first edge that leads to a node wins. Trees are laid out along these edges,
  /// and any others are only drawn.
  late final DiagramGraph forest = _forest();
  DiagramGraph _forest() {
    final parents = <String, DiagramEdge>{};
    // The trees so far, as links that lead from a node towards its root.
    final above = <String, String>{};
    String rootOf(String id) {
      var root = id;
      while (above.containsKey(root)) {
        root = above[root]!;
      }
      while (id != root) {
        final next = above[id]!;
        above[id] = root;
        id = next;
      }
      return root;
    }

    for (final edge in edges) {
      if (parents.containsKey(edge.target)) continue;
      final root = rootOf(edge.source);
      if (root == edge.target) continue; // Closes a cycle.
      parents[edge.target] = edge;
      above[edge.target] = root;
    }
    if (parents.length == edges.length) return this;
    final kept = {for (final edge in parents.values) edge.id};
    return DiagramGraph(
      nodes: nodeIds,
      edges: edges.where((edge) => kept.contains(edge.id)),
      groups: groups,
    );
  }

  /// The position of every node when branches are read one after the other,
  /// each from its root down.
  late final Map<String, int> readingOrder = _readingOrder();
  Map<String, int> _readingOrder() {
    final order = <String, int>{};
    void read(String root) {
      final stack = [root];
      while (stack.isNotEmpty) {
        final id = stack.removeLast();
        if (order.containsKey(id)) continue;
        order[id] = order.length;
        stack.addAll(outgoing[id]!.reversed.map((edge) => edge.target));
      }
    }

    nodeIds.where((id) => incoming[id]!.isEmpty).forEach(read);
    nodeIds.forEach(read); // Cycles have no root.
    return Map.unmodifiable(order);
  }

  /// Collapse hides outgoing branches; a shared child remains reachable through
  /// another expanded parent. Rootless cyclic components receive a stable seed.
  Set<String> visibleNodes(Set<String> collapsed) {
    final visited = <String>{};
    final reached = <String>{};
    final seeds = nodeIds.where((id) => incoming[id]!.isEmpty).toList();
    void cover(String seed) {
      final queue = Queue<String>()..add(seed);
      while (queue.isNotEmpty) {
        final id = queue.removeFirst();
        if (!reached.add(id)) continue;
        queue.addAll(outgoing[id]!.map((e) => e.target));
      }
    }

    for (final seed in seeds) {
      cover(seed);
    }
    for (final id in nodeIds) {
      if (!reached.contains(id)) {
        seeds.add(id);
        cover(id);
      }
    }
    final queue = Queue<String>.of(seeds);
    while (queue.isNotEmpty) {
      final id = queue.removeFirst();
      if (!visited.add(id) || collapsed.contains(id)) continue;
      queue.addAll(outgoing[id]!.map((e) => e.target));
    }
    return Set.unmodifiable(visited);
  }

  Set<String> groupMembers(String id) {
    final byId = {for (final g in groups) g.id: g};
    if (!byId.containsKey(id)) throw ArgumentError('Unknown group $id');
    final result = <String>{}, queue = <String>[id];
    for (var i = 0; i < queue.length; i++) {
      result.addAll(byId[queue[i]]!.members);
      queue.addAll(
        groups.where((g) => g.parentId == queue[i]).map((g) => g.id),
      );
    }
    return Set.unmodifiable(result);
  }

  List<DiagramGroup> groupsForNodes(Set<String> ids) {
    final retained = groups
        .where((g) => g.isLane || groupMembers(g.id).any(ids.contains))
        .toList();
    final groupIds = retained.map((g) => g.id).toSet();
    return [
      for (final g in retained)
        g
            .copyWith(members: g.members.where(ids.contains))
            .inside(groupIds.contains(g.parentId) ? g.parentId : null),
    ];
  }

  DiagramGraph induced(Set<String> ids, {Set<String> collapsed = const {}}) =>
      DiagramGraph(
        nodes: nodeIds.where(ids.contains),
        groups: groupsForNodes(ids),
        edges: edges.where(
          (e) =>
              ids.contains(e.source) &&
              ids.contains(e.target) &&
              !collapsed.contains(e.source),
        ),
      );
}
