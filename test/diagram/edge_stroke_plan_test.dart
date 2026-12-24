import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/edges/edge_stroke_plan.dart';

void main() {
  test('unrelated crossing is not a shared junction', () {
    const style = EdgeStyle();
    EdgeInfo<String> edge(
      String id,
      List<Offset> shared,
      List<Offset> terminal,
    ) => EdgeInfo(
      id: id,
      type: EdgeType.diagram,
      source: Node(id: 'source$id', data: 'source$id'),
      target: Node(id: id, data: id),
      orientation: GraphOrientation.leftToRight,
      points: [...shared, ...terminal.skip(1)],
      branchPoints: terminal,
      baseStyle: style,
      sharedPaths: [
        SharedEdgePath(id: 'path$id', points: shared, style: style),
      ],
    );
    final a = edge(
      'a',
      [Offset.zero, const Offset(100, 0), const Offset(100, 100)],
      [const Offset(100, 100), const Offset(150, 100)],
    );
    final b = edge(
      'b',
      [const Offset(100, 0), const Offset(150, 0)],
      [const Offset(150, 0), const Offset(150, 50)],
    );
    for (final geometry in [
      [a, b],
      [b, a],
    ]) {
      final plan = EdgeStrokePlan.build(
        geometry: geometry,
        linePaint: Paint()..style = PaintingStyle.stroke,
      );
      expect(plan.terminalPoints['a'], [
        Offset.zero,
        const Offset(100, 0),
        const Offset(100, 100),
        const Offset(150, 100),
      ]);
    }
  });
  for (final type in [
    EdgeType.diagram,
    EdgeType.parentChild,
    EdgeType.genogramParentChild,
  ]) {
    for (final vertical in [false, true]) {
      for (final reverse in [false, true]) {
        test(
          '$type shared fork preserves both child bends (vertical=$vertical, reversed=$reverse)',
          () {
            Offset p(double x, double y) =>
                vertical ? Offset(y, x) : Offset(x, y);
            const style = EdgeStyle();
            final stem = SharedEdgePath(
              id: 'stem',
              points: [p(20, 80), p(100, 80)],
              style: style,
            );
            final bus = SharedEdgePath(
              id: 'bus',
              points: [p(100, 20), p(100, 140)],
              style: style,
            );
            EdgeInfo<String> edge(String id, double y) => EdgeInfo(
              id: id,
              type: type,
              source: Node(id: 'parent', data: 'parent'),
              target: Node(id: id, data: id),
              orientation: vertical
                  ? GraphOrientation.topToBottom
                  : GraphOrientation.leftToRight,
              points: [p(20, 80), p(100, 80), p(100, y), p(160, y)],
              branchPoints: [p(100, y), p(160, y)],
              baseStyle: style,
              sharedPaths: reverse ? [bus, stem] : [stem, bus],
            );
            final edges = [edge('upper', 20), edge('lower', 140)];
            final plan = EdgeStrokePlan.build(
              geometry: reverse ? edges.reversed.toList() : edges,
              linePaint: Paint()..style = PaintingStyle.stroke,
            );
            expect(plan.terminalPoints['upper'], [
              p(100, 80),
              p(100, 20),
              p(160, 20),
            ]);
            expect(plan.terminalPoints['lower'], [
              p(100, 80),
              p(100, 140),
              p(160, 140),
            ]);
            expect(plan.sharedStrokes.length, 1);
            expect(plan.sharedStrokes.single.$1, [p(20, 80), p(100, 80)]);
          },
        );
      }
    }
  }
}
