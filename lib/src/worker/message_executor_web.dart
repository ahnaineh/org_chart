import 'dart:async';
import 'dart:convert';
import 'dart:js_interop';
import 'message_execution.dart';
import 'idle_worker_cache.dart';

@JS('document.baseURI')
external JSString get _documentBaseUri;

@JS('Worker')
extension type _Worker._(JSObject _) implements JSObject {
  external factory _Worker(JSString url);
  external set onmessage(JSFunction callback);
  external set onerror(JSFunction callback);
  external void postMessage(JSAny? value);
  external void terminate();
}
extension type _Message(JSObject _) implements JSObject {
  external JSAny? get data;
}

final _idleWorkers = IdleWorkerCache<_Worker>(
  destroy: (worker) => worker.terminate(),
);

MessageExecution startMessage(
  Map<String, Object?> request, {
  String workerUrl = 'assets/packages/dgramz/assets/diagram_worker.js',
}) {
  final payload = jsonEncode(request);
  final url = Uri.parse(_documentBaseUri.toDart).resolve(workerUrl).toString();
  // Packaged operations are stateless. Custom workers keep per-job lifetime.
  final reusable =
      workerUrl == 'assets/packages/dgramz/assets/diagram_worker.js';
  final worker =
      (reusable ? _idleWorkers.take(url) : null) ?? _Worker(url.toJS);
  var succeeded = false;
  final done = Completer<Map>();
  worker.onmessage = ((_Message event) {
    if (done.isCompleted) return;
    try {
      final message = jsonDecode((event.data as JSString).toDart) as Map;
      if (message.containsKey('error')) {
        throw StateError('Geometry worker: ${message['error']}');
      }
      succeeded = true;
      done.complete(message);
    } catch (error, stack) {
      done.completeError(error, stack);
    }
  }).toJS;
  worker.onerror = ((JSAny? _) {
    if (!done.isCompleted) {
      done.completeError(
        StateError(
          'Cannot load the packaged diagram geometry worker. Check asset hosting and worker-src policy.',
        ),
      );
    }
  }).toJS;
  final timeout = Timer(const Duration(seconds: 30), () {
    if (!done.isCompleted) {
      done.completeError(TimeoutException('Geometry worker timed out'));
    }
  });
  final result = done.future.whenComplete(() {
    timeout.cancel();
    if (succeeded && reusable) {
      // An idle worker must not retain the completed request's closures/data.
      worker.onmessage = ((JSAny? _) {}).toJS;
      worker.onerror = ((JSAny? _) {}).toJS;
      _idleWorkers.release(url, worker);
    } else {
      worker.terminate();
    }
  });
  try {
    worker.postMessage(payload.toJS);
  } catch (error, stack) {
    if (!done.isCompleted) done.completeError(error, stack);
  }
  return MessageExecution(result, () {
    if (done.isCompleted) return;
    done.completeError(const GeometryCancelled());
    worker.terminate();
  });
}
