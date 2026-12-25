import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  test('independent tree edges distribute by geometry, not edge ID', () {
    final controller = DiagramController<String>.tree(
      items: ['root', 'z-upper', 'a-lower'],
      idOf: (s) => s,
      parentIdOf: (s) => s == 'root' ? null : 'root',
    );
    addTearDown(controller.dispose);
    final nodes = {
      'root': Node(
        id: 'root',
        data: 'root',
        renderPosition: const Offset(0, 100),
        size: const Size(100, 100),
      ),
      'z-upper': Node(
        id: 'z-upper',
        data: 'z-upper',
        renderPosition: const Offset(300, 0),
        size: const Size(100, 100),
      ),
      'a-lower': Node(
        id: 'a-lower',
        data: 'a-lower',
        renderPosition: const Offset(300, 200),
        size: const Size(100, 100),
      ),
    };
    final context = RelationshipContext(
      document: controller.document,
      visibleIds: nodes.keys.toSet(),
    );
    List<EdgeInfo<String>> geometry(bool bundled, bool split) =>
        RelationshipLayout(
          router: OrthogonalEdgeRouter(distributePorts: split),
        ).build(
          RelationshipScene(
            relationships: TreeRelationships<String>(
              bundleChildren: bundled,
            ).describe(context),
            nodes: nodes,
            orientation: GraphOrientation.leftToRight,
          ),
        );
    final split = geometry(false, true);
    final upper = split.singleWhere((e) => e.target.data == 'z-upper');
    final lower = split.singleWhere((e) => e.target.data == 'a-lower');
    expect(upper.points.first.dy, lessThan(lower.points.first.dy));
    expect(split.every((e) => e.sharedPaths.isEmpty), isTrue);
    final center = geometry(false, false);
    expect(center.map((e) => e.points.first).toSet(), {const Offset(100, 150)});
    final bundled = geometry(true, true);
    expect(bundled.every((e) => e.sharedPaths.isNotEmpty), isTrue);
    expect(bundled.map((e) => e.points.first).toSet(), {
      const Offset(100, 150),
    });
  });
}
