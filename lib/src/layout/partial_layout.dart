import 'dart:math' as math;
import '../geometry/geometry.dart';
import 'group_bounds.dart';
import '../model/graph.dart';
import 'layout.dart';

/// Lays out the descendants of [root] again. [root] and all other nodes stay in
/// place, and the descendants move on along the flow when they would cover one
/// of those.
LayoutResult arrangeSubtree({
  required DiagramLayout layout,
  required LayoutRequest request,
  required LayoutResult current,
  required String root,
  bool avoidOutsideNodes = true,
}) {
  final graph = request.graph;
  if (!graph.outgoing.containsKey(root)) {
    throw ArgumentError.value(root, 'root', 'Unknown node');
  }
  final subtree = {root}, pending = [root];
  while (pending.isNotEmpty) {
    for (final edge in graph.outgoing[pending.removeLast()]!) {
      if (subtree.add(edge.target)) pending.add(edge.target);
    }
  }
  final descendants = subtree.difference({root});
  for (final id in descendants) {
    if (graph.incoming[id]!.any((edge) => !subtree.contains(edge.source))) {
      throw ArgumentError.value(
        root,
        'root',
        'Its descendant $id also has a parent outside the subtree',
      );
    }
  }
  final local = layout.layout(request.copyWith(graph: graph.induced(subtree)));
  final rootRect = current.positions[root]! & request.sizes[root]!;
  final anchored = rootRect.topLeft - local.positions[root]!;
  final boxes = _boxes(request, descendants, local.positions, anchored);
  final outside = _boxes(request, _outside(graph, subtree), current.positions);
  var shift = Offset.zero;
  if (avoidOutsideNodes &&
      boxes.isNotEmpty &&
      !_isFree(boxes, _inflated(outside, request.spacing / 2))) {
    final block = boxes.reduce((a, b) => a.expandToInclude(b));
    final all = outside.fold(rootRect, (a, b) => a.expandToInclude(b));
    final gap = request.levelSpacing;
    // The distance from the root along the flow, and a place beyond every node.
    final (
      double Function(Rect) distance,
      Offset beyond,
    ) = switch (request.orientation) {
      GraphOrientation.topToBottom => (
        (r) => r.top - rootRect.bottom,
        Offset(0, all.bottom + gap - block.top),
      ),
      GraphOrientation.bottomToTop => (
        (r) => rootRect.top - r.bottom,
        Offset(0, all.top - gap - block.bottom),
      ),
      GraphOrientation.leftToRight => (
        (r) => r.left - rootRect.right,
        Offset(all.right + gap - block.left, 0),
      ),
      GraphOrientation.rightToLeft => (
        (r) => rootRect.left - r.right,
        Offset(all.left - gap - block.right, 0),
      ),
    };
    shift = _nearestFree(
      [block],
      _inflated(outside, request.spacing),
      fallback: beyond,
      isAllowed: (delta) => distance(block.shift(delta)) >= gap - 1e-6,
    );
  }
  final positions = {
    ...current.positions,
    for (final id in descendants) id: local.positions[id]! + anchored + shift,
  };
  return LayoutResult(
    positions: positions,
    sizes: request.sizes,
    groupBounds: moveGroupBounds(
      current.groupBounds,
      request,
      before: current.positions,
      after: positions,
    ),
    feedbackEdges: _feedbackEdges(request, subtree, local, current),
    diagnostics: local.diagnostics,
  );
}

