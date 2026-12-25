import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import '../example_widgets.dart';

class Person {
  final String id;
  final int born;
  final String? father, mother;
  final List<String> spouses;
  const Person(
    this.id,
    this.born, {
    this.father,
    this.mother,
    this.spouses = const [],
  });
}

const _people = [
  Person('Omar', 1938, spouses: ['Lina']),
  Person('Lina', 1941),
  Person('Peter', 1940, spouses: ['Ruth']),
  Person('Ruth', 1944),
  Person('Sami', 1965, father: 'Omar', mother: 'Lina', spouses: ['Anna']),
  Person(
    'Nora',
    1968,
    father: 'Omar',
    mother: 'Lina',
    spouses: ['Karl', 'Leo'],
  ),
  Person('Anna', 1967, father: 'Peter', mother: 'Ruth'),
  Person('Karl', 1966),
  Person('Leo', 1970),
  Person('Maya', 1992, father: 'Sami', mother: 'Anna'),
  Person('Adam', 1995, father: 'Sami', mother: 'Anna'),
  Person('Jana', 1991, father: 'Karl', mother: 'Nora'),
  Person('Tim', 2001, father: 'Leo', mother: 'Nora'),
];

/// People with two parents and any number of marriages.
class FamilyExample extends StatefulWidget {
  const FamilyExample({super.key});

  @override
  State<FamilyExample> createState() => _FamilyExampleState();
}

class _FamilyExampleState extends State<FamilyExample> {
  final controller = GenogramController(
    items: _people,
    idOf: (person) => person.id,
    fatherOf: (person) => person.father,
    motherOf: (person) => person.mother,
    spousesOf: (person) => person.spouses,
    marriageStatusOf: (person, spouse) =>
        {person.id, spouse.id}.containsAll(const ['Nora', 'Karl'])
        ? MarriageStatus.divorced
        : MarriageStatus.married,
  );

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => ExampleView(
    controls: [
      OutlinedButton(
        onPressed: controller.requestLayout,
        child: const Text('Arrange'),
      ),
      OutlinedButton(onPressed: controller.undo, child: const Text('Undo')),
    ],
    child: Diagram(
      controller: controller,
      edgeStyle: const EdgeStyle(width: 2),
      nodeBuilder: (context, node) => NodeCard(
        width: 110,
        title: node.data.id,
        subtitle: '${node.data.born}',
        isSelected: node.isSelected,
      ),
    ),
  );
}
