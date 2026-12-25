/// A computation away from the UI thread. Cancelling it stops the work itself.
class BackgroundJob<T> {
  final Future<T> result;
  final void Function() cancel;
  const BackgroundJob(this.result, this.cancel);
}

/// The result of a computation is no longer needed.
class GeometryCancelled implements Exception {
  const GeometryCancelled();
  @override
  String toString() => 'Geometry computation cancelled';
}
