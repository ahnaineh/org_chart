import 'dart:math' as math;
import '../../geometry/geometry.dart';
import '../../model/graph.dart';
import '../layout.dart';
import 'layered_layout.dart';

/// Keeps each connected spouse group together. Each person receives exactly one
/// position, including people in multiple unions; ancestry still defines layers.
class GenogramLayout extends DiagramLayout {
  final List<(String, String)> unions;
  final double spouseSpacing;
  const GenogramLayout({required this.unions, this.spouseSpacing = 20});
  @override
  LayoutResult computeLayout(LayoutRequest r) {
    if (!spouseSpacing.isFinite || spouseSpacing < 0) {
      throw ArgumentError.value(spouseSpacing, 'spouseSpacing');
    }
    final parents = {for (final id in r.graph.nodeIds) id: id};
    String find(String id) {
      var root = id;
      while (parents[root] != root) {
        root = parents[root]!;
      }
      return root;
    }

    for (final (a, b) in unions) {
      if (parents.containsKey(a) && parents.containsKey(b)) {
        parents[find(b)] = find(a);
      }
    }
    final members = <String, List<String>>{};
    for (final id in r.graph.nodeIds) {
      members.putIfAbsent(find(id), () => []).add(id);
    }
    final sizes = <String, Size>{};
    for (final entry in members.entries) {
      final cross =
          entry.value.fold<double>(0, (s, id) => s + r.cross(id)) +
          spouseSpacing * (entry.value.length - 1);
      final main = entry.value.fold<double>(
        0,
        (s, id) => math.max(s, r.main(id)),
      );
      sizes[entry.key] = r.orientation.isVertical
          ? Size(cross, main)
          : Size(main, cross);
    }
    final edges = <DiagramEdge>[];
    final seen = <(String, String)>{};
    for (final edge in r.graph.edges) {
      final a = find(edge.source), b = find(edge.target);
      if (a != b && seen.add((a, b))) {
        edges.add(DiagramEdge(id: edge.id, source: a, target: b));
      }
    }
    final result = const LayeredLayout().layout(
      LayoutRequest(
        graph: DiagramGraph(nodes: members.keys, edges: edges),
        sizes: sizes,
        orientation: r.orientation,
        levelAlignment: r.levelAlignment,
        spacing: r.spacing,
        runSpacing: r.runSpacing,
      ),
    );
    final positions = <String, Offset>{};
    for (final entry in members.entries) {
      double cursor = 0;
      for (final id in entry.value) {
        final groupSize = sizes[entry.key]!;
        final extent = r.orientation.isVertical
            ? groupSize.height
            : groupSize.width;
        positions[id] =
            result.positions[entry.key]! +
            r.point(cursor, r.levelAlignment.offset(extent, r.main(id)));
        cursor += r.cross(id) + spouseSpacing;
      }
    }
    return LayoutResult(
      positions: positions,
      sizes: r.sizes,
      diagnostics: result.feedbackEdges.isEmpty
          ? const []
          : const ['Spouse groups introduce feedback ancestry between groups.'],
    );
  }
}
