import 'dart:ui' show PointerDeviceKind;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

DiagramController<String> _process([GraphOrientation? orientation]) =>
    DiagramController(
      items: ['order', 'check', 'pick', 'send', 'reject'],
      idOf: (id) => id,
      edges: const [
        DiagramEdge(id: '1', source: 'order', target: 'check'),
        DiagramEdge(id: '2', source: 'check', target: 'pick'),
        DiagramEdge(id: '3', source: 'check', target: 'reject'),
        DiagramEdge(id: '4', source: 'pick', target: 'send'),
        DiagramEdge(id: '5', source: 'send', target: 'order'),
      ],
      groups: [
        DiagramGroup.lane(id: 'customer', members: ['order']),
        DiagramGroup.lane(id: 'audit'),
        DiagramGroup.lane(id: 'shop', members: ['check', 'send', 'reject']),
        DiagramGroup.lane(id: 'store', members: ['pick']),
      ],
      orientation: orientation ?? GraphOrientation.topToBottom,
    );

void main() {
  for (final orientation in GraphOrientation.values) {
    test('lanes share a border, and levels run through them: $orientation', () {
      final c = _process(orientation);
      for (final node in c.nodes) {
        node.size = const Size(100, 40);
      }
      c.performLayout();
      for (final node in c.nodes) {
        node.renderPosition = node.position;
      }
      final lanes = c.groupBounds, vertical = orientation.isVertical;
      expect(c.lastLayout!.groupBounds, lanes);

      final order = [for (final g in c.graph.groups) lanes[g.id]!];
      for (final (i, lane) in order.skip(1).indexed) {
        expect(
          vertical ? lane.left : lane.top,
          vertical ? order[i].right : order[i].bottom,
        );
        expect(
          vertical ? lane.height : lane.width,
          vertical ? order[i].height : order[i].width,
        );
      }
      for (final group in c.graph.groups) {
        final lane = lanes[group.id]!;
        final header = laneHeaderOf(lane, orientation);
        expect(lane.expandToInclude(header), lane);
        for (final id in group.members) {
          final node = c.nodeById(id)!.bounds;
          expect(lane.expandToInclude(node), lane);
          expect(header.overlaps(node), isFalse);
        }
      }
      double level(String id) {
        final center = c.nodeById(id)!.bounds.center;
        final at = vertical ? center.dy : center.dx;
        return orientation.isReversed ? -at : at;
      }

      expect(level('order'), lessThan(level('check')));
      expect(level('pick'), level('reject'));
      expect(
        c.nodeById('reject')!.bounds.overlaps(c.nodeById('send')!.bounds),
        isFalse,
      );
      expect(c.lastLayout!.feedbackEdges, {'5'});
    });
  }

  test('lanes stay when their last node leaves, and survive saving', () {
    final c = _process();
    c.moveToGroup({'pick'}, 'audit');
    expect(c.graph.groups[1].members, {'pick'});
    expect(c.graph.groups[3].members, isEmpty);
    c.removeNodes({'pick'});
    expect(c.graph.groups, hasLength(4));

    final codec = DiagramCodec<String>(
      idOf: (id) => id,
      encodeItem: (id) => id,
      decodeItem: (json) => json! as String,
    );
    c.restoreArchive(codec.decode(codec.encode(c.archive())));
    expect(c.graph.groups.every((group) => group.isLane), isTrue);
  });

  test('lanes are neither nested nor mixed with groups', () {
    DiagramGraph graph(List<DiagramGroup> groups) =>
        DiagramGraph(nodes: ['a', 'b'], groups: groups);
    final lane = DiagramGroup.lane(id: 'lane', members: ['a']);
    expect(
      () => graph([
        lane,
        DiagramGroup(id: 'group', members: ['b']),
      ]),
      throwsArgumentError,
    );
    expect(
      () => graph([lane, DiagramGroup.lane(id: 'inner').inside('lane')]),
      throwsArgumentError,
    );
  });

  test('the background lays lanes out like the controller', () {
    final c = _process(GraphOrientation.leftToRight);
    final request = LayoutRequest(
      graph: c.graph,
      sizes: {for (final node in c.nodes) node.id: const Size(100, 40)},
    );
    final layout = c.effectiveLayout;
    expect(encodeLayout(layout), encodeLayout(const SwimlaneLayout()));
    expect(
      decodeLayout(encodeLayout(layout)).layout(request).positions,
      layout.layout(request).positions,
    );
  });

  testWidgets('dropping a node in another lane moves it there', (tester) async {
    final c = _process();
    addTearDown(c.dispose);
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram(
          controller: c,
          nodeBuilder: (_, node) =>
              SizedBox(width: 100, height: 40, child: Text(node.data)),
        ),
      ),
    );
    await tester.pumpAndSettle();
    final lane = c.groupBounds['store']!, node = c.nodeById('order')!;
    final scale =
        tester.getRect(find.text('pick')).left -
        tester.getRect(find.text('order')).left;
    final documentDistance = c.nodeById('pick')!.position.dx - node.position.dx;
    final distance =
        (lane.center.dx - node.bounds.center.dx) * scale / documentDistance;
    await tester.dragFrom(
      tester.getTopLeft(find.text('order')) + const Offset(5, 5),
      Offset(distance, 0),
      kind: PointerDeviceKind.mouse,
    );
    await tester.pumpAndSettle();
    expect(c.graph.groups.last.members, {'pick', 'order'});
    expect(
      c.groupBounds['store']!.contains(c.nodeById('order')!.bounds.center),
      isTrue,
    );
    c.undo();
    expect(c.graph.groups.first.members, {'order'});
  });
}
