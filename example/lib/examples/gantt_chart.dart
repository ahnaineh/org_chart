import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';

/// A product release plan. Dates change only when a bar is dropped.
class GanttExample extends StatefulWidget {
  const GanttExample({super.key});

  @override
  State<GanttExample> createState() => _GanttExampleState();
}

class _GanttExampleState extends State<GanttExample> {
  final tasks = [
    for (final (name, section, start, end, progress, after) in [
      ('Interviews', 'Research', 3, 7, 1.0, <String>[]),
      ('Prototype', 'Design', 8, 13, .8, ['Interviews']),
      ('Usability study', 'Design', 14, 17, .3, ['Prototype']),
      ('Data model', 'Engineering', 6, 12, 1.0, <String>[]),
      ('API', 'Engineering', 13, 19, .5, ['Data model']),
      ('Mobile app', 'Engineering', 20, 26, .2, ['API']),
      ('Documentation', 'Support', 22, 27, .1, <String>[]),
      ('Release candidate', 'Testing', 28, 28, .0, ['Documentation']),
      ('Device tests', 'Testing', 29, 33, .0, ['Release candidate']),
      ('Launch', 'Release', 34, 34, .0, ['Device tests']),
    ])
      GanttTask<void>(
        id: name,
        label: name,
        section: section,
        after: after,
        start: DateTime.utc(2026, 8, start),
        end: DateTime.utc(2026, 8, end),
        progress: progress,
      ),
  ];

  @override
  Widget build(BuildContext context) => GanttChart<void>(
    tasks: tasks,
    today: DateTime.utc(2026, 8, 15),
    dayWidth: 22,
    onTaskChanged: (task, start, end) => setState(() {
      tasks[tasks.indexOf(task)] = GanttTask(
        id: task.id,
        label: task.label,
        section: task.section,
        after: task.after,
        progress: task.progress,
        start: start,
        end: end,
      );
    }),
  );
}
