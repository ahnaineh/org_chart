import 'package:flutter/painting.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';
import '../scene_testing.dart';

class _CountingRouter extends OrthogonalEdgeRouter {
  int calls = 0;
  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    calls++;
    return super.routeAll(requests);
  }
}

void main() {
  test('measuring a label keeps routes; moving a node does not', () async {
    final router = _CountingRouter();
    final c = DiagramController<String>(
      items: ['a', 'b'],
      idOf: (s) => s,
      levelSpacing: 200,
      edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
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
      settings: SceneSettings(
        routing: RoutingOptions(router: router, backgroundThreshold: 0),
        labels: EdgeLabels(builder: (_, _) => null),
      ),
      onChanged: () {},
    );
    addTearDown(geometry.dispose);
    Future<EdgeScene<String>> solve() async {
      geometry.resolve();
      await geometry.pending;
      return geometry.resolve();
    }

    geometry.measureLabel('ab', const Size(30, 20));
    await solve();
    final before = router.calls;
    expect(before, greaterThan(0));
    geometry.measureLabel('ab', const Size(70, 20));
    final scene = await solve();
    expect(router.calls, before);
    expect(scene.labels['ab']!.bounds.width, 70);
    expect(labelConflicts(scene, [for (final n in c.nodes) n.bounds]), isEmpty);
    c.moveNode('b', c.nodeById('b')!.position + const Offset(120, 40));
    await solve();
    expect(router.calls, greaterThan(before));
  });
}
