import '../worker/message_execution.dart';
import '../worker/message_executor_native.dart'
    if (dart.library.js_interop) '../worker/message_executor_web.dart';

/// One resumable geometry operation. The owner resolves domain attachments;
/// built-in numeric operations can execute remotely without application data.
class RoutingStep<T> {
  final T Function() compute;
  final Map<String, Object?> Function() encode;
  final T Function(Map) decode;
  final Future<T> Function(RoutingSession)? remote;

  /// Run on this isolate, yielding between steps. Suits many small operations
  /// for which transport would cost more than the computation.
  final bool local;
  late T result;
  RoutingStep(
    this.compute,
    this.encode,
    this.decode, {
    this.remote,
    this.local = false,
  });
  void run() => result = compute();
}

/// Owns each active worker operation in one relationship/label solve.
class RoutingSession {
  final String workerUrl;
  MessageExecution? _active;
  bool _cancelled = false;
  bool get isCancelled => _cancelled;
  int remoteOperations = 0, synchronousOperations = 0;
  final Stopwatch _slice = Stopwatch();
  RoutingSession({
    this.workerUrl = 'assets/packages/dgramz/assets/diagram_worker.js',
  });
  void cancel() {
    _cancelled = true;
    _active?.cancel();
  }

  Future<void> run<T>(RoutingStep<T> step) async {
    if (_cancelled) throw const GeometryCancelled();
    if (_active != null) {
      throw StateError('A routing session executes steps sequentially');
    }
    if (step.remote != null) {
      step.result = await step.remote!(this);
      if (_cancelled) throw const GeometryCancelled();
      return;
    }
    if (step.local) {
      synchronousOperations++;
      if (!_slice.isRunning) _slice.start();
      if (_slice.elapsedMicroseconds >= 4000) {
        await Future<void>.delayed(Duration.zero);
        if (_cancelled) throw const GeometryCancelled();
        _slice.reset();
      }
      step.run();
      return;
    }
    Map<String, Object?> message;
    try {
      message = step.encode();
    } on UnsupportedError {
      synchronousOperations++;
      step.run();
      return;
    }
    final job = startMessage(message, workerUrl: workerUrl);
    _active = job;
    remoteOperations++;
    try {
      final reply = await job.result;
      if (_cancelled) throw const GeometryCancelled();
      step.result = step.decode(reply);
    } finally {
      if (identical(_active, job)) _active = null;
    }
  }
}
