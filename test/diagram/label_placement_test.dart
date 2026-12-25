import 'package:flutter/painting.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  test('a label that barely fits between two nodes stays on its edge', () {
    Node<String> node(String id) => Node(id: id, data: id);
    final edge = EdgeInfo<String>(
      id: 'edge',
      type: EdgeType.connection,
      source: node('a'),
      target: node('b'),
      orientation: GraphOrientation.topToBottom,
      points: const [Offset(50, 40), Offset(50, 80)],
      style: const EdgeStyle(),
    );
    Offset place(double height) => LabelPlacer<String>(
      edges: [edge],
      sizes: {'edge': Size(30, height)},
      placement: const LabelPlacement(padding: 6),
      nodeBounds: const [
        Rect.fromLTWH(0, 0, 100, 40),
        Rect.fromLTWH(0, 80, 100, 40),
      ],
    ).place()['edge']!.position;
    expect(place(20), const Offset(50, 60), reason: 'fits with its padding');
    expect(place(34), const Offset(50, 60), reason: 'fits with less');
    expect(place(50), isNot(const Offset(50, 60)), reason: 'does not fit');
  });

  group('a label slides along its edge', () {
    Node<String> node(String id) => Node(id: id, data: id);
    PlacedLabel place(
      List<Offset> points, {
      List<PhysicalPath> others = const [],
      LabelRotation rotation = LabelRotation.none,
    }) => LabelPlacer<String>(
      edges: [
        EdgeInfo<String>(
          id: 'edge',
          type: EdgeType.connection,
          source: node('a'),
          target: node('b'),
          orientation: GraphOrientation.topToBottom,
          points: points,
          style: const EdgeStyle(),
        ),
      ],
      sizes: {'edge': const Size(40, 16)},
      placement: LabelPlacement(rotation: rotation),
      physicalPaths: others,
    ).place()['edge']!;

    test('off a turn', () {
      final position = place(const [
        Offset(0, 0),
        Offset(100, 0),
        Offset(100, 100),
      ]).position;
      expect(position.dx == 100 || position.dy == 0, isTrue);
      expect(
        (position - const Offset(100, 0)).distance,
        inInclusiveRange(20, 45),
      );
    });

    for (final rotation in LabelRotation.values) {
      test('away from a crossing edge, $rotation', () {
        final label = place(
          const [Offset(0, 0), Offset(300, 0)],
          others: [
            (
              points: const [Offset(150, -50), Offset(150, 50)],
              owners: const {'other'},
            ),
          ],
          rotation: rotation,
        );
        expect(label.position.dy, 0);
        expect((label.position.dx - 150).abs(), inInclusiveRange(20, 40));
        expect(label.angle, 0);
      });
    }
  });
}
