import '../geometry/geometry.dart';
import '../layout.dart';

/// Reverses placement along either axis without reversing semantic graph edges,
/// labels or widgets. Wrap a layout to read from a sink toward its predecessors.
class ReflectedLayout extends DiagramLayout {
  final DiagramLayout base;
  final bool mainAxis, crossAxis;
  const ReflectedLayout({
    required this.base,
    this.mainAxis = true,
    this.crossAxis = false,
  });
  @override
  bool get delegatesDirection => true;

  @override
  LayoutResult computeLayout(LayoutRequest request) {
    final result = base.layout(request);
    final vertical = request.orientation.isVertical;
    Rect reflect(Rect rect) {
      final x = vertical ? crossAxis : mainAxis,
          y = vertical ? mainAxis : crossAxis;
      return Rect.fromLTWH(
        x ? result.bounds.left + result.bounds.right - rect.right : rect.left,
        y ? result.bounds.top + result.bounds.bottom - rect.bottom : rect.top,
        rect.width,
        rect.height,
      );
    }

    return LayoutResult(
      positions: {
        for (final e in result.positions.entries)
          e.key: reflect(e.value & request.sizes[e.key]!).topLeft,
      },
      sizes: request.sizes,
      groupBounds: {
        for (final e in result.groupBounds.entries) e.key: reflect(e.value),
      },
      feedbackEdges: result.feedbackEdges,
      diagnostics: result.diagnostics,
      geometry: result.geometry?.transform(
        (p) => reflect(p & Size.zero).topLeft,
      ),
    );
  }
}
