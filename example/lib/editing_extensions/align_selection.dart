import 'package:flutter/widgets.dart';
import 'package:dgramz/dgramz.dart';

/// Align selected nodes to their smallest X or Y coordinate. Execute through
/// controller.commands so the entire edit is one undoable transaction.
class AlignSelectionStart extends DiagramCommand {
  final Axis axis;
  const AlignSelectionStart(this.axis);

  @override
  void apply(DiagramEditTarget target) {
    final ids = target.selection.toList(growable: false);
    if (ids.length < 2) return;
    final positions = {for (final id in ids) id: target.nodePosition(id)};
    double coordinate(Offset point) =>
        axis == Axis.horizontal ? point.dx : point.dy;
    final start = positions.values
        .map(coordinate)
        .reduce((a, b) => a < b ? a : b);
    for (final id in ids) {
      final before = positions[id]!;
      target.moveNode(
        id,
        axis == Axis.horizontal
            ? Offset(start, before.dy)
            : Offset(before.dx, start),
      );
    }
  }
}
