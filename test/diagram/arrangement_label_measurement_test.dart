import 'dart:convert';

import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/base/base_graph.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

EdgeInfo<String> edge(String id, {EdgeStyle style = const EdgeStyle()}) =>
    EdgeInfo(
      id: id,
      type: EdgeType.diagram,
      source: Node(data: 'a'),
      target: Node(data: 'b'),
      orientation: GraphOrientation.topToBottom,
      points: const [],
      baseStyle: style,
    );

void main() {
  late DiagramController<String> controller;
  late GlobalKey<BaseGraphState<String, Diagram<String>>> key;
  setUp(() {
    controller = DiagramController(
      items: const <String>[],
      idProvider: (s) => s,
    );
    key = GlobalKey<BaseGraphState<String, Diagram<String>>>();
  });
  tearDown(() => controller.dispose());

  Widget scene({
    required Widget? Function(EdgeInfo<String>) labels,
    List<EdgeLabelSpec> Function(EdgeInfo<String>)? specs,
  }) => MaterialApp(
    home: Diagram<String>(
      key: key,
      controller: controller,
      builder: (_) => const SizedBox(width: 10, height: 10),
      edgeLabelBuilder: labels,
      edgeLabels: specs,
      edgeLabelVisibility: const EdgeLabelVisibility(
        hideBelow: 100,
        showAbove: 100,
      ),
    ),
  );

  testWidgets(
    'cold multi-label measurement is offstage and independent of routes',
    (tester) async {
      final labelKeys = {'one': GlobalKey(), 'two': GlobalKey()};
      var documentNotifications = 0;
      controller.addListener(() => documentNotifications++);
      await tester.pumpWidget(
        scene(
          labels: (e) => SizedBox(
            key: labelKeys[e.label!.id],
            width: e.label!.id == 'one' ? 73 : 121,
            height: 29,
            child: Text('measure:${e.label!.id}'),
          ),
          specs: (_) => const [EdgeLabelSpec('one'), EdgeLabelSpec('two')],
        ),
      );
      await tester.pumpAndSettle();
      final before = documentNotifications;
      final result = key.currentState!.measureArrangementLabels([edge('cold')]);
      await tester.pump();
      await tester.pump();
      expect(find.text('measure:one'), findsNothing);
      expect(find.text('measure:one', skipOffstage: false), findsOneWidget);
      await tester.pump();
      expect(await result, {
        jsonEncode(['cold', 'one']): const Size(73, 29),
        jsonEncode(['cold', 'two']): const Size(121, 29),
      });
      // Completed measurements have detached their keyed widgets already.
      expect(labelKeys['one']!.currentContext, isNull);
      expect(labelKeys['two']!.currentContext, isNull);
      await tester.pump();
      expect(find.text('measure:one', skipOffstage: false), findsNothing);
      expect(key.currentState!.measuredLabelSizes, isEmpty);
      expect(documentNotifications, before);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'uses inherited text layout and excludes hidden and null labels',
    (tester) async {
      await tester.pumpWidget(
        scene(
          labels: (e) {
            if (e.id == 'null') return null;
            return const Padding(
              padding: EdgeInsets.all(5),
              child: Text('Measured text', style: TextStyle(fontSize: 20)),
            );
          },
        ),
      );
      await tester.pumpAndSettle();
      final future = key.currentState!.measureArrangementLabels([
        edge('text'),
        edge('null'),
        edge('hidden', style: const EdgeStyle(hidden: true)),
      ]);
      await tester.pumpAndSettle();
      final result = await future;
      expect(result.keys, ['text']);
      expect(result['text']!.width, greaterThan(10));
      expect(result['text']!.height, greaterThan(20));
    },
  );

  testWidgets('replacement and disposal cancel outstanding measurements', (
    tester,
  ) async {
    await tester.pumpWidget(
      scene(labels: (_) => const SizedBox(width: 30, height: 20)),
    );
    await tester.pumpAndSettle();
    final first = key.currentState!.measureArrangementLabels([edge('first')]);
    final firstCancelled = expectLater(
      first,
      throwsA(isA<GeometryCancelled>()),
    );
    final second = key.currentState!.measureArrangementLabels([edge('second')]);
    await firstCancelled;
    await tester.pumpAndSettle();
    expect(await second, {'second': const Size(30, 20)});
    final third = key.currentState!.measureArrangementLabels([edge('third')]);
    final detached = expectLater(third, throwsA(isA<GeometryCancelled>()));
    await tester.pumpWidget(const SizedBox.shrink());
    await detached;
    await tester.pump();
    expect(tester.takeException(), isNull);
  });

  testWidgets('mounted keyed labels reuse current natural dimensions', (
    tester,
  ) async {
    controller.dispose();
    controller = DiagramController(
      items: ['a', 'b'],
      idProvider: (String id) => id,
      edges: const [DiagramEdge(id: 'live', source: 'a', target: 'b')],
    );
    final labelKey = GlobalKey();
    final labelWidth = ValueNotifier<double>(40);
    addTearDown(labelWidth.dispose);
    Widget label(EdgeInfo<String> _) => ValueListenableBuilder<double>(
      key: labelKey,
      valueListenable: labelWidth,
      builder: (_, width, _) => SizedBox(width: width, height: 20),
    );
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram<String>(
          key: key,
          controller: controller,
          duration: Duration.zero,
          edgeTransitionDuration: Duration.zero,
          backgroundRoutingThreshold: null,
          nodeSizeProvider: (_) => const Size(60, 40),
          builder: (_) => const SizedBox(width: 60, height: 40),
          edgeLabelBuilder: label,
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.byKey(labelKey), findsOneWidget);
    final first = key.currentState!.measureArrangementLabels([edge('live')]);
    await tester.pumpAndSettle();
    expect(await first, {'live': const Size(40, 20)});
    expect(tester.takeException(), isNull);

    // Request measurement before the child's new size reaches cached callbacks.
    labelWidth.value = 93;
    final second = key.currentState!.measureArrangementLabels([edge('live')]);
    await tester.pumpAndSettle();
    expect(await second, {'live': const Size(93, 20)});
    expect(find.byKey(labelKey), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('builder changes cancel rather than mix measurement snapshots', (
    tester,
  ) async {
    await tester.pumpWidget(
      scene(labels: (_) => const SizedBox(width: 30, height: 20)),
    );
    await tester.pumpAndSettle();
    final first = key.currentState!.measureArrangementLabels([edge('first')]);
    final cancelled = expectLater(first, throwsA(isA<GeometryCancelled>()));
    await tester.pumpWidget(
      scene(labels: (_) => const SizedBox(width: 90, height: 20)),
    );
    await cancelled;
    final second = key.currentState!.measureArrangementLabels([edge('second')]);
    await tester.pumpAndSettle();
    expect(await second, {'second': const Size(90, 20)});
    expect(tester.takeException(), isNull);
  });
}
