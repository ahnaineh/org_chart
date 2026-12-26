import 'dart:math' as math;
import 'package:custom_interactive_viewer/custom_interactive_viewer.dart';
import 'package:flutter/material.dart';
import '../controller/graph_controller.dart';
import '../model/node.dart';

/// An overview of a whole diagram that outlines the part on screen. Tapping or
/// dragging in it moves the camera there.
///
/// It takes the size it is given, or else 200 by 140. A usual place is the
/// corner of a [Stack], on top of the diagram.
class DiagramMinimap<E> extends StatelessWidget {
  final GraphController<E> controller;

  /// The controller in the `DiagramCamera` of the diagram.
  final ViewerController camera;

  /// Colors nodes that are not selected, instead of a color of the theme.
  final Color? Function(Node<E> node)? colorOf;

  const DiagramMinimap({
    super.key,
    required this.controller,
    required this.camera,
    this.colorOf,
  });

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final isMirrored = Directionality.of(context) == TextDirection.rtl;
    _Overview overview(Size size) =>
        _Overview(controller.contentBounds, size, isMirrored: isMirrored);
    void show(Offset point, Duration duration) => camera.centerOn(
      overview(context.size!).toScene(point),
      duration: duration,
    );
    return ExcludeSemantics(
      child: LayoutBuilder(
        builder: (context, constraints) => GestureDetector(
          dragStartBehavior: .down,
          onTapUp: (tap) =>
              show(tap.localPosition, ViewerController.defaultDuration),
          onPanUpdate: (drag) => show(drag.localPosition, Duration.zero),
          child: Container(
            width: constraints.constrainWidth(200),
            height: constraints.constrainHeight(140),
            clipBehavior: Clip.antiAlias,
            decoration: BoxDecoration(
              color: colors.surface,
              borderRadius: BorderRadius.circular(12),
            ),
            foregroundDecoration: BoxDecoration(
              border: Border.all(color: colors.outlineVariant),
              borderRadius: BorderRadius.circular(12),
            ),
            // Panning only repaints the outline of the screen.
            child: RepaintBoundary(
              child: CustomPaint(
                painter: _NodesPainter(this, colors, overview),
                child: RepaintBoundary(
                  child: CustomPaint(
                    painter: _ScreenPainter(this, colors, overview),
                    size: Size.infinite,
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// Fits the diagram into the minimap.
class _Overview {
  final bool isMirrored;
  late final Rect _scene;
  late final double _scale;
  late final Offset _origin;

  _Overview(Rect document, Size size, {required this.isMirrored}) {
    _scene = _mirrored(document);
    _scale = math.min(
      (size.width - 20) / math.max(1, _scene.width),
      (size.height - 20) / math.max(1, _scene.height),
    );
    _origin = size.center(Offset.zero) - _scene.center * _scale;
  }

  Rect _mirrored(Rect rect) => isMirrored
      ? Rect.fromLTRB(-rect.right, rect.top, -rect.left, rect.bottom)
      : rect;

  Offset toScene(Offset point) => (point - _origin) / _scale;
  Offset fromScene(Offset point) => point * _scale + _origin;

  /// Where part of the document is drawn, large enough to be seen.
  Rect fromDocument(Rect rect) {
    final scene = _mirrored(rect);
    return Rect.fromCenter(
      center: fromScene(scene.center),
      width: math.max(1, scene.width * _scale),
      height: math.max(1, scene.height * _scale),
    );
  }
}

class _NodesPainter<E> extends CustomPainter {
  final DiagramMinimap<E> map;
  final ColorScheme colors;
  final _Overview Function(Size size) overview;
  _NodesPainter(this.map, this.colors, this.overview)
    : super(repaint: map.controller);

  @override
  void paint(Canvas canvas, Size size) {
    final overview = this.overview(size), paint = Paint();
    paint.color = colors.primary.withValues(alpha: .1);
    for (final group in map.controller.groupBounds.values) {
      if (!group.isEmpty) canvas.drawRect(overview.fromDocument(group), paint);
    }
    final selection = map.controller.selection;
    for (final node in map.controller.visibleNodes) {
      paint.color = selection.contains(node.id)
          ? colors.primary
          : map.colorOf?.call(node) ?? colors.outline.withValues(alpha: .6);
      final rect = overview.fromDocument(node.bounds);
      canvas.drawRRect(
        RRect.fromRectAndRadius(
          rect,
          Radius.circular(math.min(2, rect.shortestSide / 4)),
        ),
        paint,
      );
    }
  }

  @override
  bool shouldRepaint(_NodesPainter<E> old) => true;
}

class _ScreenPainter<E> extends CustomPainter {
  final DiagramMinimap<E> map;
  final ColorScheme colors;
  final _Overview Function(Size size) overview;
  _ScreenPainter(this.map, this.colors, this.overview)
    : super(repaint: Listenable.merge([map.controller, map.camera]));

  @override
  void paint(Canvas canvas, Size size) {
    final viewport = map.camera.viewport;
    if (viewport == null) return;
    final overview = this.overview(size);
    final screen = Path()
      ..addPolygon([
        for (final corner in [
          Offset.zero,
          viewport.topRight(Offset.zero),
          viewport.bottomRight(Offset.zero),
          viewport.bottomLeft(Offset.zero),
        ])
          overview.fromScene(map.camera.toScene(corner)),
      ], true);
    canvas
      ..drawPath(
        Path.combine(
          PathOperation.difference,
          Path()..addRect(Offset.zero & size),
          screen,
        ),
        Paint()..color = colors.onSurface.withValues(alpha: .07),
      )
      ..drawPath(
        screen,
        Paint()
          ..color = colors.primary
          ..style = PaintingStyle.stroke
          ..strokeWidth = 1.5,
      );
  }

  @override
  bool shouldRepaint(_ScreenPainter<E> old) => true;
}
