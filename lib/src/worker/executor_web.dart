import '../layout/layout.dart';
import '../layout/layout_execution.dart';
import 'layout_protocol.dart';
import 'message_executor_web.dart';
import 'message_execution.dart';

LayoutExecution startLayout(
  DiagramLayout algorithm,
  LayoutRequest request, {
  String workerUrl = 'assets/packages/dgramz/assets/diagram_worker.js',
}) {
  final job = startMessage(
    LayoutProtocol.encode(algorithm, request),
    workerUrl: workerUrl,
  );
  return LayoutExecution(
    job.result
        .then((message) => LayoutProtocol.decode(message, request))
        .catchError((Object error) {
          if (error is GeometryCancelled) throw const LayoutCancelled();
          throw error;
        }),
    job.cancel,
  );
}

Future<LayoutResult> executeLayout(
  DiagramLayout algorithm,
  LayoutRequest request,
) => startLayout(algorithm, request).result;
