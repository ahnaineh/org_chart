import 'dart:async';

/// Keeps a few finished workers for the next job, for a limited time.
class IdleWorkerCache<T extends Object> {
  final void Function(T) destroy;
  final int capacity;
  final Duration timeout;
  final _idle = <({T worker, Timer expiry})>[];
  IdleWorkerCache({
    required this.destroy,
    this.capacity = 2,
    this.timeout = const Duration(seconds: 30),
  });

  T? take() {
    if (_idle.isEmpty) return null;
    final entry = _idle.removeLast();
    entry.expiry.cancel();
    return entry.worker;
  }

  void release(T worker) {
    if (_idle.length >= capacity) {
      if (_idle.isEmpty) return destroy(worker);
      final oldest = _idle.removeAt(0);
      oldest.expiry.cancel();
      destroy(oldest.worker);
    }
    _idle.add((
      worker: worker,
      expiry: Timer(timeout, () {
        _idle.removeWhere((entry) => identical(entry.worker, worker));
        destroy(worker);
      }),
    ));
  }
}
