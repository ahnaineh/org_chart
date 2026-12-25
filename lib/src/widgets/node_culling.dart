import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../geometry/scene_index.dart';
import '../model/node.dart';

/// Finds the nodes to mount, and decides when a moving camera needs new ones.
class NodeCulling<E> {
  Rect? _camera;

  /// The area shown by the camera when nodes were last chosen.
  Rect? get camera => _camera;

  /// Records what the camera shows, and reports whether that calls for other
  /// nodes. Half of [cacheExtent] is kept in reserve, so that small movements
  /// only change the camera's transform.
  bool moveCamera(Rect visible, double cacheExtent) {
    if (!visible.isFinite || visible == _camera) return false;
    if (_camera case final previous?
        when (previous.width - visible.width).abs() <=
                precisionErrorTolerance &&
            (previous.height - visible.height).abs() <=
                precisionErrorTolerance) {
      final covered = previous.inflate(cacheExtent / 2);
      if (covered.left <= visible.left &&
          covered.top <= visible.top &&
          covered.right >= visible.right &&
          covered.bottom >= visible.bottom) {
        return false;
      }
    }
    _camera = visible;
    return true;
  }

  List<Node<E>> _nodes = const [];
  List<(Rect, Rect)> _geometry = const [];
  SceneIndex<Node<E>>? _index;

  static List<(Rect, Rect)> _geometryOf(List<Node<Object?>> nodes) => [
    for (final node in nodes) (node.renderBounds, node.bounds),
  ];

  /// Whether nodes were placed elsewhere since they were chosen.
  bool isOutdated(List<Node<E>> nodes) =>
      !identical(nodes, _nodes) || !listEquals(_geometryOf(nodes), _geometry);

  /// The nodes in [viewport], those without a measured size, and those that
  /// [keep] asks for.
  List<Node<E>> nodesIn(
    Rect viewport,
    List<Node<E>> nodes, {
    required bool moving,
    required bool Function(String id) keep,
  }) {
    if (isOutdated(nodes)) {
      _nodes = nodes;
      _geometry = _geometryOf(nodes);
      _index = null;
    }
    Rect extent(Node<E> n) => n.renderBounds.expandToInclude(n.bounds);
    // While nodes move, an index would be out of date before its second use.
    final found = moving
        ? null
        : (_index ??= SceneIndex({
            for (final n in nodes) n: extent(n),
          })).query(viewport).toSet();
    return [
      for (final node in nodes)
        if (node.size.isEmpty ||
            keep(node.id) ||
            (found?.contains(node) ?? extent(node).overlaps(viewport)))
          node,
    ];
  }
}
