import 'package:flutter/rendering.dart';
import 'edge_crossings.dart';
import 'edge_models.dart';
import 'edge_motion.dart';
import 'edge_path_renderer.dart';
import 'edge_stroke_plan.dart';

/// Paints every stroke, line ending, decoration and edge animation of a scene,
/// in the document coordinates that [prepare] sets the canvas up for.
class EdgeScenePainter<E> extends CustomPainter {
  final EdgeStrokePlan<E> Function() plan;
  final void Function(Canvas)? prepare;
  final EdgeStyler<E> styler;
  final double cornerRadius;
  final EdgeCrossings crossings;
  final EdgeCrossingResolver crossingResolver;

  /// Rounded corners never cut through these rectangles.
  final List<Rect> Function()? nodeBounds;

  /// The path to draw for a stroke while its route is in transition.
  final List<Offset> Function(String id, List<Offset> path)? animate;
  final EdgeMotion? Function(EdgeInfo<E>)? motion;
  final EdgeMotionRenderer? motionRenderer;
  final double Function()? seconds;
  final VoidCallback? onPainted;

  EdgeScenePainter({
    required this.plan,
    this.prepare,
    EdgeStyler<E>? styler,
    this.cornerRadius = 0,
    this.crossings = const EdgeCrossings(),
    EdgeCrossingResolver? crossingResolver,
    this.nodeBounds,
    this.animate,
    this.motion,
    this.motionRenderer,
    this.seconds,
    this.onPainted,
    super.repaint,
  }) : styler = styler ?? EdgeStyler<E>(),
       crossingResolver = crossingResolver ?? EdgeCrossingResolver();

  @override
  void paint(Canvas canvas, Size size) {
    final plan = this.plan();
    canvas.save();
    prepare?.call(canvas);
    final obstacles = nodeBounds?.call() ?? const <Rect>[];
    String sharedId(List<Offset> path) =>
        'shared:${plan.sharedOwners[path]?.$1}';
    const noStart = EdgeStyle(start: EdgeEnding.none);
    // What branches off a shared stroke starts there, not at a node.
    final styles = {
      for (final edge in plan.edges)
        edge.id: plan.terminalPoints[edge.id]!.first == edge.points.first
            ? styler.of(edge)
            : styler.of(edge).merge(noStart),
    };
    final strokes = <String, CrossingStroke>{
      for (final edge in plan.edges)
        'terminal:${edge.id}': CrossingStroke(
          _path('terminal:${edge.id}', plan.terminalPoints[edge.id]!),
          {edge.id},
          startRoom:
              styles[edge.id]!.startEnding.length * styles[edge.id]!.symbolSize,
          endRoom:
              styles[edge.id]!.endEnding.length * styles[edge.id]!.symbolSize,
        ),
      for (final (path, _) in plan.sharedStrokes)
        sharedId(path): CrossingStroke(_path(sharedId(path), path), {
          for (final edge in plan.sharedOwners[path]?.$2 ?? <EdgeInfo<E>>[])
            edge.id,
        }),
    };
    final crossingPaths = crossingResolver.resolve(
      strokes,
      EdgePathRenderer(cornerRadius: cornerRadius, obstacles: obstacles),
      crossings,
    );
    EdgePathRenderer draw(String id, EdgeStyle style) {
      final renderer = CrossingPathRenderer(
        EdgePathRenderer(
          style: style,
          cornerRadius: cornerRadius,
          obstacles: obstacles,
        ),
        crossingPaths[id]!,
      );
      renderer.draw(canvas, strokes[id]!.points);
      return renderer;
    }

    for (final (path, style) in plan.sharedStrokes) {
      final id = sharedId(path);
      final owners = plan.sharedOwners[path]?.$2 ?? <EdgeInfo<E>>[];
      final renderer = draw(id, _sharedStyle(path, style, owners));
      // A shared stroke is animated once, by its first active owner.
      for (final edge in owners) {
        if (_drawMotion(canvas, id, strokes[id]!.points, renderer, edge)) break;
      }
    }
    for (final edge in plan.edges) {
      final id = 'terminal:${edge.id}', style = styles[edge.id]!;
      final renderer = draw(id, style);
      _drawMotion(canvas, id, strokes[id]!.points, renderer, edge);
      if (edge.decoration case final decoration?) {
        decoration(canvas, edge.points, style.toPaint());
      }
    }
    canvas.restore();
    onPainted?.call();
  }

  /// [style] with the symbol at the source of the edges that leave it together
  /// along [path].
  EdgeStyle _sharedStyle(
    List<Offset> path,
    EdgeStyle style,
    List<EdgeInfo<E>> owners,
  ) {
    EdgeEnding at(Offset end) => owners.any((edge) => edge.points.first == end)
        ? style.startEnding
        : EdgeEnding.none;
    return style.merge(EdgeStyle(start: at(path.first), end: at(path.last)));
  }

  List<Offset> _path(String id, List<Offset> path) =>
      animate?.call(id, path) ?? path;

  bool _drawMotion(
    Canvas canvas,
    String id,
    List<Offset> points,
    EdgePathRenderer renderer,
    EdgeInfo<E> edge,
  ) {
    final animation = motion?.call(edge);
    if (animation == null) return false;
    motionRenderer?.paint(
      canvas,
      id,
      points,
      renderer,
      animation,
      seconds?.call() ?? 0,
      opacity: styler.of(edge).opacity ?? 1,
    );
    return true;
  }

  @override
  bool shouldRepaint(covariant EdgeScenePainter<E> oldDelegate) => true;
}
