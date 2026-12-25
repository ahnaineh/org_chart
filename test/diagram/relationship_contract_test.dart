import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  test('flow-relative relationship anchors follow all four directions', () {
    for (final direction in GraphOrientation.values) {
      final source = Rect.fromLTWH(300, 300, 100, 100);
      final delta = direction.isVertical
          ? const Offset(0, 200)
          : const Offset(200, 0);
      final target = source.shift(direction.isReversed ? -delta : delta);
      final result = const RelationshipLayout()
          .build(
            RelationshipScene<String>(
              relationships: const [
                DiagramRelationship(
                  id: 'edge',
                  source: 'a',
                  target: 'b',
                  sourceAnchor: NodeAttachment(AttachmentSide.flowEnd),
                  targetAnchor: NodeAttachment(AttachmentSide.flowStart),
                ),
              ],
              nodes: {
                'a': Node(
                  id: 'a',
                  data: 'a',
                  renderPosition: source.topLeft,
                  size: source.size,
                ),
                'b': Node(
                  id: 'b',
                  data: 'b',
                  renderPosition: target.topLeft,
                  size: target.size,
                ),
              },
              orientation: direction,
            ),
          )
          .single;
      expect(
        result.points.first,
        direction.isVertical
            ? (direction.isReversed ? source.topCenter : source.bottomCenter)
            : (direction.isReversed ? source.centerLeft : source.centerRight),
      );
      expect(
        result.points.last,
        direction.isVertical
            ? (direction.isReversed ? target.bottomCenter : target.topCenter)
            : (direction.isReversed ? target.centerRight : target.centerLeft),
      );
    }
  });

  test('pixel ports use original dimensions at fractional scene positions', () {
    const origin = Offset(1000.1, 1000.1);
    const size = Size(240, 160);
    final nodes = {
      'source': Node(
        id: 'source',
        data: 'source',
        renderPosition: origin,
        size: size,
      ),
      'target': Node(
        id: 'target',
        data: 'target',
        renderPosition: const Offset(1500, 1000),
        size: size,
      ),
    };
    List<EdgeInfo<String>> route(Offset offset) =>
        const RelationshipLayout().build(
          RelationshipScene(
            relationships: const [
              DiagramRelationship(
                id: 'edge',
                source: 'source',
                target: 'target',
                sourceAnchor: PortAttachment('out'),
              ),
            ],
            nodes: nodes,
            orientation: GraphOrientation.leftToRight,
            ports: (_) => [DiagramPort('out', offset: offset)],
          ),
        );
    expect((origin & size).width, lessThan(size.width));
    expect(
      route(const Offset(240, 100)).single.points.first,
      origin + const Offset(240, 100),
    );
    expect(() => route(const Offset(240.01, 100)), throwsArgumentError);
    expect(() => route(const Offset(double.nan, 100)), throwsArgumentError);
  });
  final nodes = {
    'a': Node(
      id: 'a',
      data: 'a',
      renderPosition: const Offset(0, 0),
      size: const Size(100, 100),
    ),
    'b': Node(
      id: 'b',
      data: 'b',
      renderPosition: const Offset(0, 200),
      size: const Size(100, 100),
    ),
    'c': Node(
      id: 'c',
      data: 'c',
      renderPosition: const Offset(300, 0),
      size: const Size(100, 100),
    ),
  };
  List<EdgeInfo<String>> build(List<DiagramRelationship> relationships) =>
      const RelationshipLayout().build(
        RelationshipScene(
          relationships: relationships,
          nodes: nodes,
          orientation: GraphOrientation.leftToRight,
        ),
      );
  test('bundle child attachments retain their requested boundary fraction', () {
    final edges = build(const [
      DiagramRelationship(
        id: 'child',
        source: 'a',
        target: 'c',
        bundleId: 'bundle',
        sourceAnchor: NodeAttachment(AttachmentSide.flowEnd),
        targetAnchor: NodeAttachment(AttachmentSide.flowStart, fraction: 0.8),
      ),
    ]);
    expect(edges.single.points.last, const Offset(300, 80));
    expect(edges.single.branchPoints!.last, const Offset(300, 80));
  });
  test('attachment dependencies resolve independently of descriptor order', () {
    final joint = RelationshipJunction(
      id: 'joint',
      members: ['a', 'b'],
      anchor: const RouteAttachment('partners', distanceFromEnd: 40),
    );
    final edges = build([
      DiagramRelationship(
        id: 'child',
        source: 'a',
        target: 'c',
        sourceJunction: joint,
        bundleId: 'family',
      ),
      const DiagramRelationship(
        id: 'partners',
        source: 'a',
        target: 'b',
        direct: true,
        sourceAnchor: NodeAttachment(AttachmentSide.crossEnd),
        targetAnchor: NodeAttachment(AttachmentSide.crossStart),
      ),
    ]);
    expect(edges.first.sourceJunction!.position, const Offset(50, 160));
    expect(edges.first.points.first, const Offset(50, 160));
  });
  test('unknown and cyclic attachments fail explicitly', () {
    expect(
      () => build(const [
        DiagramRelationship(
          id: 'a',
          source: 'a',
          target: 'c',
          sourceAnchor: RouteAttachment('missing'),
        ),
      ]),
      throwsArgumentError,
    );
    expect(
      () => build(const [
        DiagramRelationship(
          id: 'x',
          source: 'a',
          target: 'c',
          sourceAnchor: RouteAttachment('y'),
        ),
        DiagramRelationship(
          id: 'y',
          source: 'b',
          target: 'c',
          sourceAnchor: RouteAttachment('x'),
        ),
      ]),
      throwsArgumentError,
    );
  });
  test('unrelated origins cannot silently become one bundle', () {
    expect(
      () => build(const [
        DiagramRelationship(id: 'x', source: 'a', target: 'c', bundleId: 'bad'),
        DiagramRelationship(id: 'y', source: 'b', target: 'c', bundleId: 'bad'),
      ]),
      throwsArgumentError,
    );
  });
}
