import 'dart:async';
import 'dart:convert';
import 'dart:js_interop';
import 'message_execution.dart';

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

MessageExecution startMessage(
  Map<String, Object?> request, {
  String workerUrl = 'assets/packages/dgramz/assets/diagram_worker.js',
}) {
  final payload = jsonEncode(request);
  final worker = _Worker(
    Uri.parse(_documentBaseUri.toDart).resolve(workerUrl).toString().toJS,
  );
  final done = Completer<Map>();
  worker.onmessage = ((_Message event) {
    if (done.isCompleted) return;
    try {
      final message = jsonDecode((event.data as JSString).toDart) as Map;
      if (message.containsKey('error')) {
        throw StateError('Geometry worker: ${message['error']}');
      }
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
    worker.terminate();
  });
  try {
    worker.postMessage(payload.toJS);
  } catch (error, stack) {
    if (!done.isCompleted) done.completeError(error, stack);
  }
  return MessageExecution(result, () {
    if (!done.isCompleted) done.completeError(const GeometryCancelled());
    worker.terminate();
  });
}
