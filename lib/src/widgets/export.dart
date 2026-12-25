import 'dart:ui' as ui;
import 'package:flutter/foundation.dart';
import 'package:flutter/rendering.dart';
import 'package:pdf/pdf.dart' as pdf;
import 'package:pdf/widgets.dart' as pw;

/// Captures [boundary] as a PNG.
Future<Uint8List> captureImage(
  RenderRepaintBoundary boundary,
  double pixelRatio,
) async {
  final image = await boundary.toImage(pixelRatio: pixelRatio);
  try {
    final data = await image.toByteData(format: ui.ImageByteFormat.png);
    return data!.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes);
  } finally {
    image.dispose();
  }
}

/// Captures [boundary] on one PDF page of the same size, in points.
Future<Uint8List> capturePdf(
  RenderRepaintBoundary boundary,
  double pixelRatio,
) async => compute(_buildPdf, (
  image: await captureImage(boundary, pixelRatio),
  width: boundary.size.width,
  height: boundary.size.height,
));

Future<Uint8List> _buildPdf(
  ({Uint8List image, double width, double height}) page,
) {
  final image = pw.MemoryImage(page.image);
  final document = pw.Document()
    ..addPage(
      pw.Page(
        pageFormat: pdf.PdfPageFormat(page.width, page.height),
        build: (_) => pw.Image(image),
      ),
    );
  return document.save();
}
