import 'dart:async';
import '../worker/executor_native.dart'
    if (dart.library.js_interop) '../worker/executor_web.dart';
import 'layout.dart';
import 'layout_execution.dart';

/// The default runs in a native isolate or the packaged browser Web Worker.
/// Applications may replace execution with a custom worker pool.
typedef LayoutExecutor =
    Future<LayoutResult> Function(
      DiagramLayout algorithm,
      LayoutRequest request,
    );

/// One running job and one replaceable pending job. Superseded results return
/// null. The default backend terminates superseded computation. Custom function
/// executors retain their own cancellation policy; their stale results are ignored.
class LayoutScheduler {
  final LayoutExecutor? executor;
  final LayoutExecution Function(DiagramLayout, LayoutRequest)? backend;
  final void Function(LayoutRunDiagnostics)? onDiagnostics;
  LayoutRunDiagnostics? lastRun;
  LayoutExecution? _active;
  int _generation = 0;
  bool _running = false, _disposed = false;
  _LayoutJob? _pending;
  LayoutScheduler({this.executor, this.backend, this.onDiagnostics}) {
    if (executor != null && backend != null) {
      throw ArgumentError('Choose executor or cancellable backend');
    }
  }

  Future<LayoutResult?> schedule(
    DiagramLayout algorithm,
    LayoutRequest request,
  ) {
    if (_disposed) throw StateError('Layout scheduler is disposed');
    final job = _LayoutJob(++_generation, algorithm, request);
    _pending?.completion.complete(null);
    _pending = job;
    _active?.cancel();
    if (!_running) unawaited(_drain());
    return job.completion.future;
  }

  Future<void> _drain() async {
    _running = true;
    while (_pending != null && !_disposed) {
      final job = _pending!;
      _pending = null;
      final watch = Stopwatch()..start();
      Object? failure;
      try {
        final custom = executor;
        final Future<LayoutResult> future;
        if (custom != null) {
          future = custom(job.algorithm, job.request);
        } else {
          _active = (backend ?? startLayout)(job.algorithm, job.request);
          future = _active!.result;
        }
        final result = await future;
        job.completion.complete(job.generation == _generation ? result : null);
      } catch (error, stack) {
        failure = error;
        if (job.generation == _generation) {
          job.completion.completeError(error, stack);
        } else {
          job.completion.complete(null);
        }
      } finally {
        watch.stop();
        lastRun = LayoutRunDiagnostics(
          nodes: job.request.graph.nodeIds.length,
          edges: job.request.graph.edges.length,
          elapsed: watch.elapsed,
          status: job.generation != _generation
              ? LayoutRunStatus.superseded
              : failure != null
              ? LayoutRunStatus.failed
              : LayoutRunStatus.completed,
          error: failure?.toString(),
        );
        final diagnostic = lastRun!;
        if (onDiagnostics != null) {
          scheduleMicrotask(() => onDiagnostics!(diagnostic));
        }
        _active = null;
      }
    }
    _running = false;
  }

  void cancel() {
    _generation++;
    _active?.cancel();
    _pending?.completion.complete(null);
    _pending = null;
  }

  void dispose() {
    cancel();
    _disposed = true;
  }
}

class _LayoutJob {
  final int generation;
  final DiagramLayout algorithm;
  final LayoutRequest request;
  final completion = Completer<LayoutResult?>();
  _LayoutJob(this.generation, this.algorithm, this.request);
}

enum LayoutRunStatus { completed, superseded, failed }

class LayoutRunDiagnostics {
  final int nodes, edges;
  final Duration elapsed;
  final LayoutRunStatus status;
  final String? error;
  const LayoutRunDiagnostics({
    required this.nodes,
    required this.edges,
    required this.elapsed,
    required this.status,
    this.error,
  });
}
