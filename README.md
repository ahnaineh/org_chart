# dgramz

Org charts, flowcharts, family trees, node editors and more for Flutter.

Your widgets are the nodes. dgramz places them, connects them with edges that go
around whatever is in the way, and lets people drag, connect, collapse and undo.

![An org chart](https://raw.githubusercontent.com/ahnaineh/org_chart/dgramz/doc/static/img/org-chart.png)
![A flowchart with labels and crossings](https://raw.githubusercontent.com/ahnaineh/org_chart/dgramz/doc/static/img/process.png)
![A sequence diagram, a Gantt chart, a treemap and swimlanes](https://raw.githubusercontent.com/ahnaineh/org_chart/dgramz/doc/static/img/charts.png)

## An org chart

```dart
final controller = DiagramController.tree(
  items: employees,
  idOf: (employee) => employee.id,
  parentIdOf: (employee) => employee.managerId,
);

Diagram(
  controller: controller,
  nodeBuilder: (context, node) => EmployeeCard(node.data),
);
```

Create the controller in your widget's state and dispose it there. People can now
pan, zoom, select and drag, and undo with Ctrl+Z.

## Any other graph

```dart
final controller = DiagramController<String>(
  items: ['Draft', 'Review', 'Publish'],
  idOf: (step) => step,
  edges: const [
    DiagramEdge(id: '1', source: 'Draft', target: 'Review'),
    DiagramEdge(id: '2', source: 'Review', target: 'Publish'),
    DiagramEdge(id: '3', source: 'Review', target: 'Draft', data: 'rejected'),
  ],
);

Diagram(
  controller: controller,
  edgeLabelBuilder: (context, edge) => switch (edge.data) {
    final String text => Text(text),
    _ => null,
  },
  crossings: const EdgeCrossings(style: EdgeCrossingStyle.bridge),
  nodeBuilder: (context, node) => Card(child: Text(node.data)),
);
```

## What it does

- **Layouts**: tree, layered, swimlanes, radial, circular, force directed,
  grouped and constrained, in four directions, or your own.
- **Edges** that avoid nodes, labels and each other, also while something moves.
  They can be angled, curved or straight, jump over one another, carry any widget
  as a label, and end in the symbols of UML and databases.
- **Shapes** for flowcharts, or your own. Edges end at the outline.
- **Family trees** with two parents, several marriages, separations and divorces.
- **Other charts**: sequence diagrams, Gantt charts and treemaps.
- **Editing**: ports with rules, connecting and reconnecting, groups, palettes,
  resizing, alignment guides, copy and paste, and undo for every change.
- **Thousands of nodes**: only what is visible is built, and heavy work runs in
  the background, on the web too. A minimap shows the rest.
- **For everyone**: screen readers, keyboards and right-to-left text.
- **Saving** as JSON, and export as PNG or PDF.

## More

- [Guides](https://github.com/ahnaineh/org_chart/tree/dgramz/doc/docs)
- [Examples](https://github.com/ahnaineh/org_chart/tree/dgramz/example/lib/examples), one short file each. Run them with
  `flutter run` in `example/`.
- [How it works inside](https://github.com/ahnaineh/org_chart/blob/dgramz/ARCHITECTURE.md)
- [Coming from org_chart](https://github.com/ahnaineh/org_chart/blob/dgramz/doc/docs/from-org-chart.mdx),
  the [package](https://pub.dev/packages/org_chart) that dgramz grew out of

This is an alpha: names may still change before 1.0.
