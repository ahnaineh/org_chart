import 'dart:async';
import '../layout.dart';
import '../layout_coordination.dart';
import 'dart:typed_data';
import 'package:flutter/material.dart';
import 'package:custom_interactive_viewer/custom_interactive_viewer.dart';
import 'package:pdf/widgets.dart' as pw;
import '../../common/exporting.dart';
import 'diagram_view.dart';

/// Flutter and viewer-package integration lives at the surface boundary.
class FlutterDiagramView implements DiagramView, IntegratedArrangementView {
  @override
  final Object owner;
  final GlobalKey boundary;
  final CustomInteractiveViewerController viewer;
  @override
  final FutureOr<RoutingFeedback> Function(LayoutResult)? layoutFeedback;

  /// Resolve on each arrangement so widget configuration changes take effect
  /// without detaching and rebuilding the controller/view association.
  final IntegratedArrangement? Function()? arrangeWithBackendProvider;
  @override
  IntegratedArrangement? get arrangeWithBackend =>
      arrangeWithBackendProvider?.call();
  final VoidCallback fit;
  final VoidCallback? onCancelGeometry;
  final Rect Function(Rect) mapRect;
  final Future<void> Function()? beforeExport;
  final VoidCallback? afterExport;
  const FlutterDiagramView({
    required this.owner,
    required this.boundary,
    required this.viewer,
    required this.fit,
    this.layoutFeedback,
    this.arrangeWithBackendProvider,
    this.onCancelGeometry,
    required this.mapRect,
    this.beforeExport,
    this.afterExport,
  });
  @override
  void cancelGeometry() => onCancelGeometry?.call();
  @override
  void center() => fit();
  @override
  Future<void> centerOnRect(
    Rect rect, {
    double? scale,
    required bool animate,
    required Duration duration,
    required Curve curve,
  }) async {
    await viewer.centerOnRect(
      mapRect(rect),
      scale: scale,
      animate: animate,
      duration: duration,
      curve: curve,
    );
  }

  @override
  Future<Uint8List?> exportImage() async {
    await beforeExport?.call();
    try {
      return await exportChartAsImage(boundary);
    } finally {
      afterExport?.call();
    }
  }

  @override
  Future<pw.Document?> exportPdf() async {
    await beforeExport?.call();
    try {
      return await exportChartAsPdf(boundary);
    } finally {
      afterExport?.call();
    }
  }
}
