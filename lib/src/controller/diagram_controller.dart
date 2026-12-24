import 'dart:collection';
import 'base_controller.dart';
import '../model/node.dart';
import '../layout/layouts/tree_layout.dart';
import '../model/group_projection.dart';
import '../model/diagram_document.dart';
import 'dart:ui';
import '../editing/diagram_commands.dart';
import '../model/graph.dart';
import '../editing/connection_policy.dart';
import '../layout/layout.dart';
import '../layout/layouts/layered_layout.dart';
import '../layout/layouts/grouped_layout.dart';

enum NodeRemovalPolicy { detach, descendants, reconnect }

/// General directed diagrams, including multiple parents, parallel edges, cycles,
/// self loops, and disconnected components. Topology edits support undo/redo.
class DiagramController<E> extends BaseGraphController<E>
    implements DiagramConnectionTarget {
  DiagramLayout _layout;
  final List<DiagramPort> Function(E)? portsProvider;
  final ConnectionPolicy connectionPolicy;
  @override
  List<DiagramPort> portsFor(E item) => portsProvider?.call(item) ?? const [];
  @override
  ConnectionProblem? connectionProblem(
    DiagramEdge edge, {
    String? replacingId,
  }) {
    final next = DiagramGraph(
      nodes: graph.nodeIds,
      groups: graph.groups,
      edges: [...graph.edges.where((e) => e.id != replacingId), edge],
    );
    return connectionPolicy.validate(next, {
      for (final item in items) idProvider(item): portsFor(item),
    }, validatePorts: portsProvider != null || connectionPolicy.requirePorts);
  }

  final E Function(DiagramGroup group)? groupDataBuilder;
  Map<String, Node<E>> _groupNodes = {};
  DiagramDocument<E>? _scene;
  @override
  DiagramDocument<E> get sceneDocument => _scene ?? document;
  @override
  Node<E>? nodeById(String id) => super.nodeById(id) ?? _groupNodes[id];
  @override
  Iterable<Node<E>> get stateNodes => [
    ...super.stateNodes,
    ..._groupNodes.values,
  ];
  DiagramDocument<E> _project(List<E> items, DiagramGraph graph) {
    if (!graph.groups.any((g) => g.collapsed)) {
      return DiagramDocument(
        items: items,
        idProvider: idProvider,
        graph: graph,
      );
    }
    final projection = GroupProjection(graph);
    if (projection.proxies.isNotEmpty && groupDataBuilder == null) {
      throw StateError('Collapsed groups require groupDataBuilder');
    }
    final data = {for (final item in items) idProvider(item): item};
    for (final g in projection.proxies.values) {
      final value = groupDataBuilder!(g);
      if (idProvider(value) != g.id) {
        throw ArgumentError('Group data ID must equal its group ID');
      }
      data[g.id] = value;
    }
    return DiagramDocument(
      items: projection.graph.nodeIds.map((id) => data[id]!),
      idProvider: idProvider,
      graph: projection.graph,
    );
  }

  @override
  void commitGraph(
    List<E> data,
    DiagramGraph next, {
    bool relayout = true,
    bool center = false,
  }) {
    {
      final problem = connectionPolicy.validate(next, {
        for (final item in data) idProvider(item): portsFor(item),
      }, validatePorts: portsProvider != null || connectionPolicy.requirePorts);
      if (problem != null) throw ConnectionRejected(problem);
    }
    _project(
      data,
      next,
    ); // Validate view projection before recording or mutating.
    super.commitGraph(data, next, relayout: relayout, center: center);
  }

  void setGroupCollapsed(String id, bool collapsed) {
    if (!graph.groups.any((g) => g.id == id)) {
      throw ArgumentError('Unknown group $id');
    }
    replaceGroups([
      for (final g in graph.groups)
        DiagramGroup(
          id: g.id,
          label: g.label,
          parentId: g.parentId,
          members: g.members,
          collapsed: g.id == id ? collapsed : g.collapsed,
        ),
    ]);
  }

  @override
  void moveNode(String id, Offset position, {bool recordHistory = true}) {
    if (_groupNodes.containsKey(id)) {
      moveGroup(id, position - nodePosition(id));
    } else {
      super.moveNode(id, position, recordHistory: recordHistory);
    }
  }

  void moveGroup(String id, Offset delta) {
    final members = graph.groupMembers(id);
    transaction(() {
      for (final member in members) {
        super.moveNode(member, nodePosition(member) + delta);
      }
      if (_groupNodes.containsKey(id)) {
        super.moveNode(id, nodePosition(id) + delta);
      }
    });
  }

  DiagramController({
    required super.items,
    required super.idProvider,
    this.groupDataBuilder,
    this.portsProvider,
    this.connectionPolicy = const ConnectionPolicy(),
    List<DiagramEdge> edges = const [],
    List<DiagramGroup> groups = const [],
    DiagramLayout layout = const LayeredLayout(),
    super.spacing,
    super.runSpacing,
    super.axis,
    super.flow,
    super.levelAlignment,
    super.sizeChangeAction,
    super.sizeChangeThreshold,
    super.preserveManualPositionsOnSizeChange,
    super.collisionSettings,
    super.historyLimit,
  }) : _layout = layout {
    _initialEdges = edges;
    _initialGroups = groups;
    initializeGraph();
    {
      final problem = connectionPolicy.validate(graph, {
        for (final item in items) idProvider(item): portsFor(item),
      }, validatePorts: portsProvider != null || connectionPolicy.requirePorts);
      if (problem != null) throw ConnectionRejected(problem);
    }
    _initialEdges = null;
    _initialGroups = null;
  }

  /// Imports parent references once into the canonical edge collection.
  /// Subsequent topology changes use connect/reconnect/replaceEdges; editing an
  /// application data field does not silently overwrite graph connections.
  factory DiagramController.fromParents({
    required List<E> items,
    required String Function(E) idProvider,
    required String? Function(E) parentIdProvider,
    DiagramLayout layout = const TreeLayout(),
    double spacing = 20,
    double runSpacing = 50,
    GraphAxis axis = GraphAxis.vertical,
    GraphFlow flow = GraphFlow.startToEnd,
  }) => DiagramController<E>(
    items: items,
    idProvider: idProvider,
    layout: layout,
    spacing: spacing,
    runSpacing: runSpacing,
    axis: axis,
    flow: flow,
    edges: [
      for (final item in items)
        if (parentIdProvider(item) case final String parent)
          DiagramEdge(
            id: 'parent:${idProvider(item)}',
            source: parent,
            target: idProvider(item),
          ),
    ],
  );

  Map<String, List<Node<E>>> _children = {}, _parents = {};
  Map<String, int> _levels = {};
  @override
  void onGraphChanged() {
    _scene = _project(items, graph);
    final previous = _groupNodes;
    _groupNodes = {
      for (final item in _scene!.items)
        if (!graph.nodeIds.contains(idProvider(item)))
          idProvider(item): Node(
            data: item,
            position:
                previous[idProvider(item)]?.position ??
                lastLayout?.groupBounds[idProvider(item)]?.topLeft ??
                Offset.zero,
            renderPosition:
                previous[idProvider(item)]?.renderPosition ?? Offset.zero,
            size: previous[idProvider(item)]?.size ?? const Size(160, 80),
            requestedSize: previous[idProvider(item)]?.requestedSize,
          ),
    };
    final order = {
      for (var i = 0; i < nodes.length; i++) idProvider(nodes[i].data): i,
    };
    List<Node<E>> indexed(Iterable<String> ids) => List.unmodifiable(
      ids.toSet().map((id) => nodeById(id)!).toList()..sort(
        (a, b) =>
            order[idProvider(a.data)]!.compareTo(order[idProvider(b.data)]!),
      ),
    );
    _children = {
      for (final id in graph.nodeIds)
        id: indexed(graph.outgoing[id]!.map((e) => e.target)),
    };
    _parents = {
      for (final id in graph.nodeIds)
        id: indexed(graph.incoming[id]!.map((e) => e.source)),
    };
    _levels = {};
    final queue = Queue<String>();
    void seed(String id) {
      _levels[id] = 1;
      queue.add(id);
    }

    void visit() {
      while (queue.isNotEmpty) {
        final id = queue.removeFirst();
        for (final edge in graph.outgoing[id]!) {
          if (!_levels.containsKey(edge.target)) {
            _levels[edge.target] = _levels[id]! + 1;
            queue.add(edge.target);
          }
        }
      }
    }

    for (final id in graph.nodeIds.where((id) => graph.incoming[id]!.isEmpty)) {
      seed(id);
    }
    visit();
    for (final id in graph.nodeIds) {
      if (!_levels.containsKey(id)) {
        seed(id);
        visit();
      }
    }
  }

  /// Breadth-first display depth; rootless components use a stable seed.
  @override
  int getLevel(Node<E> node) => _levels[idProvider(node.data)] ?? 1;
  List<Node<E>> childrenOf(Node<E> node) =>
      _children[idProvider(node.data)] ?? const [];
  List<Node<E>> parentsOf(Node<E> node) =>
      _parents[idProvider(node.data)] ?? const [];
  bool isReachable(String source, String target) {
    final visited = <String>{source};
    final queue = <String>[source];
    for (var i = 0; i < queue.length; i++) {
      for (final e in graph.outgoing[queue[i]] ?? <DiagramEdge>[]) {
        if (e.target == target) return true;
        if (visited.add(e.target)) queue.add(e.target);
      }
    }
    return false;
  }

  @override
  void removeNodes(
    Set<String> ids, {
    NodeRemovalPolicy policy = NodeRemovalPolicy.detach,
  }) {
    final removing = ids.where((id) => nodeById(id) != null).toSet();
    if (removing.isEmpty) return;
    if (policy == NodeRemovalPolicy.descendants) {
      final queue = removing.toList();
      for (var i = 0; i < queue.length; i++) {
        for (final e in graph.outgoing[queue[i]]!) {
          if (removing.add(e.target)) queue.add(e.target);
        }
      }
    }
    final edges = graph.edges
        .where(
          (e) => !removing.contains(e.source) && !removing.contains(e.target),
        )
        .toList();
    if (policy == NodeRemovalPolicy.reconnect) {
      final pairs = {for (final e in edges) (e.source, e.target)};
      final edgeIds = graph.edges.map((e) => e.id).toSet();
      var serial = 0;
      for (final source in graph.nodeIds.where(
        (id) => !removing.contains(id),
      )) {
        final seen = <String>{};
        final queue = graph.outgoing[source]!
            .where((e) => removing.contains(e.target))
            .map((e) => e.target)
            .toList();
        for (var i = 0; i < queue.length; i++) {
          if (!seen.add(queue[i])) continue;
          for (final e in graph.outgoing[queue[i]]!) {
            if (removing.contains(e.target)) {
              queue.add(e.target);
            } else if (pairs.add((source, e.target))) {
              String id;
              do {
                id = 'bridge:${serial++}';
              } while (edgeIds.contains(id));
              edgeIds.add(id);
              edges.add(DiagramEdge(id: id, source: source, target: e.target));
            }
          }
        }
      }
    }
    final data = items.where((e) => !removing.contains(idProvider(e))).toList();
    commitGraph(
      data,
      DiagramGraph(
        nodes: data.map(idProvider),
        edges: edges,
        groups: graph.groupsForNodes(data.map(idProvider).toSet()),
      ),
    );
  }

  @override
  double get layoutPadding => 64;
  List<DiagramEdge>? _initialEdges;
  List<DiagramGroup>? _initialGroups;
  @override
  DiagramGraph buildGraph(List<E> items) {
    final ids = items.map(idProvider).toSet();
    return DiagramGraph(
      nodes: items.map(idProvider),
      groups: _initialGroups ?? graph.groupsForNodes(ids),
      edges:
          _initialEdges ??
          graph.edges.where(
            (e) => ids.contains(e.source) && ids.contains(e.target),
          ),
    );
  }

  @override
  DiagramLayout get layoutAlgorithm => sceneGraph.groups.isEmpty
      ? _layout
      : GroupedLayout(inner: _layout, outer: _layout);
  set layoutAlgorithm(DiagramLayout value) {
    _layout = value;
    requestLayout();
  }

  void replaceEdges(List<DiagramEdge> edges, {bool relayout = true}) =>
      commitGraph(
        items,
        DiagramGraph(nodes: graph.nodeIds, edges: edges, groups: graph.groups),
        relayout: relayout,
      );
  void replaceGroups(List<DiagramGroup> groups) => commitGraph(
    items,
    DiagramGraph(nodes: graph.nodeIds, edges: graph.edges, groups: groups),
  );
  @override
  Set<String> get connectionIds => graph.edges.map((e) => e.id).toSet();
  @override
  void connect(DiagramEdge edge) => replaceEdges([...graph.edges, edge]);
  @override
  DiagramEdge edgeById(String id) => graph.edges.firstWhere(
    (e) => e.id == id,
    orElse: () => throw ArgumentError('Unknown edge $id'),
  );
  @override
  void setEdgeWaypoints(String id, List<Offset> points) {
    if (!graph.edges.any((e) => e.id == id)) {
      throw ArgumentError('Unknown edge $id');
    }
    replaceEdges([
      for (final e in graph.edges)
        DiagramEdge(
          id: e.id,
          source: e.source,
          target: e.target,
          sourcePort: e.sourcePort,
          targetPort: e.targetPort,
          data: e.data,
          waypoints: e.id == id ? points : e.waypoints,
        ),
    ], relayout: false);
  }

  void disconnect(String edgeId) =>
      replaceEdges(graph.edges.where((e) => e.id != edgeId).toList());
  @override
  void reconnect(
    String edgeId, {
    required String source,
    required String target,
    String? sourcePort,
    String? targetPort,
  }) {
    if (!graph.edges.any((e) => e.id == edgeId)) {
      throw ArgumentError('Unknown edge $edgeId');
    }
    replaceEdges(
      graph.edges
          .map(
            (e) => e.id == edgeId
                ? DiagramEdge(
                    id: e.id,
                    source: source,
                    target: target,
                    sourcePort: sourcePort,
                    targetPort: targetPort,
                    data: e.data,
                    waypoints: e.waypoints,
                  )
                : e,
          )
          .toList(),
    );
  }
}
