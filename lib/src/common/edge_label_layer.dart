import 'edge_label_layout.dart';

import 'package:flutter/widgets.dart';
import 'package:dgramz/src/common/edge_models.dart';
import 'package:dgramz/src/common/measure_size.dart';

class EdgeLabelLayer<E> extends StatefulWidget {
  final List<EdgeInfo<E>> edges;
  final Widget? Function(EdgeInfo<E> edge) labelBuilder;
  final EdgeLabelConfig config;
  final Size graphSize;
  final List<Rect> nodeBounds;
  final Map<String, EdgeLabelPlacement>? placements;
  final Map<String, Size>? measuredSizes;
  final void Function(String, Size)? onMeasured;
  final Map<String, List<Offset>>? paths;
  final EdgeStyle Function(EdgeInfo<E> edge)? edgeStyleProvider;

  const EdgeLabelLayer({
    super.key,
    required this.edges,
    required this.labelBuilder,
    required this.config,
    required this.graphSize,
    this.nodeBounds = const [],
    this.placements,
    this.measuredSizes,
    this.onMeasured,
    this.paths,
    this.edgeStyleProvider,
  });

  @override
  State<EdgeLabelLayer<E>> createState() => _EdgeLabelLayerState<E>();
}

class _EdgeLabelLayerState<E> extends State<EdgeLabelLayer<E>> {
  final Map<String, Size> _sizes = {};

  @override
  Widget build(BuildContext context) {
    final solved =
        widget.placements ??
        EdgeLabelLayout.place(
          edges: widget.edges,
          sizes: widget.measuredSizes ?? _sizes,
          config: widget.config,
          graphSize: widget.graphSize,
          nodeBounds: widget.nodeBounds,
          paths: widget.paths,
          edgeStyleProvider: widget.edgeStyleProvider,
        );
    final List<_LabelPlacement> placements = [];

    for (final edge in widget.edges) {
      final EdgeStyle style = edge.baseStyle.merge(
        widget.edgeStyleProvider?.call(edge),
      );
      if (style.isHidden) continue;

      final Widget? label = widget.labelBuilder(edge);
      if (label == null) {
        if ((widget.measuredSizes ?? _sizes).containsKey(edge.id)) {
          WidgetsBinding.instance.addPostFrameCallback((_) {
            if (mounted) {
              _sizes.remove(edge.id);
              widget.onMeasured?.call(edge.id, Size.zero);
            }
          });
        }
        continue;
      }

      final double labelOpacity = (style.opacity ?? 1.0).clamp(0.0, 1.0);
      if (labelOpacity <= 0) continue;

      final placement = solved[edge.id];
      if (placement == null) continue;
      final position = placement.position, angle = placement.angle;

      Widget child = label;
      if (labelOpacity < 1.0) {
        child = Opacity(opacity: labelOpacity, child: child);
      }

      placements.add(
        _LabelPlacement(
          id: edge.id,
          position: position,
          angle: angle,
          child: child,
        ),
      );
    }

    if (placements.isEmpty) {
      return const SizedBox.shrink();
    }

    return IgnorePointer(
      child: Stack(
        clipBehavior: Clip.none,
        children: placements.map((placement) {
          Widget child = MeasureSize(
            onChange: (size) => _updateSize(placement.id, size),
            child: placement.child,
          );

          if (placement.angle != 0.0) {
            child = Transform.rotate(angle: placement.angle, child: child);
          }

          child = FractionalTranslation(
            translation: const Offset(-0.5, -0.5),
            child: child,
          );

          return Positioned(
            key: ValueKey('edge-label:${placement.id}'),
            left: placement.position.dx,
            top: placement.position.dy,
            child: child,
          );
        }).toList(),
      ),
    );
  }

  void _updateSize(String id, Size size) {
    if (!mounted) return;
    if ((widget.measuredSizes ?? _sizes)[id] == size) return;
    widget.onMeasured?.call(id, size);
    setState(() {
      _sizes[id] = size;
    });
  }
}

class _LabelPlacement {
  final String id;
  final Offset position;
  final double angle;
  final Widget child;

  const _LabelPlacement({
    required this.id,
    required this.position,
    required this.angle,
    required this.child,
  });
}
