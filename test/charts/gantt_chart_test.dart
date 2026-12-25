import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

GanttTask<int> task(
  int id, {
  int start = 7,
  int end = 11,
  List<String> after = const [],
}) => GanttTask(
  id: '$id',
  label: 'Task $id',
  start: DateTime(2026, 3, start, 23),
  end: DateTime(2026, 3, end, 1),
  after: after,
  progress: .4,
  data: id,
);

Widget bar(BuildContext context, GanttTask<int> task) =>
    SizedBox(key: ValueKey(task.data!));

void main() {
  final first = find.byKey(const ValueKey<int>(0));
  testWidgets(
    'calendar days determine width, milestone position and spoken dates',
    (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          home: GanttChart<int>(
            tasks: [
              task(0),
              task(1, start: 11, end: 11, after: ['0']),
            ],
            today: DateTime(2026, 3, 8),
            barBuilder: bar,
          ),
        ),
      );
      final rect = tester.getRect(first);
      expect(rect.width, 4 * 24);
      expect(
        tester.getCenter(find.byKey(const ValueKey<int>(1))).dx,
        rect.right,
      );
      final grid = find.byWidgetPredicate(
        (w) => w is CustomPaint && w.child is ListView,
      );
      final x = rect.left + 1.5 * 24;
      expect(
        grid,
        paints
          ..line(p1: Offset(x, 0), p2: Offset(x, tester.getSize(grid).height))
          ..path()
          ..translate(x: rect.right, y: 26)
          ..translate(x: rect.right - 10, y: 78),
      );
      final label = tester.getSemantics(find.text('Task 0')).label;
      expect(label, contains('Task 0'));
      expect(label, contains('Mar 7'));
      expect(label, contains('Mar 11'));
      expect(label, contains('40%'));
    },
  );

  testWidgets(
    'edits snap to days in either direction and keep the opposite end fixed',
    (tester) async {
      final changes = <(DateTime, DateTime)>[];
      for (final direction in TextDirection.values) {
        await tester.pumpWidget(
          MaterialApp(
            home: Directionality(
              textDirection: direction,
              child: GanttChart<int>(
                tasks: [task(0)],
                dayWidth: 32,
                barBuilder: bar,
                onTaskChanged: (_, a, b) => changes.add((a, b)),
              ),
            ),
          ),
        );
        final sign = direction == TextDirection.ltr ? 1 : -1;
        final center = tester.getCenter(first);
        for (final (offset, a, b) in [(0, 9, 13), (-62, 9, 11), (62, 7, 13)]) {
          await tester.dragFrom(
            center + Offset(offset * sign.toDouble(), 0),
            Offset(59.0 * sign, 0),
          );
          await tester.pumpAndSettle();
          expect(changes.removeLast(), (
            DateTime.utc(2026, 3, a),
            DateTime.utc(2026, 3, b),
          ));
        }
      }
    },
  );

  testWidgets(
    '5,000 linked tasks build by viewport with frozen names and dates',
    (tester) async {
      final built = <int>{};
      final tasks = [
        for (var i = 0; i < 5000; i++)
          task(i, end: 90, after: [if (i < 4999) '${i + 1}']),
      ];
      await tester.pumpWidget(
        MaterialApp(
          home: GanttChart<int>(
            tasks: tasks,
            barBuilder: (context, task) {
              built.add(task.data!);
              return bar(context, task);
            },
          ),
        ),
      );
      final name = tester.getCenter(find.text('Task 0')),
          before = tester.getCenter(first);
      await tester.dragFrom(const Offset(500, 74), const Offset(-120, 0));
      await tester.pumpAndSettle();
      expect(tester.getCenter(find.text('Task 0')), name);
      expect(tester.getCenter(first).dx, lessThan(before.dx));
      final header = tester.getCenter(find.text('March 2026'));
      final list = tester.widget<ListView>(find.byType(ListView));
      list.controller!.jumpTo(list.controller!.position.maxScrollExtent);
      await tester.pumpAndSettle();
      expect(tester.getCenter(find.text('March 2026')), header);
      expect(tester.getCenter(find.text('Task 4999')).dy, lessThan(600));
      expect(built.length, lessThan(50));
    },
  );

  testWidgets('invalid dates, ids and dependency cycles identify the task', (
    tester,
  ) async {
    for (final tasks in [
      [task(5, end: 6)],
      [task(5), task(5)],
      [
        task(0, after: ['5']),
      ],
      [
        task(5, after: ['6']),
        task(6, after: ['5']),
      ],
    ]) {
      await tester.pumpWidget(MaterialApp(home: GanttChart<int>(tasks: tasks)));
      expect(
        tester.takeException(),
        isA<ArgumentError>().having((e) => e.message, 'message', contains('5')),
      );
    }
  });
}
