import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  final source = Node(id: 'source', data: 'source', size: const Size(20, 20));
  final target = Node(id: 'target', data: 'target', size: const Size(20, 20));
  EdgeInfo<String> edge(
    List<Offset> points, {
    bool hidden = false,
    String id = 'edge',
  }) => EdgeInfo(
    id: id,
    type: EdgeType.connection,
    source: source,
    target: target,
    orientation: GraphOrientation.leftToRight,
    points: points,
    style: EdgeStyle(hidden: hidden),
  );
  final unsafe = edge(const [Offset(0, 50), Offset(200, 50)]);
  final safe = edge(const [
    Offset(0, 50),
    Offset(0, 100),
    Offset(200, 100),
    Offset(200, 50),
  ]);
  const obstacle = Rect.fromLTWH(90, 40, 20, 20);
  LabelRoutingResult<String> solve({
    required List<EdgeInfo<String>> initial,
    required List<EdgeInfo<String>> Function(Map<String, Rect>) reroute,
    LabelRouting options = const LabelRouting(),
  }) => LabelRoutingOptimizer<String>(
    initial: initial,

    labelSizes: const {},
    nodeBounds: const [obstacle],
    placement: const LabelPlacement(),
    options: options,
  ).solve(reroute);

  test('disabling label rerouting still repairs node collisions', () {
    var calls = 0;
    final result = solve(
      initial: [unsafe],
      reroute: (obstacles) {
        calls++;
        expect(obstacles, isEmpty);
        return [safe];
      },
      options: const LabelRouting(routeAroundLabels: false),
    );
    expect(calls, 1);
    expect(result.routeConflicts, 0);
  });
  test('disabled label rerouting retains unresolved conflict diagnostics', () {
    final a = edge(const [Offset(0, 50), Offset(200, 50)]);
    final b = edge(const [Offset(100, 0), Offset(100, 100)], id: 'other');
    final result = LabelRoutingOptimizer<String>(
      initial: [a, b],

      labelSizes: {'edge': const Size(40, 20)},
      nodeBounds: [],
      placement: const LabelPlacement(avoidOverlaps: false),
      options: const LabelRouting(routeAroundLabels: false),
    ).solve((_) => fail('Label rerouting is disabled'));
    expect(result.passes, 0);
    expect(result.conflicts, greaterThan(0));
  });
  test(
    'route-only scenes report node collisions with zero optimization passes',
    () {
      final result = solve(
        initial: [unsafe],
        reroute: (_) => fail('No budget'),
        options: const LabelRouting(maxPasses: 0),
      );
      expect(result.routeConflicts, 1);
      expect(result.conflicts, 1);
      expect(result.labels, isEmpty);
    },
  );
  test(
    'route-only optimization accepts a longer path when it restores safety',
    () {
      var calls = 0;
      final result = solve(
        initial: [unsafe],
        reroute: (obstacles) {
          calls++;
          expect(obstacles, isEmpty);
          return [safe];
        },
      );
      expect(calls, 1);
      expect(result.routeConflicts, 0);
      expect(result.edges.single.points, safe.points);
      expect(result.passes, 1);
    },
  );
  test(
    'unsolved route-only collisions retain diagnostics and stop retrying',
    () {
      var calls = 0;
      final result = solve(
        initial: [unsafe],
        reroute: (_) {
          calls++;
          return [unsafe];
        },
      );
      expect(calls, 1);
      expect(result.routeConflicts, 1);
      expect(result.conflicts, 1);
    },
  );
  test('joint safety scores physical shared paths once', () {
    final branch = edge(const [Offset(0, 100), Offset(200, 100)]).copyWith(
      branchPoints: const [Offset(200, 50), Offset(200, 100)],
      sharedPaths: [
        SharedEdgePath(id: 'stem', points: [Offset(0, 50), Offset(200, 50)]),
      ],
    );
    final result = solve(
      initial: [branch],
      reroute: (_) => [branch],
      options: const LabelRouting(maxPasses: 0),
    );
    expect(result.routeConflicts, 1);
  });
  test('hidden logical shortcuts do not count as painted collisions', () {
    final branch = unsafe.copyWith(
      branchPoints: const [Offset(200, 100), Offset(200, 50)],
      sharedPaths: [
        SharedEdgePath(
          id: 'stem',
          points: [Offset(0, 50), Offset(0, 100), Offset(200, 100)],
        ),
      ],
    );
    final result = solve(
      initial: [branch],
      reroute: (_) => fail('Safe painted path'),
      options: const LabelRouting(maxPasses: 0),
    );
    expect(result.routeConflicts, 0);
  });
  test('hidden paths do not create rendered route conflicts', () {
    final result = solve(
      initial: [edge(unsafe.points, hidden: true)],
      reroute: (_) => fail('Hidden route should not need optimization'),
    );
    expect(result.routeConflicts, 0);
  });
}
