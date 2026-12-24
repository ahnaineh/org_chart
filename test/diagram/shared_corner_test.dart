import 'dart:ui' as ui;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/edges/edge_path_renderer.dart';
import 'package:dgramz/src/edges/edge_scene_painter.dart';

void main() {
  testWidgets('shared family stroke applies the configured corner radius', (
    tester,
  ) async {
    Future<int> cornerAlpha(
      double radius, {
      double tapY = 100,
      bool terminalCorner = false,
    }) async {
      final recorder = ui.PictureRecorder();
      final canvas = Canvas(recorder);
      const appearance = EdgeStyle();
      final edge = EdgeInfo<String>(
        id: 'child',
        type: EdgeType.genogramParentChild,
        source: Node(id: 'a', data: 'a'),
        target: Node(id: 'b', data: 'b'),
        orientation: GraphOrientation.leftToRight,
        points: const [
          Offset(20, 20),
          Offset(100, 20),
          Offset(100, 100),
          Offset(150, 100),
        ],
        branchPoints: [Offset(100, tapY), Offset(150, tapY)],
        baseStyle: appearance,
        sharedPaths: [
          SharedEdgePath(
            id: 'stem',
            points: const [Offset(20, 20), Offset(100, 20)],
            style: appearance,
          ),
          SharedEdgePath(
            id: 'bus',
            points: const [Offset(100, 20), Offset(100, 100)],
            style: appearance,
          ),
        ],
      );
      EdgeScenePainter<String>(
        geometry: (_) => [edge],
        utils: EdgePathRenderer(
          linePaint: Paint()
            ..color = Colors.black
            ..style = PaintingStyle.stroke
            ..strokeWidth = 4,
          cornerRadius: radius,
          arrowStyle: const SolidGraphArrow(),
          lineEndingType: LineEndingType.none,
        ),
      ).paint(canvas, const Size(160, 120));
      final picture = recorder.endRecording();
      final image = await picture.toImage(160, 120);
      final bytes = await image.toByteData(format: ui.ImageByteFormat.rawRgba);
      final sampleY = terminalCorner
          ? 99
          : tapY == 100
          ? 20
          : 24;
      final alpha = bytes!.getUint8((sampleY * 160 + 99) * 4 + 3);
      image.dispose();
      picture.dispose();
      return alpha;
    }

    await tester.runAsync(() async {
      expect(await cornerAlpha(0), greaterThan(200));
      expect(await cornerAlpha(20), 0);
      expect(await cornerAlpha(0, terminalCorner: true), greaterThan(200));
      expect(
        await cornerAlpha(20, terminalCorner: true),
        0,
        reason: "The bus-to-child bend must round too",
      );
      expect(
        await cornerAlpha(20, tapY: 25),
        greaterThan(200),
        reason: "Rounding must not disconnect a nearby child tap",
      );
    });
  });
}
