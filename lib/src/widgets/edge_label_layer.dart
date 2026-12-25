import 'package:flutter/widgets.dart';
import '../edges/edge_models.dart';
import '../labels/edge_label_layout.dart';
import '../labels/edge_labels.dart';
import '../scene/edge_scene.dart';
import '../scene/scene_coordinates.dart';
import 'measure_size.dart';

/// Shows and measures the labels of a scene.
class EdgeLabelLayer<E> extends StatefulWidget {
  final EdgeLabels<E> labels;
  final EdgeStyler<E> styler;

  /// The scene and the part of it to show, asked for again on every [repaint].
  final EdgeScene<E> Function() scene;
  final Rect? Function() viewport;
  final SceneCoordinates Function() coordinates;

  /// The path an edge is drawn along now, while it changes its route.
  final List<Offset> Function(String edgeId, List<Offset> path) animate;
  final void Function(String key, Size size) onMeasured;
  final bool Function() isVisible;
  final Listenable repaint;

  const EdgeLabelLayer({
    super.key,
    required this.labels,
    required this.styler,
    required this.scene,
    required this.viewport,
    required this.coordinates,
    required this.animate,
    required this.onMeasured,
    required this.isVisible,
    required this.repaint,
  });

  @override
  State<EdgeLabelLayer<E>> createState() => _EdgeLabelLayerState<E>();
}

class _EdgeLabelLayerState<E> extends State<EdgeLabelLayer<E>> {
  /// Labels stay the same widgets until their edge or the application changes.
  final Map<String, (EdgeInfo<E>, Widget?)> _built = {};

  @override
  void didUpdateWidget(EdgeLabelLayer<E> oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (!identical(oldWidget.labels, widget.labels)) _built.clear();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _built.clear();
  }

  @override
  Widget build(BuildContext context) => IgnorePointer(
    child: ListenableBuilder(
      listenable: widget.repaint,
      // Nodes are laid out first, and labels depend on where they end up.
      builder: (_, _) => LayoutBuilder(
        builder: (_, _) => widget.isVisible()
            ? _buildLabels(widget.scene())
            : const SizedBox.shrink(),
      ),
    ),
  );

  Widget _buildLabels(EdgeScene<E> scene) {
    final edges = scene.labelsIn(widget.viewport());
    final coordinates = widget.coordinates();
    final paths = scene.strokes.terminalPoints;
    // A label that was never measured is mounted at its anchor first.
    final unplaced = {
      for (final edge in edges)
        if (!scene.labels.containsKey(edge.labelKey)) edge.labelKey,
    };
    final anchors = unplaced.isEmpty
        ? const <String, PlacedLabel>{}
        : LabelPlacer<E>(
            edges: edges,
            only: unplaced,
            sizes: const {},
            placement: widget.labels.placement,
            paths: paths,
          ).place();
    _built.removeWhere((key, _) => !scene.labelKeys.contains(key));
    return Stack(
      clipBehavior: Clip.none,
      children: [
        for (final edge in edges)
          if (scene.labels[edge.labelKey] ?? anchors[edge.labelKey]
              case final placed?)
            if (_label(edge) case final label?)
              _positioned(edge, label, placed, paths[edge.id], coordinates),
      ],
    );
  }

  Widget? _label(EdgeInfo<E> edge) {
    final cached = _built[edge.labelKey];
    if (cached case (final built, final label)
        when identical(built, edge) ||
            built.label == edge.label && built.sameGeometry(edge)) {
      return label;
    }
    var label = widget.labels.builder(context, edge);
    if (label == null) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) widget.onMeasured(edge.labelKey, Size.zero);
      });
    } else {
      final opacity = (widget.styler.of(edge).opacity ?? 1).clamp(0.0, 1.0);
      if (opacity < 1) label = Opacity(opacity: opacity, child: label);
    }
    _built[edge.labelKey] = (edge, label);
    return label;
  }

  Widget _positioned(
    EdgeInfo<E> edge,
    Widget label,
    PlacedLabel placed,
    List<Offset>? path,
    SceneCoordinates coordinates,
  ) {
    if (path != null) {
      final placement = edge.label?.placement ?? widget.labels.placement;
      placed = placed.following(
        path,
        widget.animate(edge.id, path),
        rotate: placement.rotation == LabelRotation.followEdge,
      );
    }
    final center = coordinates.toCanvas(placed.position);
    final angle = coordinates.direction == TextDirection.rtl
        ? -placed.angle
        : placed.angle;
    Widget child = MeasureSize(
      onChange: (size) => widget.onMeasured(edge.labelKey, size),
      child: label,
    );
    if (angle != 0) child = Transform.rotate(angle: angle, child: child);
    return Positioned(
      key: ValueKey('edge-label:${edge.labelKey}'),
      left: center.dx,
      top: center.dy,
      child: FractionalTranslation(
        translation: const Offset(-.5, -.5),
        child: child,
      ),
    );
  }
}
