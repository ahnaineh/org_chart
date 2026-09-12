import 'dart:io';
import 'dart:ui' as ui;
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz_example/main.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  testWidgets('studio opens, switches layouts, and selects a step', (
    tester,
  ) async {
    await tester.binding.setSurfaceSize(const Size(1440, 1000));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    if (const bool.fromEnvironment('CAPTURE_REVIEW')) {
      await tester.runAsync(() async {
        final loader = FontLoader('Roboto')
          ..addFont(
            File(
              '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
            ).readAsBytes().then((bytes) => ByteData.sublistView(bytes)),
          );
        await loader.load();
        final icons = FontLoader('MaterialIcons')
          ..addFont(rootBundle.load('fonts/MaterialIcons-Regular.otf'));
        await icons.load();
      });
    }
    final key = GlobalKey();
    await tester.pumpWidget(RepaintBoundary(key: key, child: const App()));
    await tester.pumpAndSettle();
    expect(find.text('Explore the connections.'), findsOneWidget);
    await tester.tap(find.text('Process'));
    await tester.pumpAndSettle();
    expect(find.text('Process diagram'), findsOneWidget);
    expect(find.text('Make it real'), findsOneWidget);
    expect(tester.takeException(), isNull);
    if (const bool.fromEnvironment('CAPTURE_REVIEW')) {
      await tester.runAsync(() async {
        final boundary =
            key.currentContext!.findRenderObject() as RenderRepaintBoundary;
        final image = await boundary.toImage();
        final bytes = await image.toByteData(format: ui.ImageByteFormat.png);
        await File(
          '/tmp/diagram-studio-review.png',
        ).writeAsBytes(bytes!.buffer.asUint8List());
        image.dispose();
      });
    }
    await tester.tap(find.text('Preset layout'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Tree').last);
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
    expect(find.textContaining('TreeLayout requires'), findsOneWidget);
    await tester.pump(const Duration(seconds: 5));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Preset layout'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Circular').last);
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
    await tester.tap(find.text('Make it real'));
    await tester.pumpAndSettle();
    expect(find.text('Selected: Make it real'), findsOneWidget);
    await tester.tap(find.text('Collapse branch'));
    await tester.pumpAndSettle();
    expect(find.text('Expand branch'), findsOneWidget);
    await tester.tap(find.text('Expand branch'));
    await tester.pumpAndSettle();
    var routingExpanded = false;
    Future<void> openScene(String name) async {
      await tester.pageBack();
      await tester.pumpAndSettle();
      await tester.ensureVisible(find.text(name));
      await tester.tap(find.text(name));
      await tester.pumpAndSettle();
      if (routingExpanded) {
        await tester.tap(find.text('Routing & label settings'));
        await tester.pumpAndSettle();
      }
    }

    for (final preset in ['Organization', 'Family', 'Crossings', 'Process']) {
      await openScene(preset);
      expect(tester.takeException(), isNull);
      expect(find.text('Routing & label settings'), findsOneWidget);
      expect(find.byTooltip('Fit diagram'), findsOneWidget);
      if (const bool.fromEnvironment('CAPTURE_REVIEW')) {
        await tester.runAsync(() async {
          final boundary =
              key.currentContext!.findRenderObject() as RenderRepaintBoundary;
          final image = await boundary.toImage();
          final bytes = await image.toByteData(format: ui.ImageByteFormat.png);
          await File(
            '/tmp/diagram-$preset-review.png',
          ).writeAsBytes(bytes!.buffer.asUint8List());
          image.dispose();
        });
      }
    }
    await tester.tap(find.text('Routing & label settings'));
    await tester.pumpAndSettle();
    routingExpanded = true;
    expect(find.text('Separate ports'), findsOneWidget);
    tester.widget<Slider>(find.byType(Slider).first).onChanged!(64);
    await tester.pumpAndSettle();
    for (final preset in ['Process', 'Family', 'Organization']) {
      await openScene(preset);
      if (const bool.fromEnvironment('CAPTURE_REVIEW')) {
        await tester.runAsync(() async {
          final boundary =
              key.currentContext!.findRenderObject() as RenderRepaintBoundary;
          final image = await boundary.toImage();
          final bytes = await image.toByteData(format: ui.ImageByteFormat.png);
          await File(
            '/tmp/high-clearance-$preset.png',
          ).writeAsBytes(bytes!.buffer.asUint8List());
          image.dispose();
        });
      }
      expect(tester.takeException(), isNull);
    }
    await openScene('Process');
    await tester.drag(find.text('Make it real'), const Offset(-70, -30));
    await tester.pumpAndSettle();
    final surface = tester.widget<Diagram>(
      find.byWidgetPredicate((w) => w is Diagram),
    );
    final positions = {
      for (final node in surface.controller.nodes) node: node.position,
    };
    await tester.tap(find.text('Understand'));
    await tester.pumpAndSettle();
    expect(
      {for (final node in surface.controller.nodes) node: node.position},
      positions,
      reason: 'Selection must not rearrange a manually edited diagram',
    );
    for (final penalty in [0.0, 100.0]) {
      tester.widget<Slider>(find.byType(Slider).at(1)).onChanged!(penalty);
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
      if (const bool.fromEnvironment('CAPTURE_REVIEW')) {
        await tester.runAsync(() async {
          final boundary =
              key.currentContext!.findRenderObject() as RenderRepaintBoundary;
          final image = await boundary.toImage();
          final bytes = await image.toByteData(format: ui.ImageByteFormat.png);
          await File(
            '/tmp/moved-process-${penalty.toInt()}.png',
          ).writeAsBytes(bytes!.buffer.asUint8List());
          image.dispose();
        });
      }
    }
    await tester.tap(find.text('Separate ports'));
    await tester.pumpAndSettle();
    if (const bool.fromEnvironment('CAPTURE_REVIEW')) {
      await tester.runAsync(() async {
        final boundary =
            key.currentContext!.findRenderObject() as RenderRepaintBoundary;
        final image = await boundary.toImage();
        final bytes = await image.toByteData(format: ui.ImageByteFormat.png);
        await File(
          '/tmp/coordinated-process.png',
        ).writeAsBytes(bytes!.buffer.asUint8List());
        image.dispose();
      });
    }
    await openScene('Organization');
    await tester.tap(find.byKey(const ValueKey('connection-mode')));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Shared parent stem').last);
    await tester.pumpAndSettle();
    expect(
      tester
          .widget<DropdownButton<String>>(
            find.byKey(const ValueKey('connection-mode')),
          )
          .value,
      'stem',
    );
    expect(find.widgetWithText(FilterChip, 'Separate ports'), findsNothing);
    await tester.tap(find.byKey(const ValueKey('connection-mode')));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Individual edges · separate ports').last);
    await tester.pumpAndSettle();
    expect(
      tester
          .widget<DropdownButton<String>>(
            find.byKey(const ValueKey('connection-mode')),
          )
          .value,
      'separate',
    );
    await openScene('Process');
    await tester.tap(find.text('Label: longestSegment'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Label: start').last);
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
    await tester.tap(find.byTooltip('All customizations'));
    await tester.pumpAndSettle();
    expect(find.text('Diagram settings'), findsOneWidget);
    await tester.tap(find.text('Appearance'));
    await tester.pumpAndSettle();
    expect(find.text('Corner Radius'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
