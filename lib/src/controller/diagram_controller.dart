import 'dart:collection';
import 'dart:ui';
import '../editing/connection_policy.dart';
import '../layout/layout.dart';
import '../layout/layouts/grouped_layout.dart';
import '../layout/layouts/layered_layout.dart';
import '../layout/layouts/swimlane_layout.dart';
import '../layout/layouts/tree_layout.dart';
import '../model/diagram_document.dart';
import '../model/graph.dart';
import '../model/group_projection.dart';
import '../model/node.dart';
import '../relationships/relationships.dart';
import 'graph_controller.dart';

/// What happens to the connections of removed nodes.
enum NodeRemovalPolicy {
  /// Remove them, leaving the children behind as roots.
  detach,

  /// Also remove everything below.
  descendants,

  /// Connect the parents of removed nodes to their children.
  reconnect,
}

/// Controls a tree or a directed graph.
///
/// Use [DiagramController.tree] when every item names its parent, as in an
/// organization chart. The default constructor takes explicit [edges] and
/// supports several parents, parallel edges, cycles, self loops and groups.
class DiagramController<E> extends GraphController<E> {
  /// Rules that every connection must satisfy.
  final ConnectionPolicy connectionPolicy;

  /// Creates the item that stands in for a collapsed group. Its ID must be the
  /// group's ID.
  final E Function(DiagramGroup group)? groupItemOf;

  /// Reads an item's parent in diagrams made with [DiagramController.tree].
  final String? Function(E)? parentIdOf;

  DiagramController({
    required super.items,
    required super.idOf,
    List<DiagramEdge> edges = const [],
    List<DiagramGroup> groups = const [],
    super.portsOf,
    this.groupItemOf,
    this.connectionPolicy = const ConnectionPolicy(),
    DiagramLayout layout = const LayeredLayout(),
    super.orientation,
    super.levelAlignment,
    super.spacing,
    super.levelSpacing,
    super.sizeChange,
    super.historyLimit,
  }) : parentIdOf = null,
       defaultLayout = layout,
       defaultRelationships = GraphRelationships<E>() {
    _initialize(edges, groups);
  }

  /// Controls a tree in which [parentIdOf] returns the ID of an item's parent,
  /// or null for a root. A parent that is not among the items is ignored until
  /// it is added.
  ///
  /// Connections follow the items: adding an item, or replacing one whose
  /// parent has changed, updates the tree. Connections edited in the diagram
  /// are kept while the item still names the same parent.
  DiagramController.tree({
    required super.items,
    required super.idOf,
    required String? Function(E) this.parentIdOf,
    List<DiagramGroup> groups = const [],
    super.portsOf,
    this.groupItemOf,
    this.connectionPolicy = const ConnectionPolicy(),
    DiagramLayout layout = const TreeLayout(),
    super.orientation,
    super.levelAlignment,
    super.spacing,
    super.levelSpacing,
    super.sizeChange,
    super.historyLimit,
  }) : defaultLayout = layout,
       defaultRelationships = TreeRelationships<E>() {
    final ids = items.map(idOf).toSet();
    _initialize([
      for (final item in items)
        if (_parentEdge(item, ids) case final edge?) edge,
    ], groups);
  }

  void _initialize(List<DiagramEdge> edges, List<DiagramGroup> groups) {
    _initial = DiagramGraph(
      nodes: items.map(idOf),
      edges: edges,
      groups: groups,
    );
    initializeGraph();
    _initial = null;
    _checkConnections(items, graph);
  }

  DiagramGraph? _initial;

  /// Someone in a tree belongs to one parent. Further connections, such as to a
  /// second manager, are only drawn.
  @override
  DiagramGraph hierarchyOf(DiagramGraph graph) =>
      parentIdOf == null ? graph : graph.forest;

  @override
  final DiagramLayout defaultLayout;
  @override
  final DiagramRelationships<E> defaultRelationships;
  @override
  DiagramLayout get effectiveLayout {
    final layout = this.layout, groups = sceneGraph.groups;
    if (groups.isEmpty || layout.arrangesGroups) return layout;
    return !groups.first.isLane
        ? GroupedLayout(inner: layout, outer: layout)
        : layout is LayeredLayout
        ? SwimlaneLayout(base: layout)
        : const SwimlaneLayout();
  }

