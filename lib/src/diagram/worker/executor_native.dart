import 'dart:async';
import 'dart:isolate';
import '../layout.dart';
import '../layout_execution.dart';

void _run((DiagramLayout, LayoutRequest, SendPort) input) {
  try {
    input.$3.send(input.$1.layout(input.$2));
  } catch (error, stack) {
    input.$3.send([error.toString(), stack.toString()]);
  }
}

LayoutExecution startLayout(
  DiagramLayout algorithm,
  LayoutRequest request, {
  String? workerUrl,
}) {
  final done = Completer<LayoutResult>();
  final replies = ReceivePort();
  Isolate? isolate;
  void cleanup() {
    replies.close();
    isolate?.kill(priority: Isolate.immediate);
  }

  replies.listen((message) {
    if (done.isCompleted) return;
    if (message is LayoutResult) {
      done.complete(message);
    } else {
      done.completeError(
        StateError('Layout isolate: ${message[0]}'),
        StackTrace.fromString(message[1] as String),
      );
    }
    cleanup();
  });
  Isolate.spawn(_run, (
    algorithm,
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
  return LayoutExecution(done.future, () {
    if (!done.isCompleted) done.completeError(const LayoutCancelled());
    cleanup();
  });
}

Future<LayoutResult> executeLayout(
  DiagramLayout algorithm,
  LayoutRequest request,
) => startLayout(algorithm, request).result;
