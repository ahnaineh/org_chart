import 'package:dgramz/dgramz.dart';
import 'package:dgramz_example/example_widgets.dart';
import 'package:dgramz_example/main.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> open(
  WidgetTester tester,
  String title, {
  Size size = const Size(1400, 900),
}) async {
  await tester.binding.setSurfaceSize(size);
  addTearDown(() => tester.binding.setSurfaceSize(null));
  await tester.pumpWidget(const Gallery());
  await tester.tap(find.text(title).first);
  await tester.pumpAndSettle();
}

GraphController<Object?> controllerOf(WidgetTester tester) => tester
    .widget<Diagram<Object?>>(find.byWidgetPredicate((w) => w is Diagram))
    .controller;

Finder card(String title) => find.widgetWithText(NodeCard, title);

void main() {
  for (final example in examples) {
    testWidgets('${example.title} opens', (tester) async {
      await open(tester, example.title);
      expect(find.byType(example.build().runtimeType), findsOneWidget);
      if (example.title == 'Sequence diagram') {
        expect(find.text('Cached orders'), findsOneWidget);
      } else if (example.title == 'Gantt chart') {
        expect(find.text('Interviews'), findsOneWidget);
      } else if (example.title == 'Treemap') {
        expect(find.text('Photos'), findsOneWidget);
      } else {
        expect(find.byType(NodeCard), findsWidgets);
        expect(controllerOf(tester).nodes, isNotEmpty);
      }
    });
  }

  testWidgets('narrow screens navigate with a drawer', (tester) async {
    await tester.binding.setSurfaceSize(const Size(400, 800));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await tester.pumpWidget(const Gallery());
    await tester.tap(find.byTooltip('Open navigation menu'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Family'));
    await tester.pumpAndSettle();
    expect(card('Omar'), findsOneWidget);
    expect(find.byType(NavigationDrawer), findsNothing);
  });

  testWidgets('dropping a person changes their manager', (tester) async {
    await open(tester, 'Org chart');
    final controller = controllerOf(tester) as DiagramController;
    Future<void> drop(String person, String on) async {
      await tester.dragFrom(
        tester.getTopLeft(card(person)) + const Offset(60, 12),
        tester.getCenter(card(on)) - tester.getCenter(card(person)),
      );
      await tester.pumpAndSettle();
    }

    String manager(String id) => controller.parentsOf(id).single.id;

    await drop('Jon', 'Cleo');
    expect(manager('jon'), 'cleo');
    await drop('Cleo', 'Jon');
    expect(manager('cleo'), 'ada', reason: 'nobody reports to themselves');
  });

  testWidgets('the process changes its layout', (tester) async {
    await open(tester, 'Process');
    final controller = controllerOf(tester);
    final before = controller.nodeById('Ship')!.position;
    await tester.tap(find.byType(DropdownMenu<DiagramLayout>));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Circular').last);
    await tester.pumpAndSettle();
    expect(controller.nodeById('Ship')!.position, isNot(before));
    expect(find.text('sold out'), findsOneWidget);
  });

  testWidgets('groups collapse into one node', (tester) async {
    await open(tester, 'Groups');
    expect(card('Orders'), findsOneWidget);
    await tester.tap(find.widgetWithText(FilterChip, 'Services'));
    await tester.pumpAndSettle();
    expect(card('Orders'), findsNothing);
    expect(card('Services'), findsOneWidget);
  });

  testWidgets('the node editor keeps results up to date', (tester) async {
    await open(tester, 'Node editor');
    final controller = controllerOf(tester) as DiagramController;
    expect(find.text('20'), findsOneWidget); // (2 + 3) × 4
    await tester.tap(find.byTooltip('More').first);
    await tester.pumpAndSettle();
    expect(find.text('24'), findsOneWidget);
    controller.disconnect('4');
    await tester.pumpAndSettle();
    expect(find.text('–'), findsOneWidget);
    await tester.tap(find.byTooltip('Undo'));
    await tester.pumpAndSettle();
    expect(find.text('24'), findsOneWidget);
    await tester.tap(find.text('multiply').first);
    await tester.pumpAndSettle();
    expect(controller.nodes, hasLength(6));
  });

  testWidgets('a large chart builds only what is visible', (tester) async {
    await open(tester, 'Large chart');
    await tester.tap(find.text('Go to the top'));
    await tester.pumpAndSettle();
    expect(controllerOf(tester).nodes, hasLength(2000));
    expect(card('Person 0'), findsOneWidget);
  });
}
