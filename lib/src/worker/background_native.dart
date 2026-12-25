import 'dart:async';
import 'dart:isolate';
import '../layout/layout.dart';
import '../model/graph.dart';
import 'background_job.dart';
import 'geometry_protocol.dart';

/// Runs an encoded geometry operation in an isolate.
BackgroundJob<Map> startMessage(Map<String, Object?> request) =>
    _start(executeGeometryMessage, request);

/// Runs [layout] in an isolate. Only identifiers and sizes are sent along,
/// because application data may refer to things that cannot be.
BackgroundJob<LayoutResult> startLayout(
  DiagramLayout layout,
  LayoutRequest request,
) => _start(
  layout.layout,
  request.copyWith(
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
  ),
);

BackgroundJob<O> _start<I, O>(O Function(I) compute, I input) {
  final done = Completer<O>(), replies = ReceivePort();
  Isolate? isolate;
  Timer? timeout;
  void finish(void Function() complete) {
    if (!done.isCompleted) complete();
    timeout?.cancel();
    replies.close();
    isolate?.kill(priority: Isolate.immediate);
  }

  replies.listen(
    (reply) => finish(() {
      switch (reply) {
        case (final O value,):
          done.complete(value);
        case [final Object error, final Object? stack]:
          done.completeError(
            StateError('$error'),
            StackTrace.fromString('$stack'),
          );
      }
    }),
  );
  timeout = Timer(
    const Duration(seconds: 30),
    () => finish(
      () => done.completeError(TimeoutException('Background work timed out')),
    ),
  );
  Isolate.spawn(_run<I, O>, (
    compute,
    input,
    replies.sendPort,
  ), onError: replies.sendPort).then(
    (value) {
      isolate = value;
      if (done.isCompleted) value.kill(priority: Isolate.immediate);
    },
    onError: (Object error, StackTrace stack) {
      finish(() => done.completeError(error, stack));
    },
  );
  return BackgroundJob(
    done.future,
    () => finish(() => done.completeError(const GeometryCancelled())),
  );
}

void _run<I, O>((O Function(I), I, SendPort) job) {
  final (compute, input, replies) = job;
  replies.send((compute(input),));
}
