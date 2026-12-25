import '../geometry/geometry.dart';
import '../model/graph.dart';
import 'layout.dart';

/// Space between the border of a group or lane and its contents.
const groupPadding = 32.0;

/// Extent of the strip that shows the name of a lane.
const laneHeader = 32.0;

/// The border of every group around its [nodes] and nested groups, or of every
/// lane. A group without visible contents has an empty border.
///
/// Lanes stay where a layout has [placed] them while their nodes are moved.
Map<String, Rect> boundsOfGroups(
  List<DiagramGroup> groups,
  Map<String, Rect> nodes, {
  required GraphOrientation orientation,
  Map<String, Rect> placed = const {},
}) {
  if (groups.isEmpty) return const {};
  final nested = <String?, List<DiagramGroup>>{};
  for (final group in groups) {
    nested.putIfAbsent(group.parentId, () => []).add(group);
  }
  final result = <String, Rect>{};
  Rect enclose(DiagramGroup group) {
    final contents = [
      for (final id in group.members)
        if (nodes[id] case final rect?) rect,
      for (final child in nested[group.id] ?? const <DiagramGroup>[])
        if (enclose(child) case final rect when !rect.isEmpty) rect,
    ];
    return result[group.id] = contents.isEmpty
        ? Rect.zero
        : _union(contents).inflate(groupPadding);
  }

  nested[null]?.forEach(enclose);
  if (nodes.isEmpty || !groups.first.isLane) return result;

  // Lanes lie side by side, and all of them are as long as the whole diagram.
  final all = _union(nodes.values).inflate(groupPadding);
  final before = orientation.isReversed ? 0.0 : laneHeader;
  final after = laneHeader - before;
  return result.map((id, contents) {
    final lane = placed[id] ?? contents;
    return MapEntry(
      id,
      lane.isEmpty
          ? Rect.zero
          : orientation.isVertical
          ? Rect.fromLTRB(
              lane.left,
              all.top - before,
              lane.right,
              all.bottom + after,
            )
          : Rect.fromLTRB(
              all.left - before,
              lane.top,
              all.right + after,
              lane.bottom,
            ),
    );
  });
}

/// The part of a [lane] that shows its name.
Rect laneHeaderOf(Rect lane, GraphOrientation orientation) =>
    switch (orientation) {
      GraphOrientation.topToBottom => Rect.fromLTRB(
        lane.left,
        lane.top,
        lane.right,
        lane.top + laneHeader,
      ),
      GraphOrientation.bottomToTop => Rect.fromLTRB(
        lane.left,
        lane.bottom - laneHeader,
        lane.right,
        lane.bottom,
      ),
      GraphOrientation.leftToRight => Rect.fromLTRB(
        lane.left,
        lane.top,
        lane.left + laneHeader,
        lane.bottom,
      ),
      GraphOrientation.rightToLeft => Rect.fromLTRB(
        lane.right - laneHeader,
        lane.top,
        lane.right,
        lane.bottom,
      ),
    };

/// The bounds of every group after its members moved from [before] to [after].
/// Each keeps the padding it had in [bounds], and lanes stay in place.
Map<String, Rect> moveGroupBounds(
  Map<String, Rect> bounds,
  LayoutRequest request, {
  required Map<String, Offset> before,
  required Map<String, Offset> after,
}) {
  final result = <String, Rect>{};
  for (final group in request.graph.groups) {
    final members = request.graph.groupMembers(group.id);
    final old = bounds[group.id];
    if (members.isEmpty || group.isLane) {
      if (old != null) result[group.id] = old;
      continue;
    }
    Rect around(Map<String, Offset> positions) =>
        _union(members.map((id) => positions[id]! & request.sizes[id]!));
    final moved = around(after), original = around(before);
    result[group.id] = old == null
        ? moved
        : Rect.fromLTRB(
            moved.left + old.left - original.left,
            moved.top + old.top - original.top,
            moved.right + old.right - original.right,
            moved.bottom + old.bottom - original.bottom,
          );
  }
  return result;
}

Rect _union(Iterable<Rect> rects) =>
    rects.reduce((a, b) => a.expandToInclude(b));
