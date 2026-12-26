import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';

import '../edges/edge_path_renderer.dart';
import '../edges/edge_style.dart';

/// One entry in a conversation, in time order.
sealed class SequenceStep {
  const SequenceStep();
}

/// A call or reply, possibly to the sender itself.
final class SequenceMessage extends SequenceStep {
  /// Participant ids at the tail and head of the arrow.
  final String from, to;

  /// Text above the arrow.
  final String label;

  /// Draw a dashed line and close the corresponding call.
  final bool reply;

  /// Overrides the theme and the default arrow.
  final EdgeStyle? style;

  const SequenceMessage(
    this.from,
    this.to, {
    required this.label,
    this.reply = false,
    this.style,
  });
}

/// A framed group of branches, which can themselves contain fragments.
final class SequenceFragment extends SequenceStep {
  /// Text at the start of the frame, for example 'alt' or 'loop'.
  final String kind;

  /// Alternatives shown from top to bottom.
  final List<SequenceBranch> branches;

  const SequenceFragment(this.kind, this.branches);
}

/// One path through a fragment.
class SequenceBranch {
  /// Condition shown above this path.
  final String condition;

  /// Messages, notes and nested fragments on this path.
  final List<SequenceStep> steps;

  const SequenceBranch(this.condition, this.steps);
}

/// An annotation centered over one or more lifelines.
final class SequenceNote extends SequenceStep {
  /// The outermost of these ids determine the span.
  final List<String> participants;

  /// Text inside the note.
  final String text;

  const SequenceNote(this.participants, this.text);
}

/// A conversation sized to its participants and messages.
class SequenceDiagram extends StatelessWidget {
  /// Unique ids in reading order.
  final List<String> participants;

  /// Entries to draw from top to bottom.
  final List<SequenceStep> steps;

  /// Replaces the box containing each participant's id.
  final Widget Function(BuildContext context, String id)? participantBuilder;

  /// Whether to show bars from calls to their replies. Calls without a reply
  /// have none.
  final bool showActivations;

  /// Whether to show the participants again below the last step.
  final bool repeatParticipants;

  /// Called when a message, note or branch label is tapped.
  final ValueChanged<SequenceStep>? onStepTap;

  /// Replaces the spoken description of a message.
  final String Function(SequenceMessage message)? semanticLabelOf;

  const SequenceDiagram({
    super.key,
    required this.participants,
    required this.steps,
    this.participantBuilder,
    this.showActivations = true,
    this.repeatParticipants = false,
    this.onStepTap,
    this.semanticLabelOf,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context), colors = theme.colorScheme;
    final ids = <String, int>{};
    for (final (i, id) in participants.indexed) {
      if (ids.containsKey(id)) throw ArgumentError('Duplicate participant $id');
      ids[id] = i;
    }
    int index(String id) =>
        ids[id] ?? (throw ArgumentError('Unknown participant $id'));

    Widget participant(String id) =>
        participantBuilder?.call(context, id) ??
        Container(
          constraints: const BoxConstraints(minWidth: 100),
          padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 10),
          decoration: BoxDecoration(
            color: colors.primaryContainer,
            borderRadius: BorderRadius.circular(10),
          ),
          child: Text(
            id,
            textAlign: TextAlign.center,
            style: theme.textTheme.titleSmall?.copyWith(
              color: colors.onPrimaryContainer,
            ),
          ),
        );

