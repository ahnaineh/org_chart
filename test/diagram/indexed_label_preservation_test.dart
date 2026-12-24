import 'dart:io';
import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:flutter/painting.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/labels/edge_label_state.dart';

void main() {
  final node = Node(id: 'n', data: 'n');
  EdgeInfo<String> edge(int i) => EdgeInfo(
    id: '$i',
    source: node,
    target: node,
    type: EdgeType.diagram,
    orientation: GraphOrientation.leftToRight,
    points: [Offset(0, i * 20.0), Offset(100, i * 20.0)],
    baseStyle: const EdgeStyle(),
  );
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
        '$i': EdgeLabelPlacement(
          Offset(50, i * 20.0),
          0,
          Rect.fromLTWH(40, i * 20.0 - 3, 20, 6),
        ),
    };
    final obstacles = [
      for (var i = 0; i < 200; i += 11) Rect.fromLTWH(45, i * 20.0 - 5, 10, 10),
    ];
    const config = EdgeLabelConfig(overlapPadding: 2);
    final state = EdgeLabelState<String>()..commit(old, sizes, []);
    final result = state.preserve(
      labels: current,
      routes: current,
      settings: [],
      sizes: sizes,
      placements: placements,
      nodeBounds: obstacles,
      config: config,
    );
    final expected = <String, EdgeLabelPlacement>{};
    for (var i = 0; i < current.length; i++) {
      final e = current[i], p = placements[current[i].id]!;
      final rect = p.bounds.inflate(2);
      if (!listEquals(old[i].points, e.points) ||
          obstacles.any(rect.overlaps) ||
          expected.values.any((x) => rect.overlaps(x.bounds)) ||
          current.any(
            (x) =>
                x.id != e.id &&
                LabelRoutingOptimizer.intersects(x.points, rect),
          )) {
        continue;
      }
      expected[e.id] = p;
    }
    expect(result, expected);
    const delta = Offset(40, 80);
    state.translatePaths(delta);
    final moved = [
      for (final e in current)
        e.copyWith(points: [for (final p in e.points) p + delta]),
    ];
    final projected = {
      for (final e in placements.entries)
        e.key: EdgeLabelPlacement(
          e.value.position + delta,
          0,
          e.value.bounds.shift(delta),
        ),
    };
    expect(
      state
          .preserve(
            labels: moved,
            routes: moved,
            settings: [],
            sizes: sizes,
            placements: projected,
            nodeBounds: [for (final r in obstacles) r.shift(delta)],
            config: config,
          )
          .keys
          .toSet(),
      expected.keys.toSet(),
    );
  });
  test('preservation benchmark compares identical stable labels', () {
    final edges = [for (var i = 0; i < 1000; i++) edge(i)];
    final sizes = {for (final e in edges) e.id: const Size(20, 6)};
    final placements = {
      for (var i = 0; i < edges.length; i++)
        '$i': EdgeLabelPlacement(
          Offset(50, i * 20.0),
          0,
          Rect.fromLTWH(40, i * 20.0 - 3, 20, 6),
        ),
    };
    final state = EdgeLabelState<String>()..commit(edges, sizes, []);
    final samples = <Map<String, int>>[];
    for (var run = 0; run < 4; run++) {
      final clock = Stopwatch()..start();
      final expected = <String, EdgeLabelPlacement>{};
      for (final e in edges) {
        final p = placements[e.id]!, r = placements[e.id]!.bounds.inflate(2);
        if (expected.values.any((x) => r.overlaps(x.bounds)) ||
            edges.any(
              (x) =>
                  x.id != e.id && LabelRoutingOptimizer.intersects(x.points, r),
            )) {
          continue;
        }
        expected[e.id] = p;
      }
      final exhaustive = clock.elapsedMicroseconds;
      clock.reset();
      final actual = state.preserve(
        labels: edges,
        routes: edges,
        settings: [],
        sizes: sizes,
        placements: placements,
        nodeBounds: [],
        config: const EdgeLabelConfig(overlapPadding: 2),
      );
      final indexed = clock.elapsedMicroseconds;
      expect(actual, expected);
      expect(actual.length, 1000);
      if (run > 0) {
        samples.add({'exhaustiveUs': exhaustive, 'indexedUs': indexed});
      }
    }
    File('/tmp/dgramz-label-preservation.json').writeAsStringSync(
      jsonEncode({
        'scope':
            '1000 stable labels; collision/preservation only, Flutter test VM. Exhaustive reference omits some production bookkeeping. No full-scene latency claim.',
        'samples': samples,
      }),
    );
  });
}
