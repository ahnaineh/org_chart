import 'package:dgramz/diagram_layout.dart';

/// A minimal third-party-style algorithm, shared unchanged by host and worker.
class GridLayout extends DiagramLayout {
  final int columns;
  const GridLayout({this.columns = 3});
  @override
  LayoutResult computeLayout(LayoutRequest request) {
    if (columns < 1) throw ArgumentError.value(columns, 'columns');
    final ids = request.graph.nodeIds;
    if (ids.isEmpty) {
      return LayoutResult(positions: const {}, sizes: request.sizes);
    }
    final columnCount = columns < ids.length ? columns : ids.length;
    final widths = List<double>.filled(columnCount, 0);
    final heights = List<double>.filled((ids.length / columnCount).ceil(), 0);
    for (var i = 0; i < ids.length; i++) {
      final column = i % columnCount, row = i ~/ columnCount;
      final cross = request.cross(ids[i]), main = request.main(ids[i]);
      if (cross > widths[column]) widths[column] = cross;
      if (main > heights[row]) heights[row] = main;
    }
    List<double> starts(List<double> extents, double gap) {
      var position = 0.0;
      final result = <double>[];
      for (final extent in extents) {
        result.add(position);
        position += extent + gap;
      }
      return result;
    }

    final crossStarts = starts(widths, request.spacing);
    final mainStarts = starts(heights, request.runSpacing);
    return LayoutResult(
      positions: {
        for (var i = 0; i < ids.length; i++)
          ids[i]: request.point(
            crossStarts[i % columnCount],
            mainStarts[i ~/ columnCount] +
                request.levelAlignment.offset(
                  heights[i ~/ columnCount],
                  request.main(ids[i]),
                ),
          ),
      },
      sizes: request.sizes,
    );
  }
}

void registerGridLayout(LayoutRegistry registry) {
  registry.register(
    LayoutCodec<GridLayout>(
      id: 'example.grid',
      encode: (layout) => {'columns': layout.columns},
      decode: (config) => GridLayout(columns: config['columns'] as int),
    ),
  );
}
