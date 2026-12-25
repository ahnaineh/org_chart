import 'dart:ui';
import '../shapes/node_shape.dart';
import 'graph.dart';

/// One item placed in a diagram.
///
/// Controllers own nodes and change them through their methods, which keep
/// history and listeners up to date. Treat nodes read from a controller as
/// read-only.
class Node<E> {
  final String id;
  final E data;

  /// Top-left corner in document coordinates.
  Offset position;

  /// Where the node is drawn now, while it animates towards [position].
  Offset renderPosition;

  /// Measured size of the node's widget.
  Size size;

  /// The outline of the node's widget, when it is a `ShapeNode`.
  NodeShape? shape;

  /// Size chosen by the user; null lets the widget size itself.
  Size? requestedSize;

  /// Whether everything reachable only through this node is hidden.
  bool isCollapsed;

  Node({
    required this.id,
    required this.data,
    this.position = Offset.zero,
    this.renderPosition = Offset.zero,
    this.size = Size.zero,
    this.shape,
    this.requestedSize,
    this.isCollapsed = false,
  });

  /// This node showing [data], with the same place, size and state.
  Node<E> withData(E data) => Node(
    id: id,
    data: data,
    position: position,
    renderPosition: renderPosition,
    size: size,
    shape: shape,
    requestedSize: requestedSize,
    isCollapsed: isCollapsed,
  );

  Rect get bounds => position & size;
  Rect get renderBounds => renderPosition & size;

  /// Where [port] is drawn now: on the outline, when it is on the border.
  Offset positionOf(DiagramPort port) {
    final point = renderPosition + port.position(size);
    return shape?.attach(renderBounds, point) ?? point;
  }

  @override
  String toString() => 'Node($id, $position, $size)';
}
