import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  test('cached labels are validated against painted foreign strokes', () {
    final node = Node(id: 'node', data: 'node', size: const Size(20, 20));
    EdgeInfo<String> edge(String id, List<Offset> points) => EdgeInfo(
      id: id,
      style: const EdgeStyle(),
      type: EdgeType.connection,
      source: node,
      target: node,
      orientation: GraphOrientation.leftToRight,
      points: points,
    );
    final owner = edge('owner', const [Offset(0, 50), Offset(200, 50)]);
    final crossing = edge('foreign', const [Offset(100, 0), Offset(100, 100)]);
    final detour = edge('foreign', const [Offset(0, 200), Offset(200, 200)]);
    final state = EdgeLabelState<String>();
    const sizes = {'owner': Size(20, 10)};
    state.commit([owner], sizes, 'settings');
    final placements = {
      'owner': PlacedLabel(
        const Offset(100, 50),
        0,
        const Rect.fromLTWH(90, 45, 20, 10),
      ),
    };
    Map<String, PlacedLabel> preserve(EdgeInfo<String> painted) =>
        state.preserve(
          labels: [owner],
          settings: 'settings',
          sizes: sizes,
          placed: placements,
          nodeBounds: [],
          placement: const LabelPlacement(),
          paths: [
            (points: owner.points, owners: {'owner'}),
            (points: painted.points, owners: {'foreign'}),
          ],
        );
    expect(preserve(detour).keys, [
      'owner',
    ], reason: 'A hidden logical shortcut must not invalidate a safe label');
    expect(
      preserve(crossing),
      isEmpty,
      reason: 'A visible shared stroke must invalidate an obstructed label',
    );
  });
}