  // Topology

  static String _parentEdgeId(String child) => 'parent:$child';
  DiagramEdge? _parentEdge(E item, Set<String> ids) {
    final parent = parentIdOf!(item), id = idOf(item);
    if (parent == null || !ids.contains(parent)) return null;
    return DiagramEdge(id: _parentEdgeId(id), source: parent, target: id);
  }

  @override
  DiagramGraph buildGraph(List<E> items) {
    if (_initial case final initial?) return initial;
    final ids = items.map(idOf).toSet();
    // Items whose parent is new to the diagram, or is not the one they named
    // before, take their connection from the data again.
    final attached = {
      if (parentIdOf case final parentIdOf?)
        for (final item in items)
          if (document.itemById(idOf(item)) case final old
              when old == null ||
                  parentIdOf(old) != parentIdOf(item) ||
                  document.itemById(parentIdOf(item) ?? '') == null)
            _parentEdgeId(idOf(item)): _parentEdge(item, ids),
    };
    final kept = graph.edges.where(
      (edge) =>
          !attached.containsKey(edge.id) &&
          ids.contains(edge.source) &&
          ids.contains(edge.target),
    );
    bool isParent(DiagramEdge edge) => edge.id == _parentEdgeId(edge.target);
    return DiagramGraph(
      nodes: items.map(idOf),
      groups: graph.groupsForNodes(ids),
      // The first edge to a node is the one from its parent.
      edges: [
        ...kept.where(isParent),
        ...attached.values.nonNulls,
        ...kept.where((edge) => !isParent(edge)),
      ],
    );
  }

  @override
  void commitGraph(
    List<E> data,
    DiagramGraph next, {
    bool relayout = true,
    bool center = false,
  }) {
    _checkConnections(data, next);
    _project(data, next); // Fails before anything is recorded or changed.
    super.commitGraph(data, next, relayout: relayout, center: center);
  }

  void _checkConnections(List<E> data, DiagramGraph next) {
    if (_validate(data, next) case final problem?) {
      throw ConnectionRejected(problem);
    }
  }

  ConnectionProblem? _validate(List<E> data, DiagramGraph next) =>
      connectionPolicy.validate(
        next,
        portsOf == null
            ? const {}
            : {for (final item in data) idOf(item): portsOf!(item)},
        validatePorts: portsOf != null || connectionPolicy.requirePorts,
      );

  /// Why [edge] may not be added, or may not replace the edge with the ID
  /// [replacing]; null when it is allowed.
  ConnectionProblem? connectionProblem(DiagramEdge edge, {String? replacing}) =>
      _validate(
        items,
        DiagramGraph(
          nodes: graph.nodeIds,
          groups: graph.groups,
          edges: [...graph.edges.where((e) => e.id != replacing), edge],
        ),
      );

  void setEdges(Iterable<DiagramEdge> edges, {bool relayout = true}) =>
      commitGraph(
        items,
        DiagramGraph(nodes: graph.nodeIds, edges: edges, groups: graph.groups),
        relayout: relayout,
      );
  void connect(DiagramEdge edge) => setEdges([...graph.edges, edge]);
  void disconnect(String edgeId) =>
      setEdges(graph.edges.where((e) => e.id != edgeId));

  /// Attaches an edge to other endpoints. Ports that are not given are cleared.
  void reconnect(
    String edgeId, {
    required String source,
    required String target,
    String? sourcePort,
    String? targetPort,
  }) => _updateEdge(
    edgeId,
    (edge) => edge.between(
      source,
      target,
      sourcePort: sourcePort,
      targetPort: targetPort,
    ),
  );

  /// Forces an edge through [points], in document coordinates.
  void setEdgeWaypoints(String edgeId, List<Offset> points) => _updateEdge(
    edgeId,
    (edge) => edge.withWaypoints(points),
    relayout: false,
  );

  void _updateEdge(
    String id,
    DiagramEdge Function(DiagramEdge) update, {
    bool relayout = true,
  }) {
    if (graph.edgeById(id) == null) throw ArgumentError('Unknown edge $id');
    setEdges([
      for (final edge in graph.edges) edge.id == id ? update(edge) : edge,
    ], relayout: relayout);
  }

