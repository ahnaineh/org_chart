import 'dart:math' as math;
import '../../geometry/geometry.dart';
import '../layout.dart';

/// Forest layout with optional compact grids for siblings that are all leaves.
/// Reserves each complete subtree, including wide parents, on the cross axis.
class TreeLayout extends DiagramLayout {
  final int leafColumns;
  const TreeLayout({this.leafColumns = 2});
  @override
  LayoutResult computeLayout(LayoutRequest r) {
    if (leafColumns < 1) {
      throw ArgumentError.value(leafColumns, 'leafColumns', 'Must be positive');
    }
    final graph = r.graph;
    if (graph.incoming.values.any((edges) => edges.length > 1)) {
      throw ArgumentError('TreeLayout requires at most one parent per node.');
    }
    final order = graph.topologicalOrder();
    final childRows = <String, int>{};
    final widths = <String, double>{};
    final childrenOffsets = <String, Map<String, double>>{};
    // Compute intrinsic subtree extents bottom-up, without recursive traversal.
    for (final id in order.reversed) {
      final children = graph.outgoing[id]!.map((e) => e.target).toList();
      final offsets = <String, double>{};
      double width = 0;
      if (children.isNotEmpty &&
          children.every((c) => graph.outgoing[c]!.isEmpty)) {
        final columns = math.min(leafColumns, children.length);
        final rows = (children.length / columns).ceil();
        final colWidths = List<double>.filled(columns, 0);
        for (var i = 0; i < children.length; i++) {
          colWidths[i % columns] = math.max(
            colWidths[i % columns],
            r.cross(children[i]),
          );
        }
        for (var row = 0; row < rows; row++) {
          double x = 0;
          for (var col = 0; col < columns; col++) {
            final i = row * columns + col;
            if (i < children.length) {
              offsets[children[i]] = x;
              childRows[children[i]] = row + 1;
            }
            x += colWidths[col] + r.spacing;
          }
          width = x - r.spacing;
        }
      } else {
        for (final child in children) {
          offsets[child] = width;
          childRows[child] = 1;
          width += widths[child]! + r.spacing;
        }
        if (children.isNotEmpty) width -= r.spacing;
      }
      final extent = math.max(r.cross(id), width);
      final shift = (extent - width) / 2;
      childrenOffsets[id] = offsets.map((key, p) => MapEntry(key, p + shift));
      widths[id] = extent;
    }
    final origins = <String, double>{};
    double cursor = 0;
    for (final id in order.where((id) => graph.incoming[id]!.isEmpty)) {
      origins[id] = cursor;
      cursor += widths[id]! + r.spacing;
    }
    final levels = <String, int>{};
    final extents = <int, double>{};
    for (final id in order) {
      final parent = graph.incoming[id]!.firstOrNull?.source;
      final level = parent == null ? 0 : levels[parent]! + childRows[id]!;
      levels[id] = level;
      extents[level] = math.max(extents[level] ?? 0, r.main(id));
    }
    final starts = <int, double>{};
    double main = 0;
    for (final level in extents.keys.toList()..sort()) {
      starts[level] = main;
      main += extents[level]! + r.runSpacing;
    }
    final positions = <String, Offset>{};
    for (final id in order) {
      final origin = origins[id]!;
      positions[id] = r.point(
        origin + (widths[id]! - r.cross(id)) / 2,
        starts[levels[id]]! +
            r.levelAlignment.offset(extents[levels[id]]!, r.main(id)),
      );
      for (final entry in childrenOffsets[id]!.entries) {
        origins[entry.key] = origin + entry.value;
      }
    }
    return LayoutResult(positions: positions, sizes: r.sizes);
  }
}
