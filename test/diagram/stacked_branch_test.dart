import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

/// The branch that a parent's children get when [leafColumns] stacks them.
({LayoutResult layout, BranchRoute route, Map<String, Rect> bounds}) branch(
  int children, {
  int leafColumns = 2,
  GraphOrientation orientation = GraphOrientation.topToBottom,
}) {
  final ids = [for (var i = 0; i < children; i++) '$i'];
  final layout = TreeLayout(leafColumns: leafColumns).layout(
    LayoutRequest(
      graph: DiagramGraph(
        nodes: ['root', ...ids],
        edges: [
          for (final id in ids) DiagramEdge(id: id, source: 'root', target: id),
        ],
      ),
      sizes: {
        for (final id in ['root', ...ids]) id: const Size(100, 40),
      },
      orientation: orientation,
    ),
  );
  final bounds = {
    for (final MapEntry(:key, :value) in layout.positions.entries)
      key: value & const Size(100, 40),
  };
  final targets = {for (final id in ids) id: bounds[id]!};
  final root = bounds['root']!;
  final (origin, port) = switch (orientation) {
    GraphOrientation.topToBottom => (
      root.bottomCenter,
      (Rect r) => r.topCenter,
    ),
    GraphOrientation.bottomToTop => (
      root.topCenter,
      (Rect r) => r.bottomCenter,
    ),
    GraphOrientation.leftToRight => (
      root.centerRight,
      (Rect r) => r.centerLeft,
    ),
    GraphOrientation.rightToLeft => (
      root.centerLeft,
      (Rect r) => r.centerRight,
    ),
  };
  return (
    layout: layout,
    bounds: bounds,
    route: const BranchRouter().route(
      origin: origin,
      parentBounds: root,
      targets: targets,
      targetPorts: {
        for (final MapEntry(:key, :value) in targets.entries) key: port(value),
      },
      obstacles: bounds.values.toList(),
      orientation: orientation,
      router: const OrthogonalEdgeRouter(),
    ),
  );
}

void main() {
  for (final orientation in GraphOrientation.values) {
    for (final columns in [1, 2, 3, 4]) {
      test('$columns columns, ${orientation.name}: a line reaches every row '
          'without a detour', () {
        final (:layout, :route, :bounds) = branch(
          9,
          leafColumns: columns,
          orientation: orientation,
        );
        final rects = bounds.values.toList();
        expect(route.avoidedObstacles, isTrue);
        for (var i = 0; i < rects.length; i++) {
          for (var j = 0; j < i; j++) {
            expect(rects[i].overlaps(rects[j]), isFalse);
          }
        }
        for (final path in [route.stem, route.bus, ...route.branches.values]) {
          expect(pathAvoidsRectangles(path, rects), isTrue);
          expect(path.length, lessThanOrEqualTo(3));
        }
        for (final MapEntry(:key, value: path) in route.paths.entries) {
          expect(bounds[key]!.inflate(.01).contains(path.last), isTrue);
        }
      });
    }
  }

  test('two columns branch off to the sides of a line in the middle', () {
    final (layout: _, :route, :bounds) = branch(4);
    final middle = bounds['root']!.center.dx;
    expect(route.bus.map((p) => p.dx), everyElement(middle));
    expect(route.paths['0']!.last, bounds['0']!.centerRight);
    expect(route.paths['3']!.last, bounds['3']!.centerLeft);
  });

  test('a single row keeps its lines from above', () {
    final (layout: _, :route, :bounds) = branch(2);
    expect(route.paths['0']!.last, bounds['0']!.topCenter);
  });
}