  @override
  void removeNodes(
    Set<String> ids, {
    NodeRemovalPolicy policy = NodeRemovalPolicy.detach,
  }) {
    final removing = ids.where((id) => nodeById(id) != null).toSet();
    if (removing.isEmpty) return;
    if (policy == NodeRemovalPolicy.descendants) {
      final queue = removing.toList(), hierarchy = hierarchyOf(graph);
      for (var i = 0; i < queue.length; i++) {
        for (final edge in hierarchy.outgoing[queue[i]]!) {
          if (removing.add(edge.target)) queue.add(edge.target);
        }
      }
    }
    final data = items.where((e) => !removing.contains(idOf(e))).toList();
    commitGraph(
      data,
      DiagramGraph(
        nodes: data.map(idOf),
        edges: [
          for (final edge in graph.edges)
            if (!removing.contains(edge.source) &&
                !removing.contains(edge.target))
              edge,
          if (policy == NodeRemovalPolicy.reconnect) ..._bridges(removing),
        ],
        groups: graph.groupsForNodes(data.map(idOf).toSet()),
      ),
    );
  }

  /// Direct edges replacing the paths that lead through [removing].
  Iterable<DiagramEdge> _bridges(Set<String> removing) sync* {
    final connected = {for (final e in graph.edges) (e.source, e.target)};
    var serial = 0;
    for (final source in graph.nodeIds) {
      if (removing.contains(source)) continue;
      final queue = [
        for (final e in graph.outgoing[source]!)
          if (removing.contains(e.target)) e.target,
      ];
      final seen = <String>{};
      for (var i = 0; i < queue.length; i++) {
        if (!seen.add(queue[i])) continue;
        for (final e in graph.outgoing[queue[i]]!) {
          if (removing.contains(e.target)) {
            queue.add(e.target);
          } else if (connected.add((source, e.target))) {
            while (graph.edgeById('bridge:$serial') != null) {
              serial++;
            }
            yield DiagramEdge(
              id: 'bridge:${serial++}',
              source: source,
              target: e.target,
            );
          }
        }
      }
    }
  }

  // Navigation

  Map<String, int> _levels = {}, _order = {};

  /// Breadth-first depth from the roots, starting at 1.
  @override
  int levelOf(String id) => _levels[id] ?? 1;

  List<Node<E>> childrenOf(String id) => _adjacent(graph.outgoing[id], true);
  List<Node<E>> parentsOf(String id) => _adjacent(graph.incoming[id], false);
  List<Node<E>> _adjacent(List<DiagramEdge>? edges, bool outgoing) {
    if (edges == null || edges.isEmpty) return const [];
    final ids = {for (final e in edges) outgoing ? e.target : e.source}.toList()
      ..sort((a, b) => _order[a]!.compareTo(_order[b]!));
    return [for (final id in ids) nodeById(id)!];
  }

  /// Whether a directed path of at least one edge leads from [source] to
  /// [target].
  bool isReachable(String source, String target) {
    final visited = <String>{}, queue = [source];
    for (var i = 0; i < queue.length; i++) {
      for (final e in graph.outgoing[queue[i]] ?? const <DiagramEdge>[]) {
        if (e.target == target) return true;
        if (visited.add(e.target)) queue.add(e.target);
      }
    }
    return false;
  }

  @override
  void onGraphChanged() {
    _projectGroups();
    _order = {for (final (i, id) in graph.nodeIds.indexed) id: i};
    _levels = {};
    final hierarchy = hierarchyOf(graph);
    void search(Iterable<String> roots) {
      final queue = Queue.of(roots);
      for (final id in roots) {
        _levels[id] = 1;
      }
      while (queue.isNotEmpty) {
        final id = queue.removeFirst();
        for (final edge in hierarchy.outgoing[id]!) {
          if (_levels.containsKey(edge.target)) continue;
          _levels[edge.target] = _levels[id]! + 1;
          queue.add(edge.target);
        }
      }
    }

    search([
      for (final id in graph.nodeIds)
        if (hierarchy.incoming[id]!.isEmpty) id,
    ]);
    // Cycles without a root start at their first node.
    for (final id in graph.nodeIds) {
      if (!_levels.containsKey(id)) search([id]);
    }
  }

