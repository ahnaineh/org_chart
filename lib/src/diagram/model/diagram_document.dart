import '../graph.dart';

/// Immutable application data and topology. Contains no widget, camera or
/// transient rendering state. Data values themselves must be immutable.
class DiagramDocument<E> {
  final List<E> items;
  final DiagramGraph graph;
  final Map<String, E> _byId;

  factory DiagramDocument({
    required Iterable<E> items,
    required String Function(E) idProvider,
    required DiagramGraph graph,
  }) {
    final values = List<E>.unmodifiable(items);
    final index = <String, E>{};
    for (final item in values) {
      final id = idProvider(item);
      if (id.isEmpty || index.containsKey(id)) {
        throw ArgumentError('Document IDs must be unique and nonempty: $id');
      }
      index[id] = item;
    }
    final graphIds = graph.nodeIds.toSet();
    if (index.length != graphIds.length ||
        !index.keys.every(graphIds.contains)) {
      throw ArgumentError('Document data and topology IDs differ.');
    }
    return DiagramDocument._(values, graph, Map.unmodifiable(index));
  }
  DiagramDocument._(this.items, this.graph, this._byId);
  E? itemById(String id) => _byId[id];
}
