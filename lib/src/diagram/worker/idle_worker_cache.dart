import 'dart:async';

/// Bounded idle resources only. Active workers remain exclusively owned by jobs.
class IdleWorkerCache<T extends Object> {
  final void Function(T) destroy;
  final int capacity;
  final Duration timeout;
  final _idle = <({String key, T worker, Timer expiry})>[];
  IdleWorkerCache({
    required this.destroy,
    this.capacity = 2,
    this.timeout = const Duration(seconds: 30),
  });

  T? take(String key) {
    final index = _idle.lastIndexWhere((entry) => entry.key == key);
    if (index < 0) return null;
    final entry = _idle.removeAt(index);
    entry.expiry.cancel();
    return entry.worker;
  }

  void release(String key, T worker) {
    if (capacity <= 0) {
      destroy(worker);
      return;
    }
    while (_idle.length >= capacity) {
      final oldest = _idle.removeAt(0);
      oldest.expiry.cancel();
      destroy(oldest.worker);
    }
    late Timer expiry;
    expiry = Timer(timeout, () {
      _idle.removeWhere((entry) => identical(entry.expiry, expiry));
      destroy(worker);
    });
    _idle.add((key: key, worker: worker, expiry: expiry));
  }

  void clear() {
    for (final entry in _idle) {
      entry.expiry.cancel();
      destroy(entry.worker);
    }
    _idle.clear();
  }
}
