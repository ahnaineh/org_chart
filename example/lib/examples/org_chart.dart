import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import '../example_widgets.dart';

class Employee {
  final String id, name, role;
  final String? managerId;
  const Employee(this.id, this.name, this.role, [this.managerId]);
}

const _employees = [
  Employee('ada', 'Ada', 'Chief executive'),
  Employee('ben', 'Ben', 'Engineering', 'ada'),
  Employee('cleo', 'Cleo', 'Design', 'ada'),
  Employee('dan', 'Dan', 'Operations', 'ada'),
  Employee('eva', 'Eva', 'Mobile', 'ben'),
  Employee('finn', 'Finn', 'Backend', 'ben'),
  Employee('gia', 'Gia', 'Infrastructure', 'ben'),
  Employee('hugo', 'Hugo', 'Research', 'cleo'),
  Employee('iris', 'Iris', 'Brand', 'cleo'),
  Employee('jon', 'Jon', 'Support', 'dan'),
];

/// A tree made from items that name their parent.
class OrgChartExample extends StatefulWidget {
  const OrgChartExample({super.key});

  @override
  State<OrgChartExample> createState() => _OrgChartExampleState();
}

class _OrgChartExampleState extends State<OrgChartExample> {
  final controller = DiagramController.tree(
    items: _employees,
    idOf: (employee) => employee.id,
    parentIdOf: (employee) => employee.managerId,
  );

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  void _changeManager(Employee employee, Employee manager) {
    if (controller.isReachable(employee.id, manager.id)) return;
    controller.upsertItem(
      Employee(employee.id, employee.name, employee.role, manager.id),
    );
  }

  @override
  Widget build(BuildContext context) => ExampleView(
    controls: [
      OutlinedButton(
        onPressed: () => controller.orientation =
            controller.orientation == GraphOrientation.topToBottom
            ? GraphOrientation.leftToRight
            : GraphOrientation.topToBottom,
        child: const Text('Turn'),
      ),
      OutlinedButton(
        onPressed: controller.requestLayout,
        child: const Text('Arrange'),
      ),
      OutlinedButton(onPressed: controller.undo, child: const Text('Undo')),
    ],
    child: Diagram(
      controller: controller,
      edgeStyle: const EdgeStyle(width: 1.5, ending: EdgeEnding.none),
      onDrop: _changeManager,
      nodeBuilder: (context, node) => NodeCard(
        title: node.data.name,
        subtitle: node.data.role,
        isSelected: node.isSelected,
        isHighlighted: node.isDropTarget,
        child: node.childCount == 0
            ? null
            : TextButton(
                style: TextButton.styleFrom(
                  padding: EdgeInsets.zero,
                  alignment: AlignmentDirectional.centerStart,
                ),
                onPressed: node.toggleCollapsed,
                child: Text(
                  node.isCollapsed ? 'Show ${node.childCount}' : 'Hide',
                ),
              ),
      ),
    ),
  );
}