    final children = participants.map(participant).toList();
    final rows = <_Row>[];
    // Calls to each participant that wait for a reply.
    var waiting = [for (final _ in participants) <_Row>[]];
    void add(List<SequenceStep> steps, int depth) {
      for (final step in steps) {
        void label(_Row row, Widget child) {
          rows.add(row);
          children.add(
            GestureDetector(
              onTap: onStepTap == null ? null : () => onStepTap!(step),
              child: child,
            ),
          );
        }

        switch (step) {
          case SequenceMessage(:final from, :final to, :final reply):
            final style = EdgeStyle(
              color: colors.onSurfaceVariant,
              width: 1.5,
              dash: reply ? const [5, 4] : null,
              end: reply ? EdgeEnding.arrow : EdgeEnding.triangle,
            ).merge(step.style);
            final row = _Row(
              index(from),
              index(to),
              depth,
              message: step,
              style: style,
            );
            if (reply) {
              final calls = waiting[row.from];
              final call = calls.lastIndexWhere((c) => c.from == row.to);
              if (call >= 0) {
                calls[call].isAnswered = true;
                calls.length = call;
              }
            } else {
              waiting[row.to].add(row);
            }
            if (!style.isVisible) continue;
            label(
              row,
              ColoredBox(
                color: colors.surface,
                child: Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 5),
                  child: Text(
                    step.label,
                    style: theme.textTheme.bodyMedium,
                    semanticsLabel:
                        semanticLabelOf?.call(step) ??
                        '$from to $to: ${step.label}',
                  ),
                ),
              ),
            );
          case SequenceNote(:final participants, :final text):
            if (participants.isEmpty) {
              throw ArgumentError('Note "$text" needs a participant');
            }
            final columns = participants.map(index).toList();
            label(
              _Row(columns.reduce(math.min), columns.reduce(math.max), depth),
              Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 12,
                  vertical: 7,
                ),
                decoration: BoxDecoration(
                  color: colors.tertiaryContainer,
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  text,
                  style: theme.textTheme.bodyMedium?.copyWith(
                    color: colors.onTertiaryContainer,
                  ),
                ),
              ),
            );
          case SequenceFragment(:final kind, :final branches):
            if (branches.isEmpty) {
              throw ArgumentError('Fragment $kind needs a branch');
            }
            final before = waiting;
            for (final (i, branch) in branches.indexed) {
              waiting = [for (final calls in before) calls.toList()];
              label(
                _Row(0, participants.length - 1, depth, branch: i),
                Container(
                  color: colors.surfaceContainerHigh,
                  padding: const EdgeInsets.symmetric(
                    horizontal: 10,
                    vertical: 4,
                  ),
                  child: Text(
                    [if (i == 0) kind, branch.condition].join('   ').trim(),
                    style: theme.textTheme.labelLarge,
                  ),
                ),
              );
              add(branch.steps, depth + 1);
            }
            rows.last.ends++;
        }
      }
    }

    add(steps, 0);
    if (participants.isEmpty) {
      if (steps.isNotEmpty) throw ArgumentError('Missing participants');
      return const SizedBox.shrink();
    }
    if (repeatParticipants) children.addAll(participants.map(participant));
    return _SequenceLayout(
      rows,
      participants.length,
      showActivations,
      colors,
      Directionality.of(context) == TextDirection.rtl,
      children: children,
    );
  }
}

class _Row {
  final int from, to, depth;
  final int? branch;
  final SequenceMessage? message;
  final EdgeStyle? style;
  int ends = 0;
  bool isAnswered = false;

  _Row(this.from, this.to, this.depth, {this.branch, this.message, this.style});
}

class _SequenceLayout extends MultiChildRenderObjectWidget {
  final List<_Row> rows;
  final int count;
  final bool activations, rtl;
  final ColorScheme colors;

  const _SequenceLayout(
    this.rows,
    this.count,
    this.activations,
    this.colors,
    this.rtl, {
    required super.children,
  });

  @override
  _RenderSequence createRenderObject(BuildContext context) =>
      _RenderSequence(this);

  @override
  void updateRenderObject(BuildContext context, _RenderSequence renderObject) {
    renderObject
      ..diagram = this
      ..markNeedsLayout();
  }
}

