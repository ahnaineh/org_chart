import 'dart:ui';
import '../model/graph.dart';

/// Space between a group's border and its contents.
const groupPadding = 32.0;

/// The border of every group around its [nodes] and nested groups. A group
/// without visible contents has an empty border.
Map<String, Rect> groupBounds(
  List<DiagramGroup> groups,
  Map<String, Rect> nodes,
) {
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
        : contents.reduce((a, b) => a.expandToInclude(b)).inflate(groupPadding);
  }

  nested[null]?.forEach(enclose);
  return result;
}
