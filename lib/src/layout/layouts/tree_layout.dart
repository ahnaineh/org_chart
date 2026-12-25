import 'dart:math' as math;
import '../../geometry/geometry.dart';
import '../layout.dart';

/// Places every parent above the middle of its children. No subtree reaches
/// into the space of another.
class TreeLayout extends DiagramLayout {
  /// Children without children of their own are stacked in this many columns,
  /// which keeps wide charts compact.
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
    // Distance from the end of the first row to a node in a later row.
    final stacked = <String, double>{};
    final widths = <String, double>{};
    final childrenOffsets = <String, Map<String, double>>{};
    // Compute intrinsic subtree extents bottom-up, without recursive traversal.
    for (final id in order.reversed) {
      final children = graph.outgoing[id]!.map((e) => e.target).toList();
      final offsets = <String, double>{};
      double width = 0;
      if (children.isNotEmpty &&
          children.every((c) => graph.outgoing[c]!.isEmpty)) {
        width = _placeLeaves(r, children, offsets, stacked);
      } else {
        for (final child in children) {
          offsets[child] = width;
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
    final firstRowEnds = <String, double>{};
    for (final id in order) {
      final parent = graph.incoming[id]!.firstOrNull?.source;
      final level = parent == null ? 0 : levels[parent]! + 1;
      levels[id] = level;
      if (!stacked.containsKey(id)) {
        extents[level] = math.max(extents[level] ?? 0, r.main(id));
      }
    }
    final starts = <int, double>{};
    double main = 0;
    for (final level in extents.keys.toList()..sort()) {
      starts[level] = main;
      main += extents[level]! + r.levelSpacing;
    }
    final positions = <String, Offset>{};
    for (final id in order) {
      final origin = origins[id]!;
      final level = levels[id]!, below = stacked[id];
      final parent = graph.incoming[id]!.firstOrNull?.source;
      final double main;
      if (below == null) {
        final offset = r.levelAlignment.offset(extents[level]!, r.main(id));
        main = starts[level]! + offset;
        if (parent != null) {
          firstRowEnds[parent] = math.max(
            firstRowEnds[parent] ?? 0,
            main + r.main(id),
          );
        }
      } else {
        main = firstRowEnds[parent]! + below;
      }
      positions[id] = r.point(origin + (widths[id]! - r.cross(id)) / 2, main);
      for (final entry in childrenOffsets[id]!.entries) {
        origins[entry.key] = origin + entry.value;
      }
    }
    return LayoutResult(positions: positions, sizes: r.sizes);
  }

  /// Arranges [leaves] in rows and returns their total width. Later rows leave
  /// room for the line that leads down to them.
  double _placeLeaves(
    LayoutRequest r,
    List<String> leaves,
    Map<String, double> offsets,
    Map<String, double> stacked,
  ) {
    final columns = math.min(leafColumns, leaves.length);
    final hasRows = leaves.length > columns;
    final columnWidths = List.filled(columns, 0.0);
    for (final (i, id) in leaves.indexed) {
      final column = i % columns;
      columnWidths[column] = math.max(columnWidths[column], r.cross(id));
    }
    // One or two columns are reached from the side, by a line in their middle.
    final isPair = hasRows && columns == 2;
    if (isPair) columnWidths.fillRange(0, 2, columnWidths.reduce(math.max));
    final gap = isPair ? r.spacing * 2 : r.spacing;
    final rowGap = columns > 2 ? r.levelSpacing : r.spacing;
    final start = hasRows && columns == 1 ? r.spacing : 0.0;

    var top = rowGap;
    for (var row = 0; row * columns < leaves.length; row++) {
      final ids = leaves.skip(row * columns).take(columns).toList();
      final height = ids.map(r.main).reduce(math.max);
      var x = start;
      for (final (column, id) in ids.indexed) {
        final slack = columnWidths[column] - r.cross(id);
        offsets[id] = isPair && column == 0 ? x + slack : x;
        if (row > 0) {
          stacked[id] = top + r.levelAlignment.offset(height, r.main(id));
        }
        x += columnWidths[column] + gap;
      }
      if (row > 0) top += height + rowGap;
    }
    return start +
        columnWidths.fold(0.0, (sum, width) => sum + width) +
        gap * (columns - 1);
  }
}
