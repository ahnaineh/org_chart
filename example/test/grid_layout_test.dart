import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/diagram_layout.dart';
import 'package:dgramz_example/layout_extensions/grid_layout.dart';

void main() {
  for (final orientation in GraphOrientation.values) {
    for (final alignment in LevelAlignment.values) {
      test('grid honors variable sizes, $orientation and $alignment', () {
        final vertical = orientation.isVertical;
        final sizes = {
          'a': vertical ? const Size(40, 30) : const Size(30, 40),
          'b': vertical ? const Size(60, 50) : const Size(50, 60),
          'c': vertical ? const Size(80, 20) : const Size(20, 80),
        };
        final result = const GridLayout(columns: 2).layout(
          LayoutRequest(
            graph: DiagramGraph(nodes: sizes.keys, edges: const []),
            sizes: sizes,
            orientation: orientation,
            levelAlignment: alignment,
            spacing: 10,
            runSpacing: 20,
          ),
        );
        final rects = {
          for (final id in sizes.keys) id: result.positions[id]! & sizes[id]!,
        };
        double mainStart(Rect r) => vertical ? r.top : r.left;
        double mainEnd(Rect r) => vertical ? r.bottom : r.right;
        double crossStart(Rect r) => vertical ? r.left : r.top;
        double crossEnd(Rect r) => vertical ? r.right : r.bottom;
        final a = rects['a']!, b = rects['b']!, c = rects['c']!;
        final relative = orientation.isReversed
            ? mainEnd(b) - mainEnd(a)
            : mainStart(a) - mainStart(b);
        expect(relative, alignment.fraction * 20);
        expect(crossStart(b) - crossEnd(c), 10);
        expect(
          orientation.isReversed
              ? mainStart(b) - mainEnd(c)
              : mainStart(c) - mainEnd(b),
          20,
        );
        expect(a.overlaps(b) || b.overlaps(c) || a.overlaps(c), isFalse);
      });
    }
  }
  test('grid handles empty graphs and rejects invalid column counts', () {
    final request = LayoutRequest(
      graph: DiagramGraph(nodes: const [], edges: const []),
      sizes: const {},
    );
    expect(const GridLayout().layout(request).positions, isEmpty);
    expect(
      () => const GridLayout(columns: 0).layout(request),
      throwsArgumentError,
    );
  });
}
