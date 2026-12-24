/// One owned background computation. Cancel terminates its worker or isolate.
class MessageExecution {
  final Future<Map> result;
  final void Function() cancel;
  const MessageExecution(this.result, this.cancel);
}

class GeometryCancelled implements Exception {
  const GeometryCancelled();
  @override
  String toString() => 'Geometry execution cancelled';
}
