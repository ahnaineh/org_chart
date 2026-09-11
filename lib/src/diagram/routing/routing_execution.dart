import 'dart:convert';
import 'edge_router.dart';
import '../worker/routing_protocol.dart';
import '../worker/message_executor_native.dart'
    if (dart.library.js_interop) '../worker/message_executor_web.dart';
export '../worker/message_execution.dart' show GeometryCancelled;

/// Diagnostics include encoding, transfer, startup, computation and decoding.
/// Flutter widget measurement is performed before constructing the request.
class RoutingRunDiagnostics {
  final int edges, requestBytes;
  final Duration encoding, elapsed;
  const RoutingRunDiagnostics({
    required this.edges,
    required this.requestBytes,
    required this.encoding,
    required this.elapsed,
  });
}

class RoutingExecution {
  final Future<Map<String, EdgeRoute>> result;
  final void Function() cancel;
  const RoutingExecution(this.result, this.cancel);
}

/// Runs the complete built-in routing batch away from the UI isolate. Request
/// values are snapshotted before dispatch; cancellation stops computation.
RoutingExecution startRouting(
  EdgeRouter router,
  Map<String, EdgeRouteRequest> requests, {
  String workerUrl = 'assets/packages/dgramz/assets/diagram_worker.js',
  void Function(RoutingRunDiagnostics)? onDiagnostics,
}) {
  final watch = Stopwatch()..start();
  final message = RoutingProtocol.encode(router, requests);
  final ids = requests.keys.toList(growable: false);
  final bytes = onDiagnostics == null
      ? 0
      : utf8.encode(jsonEncode(message)).length;
  final encoding = watch.elapsed;
  final execution = startMessage(message, workerUrl: workerUrl);
  final result = execution.result.then(
    (value) => RoutingProtocol.decode(value, ids),
  );
  return RoutingExecution(
    result.whenComplete(() {
      watch.stop();
      onDiagnostics?.call(
        RoutingRunDiagnostics(
          edges: ids.length,
          requestBytes: bytes,
          encoding: encoding,
          elapsed: watch.elapsed,
        ),
      );
    }),
    execution.cancel,
  );
}

/// Latest-request-wins routing. Superseded/cancelled results return null; actual
/// failures from the current request propagate to the caller.
class RoutingScheduler {
  RoutingExecution? _active;
  int _revision = 0;
  bool _disposed = false;
  final String workerUrl;
  final void Function(RoutingRunDiagnostics)? onDiagnostics;
  RoutingScheduler({
    this.workerUrl = 'assets/packages/dgramz/assets/diagram_worker.js',
    this.onDiagnostics,
  });

  Future<Map<String, EdgeRoute>?> schedule(
    EdgeRouter router,
    Map<String, EdgeRouteRequest> requests,
  ) async {
    if (_disposed) throw StateError('Routing scheduler is disposed');
    final revision = ++_revision;
    _active?.cancel();
    final job = startRouting(
      router,
      requests,
      workerUrl: workerUrl,
      onDiagnostics: onDiagnostics,
    );
    _active = job;
    try {
      final result = await job.result;
      return revision == _revision ? result : null;
    } catch (_) {
      if (revision != _revision) return null;
      rethrow;
    } finally {
      if (identical(_active, job)) _active = null;
    }
  }

  void cancel() {
    _revision++;
    _active?.cancel();
    _active = null;
  }

  void dispose() {
    cancel();
    _disposed = true;
  }
}
