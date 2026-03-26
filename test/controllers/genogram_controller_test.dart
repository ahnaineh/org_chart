import 'package:flutter_test/flutter_test.dart';
import 'package:flutter/material.dart';
import 'package:org_chart/org_chart.dart';

class Person {
  final String id;
  final String name;
  final int gender; // 0 = male, 1 = female
  final String? fatherId;
  final String? motherId;
  final List<String> spouseIds;
  final List<String> additionalParentIds;

  Person({
    required this.id,
    required this.name,
    required this.gender,
    this.fatherId,
    this.motherId,
    this.spouseIds = const [],
    this.additionalParentIds = const [],
  });
}

GenogramController<Person> makeController(
  List<Person> people, {
  List<String>? Function(Person)? additionalParentsProvider,
}) {
  return GenogramController<Person>(
    items: people,
    idProvider: (p) => p.id,
    fatherProvider: (p) => p.fatherId,
    motherProvider: (p) => p.motherId,
    spousesProvider: (p) => p.spouseIds,
    genderProvider: (p) => p.gender,
    additionalParentsProvider: additionalParentsProvider,
  );
}

void main() {
  group('GenogramController - additionalParentsProvider', () {
    // Base family: father + mother + child
    late Person father;
    late Person mother;
    late Person child;
    late Person stepParent;

    setUp(() {
      father = Person(id: 'f', name: 'Father', gender: 0);
      mother = Person(id: 'm', name: 'Mother', gender: 1);
      child = Person(
          id: 'c', name: 'Child', gender: 0, fatherId: 'f', motherId: 'm');
      stepParent = Person(id: 's', name: 'Step Parent', gender: 0);
    });

    test('null additionalParentsProvider does not affect roots', () {
      final controller = makeController([father, mother, child]);
      final rootIds =
          controller.roots.map((n) => controller.idProvider(n.data)).toSet();
      expect(rootIds, equals({'f', 'm'}));
    });

    test('node with only additionalParentIds is not a root', () {
      final childWithStep = Person(
        id: 'c2',
        name: 'Child2',
        gender: 1,
        additionalParentIds: ['s'],
      );
      final controller = makeController(
        [stepParent, childWithStep],
        additionalParentsProvider: (p) => p.additionalParentIds,
      );
      final rootIds =
          controller.roots.map((n) => controller.idProvider(n.data)).toSet();
      expect(rootIds, equals({'s'}));
      expect(rootIds.contains('c2'), isFalse);
    });

    test('getParents includes additional parents', () {
      final childWithStep = Person(
        id: 'c2',
        name: 'Child2',
        gender: 1,
        fatherId: 'f',
        additionalParentIds: ['s'],
      );
      final controller = makeController(
        [father, stepParent, childWithStep],
        additionalParentsProvider: (p) => p.additionalParentIds,
      );
      final childNode = controller.nodes
          .firstWhere((n) => controller.idProvider(n.data) == 'c2');
      final parentIds = controller
          .getParents(childNode)
          .map((n) => controller.idProvider(n.data))
          .toSet();
      expect(parentIds, containsAll(['f', 's']));
      expect(parentIds.length, equals(2));
    });

    test('getParents without additionalParentsProvider returns only father/mother', () {
      final controller = makeController([father, mother, child]);
      final childNode = controller.nodes
          .firstWhere((n) => controller.idProvider(n.data) == 'c');
      final parentIds = controller
          .getParents(childNode)
          .map((n) => controller.idProvider(n.data))
          .toSet();
      expect(parentIds, equals({'f', 'm'}));
    });

    test('getChildren includes children linked via additionalParentsProvider', () {
      final childWithStep = Person(
        id: 'c2',
        name: 'Child2',
        gender: 1,
        additionalParentIds: ['s'],
      );
      final controller = makeController(
        [stepParent, childWithStep],
        additionalParentsProvider: (p) => p.additionalParentIds,
      );
      final stepParentNode = controller.nodes
          .firstWhere((n) => controller.idProvider(n.data) == 's');
      final children =
          controller.getChildren([stepParentNode]);
      final childIds =
          children.map((n) => controller.idProvider(n.data)).toSet();
      expect(childIds, contains('c2'));
    });

    test('getLevel accounts for additional parents', () {
      // stepParent has no parents (level 1)
      // childWithStep has stepParent as additional parent (level 2)
      // grandChild has childWithStep as father (level 3)
      final childWithStep = Person(
        id: 'c2',
        name: 'Child2',
        gender: 0,
        additionalParentIds: ['s'],
      );
      final grandChild = Person(
        id: 'gc',
        name: 'GrandChild',
        gender: 1,
        fatherId: 'c2',
      );
      final controller = makeController(
        [stepParent, childWithStep, grandChild],
        additionalParentsProvider: (p) => p.additionalParentIds,
      );

      final stepNode = controller.nodes
          .firstWhere((n) => controller.idProvider(n.data) == 's');
      final childNode = controller.nodes
          .firstWhere((n) => controller.idProvider(n.data) == 'c2');
      final grandNode = controller.nodes
          .firstWhere((n) => controller.idProvider(n.data) == 'gc');

      expect(controller.getLevel(stepNode), equals(1));
      expect(controller.getLevel(childNode), equals(2));
      expect(controller.getLevel(grandNode), equals(3));
    });

    test('multiple additional parents are all returned by getParents', () {
      final adoptiveParent1 = Person(id: 'ap1', name: 'Adoptive1', gender: 0);
      final adoptiveParent2 = Person(id: 'ap2', name: 'Adoptive2', gender: 1);
      final adoptedChild = Person(
        id: 'ac',
        name: 'Adopted',
        gender: 0,
        additionalParentIds: ['ap1', 'ap2'],
      );
      final controller = makeController(
        [adoptiveParent1, adoptiveParent2, adoptedChild],
        additionalParentsProvider: (p) => p.additionalParentIds,
      );
      final childNode = controller.nodes
          .firstWhere((n) => controller.idProvider(n.data) == 'ac');
      final parentIds = controller
          .getParents(childNode)
          .map((n) => controller.idProvider(n.data))
          .toSet();
      expect(parentIds, equals({'ap1', 'ap2'}));
    });

    test('additionalParentsProvider with empty list behaves same as null', () {
      final controller = makeController(
        [father, mother, child],
        additionalParentsProvider: (p) => p.additionalParentIds, // always []
      );
      final rootIds =
          controller.roots.map((n) => controller.idProvider(n.data)).toSet();
      expect(rootIds, equals({'f', 'm'}));

      final childNode = controller.nodes
          .firstWhere((n) => controller.idProvider(n.data) == 'c');
      final parentIds = controller
          .getParents(childNode)
          .map((n) => controller.idProvider(n.data))
          .toSet();
      expect(parentIds, equals({'f', 'm'}));
    });

    test('missing additional parent node is handled gracefully', () {
      final childWithMissingStep = Person(
        id: 'c2',
        name: 'Child2',
        gender: 1,
        additionalParentIds: ['nonexistent'],
      );
      final controller = makeController(
        [childWithMissingStep],
        additionalParentsProvider: (p) => p.additionalParentIds,
      );
      // Node has a declared additional parent ID so it is not a root,
      // even though no node with that ID exists in the graph.
      expect(controller.roots, isEmpty);
      // getParents should return empty (no matching node found) without throwing
      final childNode = controller.nodes.first;
      expect(controller.getParents(childNode), isEmpty);
    });
  });
}
