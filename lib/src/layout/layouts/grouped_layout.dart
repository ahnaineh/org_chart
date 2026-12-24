import '../../geometry/geometry.dart';
import '../../model/graph.dart';
import '../layout.dart';
import 'layered_layout.dart';

/// Bottom-up compound layout. Each group's direct nodes and child groups form
/// blocks; edges crossing those blocks drive their layout. All original edge
/// identities and feedback classifications survive projection.
class GroupedLayout extends DiagramLayout {
  final DiagramLayout inner, outer;
  final double padding;
  const GroupedLayout({
    this.inner = const LayeredLayout(),
    this.outer = const LayeredLayout(),
    this.padding = 32,
  });
  @override
  LayoutResult computeLayout(LayoutRequest r) {
    if (!padding.isFinite || padding < 0) {
      throw ArgumentError.value(padding, 'padding');
    }
    final groups = {for (final g in r.graph.groups) g.id: g};
    final owner = {
      for (final g in groups.values)
        for (final id in g.members) id: g.id,
    };
    int depth(DiagramGroup g) {
      var d = 0;
      while (g.parentId != null) {
        d++;
        g = groups[g.parentId]!;
      }
      return d;
    }

    final ordered = groups.values.toList()
      ..sort((a, b) {
        final d = depth(b).compareTo(depth(a));
        return d == 0 ? a.id.compareTo(b.id) : d;
      });
    final results = <String, LayoutResult>{};
    LayoutResult place(String? parent) {
      final blocks = <String, Set<String>>{};
      for (final id in r.graph.nodeIds.where((id) => owner[id] == parent)) {
        blocks[id] = {id};
      }
      for (final group in groups.values.where((g) => g.parentId == parent)) {
        blocks[group.id] = r.graph.groupMembers(group.id);
      }
      final blockOwner = {
        for (final b in blocks.entries)
          for (final id in b.value) id: b.key,
      };
      final sizes = {
        for (final id in blocks.keys)
          id: results.containsKey(id) ? results[id]!.bounds.size : r.sizes[id]!,
      };
      final graph = DiagramGraph(
        nodes: blocks.keys,
        edges: r.graph.edges
            .where(
              (e) =>
                  blockOwner.containsKey(e.source) &&
                  blockOwner.containsKey(e.target) &&
                  blockOwner[e.source] != blockOwner[e.target],
            )
            .map(
              (e) => DiagramEdge(
                id: e.id,
                source: blockOwner[e.source]!,
                target: blockOwner[e.target]!,
              ),
            ),
      );
      final layout = (parent == null ? outer : inner).layout(
        LayoutRequest(
          graph: graph,
          sizes: sizes,
          orientation: r.orientation,
          levelAlignment: r.levelAlignment,
          spacing: r.spacing,
          runSpacing: r.runSpacing,
        ),
      );
      final inset = parent == null ? Offset.zero : Offset(padding, padding);
      final positions = <String, Offset>{}, bounds = <String, Rect>{};
      final feedback = {...layout.feedbackEdges};
      final diagnostics = [...layout.diagnostics];
      for (final block in blocks.keys) {
        final origin = layout.positions[block]! - layout.bounds.topLeft + inset;
        if (results[block] case final LayoutResult result) {
          for (final e in result.positions.entries) {
            positions[e.key] = origin + e.value - result.bounds.topLeft;
          }
          for (final e in result.groupBounds.entries) {
            bounds[e.key] = e.value.shift(origin - result.bounds.topLeft);
          }
          feedback.addAll(result.feedbackEdges);
          diagnostics.addAll(result.diagnostics);
        } else {
          positions[block] = origin;
        }
      }
      if (parent != null) {
        bounds[parent] = Rect.fromLTWH(
          0,
          0,
          layout.bounds.width + 2 * padding,
          layout.bounds.height + 2 * padding,
        );
      }
      // Include the group's padding in the bounds used by its parent.
      return LayoutResult(
        positions: positions,
        sizes: r.sizes,
        feedbackEdges: feedback,
        groupBounds: bounds,
        diagnostics: diagnostics,
      );
    }

    for (final group in ordered) {
      results[group.id] = place(group.id);
    }
    return place(null);
  }
}
