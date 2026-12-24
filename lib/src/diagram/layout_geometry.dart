import 'geometry/geometry.dart';

/// Geometry solved jointly with node placement, in document coordinates.
///
/// Routes use relationship IDs; labels use the same IDs as measured surface
/// labels. This contract represents independent links. Shared buses and family
/// junctions require a richer topology and are deliberately not flattened here.
class LayoutGeometry {
  final Map<String, List<Offset>> routes;
  final Map<String, Rect> labels;
  final Map<String, Size> labelSizes;

  LayoutGeometry({
    required Map<String, List<Offset>> routes,
    Map<String, Rect> labels = const {},
    Map<String, Size> labelSizes = const {},
  }) : routes = Map.unmodifiable({
         for (final e in routes.entries)
           e.key: List<Offset>.unmodifiable(e.value),
       }),
       labels = Map.unmodifiable(labels),
       labelSizes = Map.unmodifiable(labelSizes) {
    for (final points in this.routes.values) {
      if (points.length < 2 ||
          points.any((p) => !p.dx.isFinite || !p.dy.isFinite)) {
        throw ArgumentError('Integrated routes require finite polylines.');
      }
    }
    if (this.labels.length != this.labelSizes.length ||
        !this.labels.keys.every(this.labelSizes.containsKey)) {
      throw ArgumentError('Every integrated label requires its measured size.');
    }
    for (final e in this.labels.entries) {
      final r = e.value, s = this.labelSizes[e.key]!;
      if (![
            r.left,
            r.top,
            r.right,
            r.bottom,
            s.width,
            s.height,
          ].every((v) => v.isFinite) ||
          s.width < 0 ||
          s.height < 0 ||
          (r.width - s.width).abs() > 1e-6 ||
          (r.height - s.height).abs() > 1e-6) {
        throw ArgumentError(
          'Integrated labels must preserve measured dimensions.',
        );
      }
    }
  }

  LayoutGeometry transform(Offset Function(Offset) point) => LayoutGeometry(
    routes: {
      for (final e in routes.entries) e.key: e.value.map(point).toList(),
    },
    labels: {
      for (final e in labels.entries)
        e.key: Rect.fromPoints(
          point(e.value.topLeft),
          point(e.value.bottomRight),
        ),
    },
    labelSizes: labelSizes,
  );
}
