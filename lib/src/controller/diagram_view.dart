import 'dart:async';
import '../layout/layout.dart';
import '../layout/layout_coordination.dart';
import 'dart:typed_data';
import 'package:flutter/animation.dart';
import 'package:pdf/widgets.dart' as pw;

/// A surface-owned navigation/export capability. Document state never owns a
/// viewer controller, widget key, or rasterization implementation.
abstract interface class DiagramView {
  Object get owner;
  FutureOr<RoutingFeedback> Function(LayoutResult)? get layoutFeedback;
  void cancelGeometry();
  void center();
  Future<void> centerOnRect(
    Rect rect, {
    double? scale,
    required bool animate,
    required Duration duration,
    required Curve curve,
  });
  Future<Uint8List?> exportImage();
  Future<pw.Document?> exportPdf();
}
