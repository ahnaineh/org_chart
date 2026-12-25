import '../controller/graph_controller.dart';
import '../layout/layout.dart';
import '../layout/layouts/genogram_layout.dart';
import '../model/graph.dart';
import '../model/node.dart';
import 'genogram_relationships.dart';
import 'genogram_style.dart';

/// Controls a family tree with two parents per person and marriages.
///
/// References to people who are not among the items are ignored.
class GenogramController<E> extends GraphController<E> {
  /// The IDs of a person's parents, or null when unknown.
  final String? Function(E) fatherOf, motherOf;

  /// The IDs of a person's spouses. Naming the marriage on one side is enough.
  final List<String>? Function(E) spousesOf;

  /// The state of a marriage; [MarriageStatus.married] when null.
  final MarriageStatus Function(E person, E spouse)? marriageStatusOf;

  GenogramController({
    required super.items,
    required super.idOf,
    required this.fatherOf,
    required this.motherOf,
    required this.spousesOf,
    this.marriageStatusOf,
    GenogramStyle style = const GenogramStyle(),
    double? spouseSpacing,
    super.orientation,
    super.levelAlignment,
    super.spacing = 30,
    super.levelSpacing = 60,
    super.sizeChange,
    super.historyLimit,
  }) : _style = style,
       _spouseSpacing = spouseSpacing ?? spacing {
    _validate(_spouseSpacing);
    initializeGraph();
  }

  /// Gap between spouses.
  double get spouseSpacing => _spouseSpacing;
  double _spouseSpacing;
  set spouseSpacing(double value) {
    _validate(value);
    if (value == _spouseSpacing) return;
    _spouseSpacing = value;
    requestLayout();
  }

  static void _validate(double spacing) {
    if (!spacing.isFinite || spacing < 0) {
      throw ArgumentError.value(spacing, 'spouseSpacing');
    }
  }

  GenogramStyle get style => _style;
  GenogramStyle _style;
  set style(GenogramStyle value) {
    if (identical(value, _style)) return;
    _style = value;
    _defaultRelationships = null;
    notifyListeners();
  }

  @override
  GenogramRelationships<E> get defaultRelationships =>
      _defaultRelationships ??= GenogramRelationships(
        fatherOf: fatherOf,
        motherOf: motherOf,
        spousesOf: spousesOf,
        marriageStatusOf: marriageStatusOf,
        style: style,
      );
  GenogramRelationships<E>? _defaultRelationships;

  @override
  DiagramLayout get defaultLayout =>
      GenogramLayout(marriages: marriages, spouseSpacing: spouseSpacing);

  @override
  DiagramGraph buildGraph(List<E> items) {
    final ids = items.map(idOf).toSet();
    return DiagramGraph(
      nodes: ids,
      edges: [
        for (final item in items)
          for (final parent in {fatherOf(item), motherOf(item)}.nonNulls)
            if (ids.contains(parent))
              DiagramEdge(
                id: 'ancestry:$parent:${idOf(item)}',
                source: parent,
                target: idOf(item),
              ),
      ],
    )..topologicalOrder(); // Rejects people who are their own ancestor.
  }

  Map<String, int> _levels = {};
  Map<String, Set<String>> _spouses = {};

  @override
  void onGraphChanged() {
    _levels = graph.levels();
    _spouses = {for (final id in graph.nodeIds) id: {}};
    for (final person in nodes) {
      for (final spouse in spousesOf(person.data) ?? const <String>[]) {
        if (spouse == person.id) {
          throw ArgumentError('$spouse cannot be their own spouse');
        }
        if (nodeById(spouse) == null) continue;
        _spouses[person.id]!.add(spouse);
        _spouses[spouse]!.add(person.id);
      }
    }
  }

  /// Each married couple once, in a stable order.
  List<(String, String)> get marriages => [
    for (final id in _spouses.keys.toList()..sort())
      for (final spouse in _spouses[id]!.toList()..sort())
        if (id.compareTo(spouse) < 0) (id, spouse),
  ];

  /// The generation of a person, starting at 1.
  @override
  int levelOf(String id) => _levels[id] ?? 1;
  List<Node<E>> parentsOf(String id) => [
    for (final e in graph.incoming[id] ?? const <DiagramEdge>[])
      nodeById(e.source)!,
  ];
  List<Node<E>> childrenOf(String id) => [
    for (final e in graph.outgoing[id] ?? const <DiagramEdge>[])
      nodeById(e.target)!,
  ];
  List<Node<E>> marriedTo(String id) => [
    for (final spouse in _spouses[id] ?? const <String>{}) nodeById(spouse)!,
  ];
}
