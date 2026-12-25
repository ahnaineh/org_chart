import 'package:flutter/material.dart';
import 'package:flutter/semantics.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  const managers = {'ada': null, 'cleo': 'ada', 'ben': 'ada', 'dan': 'cleo'};

  testWidgets('screen readers follow the tree and can work with it', (
    tester,
  ) async {
    final handle = tester.ensureSemantics();
    final controller = DiagramController<String>.tree(
      items: managers.keys.toList(),
      idOf: (id) => id,
      parentIdOf: (id) => managers[id],
    );
    addTearDown(controller.dispose);
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram(
          controller: controller,
          semanticLabelOf: (item, {required from, required to}) =>
              'reports to ${from.join()}, leads ${to.join(' and ')}',
          nodeBuilder: (_, node) =>
              SizedBox(width: 90, height: 40, child: Text(node.data)),
        ),
      ),
    );
    await tester.pumpAndSettle();

    expect(
      tester.semantics
          .simulatedAccessibilityTraversal()
          .map((node) => node.label.split('\n').last)
          .where(managers.containsKey),
      ['ada', 'cleo', 'dan', 'ben'],
    );
    SemanticsNode cleo() => tester.getSemantics(find.text('cleo'));
    expect(cleo().label, 'reports to ada, leads dan\ncleo');
    expect(cleo(), isSemantics(isSelected: false, isExpanded: true));

    void perform(SemanticsAction action) =>
        cleo().owner!.performAction(cleo().id, action);
    perform(SemanticsAction.tap);
    await tester.pumpAndSettle();
    expect(controller.selection, {'cleo'});
    expect(cleo(), isSemantics(isSelected: true));

    perform(SemanticsAction.collapse);
    await tester.pumpAndSettle();
    expect(find.text('dan'), findsNothing);
    expect(cleo(), isSemantics(isExpanded: false));
    perform(SemanticsAction.expand);
    await tester.pumpAndSettle();
    expect(find.text('dan'), findsOneWidget);
    handle.dispose();
  });
}