/// Lays out [region] again and keeps all other nodes in place. The region stays
/// where it was, or moves as one to the nearest free place. With an [anchor],
/// that node stays in place, and the region must fit around it.
LayoutResult arrangeRegion({
  required DiagramLayout layout,
  required LayoutRequest request,
  required LayoutResult current,
  required Set<String> region,
  String? anchor,
}) {
  final graph = request.graph;
  if (region.isEmpty || !region.every(graph.outgoing.containsKey)) {
    throw ArgumentError.value(region, 'region', 'Empty, or unknown nodes');
  }
  if (anchor != null && !region.contains(anchor)) {
    throw ArgumentError.value(anchor, 'anchor', 'Not in the region');
  }
  for (final group in graph.groups) {
    final members = graph.groupMembers(group.id);
    if (members.any(region.contains) && !region.containsAll(members)) {
      throw ArgumentError.value(region, 'region', 'Splits group ${group.id}');
    }
  }
  final local = layout.layout(request.copyWith(graph: graph.induced(region)));
  Rect around(Map<String, Offset> positions) =>
      _boxes(request, region, positions).reduce((a, b) => a.expandToInclude(b));
  final before = around(current.positions);
  var shift = anchor == null
      ? before.topLeft - around(local.positions).topLeft
      : current.positions[anchor]! - local.positions[anchor]!;
  final boxes = _boxes(request, region, local.positions, shift);
  final outside = _inflated(
    _boxes(request, _outside(graph, region), current.positions),
    request.spacing,
  );
  if (!_isFree(boxes, outside)) {
    if (anchor != null) {
      throw StateError('The region does not fit around $anchor');
    }
    final right = outside.fold(before.right, (x, r) => math.max(x, r.right));
    shift += _nearestFree(
      boxes,
      outside,
      fallback: Offset(right - before.left, 0),
    );
  }
  return LayoutResult(
    positions: {
      ...current.positions,
      for (final id in region) id: local.positions[id]! + shift,
    },
    sizes: request.sizes,
    groupBounds: {
      ...current.groupBounds,
      for (final MapEntry(key: id, value: bounds) in local.groupBounds.entries)
        id: bounds.shift(shift),
    },
    feedbackEdges: _feedbackEdges(request, region, local, current),
    diagnostics: local.diagnostics,
  );
}

Iterable<String> _outside(DiagramGraph graph, Set<String> region) =>
    graph.nodeIds.where((id) => !region.contains(id));

List<Rect> _boxes(
  LayoutRequest request,
  Iterable<String> ids,
  Map<String, Offset> positions, [
  Offset shift = Offset.zero,
]) => [for (final id in ids) (positions[id]! + shift) & request.sizes[id]!];

List<Rect> _inflated(List<Rect> rects, double by) => [
  for (final rect in rects) rect.inflate(by),
];

bool _isFree(List<Rect> boxes, List<Rect> obstacles) =>
    !boxes.any((box) => obstacles.any(box.overlaps));

/// The shortest way to move [boxes] away from [obstacles]: along either axis
/// until they touch one. At [fallback] they are always free.
Offset _nearestFree(
  List<Rect> boxes,
  List<Rect> obstacles, {
  required Offset fallback,
  bool Function(Offset delta)? isAllowed,
}) {
  final block = boxes.reduce((a, b) => a.expandToInclude(b));
  // The nearest ones suffice, however large the diagram is.
  List<double> nearest(Iterable<double> values) =>
      (values.toSet().toList()..sort((a, b) => a.abs().compareTo(b.abs())))
          .take(32)
          .toList();
  final xs = nearest([
    0,
    for (final r in obstacles) ...[r.left - block.right, r.right - block.left],
  ]);
  final ys = nearest([
    0,
    for (final r in obstacles) ...[r.top - block.bottom, r.bottom - block.top],
  ]);
  final candidates = [
    for (final x in xs)
      for (final y in ys) Offset(x, y),
  ]..sort((a, b) => a.distanceSquared.compareTo(b.distanceSquared));
  return candidates.firstWhere(
    (delta) =>
        delta.distanceSquared < fallback.distanceSquared &&
        (isAllowed?.call(delta) ?? true) &&
        _isFree([for (final box in boxes) box.shift(delta)], obstacles),
    orElse: () => fallback,
  );
}

/// Edges inside [region] were classified again, the others keep their class.
Set<String> _feedbackEdges(
  LayoutRequest request,
  Set<String> region,
  LayoutResult local,
  LayoutResult current,
) => {
  ...local.feedbackEdges,
  for (final edge in request.graph.edges)
    if (current.feedbackEdges.contains(edge.id) &&
        !(region.contains(edge.source) && region.contains(edge.target)))
      edge.id,
};
