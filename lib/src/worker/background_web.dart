import 'dart:async';
import 'dart:convert';
import 'dart:js_interop';
import '../layout/layout.dart';
import 'background_job.dart';
import 'idle_worker_cache.dart';
import 'layout_protocol.dart';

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

const _workerAsset = 'assets/packages/dgramz/assets/diagram_worker.js';

final _idleWorkers = IdleWorkerCache<_Worker>(
  destroy: (worker) => worker.terminate(),
);

/// Runs [layout] in a web worker. The worker only knows the built-in layouts;
/// others run right here.
BackgroundJob<LayoutResult> startLayout(
  DiagramLayout layout,
  LayoutRequest request,
) {
  final Map<String, Object?> message;
  try {
    message = LayoutProtocol.encode(layout, request);
  } on UnsupportedError {
    return BackgroundJob(Future(() => layout.layout(request)), () {});
  }
  final job = startMessage(message);
  return BackgroundJob(
    job.result.then((reply) => LayoutProtocol.decode(reply, request)),
    job.cancel,
  );
}

/// Runs an encoded geometry operation in a web worker.
BackgroundJob<Map> startMessage(Map<String, Object?> request) {
  final worker =
      _idleWorkers.take() ??
      _Worker(
        Uri.parse(
          _documentBaseUri.toDart,
        ).resolve(_workerAsset).toString().toJS,
      );
  final done = Completer<Map>();
  var succeeded = false;
  worker.onmessage = ((_Message event) {
    if (done.isCompleted) return;
    try {
      final reply = jsonDecode((event.data as JSString).toDart) as Map;
      if (reply['error'] case final error?) {
        throw StateError('Geometry worker: $error');
      }
      succeeded = true;
      done.complete(reply);
    } catch (error, stack) {
      done.completeError(error, stack);
    }
  }).toJS;
  worker.onerror = ((JSAny? _) {
    if (done.isCompleted) return;
    done.completeError(
      StateError(
        'Cannot load $_workerAsset. Check asset hosting and the worker-src '
        'policy.',
      ),
    );
  }).toJS;
  final timeout = Timer(const Duration(seconds: 30), () {
    if (done.isCompleted) return;
    done.completeError(TimeoutException('Background work timed out'));
  });
  final result = done.future.whenComplete(() {
    timeout.cancel();
    if (succeeded) {
      // An idle worker must not keep the request alive through its callbacks.
      worker.onmessage = ((JSAny? _) {}).toJS;
      worker.onerror = ((JSAny? _) {}).toJS;
      _idleWorkers.release(worker);
    } else {
      worker.terminate();
    }
  });
  try {
    worker.postMessage(jsonEncode(request).toJS);
  } catch (error, stack) {
    if (!done.isCompleted) done.completeError(error, stack);
  }
  return BackgroundJob(result, () {
    if (!done.isCompleted) done.completeError(const GeometryCancelled());
  });
}
