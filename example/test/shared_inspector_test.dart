import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz_example/screens/diagram_screen.dart';
import 'package:dgramz_example/screens/node_editor_screen.dart';
import 'package:dgramz_example/models/chart_config.dart';
import 'package:dgramz_example/widgets/chart_options_sidebar.dart';

void main() {
  testWidgets('inspector accepts authored values beyond its default ranges', (
    tester,
  ) async {
    await tester.binding.setSurfaceSize(const Size(1000, 1800));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    final controller = DiagramController<String>(
      items: ['a'],
      idProvider: (s) => s,
    );
    final viewer = CustomInteractiveViewerController();
    addTearDown(controller.dispose);
    addTearDown(viewer.dispose);
    final config = ChartConfig(
      cornerRadius: 80,
      nodeSpacing: 0,
      minScale: .02,
      maxScale: 20,
      animationDuration: Duration.zero,
      zoomOnNodeId: 'deleted',
      dashPattern: [1, 2, 3, 4, 5, 6, 7, 8],
      arrowStyle: const DashedGraphArrow(pattern: [1, 2, 3, 4, 5, 6, 7, 8]),
    );
    final before = config.toJson();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: ChartOptionsSidebar<String>(
            config: config,
            controller: controller,
            itemLabel: (s) => s,
            interactiveViewerController: viewer,
            onConfigChanged: (_) {},
            onAddNodePressed: () {},
            onResetLayoutPressed: () {},
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    for (final section in [
      'Appearance',
      'Focus on Node',
      'Scale Settings',
      'Animation',
    ]) {
      final tile = find.widgetWithText(ExpansionTile, section);
      await tester.ensureVisible(tile);
      await tester.tap(find.descendant(of: tile, matching: find.text(section)));
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull, reason: section);
      await tester.tap(find.descendant(of: tile, matching: find.text(section)));
      await tester.pumpAndSettle();
    }
    expect(config.toJson(), before);
  });
  for (final editor in [false, true]) {
    testWidgets(
      '${editor ? 'Editor' : 'Process'} preserves canvas space on narrow screens',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(400, 700));
        addTearDown(() => tester.binding.setSurfaceSize(null));
        await tester.pumpWidget(
          MaterialApp(
            home: editor ? const NodeEditorScreen() : const DiagramScreen(),
          ),
        );
        await tester.pumpAndSettle();
        final surface = find.byWidgetPredicate((widget) => widget is Diagram);
        final initialHeight = tester.getSize(surface).height;
        expect(initialHeight, greaterThan(400));
        await tester.tap(find.text('Tools and settings'));
        await tester.pumpAndSettle();
        expect(
          find.text(editor ? 'Flow animation' : 'Process diagram'),
          findsOneWidget,
        );
        expect(tester.getSize(surface).height, lessThan(initialHeight));
        expect(tester.getSize(surface).height, greaterThan(100));
        await tester.tap(find.text('Tools and settings'));
        await tester.pumpAndSettle();
        expect(tester.getSize(surface).height, initialHeight);
        expect(tester.takeException(), isNull);
      },
    );
    testWidgets(
      '${editor ? 'Node editor' : 'Process'} shared inspector changes surface settings',
      (tester) async {
        await tester.binding.setSurfaceSize(const Size(1200, 1000));
        addTearDown(() => tester.binding.setSurfaceSize(null));
        await tester.pumpWidget(
          MaterialApp(
            home: editor ? const NodeEditorScreen() : const DiagramScreen(),
          ),
        );
        await tester.pumpAndSettle();
        await tester.tap(find.byTooltip('All customizations'));
        await tester.pumpAndSettle();
        expect(find.text('Diagram settings'), findsOneWidget);
        await tester.tap(find.text('Appearance'));
        await tester.pumpAndSettle();
        final tile = find.ancestor(
          of: find.text('Corner Radius'),
          matching: find.byType(ListTile),
        );
        final slider = find.descendant(of: tile, matching: find.byType(Slider));
        await tester.ensureVisible(slider);
        await tester.drag(slider, const Offset(-200, 0));
        await tester.pumpAndSettle();
        final chosen = tester.widget<Slider>(slider).value;
        expect(chosen, lessThan(15));
        // The drawer and actual scene must use the same configuration.
        final surface = tester.widget(
          find.byWidgetPredicate((w) => w is Diagram),
        );
        expect((surface as Diagram).cornerRadius, chosen);
        expect(surface.zoomConfig!.minScale, .1);
        await tester.tap(find.text('Appearance'));
        await tester.pumpAndSettle();
        final interaction = find.widgetWithText(ExpansionTile, 'Interaction');
        await tester.ensureVisible(interaction);
        await tester.tap(
          find.descendant(of: interaction, matching: find.text('Interaction')),
        );
        await tester.pumpAndSettle();
        await tester.ensureVisible(find.text('Enable Zoom'));
        await tester.tap(find.text('Enable Zoom'));
        await tester.pumpAndSettle();
        final updated =
            tester.widget(find.byWidgetPredicate((w) => w is Diagram))
                as Diagram;
        expect(updated.zoomConfig!.enableZoom, isFalse);
        expect(tester.takeException(), isNull);
      },
    );
  }
}
