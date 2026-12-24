import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/labels/edge_label_state.dart';

void main() {
  test('canvas origin changes preserve labels with current safety checks', () {
    final node = Node(id: 'n', data: 'n', size: const Size(20, 20));
    EdgeInfo<String> edge(Offset shift) => EdgeInfo(
      id: 'e',
      type: EdgeType.diagram,
      source: node,
      target: node,
      baseStyle: const EdgeStyle(),
      orientation: GraphOrientation.leftToRight,
      points: [const Offset(0, 10) + shift, const Offset(100, 10) + shift],
    );
    final state = EdgeLabelState<String>();
    const sizes = {'e': Size(20, 10)};
    const old = EdgeLabelPlacement(
      Offset(50, 10),
      0,
      Rect.fromLTWH(40, 5, 20, 10),
    );
    state.commit([edge(Offset.zero)], sizes, []);
    const delta = Offset(50, 40);
    Map<String, EdgeLabelPlacement> preserve({
      List<Rect> obstacles = const [],
      bool clamp = false,
      Size bounds = const Size(200, 100),
    }) => state.preserve(
      labels: [edge(delta)],
      routes: [edge(delta)],
      settings: [],
      sizes: sizes,
      placements: {'e': old},
      nodeBounds: obstacles,
      config: EdgeLabelConfig(clampToBounds: clamp),
      translation: delta,
      graphSize: bounds,
    );
    expect(preserve()['e']!.position, old.position + delta);
    expect(preserve()['e']!.bounds, old.bounds.shift(delta));
    expect(preserve(obstacles: [old.bounds.shift(delta)]), isEmpty);
    expect(preserve(clamp: true, bounds: const Size(100, 100)), isEmpty);
    expect(
      preserve(bounds: const Size(100, 100)),
      isNotEmpty,
      reason: 'Unclamped labels can occupy signed surrounding scene space',
    );
    expect(
      old.position,
      const Offset(50, 10),
      reason: 'Prior snapshots stay immutable',
    );
  });

  test('cached labels are validated against painted foreign strokes', () {
    final node = Node(id: 'node', data: 'node', size: const Size(20, 20));
    EdgeInfo<String> edge(String id, List<Offset> points) => EdgeInfo(
      id: id,
      baseStyle: const EdgeStyle(),
      type: EdgeType.diagram,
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
    state.commit([owner], sizes, []);
    final placements = {
      'owner': EdgeLabelPlacement(
        const Offset(100, 50),
        0,
        const Rect.fromLTWH(90, 45, 20, 10),
      ),
    };
    Map<String, EdgeLabelPlacement> preserve(
      EdgeInfo<String> logical,
      EdgeInfo<String> painted,
    ) => state.preserve(
      labels: [owner],
      routes: [owner, logical],
      settings: [],
      sizes: sizes,
      placements: placements,
      nodeBounds: [],
      config: const EdgeLabelConfig(),
      physicalPaths: [
        (points: owner.points, owners: {'owner'}),
        (points: painted.points, owners: {'foreign'}),
      ],
    );
    expect(preserve(crossing, detour).keys, [
      'owner',
    ], reason: 'A hidden logical shortcut must not invalidate a safe label');
    expect(
      preserve(detour, crossing),
      isEmpty,
      reason: 'A visible shared stroke must invalidate an obstructed label',
    );
  });
}
