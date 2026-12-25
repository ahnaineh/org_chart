import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';
import '../scene_testing.dart';

void main() {
  DiagramController<String> controller() {
    final controller = DiagramController<String>(
      items: ['a', 'b'],
      idOf: (s) => s,
      edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
    );
    addTearDown(controller.dispose);
    return controller;
  }

  test(
    'the last scene stays until the background has solved a new one',
    () async {
      final c = controller();
      for (final node in c.nodes) {
        node.size = const Size(80, 50);
      }
      c.performLayout();
      for (final node in c.nodes) {
        node.renderPosition = node.position;
      }
      var changes = 0;
      final geometry = SceneGeometry<String>(
        c,
        settings: SceneSettings(
          routing: const RoutingOptions(backgroundThreshold: 0),
          labels: EdgeLabels(builder: (_, _) => null),
        ),
        onChanged: () => changes++,
      )..measureLabel('ab', const Size(60, 20));
      addTearDown(geometry.dispose);
      expect(geometry.resolve().edges, isEmpty);
      await geometry.pending;
      expect(changes, 2);
      final first = geometry.resolve();
      expect(first.edges.single.id, 'ab');
      expect(
        labelConflicts(first, [for (final n in c.nodes) n.bounds]),
        isEmpty,
      );
      expect(geometry.resolve(), same(first));

      c.moveNode('b', const Offset(-200, 120));
      final pending = geometry.resolve();
      expect(
        pending.edges,
        isEmpty,
        reason: 'Its end no longer meets the node',
      );
      expect(geometry.resolve(), same(pending));
      await geometry.pending;
      expect(
        geometry.resolve().edges.single.points.last,
        isNot(first.edges.single.points.last),
      );
    },
  );

  testWidgets('edits, labels and exports wait for background routing', (
    tester,
  ) async {
    final c = controller();
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram<String>(
          controller: c,
          nodeBuilder: (context, node) =>
              SizedBox(width: 80, height: 50, child: Text(node.data)),
          animation: const DiagramAnimation.none(),
          edgeLabelBuilder: (context, _) => const Text('Connection'),
          routing: const RoutingOptions(backgroundThreshold: 0),
          nodeSizeOf: (_) => const Size(80, 50),
        ),
      ),
    );
    await settle(tester);
    expect(find.text('Connection'), findsOneWidget);
    // Supersede a solve before its result can be applied.
    c.moveNode('b', const Offset(300, 100));
    await tester.pump(const Duration(milliseconds: 1));
    c.moveNode('b', const Offset(-140, -90));
    await tester.pump(const Duration(milliseconds: 1));
    await tester.runAsync(() async {
      final export = c.exportImage();
      for (var i = 0; i < 20; i++) {
        await tester.pump(const Duration(milliseconds: 1));
        await Future<void>.delayed(const Duration(milliseconds: 10));
      }
      expect((await export).take(4), [137, 80, 78, 71]);
    });
    await settle(tester);
    expect(c.nodeById('b')!.position, const Offset(-140, -90));
    expect(find.text('Connection'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  test('restyling keeps routes, and hiding an edge does not', () {
    final c = controller();
    for (final node in c.nodes) {
      node.size = const Size(80, 50);
    }
    c.performLayout();
    for (final node in c.nodes) {
      node.renderPosition = node.position;
    }
    var style = const EdgeStyle(color: Color(0xff0000ff));
    final geometry = SceneGeometry<String>(c, onChanged: () {});
    addTearDown(geometry.dispose);
    void configure() => geometry.settings = SceneSettings(
      styler: EdgeStyler(const EdgeStyle(), (_) => style),
    );
    configure();
    final first = geometry.resolve();
    configure();
    expect(geometry.resolve(), same(first), reason: 'Only the closure is new');
    style = const EdgeStyle(color: Color(0xffff0000));
    configure();
    final recolored = geometry.resolve();
    expect(recolored, isNot(same(first)));
    expect(recolored.edges, same(first.edges));
    style = const EdgeStyle(hidden: true);
    configure();
    expect(geometry.resolve().strokes.edges, isEmpty);
  });
}
