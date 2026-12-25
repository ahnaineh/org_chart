import 'dart:async';
import '../worker/background_job.dart';
import '../worker/background_native.dart'
    if (dart.library.js_interop) '../worker/background_web.dart';
import 'layout.dart';

typedef StartLayout =
    BackgroundJob<LayoutResult> Function(DiagramLayout, LayoutRequest);

/// Runs one layout at a time in the background. A newer request cancels the one
/// before it.
class LayoutScheduler {
  final StartLayout start;
  BackgroundJob<LayoutResult>? _active;
  LayoutScheduler({this.start = startLayout});

  /// Returns null when the request was superseded or cancelled.
  Future<LayoutResult?> schedule(
    DiagramLayout layout,
    LayoutRequest request,
  ) async {
    cancel();
    final job = _active = start(layout, request);
    try {
      final result = await job.result;
      return identical(job, _active) ? result : null;
    } catch (_) {
      if (identical(job, _active)) rethrow;
      return null;
    }
  }

  void cancel() {
    final job = _active;
    _active = null;
    job?.cancel();
  }
}
