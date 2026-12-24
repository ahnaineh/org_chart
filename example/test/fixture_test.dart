import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz_example/screens/diagram_screen.dart';
import 'package:dgramz_example/screens/node_editor_screen.dart';
import 'package:dgramz_example/models/chart_config.dart';

void main() {
  test(
    'appearance codec preserves all supported settings and rejects invalid scale',
    () {
      final config = ChartConfig(
        cornerRadius: 23,
        enableRotation: true,
        animationCurve: Curves.elasticOut,
        maxScale: 8,
      );
      final json =
          jsonDecode(jsonEncode(config.toJson())) as Map<String, dynamic>;
      expect(ChartConfig.fromJson(json).toJson(), config.toJson());
      json['minScale'] = 0;
      expect(() => ChartConfig.fromJson(json), throwsFormatException);
    },
  );
  testWidgets('valid zero-clearance fixture keeps routing controls usable', (
    tester,
  ) async {
    await tester.binding.setSurfaceSize(const Size(1400, 1100));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await tester.pumpWidget(const MaterialApp(home: DiagramScreen()));
    await tester.pumpAndSettle();
    await tester.tap(find.byTooltip('Scene fixture'));
    await tester.pumpAndSettle();
    final input = find.widgetWithText(TextField, 'Fixture JSON');
    final snapshot =
        jsonDecode(tester.widget<TextField>(input).controller!.text)
            as Map<String, dynamic>;
    snapshot['clearance'] = 0;
    await tester.enterText(input, jsonEncode(snapshot));
    await tester.tap(find.text('Restore fixture'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Routing & label settings'));
    await tester.pumpAndSettle();
    expect(find.text('Clearance 0'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await tester.tap(find.byTooltip('Scene fixture'));
    await tester.pumpAndSettle();
    final restored =
        jsonDecode(tester.widget<TextField>(input).controller!.text)
            as Map<String, dynamic>;
    expect(restored['clearance'], 0);
  });
  for (final scene in [
    'Process',
    'Organization',
    'Family',
    'Crossings',
    'Compound',
    'Node editor',
  ]) {
    testWidgets('$scene fixture survives restore and rejects invalid input', (
      tester,
    ) async {
      await tester.binding.setSurfaceSize(const Size(1200, 900));
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await tester.pumpWidget(
        MaterialApp(
          home: scene == 'Node editor'
              ? const NodeEditorScreen()
              : DiagramScreen(initialPreset: scene),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.byTooltip('Scene fixture'));
      await tester.pumpAndSettle();
      final input = find.widgetWithText(TextField, 'Fixture JSON');
      final text = tester.widget<TextField>(input).controller!.text;
      final snapshot = jsonDecode(text) as Map<String, dynamic>;
      expect(snapshot['scene'], scene);
      expect((snapshot['document'] as Map)['positions'], isNotEmpty);
      await tester.enterText(input, '{invalid');
      await tester.tap(find.text('Restore fixture'));
      await tester.pumpAndSettle();
      expect(find.textContaining('Could not restore:'), findsOneWidget);
      await tester.enterText(input, text);
      await tester.tap(find.text('Restore fixture'));
      await tester.pumpAndSettle();
      expect(find.text('Fixture JSON'), findsNothing);
      await tester.tap(find.byTooltip('Scene fixture'));
      await tester.pumpAndSettle();
      final restored = jsonDecode(
        tester
            .widget<TextField>(find.widgetWithText(TextField, 'Fixture JSON'))
            .controller!
            .text,
      );
      expect(restored, snapshot);
      expect(tester.takeException(), isNull);
    });
  }
}
