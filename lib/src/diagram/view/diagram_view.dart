import 'dart:async';
import '../layout.dart';
import '../layout_coordination.dart';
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

/// One integrated placement, routing, and label computation owned by a surface.
/// The cancellation predicate must be checked before accepting asynchronous work.
typedef IntegratedArrangement =
    Future<CoordinatedLayoutResult?> Function(
      LayoutRequest request,
      bool Function() cancelled,
    );

/// Optional capability for surfaces that arrange nodes and edges together.
/// Existing navigation/export-only views do not need to implement this interface.
abstract interface class IntegratedArrangementView {
  IntegratedArrangement? get arrangeWithBackend;
}
