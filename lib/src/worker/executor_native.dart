import 'dart:async';
import 'dart:isolate';
import '../layout/layout.dart';
import '../layout/layout_execution.dart';
import '../model/graph.dart';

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
  // Application payloads can own render objects, ports, or native resources.
  // Layout workers consume topology and measured geometry, like the web codec.
  final geometry = LayoutRequest(
    graph: DiagramGraph(
      nodes: request.graph.nodeIds,
      edges: [
        for (final edge in request.graph.edges)
          DiagramEdge(id: edge.id, source: edge.source, target: edge.target),
      ],
      groups: [
        for (final group in request.graph.groups)
          DiagramGroup(
            id: group.id,
            parentId: group.parentId,
            members: group.members,
          ),
      ],
    ),
    sizes: request.sizes,
    orientation: request.orientation,
    levelAlignment: request.levelAlignment,
    spacing: request.spacing,
    runSpacing: request.runSpacing,
  );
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
    geometry,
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
