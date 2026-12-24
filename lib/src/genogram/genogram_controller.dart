import '../controller/base_controller.dart';
import '../model/node.dart';
import '../model/graph.dart';
import '../layout/layout.dart';
import '../layout/layouts/genogram_layout.dart';

class GenogramController<E> extends BaseGraphController<E> {
  final String? Function(E) fatherProvider;
  final String? Function(E) motherProvider;
  final List<String>? Function(E) spousesProvider;
  final int Function(E) genderProvider;
  double _spouseSpacing;
  Map<String, int> _levels = {};
  Map<String, List<String>> _spouses = {};
  List<(String, String)> _unions = [];
  GenogramController({
    required super.items,
    required super.idProvider,
    required this.fatherProvider,
    required this.motherProvider,
    required this.spousesProvider,
    required this.genderProvider,
    super.spacing = 30,
    super.runSpacing = 60,
    super.axis,
    super.flow,
    super.levelAlignment,
    super.sizeChangeAction,
    super.sizeChangeThreshold,
    super.preserveManualPositionsOnSizeChange,
    super.collisionSettings,
    super.historyLimit,
    double? spouseSpacing,
  }) : _spouseSpacing = spouseSpacing ?? 30 {
    _spouseSpacing = spouseSpacing ?? spacing;
    if (!this.spouseSpacing.isFinite || this.spouseSpacing < 0) {
      throw ArgumentError.value(spouseSpacing, 'spouseSpacing');
    }
    initializeGraph();
  }
  double get spouseSpacing => _spouseSpacing;
  set spouseSpacing(double value) {
    if (!value.isFinite || value < 0) {
      throw ArgumentError.value(value, 'spouseSpacing');
    }
    _spouseSpacing = value;
    requestLayout();
  }

  List<(String, String)> get unions => List.unmodifiable(_unions);
  @override
  DiagramLayout get layoutAlgorithm =>
      GenogramLayout(unions: unions, spouseSpacing: spouseSpacing);
  @override
  DiagramGraph buildGraph(List<E> items) {
    final ids = items.map(idProvider).toSet();
    final edges = <DiagramEdge>[];
    for (final item in items) {
      final id = idProvider(item);
      for (final parent in {fatherProvider(item), motherProvider(item)}) {
        if (parent != null && ids.contains(parent)) {
          edges.add(
            DiagramEdge(
              id: 'ancestry:${edges.length}',
              source: parent,
              target: id,
            ),
          );
        }
      }
      if ((spousesProvider(item) ?? []).contains(id)) {
        throw ArgumentError('A person cannot be their own spouse: $id');
      }
    }
    final result = DiagramGraph(nodes: items.map(idProvider), edges: edges);
    result.topologicalOrder();
    return result;
  }

  @override
  void onGraphChanged() {
    _levels = graph.levels();
    _spouses = {for (final id in graph.nodeIds) id: []};
    final pairs = <(String, String)>{};
    for (final n in nodes) {
      final id = idProvider(n.data);
      for (final other in spousesProvider(n.data) ?? <String>[]) {
        if (!graph.incoming.containsKey(other) || other == id) continue;
        final pair = id.compareTo(other) < 0 ? (id, other) : (other, id);
        if (pairs.add(pair)) {
          _spouses[id]!.add(other);
          _spouses[other]!.add(id);
        }
      }
    }
    _unions = pairs.toList()
      ..sort((a, b) {
        final first = a.$1.compareTo(b.$1);
        return first == 0 ? a.$2.compareTo(b.$2) : first;
      });
  }

  @override
  int getLevel(Node<E> node) => _levels[idProvider(node.data)] ?? 1;
  bool isMale(E data) => genderProvider(data) == 0;
  bool isFemale(E data) => genderProvider(data) == 1;
  List<Node<E>> getParents(Node<E> node) => graph
      .incoming[idProvider(node.data)]!
      .map((e) => nodeById(e.source)!)
      .toList();
  List<Node<E>> getChildren(List<Node<E>> parents) {
    final ids = {
      for (final n in parents)
        for (final e in graph.outgoing[idProvider(n.data)]!) e.target,
    };
    return nodes.where((n) => ids.contains(idProvider(n.data))).toList();
  }

  List<Node<E>> getSpouseList(E data) =>
      (_spouses[idProvider(data)] ?? []).map((id) => nodeById(id)!).toList();
}
