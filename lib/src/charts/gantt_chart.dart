import 'dart:math' as math;

import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';

import '../edges/edge_path_renderer.dart';
import '../edges/edge_style.dart';

/// A task occupying calendar days from [start] up to, but excluding, [end].
class GanttTask<T> {
  /// Unique id used by other tasks in [after].
  final String id;

  /// Equal dates mark a milestone. Time of day is ignored.
  final DateTime start, end;

  /// Name shown in the frozen column.
  final String label;

  /// Fraction completed, from zero to one.
  final double progress;

  /// Ids of tasks that precede this one.
  final List<String> after;

  /// Group name shown below the task's name.
  final String? section;

  /// Application data available to builders and callbacks.
  final T? data;

  const GanttTask({
    required this.id,
    required this.start,
    required this.end,
    required this.label,
    this.progress = 0,
    this.after = const [],
    this.section,
    this.data,
  });
}

/// A scrollable schedule with a fixed time header and task column.
class GanttChart<T> extends StatefulWidget {
  /// Tasks in display order.
  final List<GanttTask<T>> tasks;

  /// Logical pixels per calendar day.
  final double dayWidth;

  /// The date to highlight, defaulting to the local day.
  final DateTime? today;

  /// Replaces the progress bar or milestone.
  final Widget Function(BuildContext context, GanttTask<T> task)? barBuilder;

  /// Replaces the task name and section.
  final Widget Function(BuildContext context, GanttTask<T> task)? labelBuilder;

  /// Enables dragging and reports proposed dates at UTC midnight on drop.
  final void Function(GanttTask<T> task, DateTime start, DateTime end)?
  onTaskChanged;

  const GanttChart({
    super.key,
    required this.tasks,
    this.dayWidth = 24,
    this.today,
    this.barBuilder,
    this.labelBuilder,
    this.onTaskChanged,
  });

  @override
  State<GanttChart<T>> createState() => _GanttChartState<T>();
}

const _rowHeight = 52.0;
int _day(DateTime date) =>
    DateTime.utc(date.year, date.month, date.day).millisecondsSinceEpoch ~/
    Duration.millisecondsPerDay;
DateTime _date(int day) => DateTime.fromMillisecondsSinceEpoch(
  day * Duration.millisecondsPerDay,
  isUtc: true,
);

class _Schedule {
  final List<(int, int)> dates = [];
  final List<(int, int)> links = [];
  late final int first, last;

  _Schedule(List<GanttTask<Object?>> tasks) {
    final ids = <String, int>{};
    for (final (i, task) in tasks.indexed) {
      final id = task.id;
      if (ids.containsKey(id)) throw ArgumentError('Duplicate task $id');
      ids[id] = i;
      final start = _day(task.start), end = _day(task.end);
      if (end < start) throw ArgumentError('End before start for $id');
      if (!(task.progress >= 0 && task.progress <= 1)) {
        throw ArgumentError('Invalid progress for $id');
      }
      dates.add((start, end));
    }
    first = dates.map((d) => d.$1).reduce(math.min) - 1;
    last = dates.map((d) => d.$2).reduce(math.max) + 1;
    // Walk dependencies iteratively so even a single long chain is safe.
    final done = <int>{}, visiting = <int>{};
    for (var i = 0; i < tasks.length; i++) {
      if (done.contains(i)) continue;
      final stack = [i];
      while (stack.isNotEmpty) {
        final row = stack.last, task = tasks[row];
        if (done.contains(row) || visiting.remove(row)) {
          done.add(stack.removeLast());
          continue;
        }
        visiting.add(row);
        for (final id in task.after) {
          final parent = ids[id];
          if (parent == null) {
            throw ArgumentError('Unknown task $id before ${task.id}');
          }
          if (visiting.contains(parent)) {
            throw ArgumentError('Dependency cycle at $id');
          }
          links.add((parent, row));
          stack.add(parent);
        }
      }
    }
  }
}

class _GanttChartState<T> extends State<GanttChart<T>> {
  final horizontal = ScrollController(), vertical = ScrollController();

