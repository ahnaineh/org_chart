import 'dart:ui';
import 'diagram_tools.dart';

/// Snap the moving selection as a rigid block to stationary node boundaries or
/// centers. Pointer motion accumulates independently, so snapping cannot trap a
/// slow drag. Guides use the same coordinates as the committed movement.
class AlignmentMoveTool extends MoveNodeTool {
  final double tolerance;
  AlignmentMoveTool({this.tolerance = 6, super.gridSize});
  final List<Rect> _stationary = [];
  Rect? _origin;
  Offset _pointer = Offset.zero, _anchor = Offset.zero;
  List<List<Offset>> _guides = [];
  @override
  void start(DiagramToolContext context, DiagramPointerEvent event) {
    if (!tolerance.isFinite || tolerance < 0) {
      throw ArgumentError.value(tolerance, 'tolerance');
    }
    final selected = context.target.selection.contains(event.nodeId)
        ? context.target.selection
        : {event.nodeId};
    final bounds = context.nodeBounds;
    _stationary.clear();
    _origin = null;
    _pointer = Offset.zero;
    _guides = [];
    _anchor = context.target.nodePosition(event.nodeId);
    if (bounds == null) return;
    for (final id in selected) {
      _origin = _origin?.expandToInclude(bounds(id)) ?? bounds(id);
    }
    for (final id in context.nodeIds?.call() ?? const <String>[]) {
      if (!selected.contains(id)) _stationary.add(bounds(id));
    }
  }

  @override
  void update(DiagramToolContext context, DiagramPointerEvent event) {
    _pointer += event.delta;
    final origin = _origin;
    if (origin == null) {
      super.update(context, event);
      return;
    }
    final proposed = origin.shift(_pointer);
    var dx = tolerance + 1, dy = tolerance + 1;
    Rect? xTarget, yTarget;
    var guideX = 0.0, guideY = 0.0;
    for (final rect in _stationary) {
      for (final source in [
        proposed.left,
        proposed.center.dx,
        proposed.right,
      ]) {
        for (final target in [rect.left, rect.center.dx, rect.right]) {
          final difference = target - source;
          if (difference.abs() <= tolerance && difference.abs() < dx.abs()) {
            dx = difference;
            xTarget = rect;
            guideX = target;
          }
        }
      }
      for (final source in [
        proposed.top,
        proposed.center.dy,
        proposed.bottom,
      ]) {
        for (final target in [rect.top, rect.center.dy, rect.bottom]) {
          final difference = target - source;
          if (difference.abs() <= tolerance && difference.abs() < dy.abs()) {
            dy = difference;
            yTarget = rect;
            guideY = target;
          }
        }
      }
    }
    final correction = Offset(
      xTarget == null ? 0 : dx,
      yTarget == null ? 0 : dy,
    );
    final destination = _anchor + _pointer + correction;
    super.update(
      context,
      DiagramPointerEvent(
        nodeId: event.nodeId,
        phase: event.phase,
        delta: destination - context.target.nodePosition(event.nodeId),
      ),
    );
    final actual = context.target.nodePosition(event.nodeId) - _anchor;
    final placed = origin.shift(actual);
    _guides = [];
    if (xTarget != null &&
        (actual.dx - (_pointer.dx + correction.dx)).abs() < .001) {
      final union = placed.expandToInclude(xTarget);
      _guides.add([
        Offset(guideX, union.top - 10),
        Offset(guideX, union.bottom + 10),
      ]);
    }
    if (yTarget != null &&
        (actual.dy - (_pointer.dy + correction.dy)).abs() < .001) {
      final union = placed.expandToInclude(yTarget);
      _guides.add([
        Offset(union.left - 10, guideY),
        Offset(union.right + 10, guideY),
      ]);
    }
  }

  @override
  void end(DiagramToolContext context, DiagramPointerEvent event) {
    if (gridSize > 0) {
      final p = context.target.nodePosition(event.nodeId);
      // Grid snapping uses the placed position, not accumulated raw pointer
      // travel; routing this through update would apply alignment twice.
      super.update(
        context,
        DiagramPointerEvent(
          nodeId: event.nodeId,
          phase: DiagramPointerPhase.update,
          delta: Offset(
            (p.dx / gridSize).round() * gridSize - p.dx,
            (p.dy / gridSize).round() * gridSize - p.dy,
          ),
        ),
      );
    }
    _guides = [];
  }

  @override
  List<List<Offset>> preview(
    DiagramToolContext context,
    DiagramPointerEvent event,
  ) => _guides;
  @override
  void cancel(DiagramToolContext context) {
    _guides = [];
  }
}
