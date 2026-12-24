import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  final source = Node(id: 'source', data: 'source', size: const Size(20, 20));
  final target = Node(id: 'target', data: 'target', size: const Size(20, 20));
  EdgeInfo<String> edge(List<Offset> points, {bool hidden = false}) => EdgeInfo(
    id: 'edge',
    type: EdgeType.diagram,
    source: source,
    target: target,
    orientation: GraphOrientation.leftToRight,
    points: points,
    baseStyle: EdgeStyle(hidden: hidden),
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
    LabelRoutingOptions options = const LabelRoutingOptions(),
  }) => LabelRoutingOptimizer.solve(
    initial: initial,
    reroute: reroute,
    labelSizes: const {},
    nodeBounds: const [obstacle],
    graphSize: const Size(220, 120),
    config: const EdgeLabelConfig(),
    linePaint: Paint(),
    options: options,
  );

  test('disabling label rerouting still repairs node collisions', () {
    var calls = 0;
    final result = solve(
      initial: [unsafe],
      reroute: (obstacles) {
        calls++;
        expect(obstacles, isEmpty);
        return [safe];
      },
      options: const LabelRoutingOptions(routeAroundLabels: false),
    );
    expect(calls, 1);
    expect(result.routeConflicts, 0);
  });
  test('disabled label rerouting retains unresolved conflict diagnostics', () {
    final a = edge(const [Offset(0, 50), Offset(200, 50)]);
    final b = edge(const [
      Offset(100, 0),
      Offset(100, 100),
    ]).copyWith(id: 'other');
    final result = LabelRoutingOptimizer.solve<String>(
      initial: [a, b],
      reroute: (_) => fail('Label rerouting is disabled'),
      labelSizes: {'edge': const Size(40, 20)},
      nodeBounds: [],
      graphSize: const Size(220, 120),
      config: const EdgeLabelConfig(avoidOverlaps: false),
      linePaint: Paint(),
      options: const LabelRoutingOptions(routeAroundLabels: false),
    );
    expect(result.passes, 0);
    expect(result.remainingConflicts, greaterThan(0));
  });
  test(
    'route-only scenes report node collisions with zero optimization passes',
    () {
      final result = solve(
        initial: [unsafe],
        reroute: (_) => fail('No budget'),
        options: const LabelRoutingOptions(maxPasses: 0),
      );
      expect(result.routeConflicts, 1);
      expect(result.remainingConflicts, 1);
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
      expect(result.remainingConflicts, 1);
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
      options: const LabelRoutingOptions(maxPasses: 0),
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
      options: const LabelRoutingOptions(maxPasses: 0),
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
