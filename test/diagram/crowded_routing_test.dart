import 'package:flutter_test/flutter_test.dart';
import 'package:flutter/material.dart';
import '../internals.dart';
import '../scene_testing.dart';

void main() {
  for (final orientation in GraphOrientation.values) {
    test('clearance yields to narrow corridors in ${orientation.name}', () {
      for (final gap in [1.0, 4.0, 12.0, 24.0, 60.0]) {
        for (final clearance in [4.0, 16.0, 39.0, 64.0, 100.0]) {
          final vertical = orientation.isVertical;
          const source = Rect.fromLTWH(40, 40, 100, 100);
          final target = vertical
              ? Rect.fromLTWH(40, 140 + gap, 100, 100)
              : Rect.fromLTWH(140 + gap, 40, 100, 100);
          final obstacles = [
            source,
            target,
            const Rect.fromLTWH(900, 900, 100, 100),
          ];
          final route = OrthogonalEdgeRouter(clearance: clearance).route(
            EdgeRouteRequest(
              source: source,
              target: target,
              orientation: orientation,
              obstacles: obstacles,
            ),
          );
          expect(
            route.avoidedObstacles,
            true,
            reason: 'gap $gap, clearance $clearance',
          );
          expect(pathAvoidsRectangles(route.points, obstacles), true);
          final length = List.generate(
            route.points.length - 1,
            (i) => (route.points[i + 1] - route.points[i]).distance,
          ).fold<double>(0, (a, b) => a + b);
          expect(
            length,
            closeTo(gap, 0.001),
            reason: 'No route excursions in an open corridor',
          );
        }
      }
    });
  }
  test('shared bus stays inside a narrow parent-child gap', () {
    const parent = Rect.fromLTWH(0, 40, 100, 100);
    final children = {
      'a': const Rect.fromLTWH(104, 0, 100, 60),
      'b': const Rect.fromLTWH(104, 160, 100, 60),
    };
    final obstacles = [parent, ...children.values];
    final route = const BranchRouter(clearance: 64).route(
      origin: parent.centerRight,
      parentBounds: parent,
      targets: children,
      obstacles: obstacles,
      orientation: GraphOrientation.leftToRight,
      router: const OrthogonalEdgeRouter(clearance: 64),
    );
    expect(route.avoidedObstacles, true);
    for (final path in [route.stem, route.bus, ...route.branches.values]) {
      expect(pathAvoidsRectangles(path, obstacles), true);
      expect(path.every((p) => p.dx >= 100 && p.dx <= 104), true);
    }
  });

  test('self-loop detours around an occupied preferred lane', () {
    const source = Rect.fromLTWH(0, 0, 100, 100);
    const obstacle = Rect.fromLTWH(120, 30, 40, 110);
    final route = const OrthogonalEdgeRouter(clearance: 64).route(
      const EdgeRouteRequest(
        source: source,
        target: source,
        selfLoop: true,
        obstacles: [obstacle],
      ),
    );
    expect(route.avoidedObstacles, true);
    expect(pathAvoidsRectangles(route.points, [source, obstacle]), true);
  });

  testWidgets('labels use the supplied physical stroke plan', (tester) async {
    final edge = EdgeInfo<String>(
      id: 'e',
      type: EdgeType.connection,
      source: Node(id: 'a', data: 'a'),
      target: Node(id: 'b', data: 'b'),
      orientation: GraphOrientation.leftToRight,
      points: const [Offset(220, 100), Offset(220, 120)],
      style: const EdgeStyle(),
    );
    await tester.pumpWidget(
      MaterialApp(
        home: Align(
          alignment: Alignment.topLeft,
          child: SizedBox(
            width: 400,
            height: 300,
            child: labelLayer<String>(
              edges: [edge],
              paths: const {
                'e': [Offset(20, 100), Offset(220, 100), Offset(220, 120)],
              },
              labels: EdgeLabels(
                builder: (context, _) => const SizedBox(
                  key: ValueKey('physical-label'),
                  width: 20,
                  height: 10,
                ),
                options: LabelOptions(
                  placement: const LabelPlacement(
                    anchor: LabelAnchor.longestSegment,
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(
      tester.getCenter(find.byKey(const ValueKey('physical-label'))),
      const Offset(120, 100),
    );
  });

  for (final anchor in [LabelAnchor.start, LabelAnchor.end]) {
    testWidgets('$anchor label clears measured node bounds', (tester) async {
      const source = Rect.fromLTWH(20, 30, 100, 80),
          target = Rect.fromLTWH(180, 30, 100, 80);
      final edge = EdgeInfo<String>(
        id: 'e',
        type: EdgeType.connection,
        source: Node(id: 'a', data: 'a'),
        target: Node(id: 'b', data: 'b'),
        orientation: GraphOrientation.leftToRight,
        points: [source.centerRight, target.centerLeft],
        style: const EdgeStyle(),
      );
      await tester.pumpWidget(
        MaterialApp(
          home: Align(
            alignment: Alignment.topLeft,
            child: SizedBox(
              width: 400,
              height: 300,
              child: labelLayer<String>(
                edges: [edge],
                nodeBounds: const [source, target],
                labels: EdgeLabels(
                  builder: (context, _) => const SizedBox(
                    key: ValueKey('label'),
                    width: 90,
                    height: 24,
                  ),
                  options: LabelOptions(
                    placement: LabelPlacement(anchor: anchor),
                  ),
                ),
              ),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      final label = tester.getRect(find.byKey(const ValueKey('label')));
      expect(label.overlaps(source), false);
      expect(label.overlaps(target), false);
    });
  }
}
