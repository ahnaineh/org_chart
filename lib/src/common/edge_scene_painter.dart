import 'package:flutter/material.dart';
import '../common/edge_path_renderer.dart';
import 'edge_models.dart';
import 'edge_stroke_plan.dart';
import 'edge_motion.dart';
import 'edge_crossings.dart';
import 'edge_route_transition.dart';

/// The only edge stroke/decorations renderer, used by every diagram preset.
class EdgeScenePainter<E> extends CustomPainter {
  final List<EdgeInfo<E>> Function(Size) geometry;
  final EdgePathRenderer utils;
  final EdgeStrokePlan<E> Function(Size)? scene;
  final EdgeStyle Function(EdgeInfo<E>)? style;
  final void Function(Canvas, Size)? background;
  final EdgeMotion? Function(EdgeInfo<E>)? motion;
  final double Function()? seconds;
  final EdgeMotionRenderer? motionRenderer;
  final EdgeRouteTransitions? transitions;
  final Duration transitionDuration;
  final List<Offset> Function(String, List<Offset>)? animatedPath;
  final List<Rect> Function(Size)? nodeBounds;
  final VoidCallback? onPainted;
  final EdgeCrossings crossings;
  final EdgeCrossingResolver? crossingResolver;

  EdgeScenePainter({
    required this.geometry,
    required this.utils,
    this.style,
    this.scene,
    this.background,
    this.motion,
    this.seconds,
    this.motionRenderer,
    this.transitions,
    this.animatedPath,
    this.transitionDuration = Duration.zero,
    this.nodeBounds,
    this.onPainted,
    this.crossings = const EdgeCrossings(),
    this.crossingResolver,
    super.repaint,
  });

  @override
  void paint(Canvas canvas, Size size) {
    background?.call(canvas, size);
    final plan =
        scene?.call(size) ??
        EdgeStrokePlan<E>.build(
          geometry: geometry(size),
          linePaint: utils.linePaint,
          style: style,
        );
    final edges = plan.edges;
    final terminalPoints = plan.terminalPoints;
    final blockers = nodeBounds?.call(size) ?? const <Rect>[];
    final renderer = EdgePathRenderer(
      linePaint: utils.linePaint,
      cornerRadius: utils.cornerRadius,
      arrowStyle: utils.arrowStyle,
      lineEndingType: utils.lineEndingType,
      arrowHeadLength: utils.arrowHeadLength,
      arrowHeadAngle: utils.arrowHeadAngle,
      obstacles: blockers,
    );
    List<Offset> animate(String id, List<Offset> path) =>
        animatedPath?.call(id, path) ??
        transitions?.path(
          id,
          path,
          seconds?.call() ?? 0,
          transitionDuration,
          blockers,
        ) ??
        path;
    final animated = <String, List<Offset>>{
      for (final edge in edges)
        'terminal:${edge.id}': animate(
          'terminal:${edge.id}',
          terminalPoints[edge.id]!,
        ),
      for (final stroke in plan.sharedStrokes)
        'shared:${plan.sharedOwners[stroke.$1]?.$1}': animate(
          'shared:${plan.sharedOwners[stroke.$1]?.$1}',
          stroke.$1,
        ),
    };
    final decorated = (crossingResolver ?? EdgeCrossingResolver()).resolve(
      {
        for (final edge in edges)
          'terminal:${edge.id}': CrossingStroke(
            animated['terminal:${edge.id}']!,
            {edge.id},
          ),
        for (final stroke in plan.sharedStrokes)
          'shared:${plan.sharedOwners[stroke.$1]?.$1}': CrossingStroke(
            animated['shared:${plan.sharedOwners[stroke.$1]?.$1}']!,
            {
              for (final edge
                  in plan.sharedOwners[stroke.$1]?.$2 ?? <EdgeInfo<E>>[])
                edge.id,
            },
          ),
      },
      renderer,
      crossings,
    );
    for (final (originalPoints, paint) in plan.sharedStrokes) {
      final owner = plan.sharedOwners[originalPoints];
      final key = 'shared:${owner?.$1}';
      final points = animated[key]!;
      final sharedRenderer = CrossingPathRenderer(
        EdgePathRenderer(
          linePaint: paint,
          cornerRadius: utils.cornerRadius,
          arrowStyle: utils.arrowStyle,
          lineEndingType: LineEndingType.none,
          obstacles: blockers,
        ),
        decorated[key]!,
      );
      sharedRenderer.drawConnectionWithPoints(canvas, points, paint: paint);

      if (owner != null) {
        for (final edge in owner.$2) {
          final animation = motion?.call(edge);
          if (animation == null) continue;
          motionRenderer?.paint(
            canvas,
            'shared:${owner.$1}',
            points,
            sharedRenderer,
            animation,
            seconds?.call() ?? 0,
            opacity: edge.baseStyle.merge(style?.call(edge)).opacity ?? 1,
          );
          break; // A physical shared stroke is animated once, by its first active owner.
        }
      }
    }
    for (final edge in edges) {
      final appearance = edge.baseStyle.merge(style?.call(edge));
      final paint = appearance.applyTo(utils.linePaint);
      final points = animated['terminal:${edge.id}']!;
      final edgeRenderer = CrossingPathRenderer(
        EdgePathRenderer(
          linePaint: paint,
          cornerRadius: utils.cornerRadius,
          arrowStyle: utils.arrowStyle,
          lineEndingType: edge.drawArrow
              ? utils.lineEndingType
              : LineEndingType.none,
          obstacles: blockers,
        ),
        decorated['terminal:${edge.id}']!,
      );
      edgeRenderer.drawConnectionWithPoints(canvas, points, paint: paint);
      final animation = motion?.call(edge);
      if (animation != null) {
        motionRenderer?.paint(
          canvas,
          'terminal:${edge.id}',
          points,
          edgeRenderer,
          animation,
          seconds?.call() ?? 0,
          opacity: appearance.opacity ?? 1,
        );
      }
      if (edge.decoration != null) {
        canvas.saveLayer(
          null,
          Paint()
            ..color = Colors.white.withValues(
              alpha: (appearance.opacity ?? 1).clamp(0.0, 1.0),
            ),
        );
        edge.decoration!(canvas, edge.points, paint);
        canvas.restore();
      }
    }
    onPainted?.call();
  }

  @override
  bool shouldRepaint(covariant EdgeScenePainter<E> oldDelegate) => true;
}
