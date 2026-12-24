import 'dart:math' as math;
import '../../geometry/geometry.dart';
import '../layout.dart';

/// Lay out one descendant region, preserving its root and every outside node.
/// Shared descendants with incoming edges from outside are rejected explicitly.
class SubtreeLayout {
  static LayoutResult arrange({
    required LayoutRequest request,
    required Map<String, Offset> positions,
    required String root,
    required DiagramLayout algorithm,
    bool avoidOutsideNodes = true,
    LayoutResult? previous,
  }) {
    final graph = request.graph;
    if (!graph.outgoing.containsKey(root)) {
      throw ArgumentError('Unknown subtree root $root');
    }
    final region = <String>{root}, pending = [root];
    while (pending.isNotEmpty) {
      for (final edge in graph.outgoing[pending.removeLast()]!) {
        if (region.add(edge.target)) pending.add(edge.target);
      }
    }
    for (final id in region.where((id) => id != root)) {
      if (graph.incoming[id]!.any((e) => !region.contains(e.source))) {
        throw ArgumentError(
          'Subtree contains shared node $id; its other parents are outside the region',
        );
      }
    }
    final result = algorithm.layout(
      LayoutRequest(
        graph: graph.induced(region),
        sizes: request.sizes,
        orientation: request.orientation,
        levelAlignment: request.levelAlignment,
        spacing: request.spacing,
        runSpacing: request.runSpacing,
      ),
    );
    final shift = positions[root]! - result.positions[root]!;
    final moved = {
      for (final e in result.positions.entries) e.key: e.value + shift,
    };
    final descendants = region.where((id) => id != root).toList();
    final outside = [
      for (final id in graph.nodeIds.where((id) => !region.contains(id)))
        positions[id]! & request.sizes[id]!,
    ];
    bool free(Map<String, Offset> values) => descendants.every((id) {
      final rect = values[id]! & request.sizes[id]!;
      return outside.every(
        (obstacle) => !rect.overlaps(obstacle.inflate(request.spacing / 2)),
      );
    });
    if (avoidOutsideNodes && descendants.isNotEmpty && !free(moved)) {
      final block = descendants
          .map((id) => moved[id]! & request.sizes[id]!)
          .reduce((a, b) => a.expandToInclude(b));
      final xs = <double>{0}, ys = <double>{0};
      for (final rect in outside) {
        xs.addAll([
          rect.left - request.spacing - block.right,
          rect.right + request.spacing - block.left,
        ]);
        ys.addAll([
          rect.top - request.spacing - block.bottom,
          rect.bottom + request.spacing - block.top,
        ]);
      }
      final vertical = request.orientation.isVertical;
      final rootRect = positions[root]! & request.sizes[root]!;
      // Bound the search independently of scene size. Include a guaranteed
      // free lane beyond all fixed nodes before evaluating local candidates.
      final reversed = request.orientation.isReversed;
      final farX = reversed && !vertical
          ? outside.fold<double>(
                  rootRect.left - request.runSpacing,
                  (v, r) => math.min(v, r.left - request.spacing),
                ) -
                block.right
          : outside.fold<double>(
                  rootRect.right + request.runSpacing,
                  (v, r) => math.max(v, r.right + request.spacing),
                ) -
                block.left;
      final farY = reversed && vertical
          ? outside.fold<double>(
                  rootRect.top - request.runSpacing,
                  (v, r) => math.min(v, r.top - request.spacing),
                ) -
                block.bottom
          : outside.fold<double>(
                  rootRect.bottom + request.runSpacing,
                  (v, r) => math.max(v, r.bottom + request.spacing),
                ) -
                block.top;
      final localX = xs.toList()..sort((a, b) => a.abs().compareTo(b.abs()));
      final localY = ys.toList()..sort((a, b) => a.abs().compareTo(b.abs()));
      final candidates =
          [
            vertical ? Offset(0, farY) : Offset(farX, 0),
            for (final x in localX.take(32))
              for (final y in localY.take(32)) Offset(x, y),
          ]..sort((a, b) {
            final costA = a.distanceSquared, costB = b.distanceSquared;
            final d = costA.compareTo(costB);
            return d != 0
                ? d
                : a.dx != b.dx
                ? a.dx.compareTo(b.dx)
                : a.dy.compareTo(b.dy);
          });
      Offset? chosen;
      for (final delta in candidates) {
        final rect = block.shift(delta);
        final followsFlow = vertical
            ? reversed
                  ? rect.bottom <= rootRect.top - request.runSpacing
                  : rect.top >= rootRect.bottom + request.runSpacing
            : reversed
            ? rect.right <= rootRect.left - request.runSpacing
            : rect.left >= rootRect.right + request.runSpacing;
        if (!followsFlow) {
          continue;
        }
        if (outside.every((r) => !rect.overlaps(r.inflate(request.spacing)))) {
          chosen = delta;
          break;
        }
      }
      if (chosen == null) {
        throw StateError(
          'No nonoverlapping subtree placement within the candidate region',
        );
      }
      for (final id in descendants) {
        moved[id] = moved[id]! + chosen;
      }
    }
    final all = {...positions, ...moved};
    final groups = <String, Rect>{};
    final pendingGroups = graph.groups.toList();
    while (pendingGroups.isNotEmpty) {
      final ready = pendingGroups
          .where(
            (g) => graph.groups
                .where((c) => c.parentId == g.id)
                .every((c) => groups.containsKey(c.id)),
          )
          .toList();
      if (ready.isEmpty) throw StateError('Cyclic groups');
      for (final group in ready) {
        final ids = group.members.where(all.containsKey).toList();
        final rects = [
          for (final id in ids) all[id]! & request.sizes[id]!,
          for (final child in graph.groups.where((c) => c.parentId == group.id))
            groups[child.id]!,
        ];
        if (rects.isNotEmpty) {
          final tight = rects.reduce((a, b) => a.expandToInclude(b));
          final old = previous?.groupBounds[group.id];
          final oldRects = [
            for (final id in ids) positions[id]! & request.sizes[id]!,
          ];
          final oldTight = oldRects.isEmpty
              ? null
              : oldRects.reduce((a, b) => a.expandToInclude(b));
          final padding = old == null || oldTight == null
              ? 0.0
              : math.max(
                  0,
                  math.min(oldTight.left - old.left, oldTight.top - old.top),
                );
          groups[group.id] = tight.inflate(padding.toDouble());
        } else {
          groups[group.id] = Rect.zero;
        }
      }
      pendingGroups.removeWhere((g) => groups.containsKey(g.id));
    }
    return LayoutResult(
      positions: all,
      sizes: request.sizes,
      groupBounds: groups,
      feedbackEdges: {
        ...result.feedbackEdges,
        for (final edge in graph.edges)
          if (!(region.contains(edge.source) && region.contains(edge.target)) &&
              (previous?.feedbackEdges.contains(edge.id) ?? false))
            edge.id,
      },
      diagnostics: result.diagnostics,
    );
  }
}
