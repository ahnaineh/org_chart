import 'family_geometry_fixture.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

typedef Person = ({
  String id,
  String? father,
  String? mother,
  List<String> spouses,
  int gender,
});
GenogramController<Person> family(List<Person> items) => GenogramController(
  items: items,
  idProvider: (p) => p.id,
  fatherProvider: (p) => p.father,
  motherProvider: (p) => p.mother,
  spousesProvider: (p) => p.spouses,
  genderProvider: (p) => p.gender,
);
void main() {
  const a = (
    id: 'a',
    father: null,
    mother: null,
    spouses: <String>[],
    gender: 0,
  );
  const b = (id: 'b', father: null, mother: null, spouses: ['a'], gender: 1);
  const c = (id: 'c', father: 'a', mother: 'b', spouses: <String>[], gender: 0);
  test('reverse-only spouse relation is laid out and painted once', () {
    final controller = family([a, b, c]);
    for (final n in controller.nodes) {
      n.size = const Size(100, 50);
    }
    controller.performLayout();
    for (final n in controller.nodes) {
      n.renderPosition = n.position;
    }
    final painter = FamilyGeometryFixture(controller: controller);
    expect(
      painter
          .buildEdges(const Size(500, 500))
          .where((e) => e.type == EdgeType.genogramMarriage)
          .length,
      1,
    );
    final childEdge = painter
        .buildEdges(const Size(500, 500))
        .singleWhere((edge) => edge.type == EdgeType.genogramParentChild);
    expect(childEdge.sourceJunction!.members.toSet(), {'a', 'b'});
    expect(childEdge.points.first, childEdge.sourceJunction!.position);
    expect(controller.getLevel(controller.nodes.last), 2);
    expect(controller.nodes[0].position.dy, controller.nodes[1].position.dy);
    expect(
      controller.nodes[2].position.dy,
      greaterThan(controller.nodes[0].position.dy),
    );
  });
  test('missing relatives form roots instead of overlapping at origin', () {
    final controller = family([
      (id: 'x', father: 'missing', mother: null, spouses: [], gender: 0),
      (id: 'y', father: 'missing', mother: null, spouses: [], gender: 1),
    ]);
    for (final n in controller.nodes) {
      n.size = const Size(100, 50);
    }
    controller.performLayout();
    expect(controller.nodes[0].position, isNot(controller.nodes[1].position));
  });
  test('query indexes refresh immediately after edits', () {
    final controller = family([a, b, c]);
    expect(controller.getParents(controller.nodes.last).length, 2);
    controller.replaceAll([a, c], recalculatePosition: false);
    expect(controller.getParents(controller.nodes.last).length, 1);
    expect(controller.getSpouseList(a), isEmpty);
  });
  test('multiple unions never position a person twice or overlap spouses', () {
    final controller = family([
      a,
      b,
      (id: 'd', father: null, mother: null, spouses: ['a'], gender: 1),
      c,
    ]);
    for (final n in controller.nodes) {
      n.size = const Size(150, 70);
    }
    controller.performLayout();
    expect(controller.lastLayout!.positions.length, 4);
    final spouses = controller.nodes.take(3).toList();
    for (var i = 0; i < spouses.length; i++) {
      for (var j = i + 1; j < spouses.length; j++) {
        expect(
          (spouses[i].position & spouses[i].size).overlaps(
            spouses[j].position & spouses[j].size,
          ),
          isFalse,
        );
      }
    }
  });
  testWidgets(
    'builder receives actual generation and collapse hides descendants',
    (tester) async {
      final controller = family([a, b, c]);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: Genogram<Person>(
              controller: controller,
              duration: Duration.zero,
              builder: (d) => SizedBox(
                width: 100,
                height: 50,
                child: Text('${d.item.id}:${d.level}'),
              ),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('c:2'), findsOneWidget);
      controller.setCollapsed('a', true);
      controller.setCollapsed('b', true);
      await tester.pumpAndSettle();
      expect(find.text('c:2'), findsNothing);
    },
  );
}
