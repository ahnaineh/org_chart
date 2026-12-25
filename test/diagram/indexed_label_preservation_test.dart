import 'package:flutter/foundation.dart';
import 'package:flutter/painting.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  final node = Node(id: 'n', data: 'n');
  EdgeInfo<String> edge(int i) => EdgeInfo(
    id: '$i',
    source: node,
    target: node,
    type: EdgeType.connection,
    orientation: GraphOrientation.leftToRight,
    points: [Offset(0, i * 20.0), Offset(100, i * 20.0)],
    style: const EdgeStyle(),
  );
  List<({List<Offset> points, Set<String> owners})> physical(
    List<EdgeInfo<String>> edges,
  ) => [
    for (final e in edges) (points: e.points, owners: {e.id}),
  ];
  test('indexed preservation matches exhaustive collision checks', () {
    final old = [for (var i = 0; i < 200; i++) edge(i)];
    final current = [
      for (var i = 0; i < old.length; i++)
        i % 7 == 0
            ? old[i].copyWith(
                points: [Offset(0, i * 20.0), Offset(150, i * 20.0)],
              )
            : old[i],
    ];
    final sizes = {for (final e in old) e.id: const Size(20, 6)};
    final placements = {
      for (var i = 0; i < old.length; i++)
        '$i': PlacedLabel(
          Offset(50, i * 20.0),
          0,
          Rect.fromLTWH(40, i * 20.0 - 3, 20, 6),
        ),
    };
    final obstacles = [
      for (var i = 0; i < 200; i += 11) Rect.fromLTWH(45, i * 20.0 - 5, 10, 10),
    ];
    const config = LabelPlacement(padding: 2);
    final state = EdgeLabelState<String>()..commit(old, sizes, 'settings');
    final result = state.preserve(
      labels: current,
      settings: 'settings',
      sizes: sizes,
      placed: placements,
      nodeBounds: obstacles,
      placement: config,
      paths: physical(current),
    );
    final expected = <String, PlacedLabel>{};
    for (var i = 0; i < current.length; i++) {
      final e = current[i], p = placements[current[i].id]!;
      final rect = p.bounds.inflate(2);
      if (!listEquals(old[i].points, e.points) ||
          obstacles.any(rect.overlaps) ||
          expected.values.any((x) => rect.overlaps(x.bounds)) ||
          current.any(
            (x) => x.id != e.id && pathIntersectsRect(x.points, rect),
          )) {
        continue;
      }
      expected[e.id] = p;
    }
    expect(result, expected);
  });
}
