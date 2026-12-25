import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';
import '../scene_testing.dart';

void main() {
  test('every label of a dense tree finds a free place', () async {
    final c = DiagramController<String>(
      items: [for (var i = 0; i < 100; i++) 'n$i'],
      spacing: 35,
      levelSpacing: 90,
      idOf: (s) => s,
      edges: [
        for (var i = 1; i < 100; i++)
          DiagramEdge(id: 'e$i', source: 'n${(i - 1) ~/ 3}', target: 'n$i'),
      ],
    );
    addTearDown(c.dispose);
    for (final node in c.nodes) {
      node.size = const Size(80, 50);
    }
    c.performLayout();
    for (final node in c.nodes) {
      node.renderPosition = node.position;
    }
    final geometry = SceneGeometry<String>(
      c,
      settings: SceneSettings(labels: EdgeLabels(builder: (_, _) => null)),
      onChanged: () {},
    );
    addTearDown(geometry.dispose);
    for (final edge in c.graph.edges) {
      geometry.measureLabel(edge.id, const Size(74, 20));
    }
    geometry.resolve();
    await geometry.pending;
    final scene = geometry.resolve();
    expect(scene.labels, hasLength(99));
    expect(labelConflicts(scene, [for (final n in c.nodes) n.bounds]), isEmpty);
  });
}
