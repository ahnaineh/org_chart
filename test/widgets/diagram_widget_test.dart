import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

class WidgetTestItem {
  final String id;
  final String name;
  final String? managerId;

  WidgetTestItem({required this.id, required this.name, this.managerId});
}

void main() {
  group('Diagram Widget Tests', () {
    late DiagramController<WidgetTestItem> controller;
    late List<WidgetTestItem> items;

    setUp(() {
      items = [
        WidgetTestItem(id: '1', name: 'CEO'),
        WidgetTestItem(id: '2', name: 'Manager', managerId: '1'),
        WidgetTestItem(id: '3', name: 'Employee', managerId: '2'),
      ];

      controller = DiagramController<WidgetTestItem>.tree(
        items: items,
        idOf: (item) => item.id,
        parentIdOf: (item) => item.managerId,
      );
    });

    testWidgets('Diagram renders all nodes', (WidgetTester tester) async {
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: Diagram<WidgetTestItem>(
              controller: controller,
              nodeBuilder: (context, details) => Container(
                width: 100,
                height: 50,
                color: Colors.blue,
                child: Center(child: Text(details.data.name)),
              ),
            ),
          ),
        ),
      );

      await tester.pumpAndSettle();

      // All nodes should be rendered
      expect(find.text('CEO'), findsOneWidget);
      expect(find.text('Manager'), findsOneWidget);
      expect(find.text('Employee'), findsOneWidget);
    });

    testWidgets('Node builder receives correct details', (
      WidgetTester tester,
    ) async {
      NodeDetails<WidgetTestItem>? capturedDetails;

      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: Diagram<WidgetTestItem>(
              controller: controller,
              nodeBuilder: (context, details) {
                if (details.data.id == '2') {
                  capturedDetails = details;
                }
                return SizedBox(
                  width: 100,
                  height: 50,
                  child: Text(details.data.name),
                );
              },
            ),
          ),
        ),
      );

      await tester.pumpAndSettle();

      expect(capturedDetails, isNotNull);
      expect(capturedDetails!.data.name, equals('Manager'));
      expect(capturedDetails!.level, equals(2));
      expect(capturedDetails!.isCollapsed, isFalse);
      expect(capturedDetails!.isDragged, isFalse);
      expect(capturedDetails!.isDropTarget, isFalse);
    });

    // Note: Drag and drop functionality requires proper node positioning
    // and overlap detection which is complex to test in widget tests.
    // This functionality is tested manually in the examples.

    testWidgets('Custom styling options', (WidgetTester tester) async {
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: Diagram<WidgetTestItem>(
              controller: controller,
              nodeBuilder: (context, details) => Container(
                width: 100,
                height: 50,
                color: Colors.green,
                child: Text(details.data.name),
              ),
              edgeStyle: EdgeStyle(color: Colors.red, width: 3, dash: [10, 5]),
              animation: DiagramAnimation(
                duration: const Duration(milliseconds: 500),
                curve: Curves.easeInOut,
              ),
              cornerRadius: 20,
            ),
          ),
        ),
      );

      await tester.pumpAndSettle();

      // Check that custom widgets are rendered
      final containers = find.byType(Container);
      expect(containers, findsWidgets);
    });

    testWidgets('Orientation changes', (WidgetTester tester) async {
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: Diagram<WidgetTestItem>(
              controller: controller,
              nodeBuilder: (context, details) => Container(
                width: 100,
                height: 50,
                color: Colors.blue,
                child: Text(details.data.name),
              ),
            ),
          ),
        ),
      );

      await tester.pumpAndSettle();

      // Change orientation
      controller.orientation = GraphOrientation.leftToRight;
      await tester.pumpAndSettle();

      expect(controller.orientation, equals(GraphOrientation.leftToRight));
    });

    testWidgets('Empty chart renders without error', (
      WidgetTester tester,
    ) async {
      final emptyController = DiagramController<WidgetTestItem>.tree(
        items: [],
        idOf: (item) => item.id,
        parentIdOf: (item) => item.managerId,
      );

      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: Diagram<WidgetTestItem>(
              controller: emptyController,
              nodeBuilder: (context, details) => Container(
                width: 100,
                height: 50,
                color: Colors.blue,
                child: Text(details.data.name),
              ),
            ),
          ),
        ),
      );

      await tester.pumpAndSettle();

      // Should render without throwing
      expect(find.byType(Diagram<WidgetTestItem>), findsOneWidget);
    });

    testWidgets('Interactive viewer integration', (WidgetTester tester) async {
      final viewerController = CustomInteractiveViewerController();

      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: Diagram<WidgetTestItem>(
              controller: controller,
              nodeBuilder: (context, details) => Container(
                width: 100,
                height: 50,
                color: Colors.blue,
                child: Text(details.data.name),
              ),
              camera: DiagramCamera(controller: viewerController),
            ),
          ),
        ),
      );

      await tester.pumpAndSettle();

      // Pinch to zoom
      final center = tester.getCenter(find.byType(Diagram<WidgetTestItem>));
      final pointer1 = await tester.startGesture(center + const Offset(-50, 0));
      final pointer2 = await tester.startGesture(center + const Offset(50, 0));

      await pointer1.moveBy(const Offset(-50, 0));
      await pointer2.moveBy(const Offset(50, 0));
      await tester.pump();

      await pointer1.up();
      await pointer2.up();
      await tester.pumpAndSettle();

      // Chart should still be rendered
      expect(find.byType(Diagram<WidgetTestItem>), findsOneWidget);
    });
  });
}
