import 'dart:async';
import 'dart:typed_data';
import 'package:flutter/animation.dart';
import '../layout/layout.dart';
import '../layout/layout_coordination.dart';

/// What a controller needs from the widget that shows it.
abstract interface class DiagramView {
  /// Identifies the widget, so that a stale one cannot detach its successor.
  Object get owner;

  /// Scores a placement by routing its edges and placing its labels.
  Future<RoutingFeedback> evaluateLayout(LayoutResult layout);
  void cancelGeometry();
  void fit();
  Future<void> centerOn(
    Rect rect, {
    double? scale,
    required Duration duration,
    required Curve curve,
  });
  Future<Uint8List> exportImage(double pixelRatio);
  Future<Uint8List> exportPdf(double pixelRatio);
}