  // Groups

  DiagramDocument<E>? _scene;
  Map<String, Node<E>> _groupNodes = {};
  @override
  DiagramDocument<E> get sceneDocument => _scene ?? document;
  @override
  Node<E>? nodeById(String id) => super.nodeById(id) ?? _groupNodes[id];
  @override
  Iterable<Node<E>> get placedNodes => _groupNodes.isEmpty
      ? super.placedNodes
      : super.placedNodes.followedBy(_groupNodes.values);

  void setGroups(Iterable<DiagramGroup> groups) => commitGraph(
    items,
    DiagramGraph(nodes: graph.nodeIds, edges: graph.edges, groups: groups),
  );

  /// Moves nodes into a group or lane, or out of all when [groupId] is null.
  void moveToGroup(Set<String> nodes, String? groupId) {
    if (groupId != null && !graph.groups.any((g) => g.id == groupId)) {
      throw ArgumentError('Unknown group $groupId');
    }
    setGroups([
      for (final g in graph.groups)
        g.copyWith(
          members: {
            ...g.members.difference(nodes),
            if (g.id == groupId) ...nodes,
          },
        ),
    ]);
  }

  /// The lane at [point], in document coordinates.
  DiagramGroup? laneAt(Offset point) {
    final bounds = groupBounds;
    return graph.groups
        .where((g) => g.isLane && bounds[g.id]?.contains(point) == true)
        .firstOrNull;
  }

  /// Adds an item at [position] and selects it. In a lane, it becomes a member
  /// and is arranged with the others.
  void insertItem(E item, Offset position) => transaction(() {
    final id = idOf(item), lane = laneAt(position);
    upsertItem(item, relayout: false);
    if (lane != null) moveToGroup({id}, lane.id);
    moveNode(id, position);
    select([id]);
  });

  /// Shows a group as a single node, made by [groupItemOf], or expands it.
  void setGroupCollapsed(String id, bool collapsed) {
    if (!graph.groups.any((g) => g.id == id)) {
      throw ArgumentError('Unknown group $id');
    }
    setGroups([
      for (final g in graph.groups)
        g.id == id ? g.copyWith(collapsed: collapsed) : g,
    ]);
  }

  @override
  void moveNode(String id, Offset position) {
    if (_groupNodes[id] case final group?) {
      moveGroup(id, position - group.position);
    } else {
      super.moveNode(id, position);
    }
  }

  void moveGroup(String id, Offset delta) {
    final members = graph.groupMembers(id);
    transaction(() {
      for (final member in [...members, if (_groupNodes.containsKey(id)) id]) {
        super.moveNode(member, nodeById(member)!.position + delta);
      }
    });
  }

  DiagramDocument<E> _project(List<E> items, DiagramGraph graph) {
    if (!graph.groups.any((g) => g.collapsed)) {
      return DiagramDocument(items: items, idOf: idOf, graph: graph);
    }
    final projection = GroupProjection(graph);
    final data = {for (final item in items) idOf(item): item};
    for (final group in projection.proxies.values) {
      final item = switch (groupItemOf) {
        null => throw StateError('Collapsed groups require groupItemOf'),
        final build => build(group),
      };
      if (idOf(item) != group.id) {
        throw ArgumentError('The item of a group must have the group ID');
      }
      data[group.id] = item;
    }
    return DiagramDocument(
      items: projection.graph.nodeIds.map((id) => data[id] as E),
      idOf: idOf,
      graph: projection.graph,
    );
  }

  void _projectGroups() {
    final scene = _scene = _project(items, graph);
    final previous = _groupNodes;
    _groupNodes = {
      if (!identical(scene.graph, graph))
        for (final item in scene.items)
          if (super.nodeById(idOf(item)) == null)
            idOf(item):
                previous[idOf(item)]?.withData(item) ??
                Node(
                  id: idOf(item),
                  data: item,
                  position:
                      lastLayout?.groupBounds[idOf(item)]?.topLeft ??
                      Offset.zero,
                  size: const Size(160, 80),
                ),
    };
  }
}
