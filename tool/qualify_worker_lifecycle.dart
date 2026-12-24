import 'dart:js_interop';
import 'package:dgramz/diagram_layout.dart';
import 'package:dgramz/src/diagram/layouts/tree_layout.dart';
import 'package:dgramz/src/diagram/worker/message_executor_web.dart';

@JS('report')
external void report(JSString text);
@JS('createdWorkers')
external JSNumber get created;
@JS('terminatedWorkers')
external JSNumber get terminated;
void check(bool condition, String message) {
  if (!condition) throw StateError(message);
}

Future<void> main() async {
  try {
    final request = LayoutProtocol.encode(
      const TreeLayout(),
      LayoutRequest(
        graph: DiagramGraph(nodes: ['a'], edges: []),
        sizes: {'a': const Size(80, 50)},
      ),
    );
    final first = startMessage(request);
    await first.result;
    final baseline = created.toDartInt;
    final second = startMessage(request);
    first.cancel();
    await second.result;
    check(created.toDartInt == baseline, 'Warm request spawned a new worker');
    check(
      terminated.toDartInt == 0,
      'Completed cancellation terminated reused worker',
    );
    final cancelled = startMessage(request);
    final cancellation = cancelled.result.then(
      (_) => false,
      onError: (_) => true,
    );
    final other = startMessage(request);
    cancelled.cancel();
    check(await cancellation, 'Active cancellation completed successfully');
    await other.result;
    final failed = startMessage({'operation': 'unknown', 'version': 1});
    final rejected = await failed.result.then(
      (_) => false,
      onError: (_) => true,
    );
    check(rejected, 'Invalid message accepted');
    final count = created.toDartInt;
    await startMessage(request).result;
    check(created.toDartInt > count, 'Failed worker was cached');
    report(
      'PASS: warm reuse, completed-job cancellation, concurrent isolation, active cancellation, failure disposal and recovery'
          .toJS,
    );
  } catch (e) {
    report('FAIL: $e'.toJS);
  }
}