  @override
  void dispose() {
    horizontal.dispose();
    vertical.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final day = widget.dayWidth;
    if (!day.isFinite || day <= 0) throw ArgumentError.value(day, 'dayWidth');
    if (widget.tasks.isEmpty) return const SizedBox.shrink();
    final schedule = _Schedule(widget.tasks);
    final theme = Theme.of(context), colors = theme.colorScheme;
    final dates = MaterialLocalizations.of(context);
    final rtl = Directionality.of(context) == TextDirection.rtl;
    final today = _day(widget.today ?? DateTime.now());
    return LayoutBuilder(
      builder: (context, box) {
        final names = math.min(180.0, box.maxWidth * .4);
        final width = math.max(
          box.maxWidth,
          names + (schedule.last - schedule.first) * day,
        );
        Widget pinned(Widget child) => PositionedDirectional(
          start: 0,
          width: names,
          top: 0,
          bottom: 0,
          child: ListenableBuilder(
            listenable: horizontal,
            builder: (_, child) => Transform.translate(
              offset: Offset(horizontal.offset * (rtl ? -1 : 1), 0),
              child: child,
            ),
            child: Container(
              alignment: AlignmentDirectional.centerStart,
              padding: const EdgeInsets.symmetric(horizontal: 12),
              decoration: BoxDecoration(
                color: colors.surface,
                border: BorderDirectional(
                  end: BorderSide(color: colors.outlineVariant),
                ),
              ),
              child: child,
            ),
          ),
        );

        final header = ListenableBuilder(
          listenable: horizontal,
          builder: (_, _) {
            final first = schedule.first + (horizontal.offset / day).floor();
            final last = first + ((box.maxWidth - names) / day).ceil() + 1;
            final daily = day >= 22, weekly = day >= 10;
            final months = math.max(1, (100 / (30 * day)).ceil());
            final start = _date(first);
            var tick = daily
                ? first
                : weekly
                ? first - (start.weekday - dates.firstDayOfWeekIndex) % 7
                : _day(DateTime.utc(start.year, start.month));
            final ticks = <Widget>[];
            while (tick < last) {
              final date = _date(tick);
              final next = daily
                  ? tick + 1
                  : weekly
                  ? tick + 7
                  : _day(DateTime.utc(date.year, date.month + months));
              final label = daily
                  ? dates.formatDecimal(date.day)
                  : weekly
                  ? dates.formatShortMonthDay(date)
                  : dates.formatMonthYear(date);
              ticks.add(
                PositionedDirectional(
                  start: names + (tick - schedule.first) * day,
                  width: (next - tick) * day,
                  top: 0,
                  bottom: 0,
                  child: Center(
                    child: FittedBox(
                      fit: BoxFit.scaleDown,
                      child: Text(
                        label,
                        style: theme.textTheme.labelMedium?.copyWith(
                          color: tick == today
                              ? colors.primary
                              : colors.onSurfaceVariant,
                        ),
                      ),
                    ),
                  ),
                ),
              );
              tick = next;
            }
            return Stack(
              children: [
                ...ticks,
                pinned(
                  Text(
                    dates.formatMonthYear(start),
                    style: theme.textTheme.titleSmall,
                  ),
                ),
              ],
            );
          },
        );

        Widget row(BuildContext context, int i) {
          final task = widget.tasks[i];
          final (start, end) = schedule.dates[i];
          final milestone = start == end;
          final label =
              widget.labelBuilder?.call(context, task) ??
              Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    task.label,
                    style: theme.textTheme.titleSmall,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                  if (task.section case final section?)
                    Text(
                      section,
                      style: theme.textTheme.bodySmall,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                ],
              );
          final bar =
              widget.barBuilder?.call(context, task) ??
              (milestone
                  ? Transform.rotate(
                      angle: math.pi / 4,
                      child: ColoredBox(color: colors.tertiary),
                    )
                  : ClipRRect(
                      borderRadius: BorderRadius.circular(6),
                      child: ColoredBox(
                        color: colors.primaryContainer,
                        child: FractionallySizedBox(
                          alignment: AlignmentDirectional.centerStart,
                          widthFactor: task.progress,
                          child: ColoredBox(color: colors.primary),
                        ),
                      ),
                    ));
          return Semantics(
            container: true,
            excludeSemantics: true,
            label: [
              task.label,
              ?task.section,
              dates.formatShortDate(task.start),
              if (!milestone) dates.formatShortDate(task.end),
              '${dates.formatDecimal((task.progress * 100).round())}%',
            ].join(', '),
            child: Stack(
              children: [
                _Bar(
                  key: ValueKey(task.id),
                  start: start,
                  end: end,
                  origin: names - schedule.first * day,
                  day: day,
                  rtl: rtl,
                  changed: widget.onTaskChanged == null
                      ? null
                      : (a, b) =>
                            widget.onTaskChanged!(task, _date(a), _date(b)),
                  child: bar,
                ),
                pinned(label),
                Divider(
                  height: 1,
                  color: colors.outlineVariant.withValues(alpha: .5),
                ),
              ],
            ),
          );
        }

        return SingleChildScrollView(
          controller: horizontal,
          scrollDirection: Axis.horizontal,
          child: SizedBox(
            width: width,
            child: Column(
              children: [
                SizedBox(height: 48, child: header),
                Expanded(
                  child: ClipRect(
                    child: CustomPaint(
                      painter: _Grid(
                        schedule,
                        horizontal,
                        vertical,
                        names,
                        day,
                        today,
                        rtl,
                        colors,
                      ),
                      child: ListView.builder(
                        controller: vertical,
                        itemExtent: _rowHeight,
                        padding: EdgeInsets.zero,
                        itemCount: widget.tasks.length,
                        itemBuilder: row,
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

class _Bar extends StatefulWidget {
  final int start, end;
  final double origin, day;
  final bool rtl;
  final void Function(int, int)? changed;
  final Widget child;

  const _Bar({
    super.key,
    required this.start,
    required this.end,
    required this.origin,
    required this.day,
    required this.rtl,
    required this.changed,
    required this.child,
  });

  @override
  State<_Bar> createState() => _BarState();
}

class _BarState extends State<_Bar> {
  double distance = 0;
  int edge = 0, shift = 0;

  int get start => widget.start + (edge == 1 ? 0 : shift);
  int get end => widget.end + (edge == -1 ? 0 : shift);

  @override
  Widget build(BuildContext context) {
    final milestone = widget.start == widget.end;
    final width = milestone ? 14.0 : (end - start) * widget.day;
    Widget child = widget.child;
    if (widget.changed != null) {
      child = GestureDetector(
        behavior: HitTestBehavior.opaque,
        dragStartBehavior: DragStartBehavior.down,
        onHorizontalDragStart: (details) {
          distance = 0;
          final x = widget.rtl
              ? width - details.localPosition.dx
              : details.localPosition.dx;
          final grip = milestone ? 0.0 : math.min(10.0, width / 3);
          edge = x < grip
              ? -1
              : x > width - grip
              ? 1
              : 0;
        },
        onHorizontalDragUpdate: (details) {
          distance += details.delta.dx * (widget.rtl ? -1 : 1);
          final days = (distance / widget.day).round();
          final span = widget.end - widget.start;
          setState(
            () => shift = switch (edge) {
              -1 => math.min(days, span - 1),
              1 => math.max(days, 1 - span),
              _ => days,
            },
          );
        },
        onHorizontalDragCancel: () => setState(() => shift = 0),
        onHorizontalDragEnd: (_) {
          if (shift != 0) widget.changed!(start, end);
          setState(() => shift = 0);
        },
        child: child,
      );
    }
    return PositionedDirectional(
      start: widget.origin + start * widget.day - (milestone ? 7 : 0),
      top: milestone ? 19 : 15,
      height: milestone ? 14 : 22,
      width: width,
      child: child,
    );
  }
}

class _Grid extends CustomPainter {
  final _Schedule schedule;
  final ScrollController horizontal, vertical;
  final double names, day;
  final int today;
  final bool rtl;
  final ColorScheme colors;

  _Grid(
    this.schedule,
    this.horizontal,
    this.vertical,
    this.names,
    this.day,
    this.today,
    this.rtl,
    this.colors,
  ) : super(repaint: Listenable.merge([horizontal, vertical]));

  @override
  void paint(Canvas canvas, Size size) {
    canvas.save();
    if (rtl) {
      canvas
        ..translate(size.width, 0)
        ..scale(-1.0, 1.0);
    }
    final left = horizontal.offset + names;
    final right = horizontal.offset + horizontal.position.viewportDimension;
    canvas.clipRect(Rect.fromLTRB(left, 0, right, size.height));
    double x(int date) => names + (date - schedule.first) * day;
    final first = schedule.first + (horizontal.offset / day).floor();
    final shade = Paint()..color = colors.surfaceContainer;
    for (
      var d = first + (DateTime.saturday - _date(first).weekday) % 7 - 7;
      day >= .5 && x(d) < right;
      d += 7
    ) {
      canvas.drawRect(Rect.fromLTWH(x(d), 0, 2 * day, size.height), shade);
    }
    final now = x(today) + day / 2;
    canvas.drawLine(
      Offset(now, 0),
      Offset(now, size.height),
      Paint()
        ..color = colors.primary
        ..strokeWidth = 1.5,
    );
    final arrow = EdgePathRenderer(
      style: EdgeStyle(color: colors.outline, endingSize: 6, width: 1.3),
      cornerRadius: 3,
    );
    double y(int row) => (row + .5) * _rowHeight - vertical.offset;
    for (final (before, after) in schedule.links) {
      final a = y(before), b = y(after);
      if (math.max(a, b) < 0 || math.min(a, b) > size.height) continue;
      final (s1, e1) = schedule.dates[before];
      final (s2, e2) = schedule.dates[after];
      final from = x(e1) + (s1 == e1 ? 10 : 0),
          to = x(s2) - (s2 == e2 ? 10 : 0);
      final middle = (from + to) / 2, turn = a + (b - a).sign * _rowHeight / 2;
      arrow.draw(canvas, [
        Offset(from, a),
        if (to - from >= 12) ...[
          Offset(middle, a),
          Offset(middle, b),
        ] else ...[
          Offset(from + 10, a),
          Offset(from + 10, turn),
          Offset(to - 10, turn),
          Offset(to - 10, b),
        ],
        Offset(to, b),
      ]);
    }
    canvas.restore();
  }

  @override
  bool shouldRepaint(_Grid old) =>
      schedule != old.schedule ||
      names != old.names ||
      day != old.day ||
      today != old.today ||
      rtl != old.rtl ||
      colors != old.colors;
}
