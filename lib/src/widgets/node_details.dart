import 'package:flutter/foundation.dart';

/// The state of a node, for building its widget.
@immutable
class NodeDetails<E> {
  final String id;

  /// The item that the node stands for.
  final E data;

  /// Depth in the diagram, starting at 1.
  final int level;

  /// Number of connections leading out of the node.
  final int childCount;
  final bool isSelected;

  /// Whether everything reachable only through this node is hidden.
  final bool isCollapsed;
  final bool isDragged;

  /// Whether the dragged node would be dropped on this one.
  final bool isDropTarget;

  final VoidCallback _toggleCollapsed;

  const NodeDetails({
    required this.id,
    required this.data,
    this.level = 1,
    this.childCount = 0,
    this.isSelected = false,
    this.isCollapsed = false,
    this.isDragged = false,
    this.isDropTarget = false,
    VoidCallback toggleCollapsed = _nothing,
  }) : _toggleCollapsed = toggleCollapsed;

  static void _nothing() {}

  /// Hides or shows everything below the node.
  void toggleCollapsed() => _toggleCollapsed();

  @override
  bool operator ==(Object other) =>
      other is NodeDetails<E> &&
      other.id == id &&
      identical(other.data, data) &&
      other.level == level &&
      other.childCount == childCount &&
      other.isSelected == isSelected &&
      other.isCollapsed == isCollapsed &&
      other.isDragged == isDragged &&
      other.isDropTarget == isDropTarget;

  @override
  int get hashCode => Object.hash(
    id,
    identityHashCode(data),
    level,
    childCount,
    isSelected,
    isCollapsed,
    isDragged,
    isDropTarget,
  );
}
