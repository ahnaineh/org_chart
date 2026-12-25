import 'dart:ui';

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
    requestedSize: requestedSize,
    isCollapsed: isCollapsed,
  );

  Rect get bounds => position & size;
  Rect get renderBounds => renderPosition & size;

  @override
  String toString() => 'Node($id, $position, $size)';
}