class _RenderSequence extends RenderBox
    with
        ContainerRenderObjectMixin<RenderBox, MultiChildLayoutParentData>,
        RenderBoxContainerDefaultsMixin<RenderBox, MultiChildLayoutParentData> {
  _SequenceLayout diagram;
  _RenderSequence(this.diagram);

  final lines = <(EdgeStyle, List<Offset>)>[];
  final bars = <Rect>[];
  final frames = <Rect>[];

  @override
  void setupParentData(RenderBox child) {
    child.parentData = MultiChildLayoutParentData();
  }

  @override
  void performLayout() {
    final n = diagram.count, rows = diagram.rows;
    lines.clear();
    bars.clear();
    frames.clear();
    final children = getChildrenAsList();
    for (final child in children) {
      child.layout(const BoxConstraints(), parentUsesSize: true);
    }
    final top = children.take(n), bottom = children.skip(n + rows.length);
    final labels = children.sublist(n, n + rows.length);
    final half = List.filled(n, 20.0);
    for (final group in [top, bottom]) {
      for (final (i, child) in group.indexed) {
        half[i] = math.max(half[i], child.size.width / 2);
      }
    }
    // Each span sets a lower bound on the position of its far column.
    final spans = List.generate(n, (_) => <(int, double)>[]);
    final extra = List.filled(n, 0.0);
    var inset = 8.0, minWidth = 0.0;
    for (final (i, row) in rows.indexed) {
      final width = labels[i].size.width;
      final a = math.min(row.from, row.to), b = math.max(row.from, row.to);
      if (row.branch != null) {
        inset = math.max(inset, 16.0 + row.depth * 10);
        minWidth = math.max(minWidth, width + 32 + row.depth * 20);
      } else if (a != b) {
        spans[b].add((a, width + 32));
      } else if (row.message != null) {
        extra[a] = math.max(extra[a], math.max(52, width + 16));
      } else {
        half[a] = math.max(half[a], width / 2);
      }
    }
    final x = <double>[];
    var width = inset;
    for (var i = 0; i < n; i++) {
      var center = width + half[i];
      for (final (start, distance) in spans[i]) {
        center = math.max(center, x[start] + distance);
      }
      x.add(center);
      width = center + math.max(half[i], extra[i]) + 24;
    }
    width = math.max(minWidth, width - 24 + inset);
    void place(RenderBox child, double center, double y) {
      final data = child.parentData! as BoxParentData;
      data.offset = Offset(
        (diagram.rtl ? width - center : center) - child.size.width / 2,
        y,
      );
    }

    final header = top.map((c) => c.size.height).reduce(math.max);
    for (final (i, child) in top.indexed) {
      place(child, x[i], header - child.size.height);
    }
    final dashed = EdgeStyle(
      color: diagram.colors.outlineVariant,
      dash: const [5, 4],
      end: EdgeEnding.none,
    );
    final active = List.generate(n, (_) => <(int, double)>[]);
    void close(int col, double end) {
      final (_, start) = active[col].removeLast();
      bars.add(
        Rect.fromLTWH(
          x[col] + active[col].length * 6 - 5,
          start,
          10,
          end - start,
        ),
      );
    }

    final openings = <(double, List<List<(int, double)>>)>[];
    var y = header + 16;
    for (final (i, row) in rows.indexed) {
      final label = labels[i], a = row.from, b = row.to;
      if (row.branch case final branch?) {
        final left = 4.0 + row.depth * 10;
        if (branch == 0) {
          openings.add((y, [for (final calls in active) calls.toList()]));
        } else {
          // Each alternative begins with the calls in progress at entry.
          for (final (col, entry) in openings.last.$2.indexed) {
            final calls = active[col];
            while (calls.isNotEmpty &&
                (calls.length > entry.length ||
                    calls.last != entry[calls.length - 1])) {
              close(col, y - 4);
            }
            for (final (caller, _) in entry.skip(calls.length)) {
              calls.add((caller, y + 4));
            }
          }
          lines.add((dashed, [Offset(left, y), Offset(width - left, y)]));
        }
        place(label, left + 9 + label.size.width / 2, y + 6);
        y += label.size.height + 14;
      } else if (row.message case final message?) {
        final style = row.style!, loop = a == b;
        place(label, loop ? x[a] + extra[a] / 2 + 4 : (x[a] + x[b]) / 2, y);
        y += label.size.height + style.reach + 3;
        final end = loop ? y + 22 + style.reach : y;
        double anchor(int col, int side) =>
            x[col] +
            (active[col].isEmpty ? 0 : (active[col].length - 1) * 6 + side * 5);
        final startX = anchor(a, b < a ? -1 : 1);
        if (diagram.activations && row.isAnswered) active[b].add((a, end - 4));
        if (message.reply) {
          final call = active[a].lastIndexWhere((entry) => entry.$1 == b);
          while (call >= 0 && active[a].length > call) {
            close(a, y + 4);
          }
        }
        lines.add((
          style,
          [
            Offset(startX, y),
            if (loop) ...[
              Offset(x[a] + extra[a], y),
              Offset(x[a] + extra[a], end),
            ],
            Offset(anchor(b, a < b ? -1 : 1), end),
          ],
        ));
        y = end + style.reach + 14;
      } else {
        place(label, (x[a] + x[b]) / 2, y);
        y += label.size.height + 14;
      }
      for (var j = 0; j < row.ends; j++) {
        final start = openings.removeLast().$1,
            left = 4.0 + openings.length * 10;
        frames.add(Rect.fromLTRB(left, start, width - left, y));
        y += 10;
      }
    }
    for (var i = 0; i < n; i++) {
      while (active[i].isNotEmpty) {
        close(i, y - 8);
      }
      lines.insert(0, (dashed, [Offset(x[i], header), Offset(x[i], y)]));
    }
    var height = y;
    for (final (i, child) in bottom.indexed) {
      place(child, x[i], y);
      height = math.max(height, y + child.size.height);
    }
    size = constraints.constrain(Size(width, height));
    _width = width;
  }

  double _width = 0;

  @override
  void paint(PaintingContext context, Offset offset) {
    final canvas = context.canvas, colors = diagram.colors;
    canvas
      ..save()
      ..translate(offset.dx, offset.dy);
    if (diagram.rtl) {
      canvas
        ..translate(_width, 0)
        ..scale(-1.0, 1.0);
    }
    final border = Paint()
      ..style = PaintingStyle.stroke
      ..color = colors.outline;
    for (final frame in frames) {
      canvas.drawRRect(
        RRect.fromRectAndRadius(frame, const Radius.circular(6)),
        border,
      );
    }
    for (final (style, points) in lines) {
      EdgePathRenderer(style: style).draw(canvas, points);
    }
    final fill = Paint()..color = colors.secondaryContainer;
    border.color = colors.secondary;
    for (final bar in bars.reversed) {
      canvas
        ..drawRect(bar, fill)
        ..drawRect(bar, border);
    }
    canvas.restore();
    defaultPaint(context, offset);
  }

  @override
  bool hitTestChildren(BoxHitTestResult result, {required Offset position}) =>
      defaultHitTestChildren(result, position: position);
}
