import 'dart:async';
import 'dart:isolate';
import 'message_execution.dart';
import 'geometry_protocol.dart';

void _run((Map<String, Object?>, SendPort) input) {
  try {
    input.$2.send(executeGeometryMessage(input.$1));
  } catch (error, stack) {
    input.$2.send([error.toString(), stack.toString()]);
  }
}

MessageExecution startMessage(
  Map<String, Object?> request, {
  String? workerUrl,
}) {
  final done = Completer<Map>();
  final replies = ReceivePort();
  Isolate? isolate;
  Timer? timeout;
  void cleanup() {
    timeout?.cancel();
    replies.close();
    isolate?.kill(priority: Isolate.immediate);
  }

  replies.listen((message) {
    if (done.isCompleted) return;
    if (message is Map) {
      done.complete(message);
    } else {
      done.completeError(
        StateError('Geometry isolate: ${message[0]}'),
        StackTrace.fromString(message[1] as String),
      );
    }
    cleanup();
  });
  timeout = Timer(const Duration(seconds: 30), () {
    if (!done.isCompleted) {
      done.completeError(TimeoutException('Geometry isolate timed out'));
    }
    cleanup();
  });
  Isolate.spawn(_run, (
    request,
    replies.sendPort,
  ), onError: replies.sendPort).then(
    (value) {
      isolate = value;
      if (done.isCompleted) cleanup();
    },
    onError: (Object error, StackTrace stack) {
      if (!done.isCompleted) done.completeError(error, stack);
      cleanup();
    },
  );
  return MessageExecution(done.future, () {
    if (!done.isCompleted) done.completeError(const GeometryCancelled());
    cleanup();
  });
}
