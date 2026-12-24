import 'diagram_history.dart';

/// Nested, synchronous edit transactions. Gestures can keep a transaction open
/// across frames; cancellation restores its snapshot and never adds undo steps.
class DiagramTransactions<S> {
  final S Function() capture;
  final void Function(S) restore;
  final bool Function(S, S) equivalent;
  final DiagramHistory<S> _history;
  final List<S> _frames = [];
  DiagramTransactions({
    required this.capture,
    required this.restore,
    required this.equivalent,
    int historyLimit = 100,
  }) : _history = DiagramHistory(historyLimit);
  bool get isActive => _frames.isNotEmpty;
  bool get canUndo => !isActive && _history.canUndo;
  bool get canRedo => !isActive && _history.canRedo;
  void record() {
    if (!isActive) _history.remember(capture());
  }

  void begin() => _frames.add(capture());
  void commit() {
    if (!isActive) throw StateError('No active transaction');
    final before = _frames.removeLast();
    if (!isActive && !equivalent(before, capture())) _history.remember(before);
  }

  void cancel() {
    if (!isActive) throw StateError('No active transaction');
    restore(_frames.removeLast());
  }

  void undo() {
    if (isActive) throw StateError('Finish the active transaction before undo');
    final previous = _history.undo(capture());
    if (previous != null) restore(previous);
  }

  void redo() {
    if (isActive) throw StateError('Finish the active transaction before redo');
    final next = _history.redo(capture());
    if (next != null) restore(next);
  }

  void clear() {
    _frames.clear();
    _history.clear();
  }
}
