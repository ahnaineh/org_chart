import 'dart:math' as math;
import 'dart:ui';
import '../edges/edge_crossings.dart';
import '../edges/edge_models.dart';
import '../edges/edge_motion.dart';
import '../edges/edge_path_renderer.dart';
import '../edges/edge_stroke_plan.dart';
import '../geometry/scene_index.dart';
import '../labels/edge_label_layout.dart';

/// Routed edges and placed labels, in document coordinates.
class EdgeScene<E> {
  /// Identifies the styles that [strokes] were made with.
  final Object look;
  final List<EdgeInfo<E>> edges;
  final EdgeStrokePlan<E> strokes;

  /// One entry for every label an edge may have.
  final List<EdgeInfo<E>> labelEdges;
  final Map<String, PlacedLabel> labels;

  EdgeScene({
    required this.look,
    required this.edges,
    required this.strokes,
    required this.labelEdges,
    required this.labels,
  });

  late final Set<String> labelKeys = {for (final e in labelEdges) e.labelKey};

  late final SceneIndex<String> _labelIndex = SceneIndex({
    for (final MapEntry(:key, :value) in labels.entries)
      key: value.bounds.inflate(4),
  });

  /// The area that edges and labels are drawn in, or null for an empty scene.
  /// Particles of an animation from [motionOf] can reach beyond their edge.
  Rect? extent({
    required EdgeStyler<E> styler,
    required EdgeCrossings crossings,
    EdgeMotion? Function(EdgeInfo<E>)? motionOf,
  }) {
    Rect? extent;
    void include(Rect rect) => extent = extent?.expandToInclude(rect) ?? rect;
    final bridge = crossings.style == EdgeCrossingStyle.bridge
        ? crossings.radius
        : 0.0;
    for (final edge in strokes.edges) {
      final style = styler.of(edge), motion = motionOf?.call(edge);
      final reach = [
        bridge,
        if (style.ending != EdgeEnding.none) defaultArrowHeadLength,
        if (motion != null) ...[motion.particleRadius, motion.width / 2],
      ].reduce(math.max);
      include(
        SceneIndex.pathBounds(
          strokes.terminalPoints[edge.id] ?? edge.points,
          padding: reach + style.strokeWidth / 2,
        ),
      );
    }
    for (final (points, style) in strokes.sharedStrokes) {
      include(
        SceneIndex.pathBounds(points, padding: bridge + style.strokeWidth / 2),
      );
    }
    for (final label in labels.values) {
      include(label.bounds);
    }
    return extent;
  }

  /// The labels to show in [viewport]. Labels that are not placed yet appear
  /// with their edge, so that they can be measured.
  List<EdgeInfo<E>> labelsIn(Rect? viewport) {
    if (viewport == null) return labelEdges;
    final visible = _labelIndex.query(viewport).toSet();
    final edges = {for (final e in strokes.inViewport(viewport).edges) e.id};
    return [
      for (final edge in labelEdges)
        if (visible.contains(edge.labelKey) ||
            !labels.containsKey(edge.labelKey) && edges.contains(edge.id))
          edge,
    ];
  }
}
