import 'layout.dart';

class LayoutCancelled implements Exception {
  const LayoutCancelled();
  @override
  String toString() => 'Layout execution cancelled';
}

/// Owns one worker/isolate. Cancellation releases computation, not just the UI
/// result. Custom executors can implement this contract for their own pools.
class LayoutExecution {
  final Future<LayoutResult> result;
  final void Function() cancel;
  const LayoutExecution(this.result, this.cancel);
}
