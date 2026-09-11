/// Bounded snapshot history. Knows nothing about widgets, graphs, or cameras.
class DiagramHistory<T> {
  final int limit;
  final List<T> _undo = [], _redo = [];
  DiagramHistory(this.limit) {
    if (limit < 0) throw ArgumentError.value(limit, 'limit');
  }
  bool get canUndo => _undo.isNotEmpty;
  bool get canRedo => _redo.isNotEmpty;
  void remember(T value) {
    _redo.clear();
    if (limit == 0) return;
    _undo.add(value);
    if (_undo.length > limit) _undo.removeAt(0);
  }

  T? undo(T current) {
    if (!canUndo) return null;
    _redo.add(current);
    return _undo.removeLast();
  }

  T? redo(T current) {
    if (!canRedo) return null;
    _undo.add(current);
    return _redo.removeLast();
  }

  void clear() {
    _undo.clear();
    _redo.clear();
  }
}
