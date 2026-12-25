import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

typedef _Person = ({String id, String? boss});

void main() {
  DiagramController<_Person> chart([List<_Person> extra = const []]) =>
      DiagramController.tree(
        items: [
          (id: 'ada', boss: null),
          (id: 'ben', boss: 'ada'),
          (id: 'cleo', boss: 'ada'),
          (id: 'dan', boss: 'ben'),
          (id: 'eva', boss: 'cleo'),
          ...extra,
        ],
        idOf: (person) => person.id,
        parentIdOf: (person) => person.boss,
      );
  const dotted = DiagramEdge(id: 'dotted', source: 'ben', target: 'eva');
  Map<String, Offset> positions(GraphController<Object?> controller) => {
    for (final node in controller.nodes) node.id: node.position,
  };

  Future<void> show(
    WidgetTester tester,
    DiagramController<_Person> controller, {
    EdgeStyle? Function(EdgeInfo<_Person>)? edgeStyleOf,
  }) async {
    await tester.pumpWidget(
      Directionality(
        textDirection: TextDirection.ltr,
        child: Diagram(
          controller: controller,
          edgeStyleOf: edgeStyleOf,
          nodeBuilder: (_, _) => const SizedBox(width: 80, height: 40),
        ),
      ),
    );
    await tester.pumpAndSettle();
  }

  for (final layout in const [
    TreeLayout(),
    RadialTreeLayout(),
    LayeredLayout(),
  ]) {
    testWidgets('$layout draws someone with a second manager', (tester) async {
      final controller = chart()..layout = layout;
      addTearDown(controller.dispose);
      await show(tester, controller);
      final before = positions(controller);
      final types = <String, EdgeType>{};
      controller.connect(dotted);
      await show(
        tester,
        controller,
        edgeStyleOf: (edge) {
          types[edge.id] = edge.type;
          return null;
        },
      );
      expect(types['dotted'], EdgeType.connection);
      expect(types, hasLength(5));
      if (layout is! LayeredLayout) expect(positions(controller), before);
    });
  }

  testWidgets('a connection back up the tree changes nothing else', (
    tester,
  ) async {
    final controller = chart();
    addTearDown(controller.dispose);
    await show(tester, controller);
    final before = positions(controller);
    controller.connect(
      const DiagramEdge(id: 'back', source: 'eva', target: 'ada'),
    );
    await show(tester, controller);
    expect(positions(controller), before);
    expect(controller.roots.map((node) => node.id), ['ada']);
    expect(controller.levelOf('eva'), 3);
  });

  test('people are hidden with their own manager only', () {
    final controller = chart()..connect(dotted);
    addTearDown(controller.dispose);
    expect(controller.childCountOf('ben'), 1);
    controller.setCollapsed('ben', true);
    expect(controller.visibleIds, {'ada', 'ben', 'cleo', 'eva'});
    controller
      ..setCollapsed('ben', false)
      ..setCollapsed('cleo', true);
    expect(controller.visibleIds, {'ada', 'ben', 'cleo', 'dan'});
  });

  test('a new manager takes the place of the old one', () {
    final controller = chart([(id: 'fay', boss: null)])
      ..connect(const DiagramEdge(id: 'dotted', source: 'ben', target: 'fay'))
      ..upsertItem((id: 'fay', boss: 'cleo'))
      ..setCollapsed('cleo', true);
    addTearDown(controller.dispose);
    expect(controller.visibleIds, isNot(contains('fay')));
  });

  test('removing a manager with everyone below spares the others', () {
    final controller = chart()..connect(dotted);
    addTearDown(controller.dispose);
    controller.removeNodes({'ben'}, policy: NodeRemovalPolicy.descendants);
    expect(controller.items.map((person) => person.id), ['ada', 'cleo', 'eva']);
  });

  test('a forest keeps the first way to every node, without cycles', () {
    DiagramEdge edge(String source, String target) =>
        DiagramEdge(id: '$source$target', source: source, target: target);
    List<String> kept(List<DiagramEdge> edges) => [
      for (final edge in DiagramGraph(
        nodes: ['a', 'b', 'c', 'd'],
        edges: edges,
      ).forest.edges)
        edge.id,
    ];
    expect(kept([edge('a', 'b'), edge('b', 'c'), edge('c', 'a')]), [
      'ab',
      'bc',
    ]);
    expect(
      kept([edge('c', 'd'), edge('a', 'b'), edge('b', 'c'), edge('d', 'a')]),
      ['cd', 'ab', 'bc'],
    );
    expect(kept([edge('a', 'a'), edge('a', 'b'), edge('c', 'b')]), ['ab']);
  });
}
