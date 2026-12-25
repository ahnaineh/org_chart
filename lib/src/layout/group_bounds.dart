import '../geometry/geometry.dart';
import 'layout.dart';

/// The bounds of every group after its members moved from [before] to [after].
/// Each keeps the padding it had in [bounds].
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
    if (members.isEmpty) {
      if (old != null) result[group.id] = old;
      continue;
    }
    Rect around(Map<String, Offset> positions) => members
        .map((id) => positions[id]! & request.sizes[id]!)
        .reduce((a, b) => a.expandToInclude(b));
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
