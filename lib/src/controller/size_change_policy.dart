import 'dart:math' as math;
import 'dart:ui';
import '../model/node.dart';

enum SizeChangeAction { ignore, relayout, avoidCollisions }

/// What a diagram does when a node's widget changes size after layout.
class SizeChangePolicy {
  final SizeChangeAction action;

  /// Smaller changes, in logical pixels, are ignored.
  final double threshold;

  /// Whether nodes the user has moved stay where they are.
  final bool keepManualPositions;
  final CollisionSettings collisions;

  /// Leave every node in place.
  const SizeChangePolicy.ignore()
    : action = SizeChangeAction.ignore,
      threshold = 0,
      keepManualPositions = true,
      collisions = const CollisionSettings();

  /// Lay the whole diagram out again.
  const SizeChangePolicy.relayout({
    this.threshold = 0,
    this.keepManualPositions = true,
  }) : action = SizeChangeAction.relayout,
       collisions = const CollisionSettings();

  /// Push away only the nodes that now overlap.
  const SizeChangePolicy.avoidCollisions({
    this.threshold = 0,
    this.keepManualPositions = true,
    this.collisions = const CollisionSettings(),
  }) : action = SizeChangeAction.avoidCollisions;

  bool isSignificant(Size before, Size after) =>
      (before.width - after.width).abs() > threshold ||
      (before.height - after.height).abs() > threshold;

  void validate() {
    if (!threshold.isFinite || threshold < 0) {
      throw ArgumentError.value(threshold, 'threshold');
    }
  }
}

class CollisionSettings {
  final int maxIterations;

  /// Extra space kept around every node.
  final double padding;

  /// Gap left between two nodes that had to be separated.
  final double minSeparation;

  const CollisionSettings({
    this.maxIterations = 16,
    this.padding = 0,
    this.minSeparation = 0.5,
  });
}

/// Moves overlapping [nodes] apart along the axis with the smaller overlap and
/// reports whether anything moved.
///
/// With [affected], only collisions that involve those nodes, or nodes they
/// displace, are resolved; unrelated overlaps are left alone.
bool separateNodes<E>(
  List<Node<E>> nodes, {
  Set<String> pinned = const {},
  Set<String>? affected,
  CollisionSettings settings = const CollisionSettings(),
}) {
  if (settings.maxIterations < 0 ||
      !settings.padding.isFinite ||
      settings.padding < 0 ||
      !settings.minSeparation.isFinite ||
      settings.minSeparation <= 0) {
    throw ArgumentError(
      'Collision settings need nonnegative iterations and padding, and a '
      'positive separation.',
    );
  }
  final active = affected == null ? null : {...affected};
  bool separate(Node<E> a, Node<E> b) {
    final fixedA = pinned.contains(a.id), fixedB = pinned.contains(b.id);
    if (fixedA && fixedB) return false;
    if (active != null && !active.contains(a.id) && !active.contains(b.id)) {
      return false;
    }
    final first = a.bounds.inflate(settings.padding),
        second = b.bounds.inflate(settings.padding);
    if (!first.overlaps(second)) return false;
    final overlap = first.intersect(second).size;
    final Offset push;
    if (overlap.width <= overlap.height) {
      final distance = overlap.width + settings.minSeparation;
      push = Offset(
        first.center.dx < second.center.dx ? -distance : distance,
        0,
      );
    } else {
      final distance = overlap.height + settings.minSeparation;
      push = Offset(
        0,
        first.center.dy < second.center.dy ? -distance : distance,
      );
    }
    final share = fixedA || fixedB ? 1.0 : 0.5;
    if (!fixedA) a.position += push * share;
    if (!fixedB) b.position -= push * share;
    if (!fixedA) active?.add(a.id);
    if (!fixedB) active?.add(b.id);
    return true;
  }

  var anyMoved = false;
  for (var pass = 0; pass < settings.maxIterations; pass++) {
    // Sweep along x, so that only nodes sharing a horizontal range are compared.
    var moved = false;
    final sweep = [...nodes]
      ..sort((a, b) => a.position.dx.compareTo(b.position.dx));
    var widest = 0.0;
    for (final node in sweep) {
      widest = math.max(widest, node.size.width);
    }
    final reach = widest + 2 * settings.padding;
    for (var i = 0; i < sweep.length; i++) {
      for (var j = i + 1; j < sweep.length; j++) {
        if (sweep[j].position.dx - sweep[i].position.dx > reach) break;
        if (separate(sweep[i], sweep[j])) moved = true;
      }
    }
    if (!moved) break;
    anyMoved = true;
  }
  return anyMoved;
}
