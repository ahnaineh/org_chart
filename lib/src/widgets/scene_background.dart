import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../edges/edge_models.dart';
import '../edges/edge_path_renderer.dart';
import '../layout/group_bounds.dart';
import '../layout/layout.dart';
import '../model/graph.dart';
import '../scene/scene_coordinates.dart';

/// Paints what lies behind the edges: groups, highlighted edges, and the
/// connection being drawn by a tool.
class SceneBackgroundPainter extends CustomPainter {
  final SceneCoordinates Function() coordinates;
  final List<DiagramGroup> groups;
  final Map<String, Rect> Function() groupBounds;
  final GraphOrientation orientation;
  final Iterable<EdgeInfo<Object?>> Function() highlightedEdges;
  final List<List<Offset>> Function() previews;
  final EdgeStyle previewStyle;
  final Color color;
  final TextStyle labelStyle;

  const SceneBackgroundPainter({
    required this.coordinates,
    required this.groups,
    required this.groupBounds,
    required this.orientation,
    required this.highlightedEdges,
    required this.previews,
    required this.previewStyle,
    required this.color,
    required this.labelStyle,
    super.repaint,
  });

  @override
  void paint(Canvas canvas, Size size) {
    final coordinates = this.coordinates();
    if (groups.isNotEmpty) _paintGroups(canvas, coordinates);
    canvas.save();
    coordinates.applyTo(canvas);
    final highlight = Paint()
      ..color = color.withValues(alpha: .45)
      ..strokeWidth = 7
      ..style = PaintingStyle.stroke;
    for (final edge in highlightedEdges()) {
      final path = Path()..addPolygon(edge.points, false);
      for (final shared in edge.sharedPaths) {
        path.addPolygon(shared.points, false);
      }
      canvas.drawPath(path, highlight);
    }
    for (final points in previews()) {
      EdgePathRenderer(style: previewStyle).draw(canvas, points);
    }
    canvas.restore();
  }

  void _paintGroups(Canvas canvas, SceneCoordinates coordinates) {
    final bounds = groupBounds();
    final fill = Paint()..color = color.withValues(alpha: .05);
    final border = Paint()
      ..color = color.withValues(alpha: .3)
      ..style = PaintingStyle.stroke;
    for (final group in groups) {
      final document = bounds[group.id];
      if (document == null || document.isEmpty) continue;
      final rect = coordinates.rectToCanvas(document);
      if (group.isLane) {
        final header = coordinates.rectToCanvas(
          laneHeaderOf(document, orientation),
        );
        canvas
          ..drawRect(header, fill)
          ..drawRect(header, border)
          ..drawRect(rect, border);
        _paintLaneName(canvas, group.label, header, coordinates.direction);
      } else {
        final box = RRect.fromRectAndRadius(rect, const Radius.circular(16));
        canvas
          ..drawRRect(box, fill)
          ..drawRRect(box, border);
        _paintText(
          canvas,
          group.label,
          rect.topLeft + const Offset(12, 8),
          rect.width - 24,
          coordinates.direction,
        );
      }
    }
  }

  /// In the middle of [header], and along it.
  void _paintLaneName(
    Canvas canvas,
    String name,
    Rect header,
    TextDirection direction,
  ) {
    canvas
      ..save()
      ..translate(header.center.dx, header.center.dy);
    if (!orientation.isVertical) canvas.rotate(-math.pi / 2);
    final extent = orientation.isVertical ? header.width : header.height;
    _paintText(canvas, name, null, math.max(0, extent - 16), direction);
    canvas.restore();
  }

  /// Paints [text] at [position], or centered on the origin without one.
  void _paintText(
    Canvas canvas,
    String text,
    Offset? position,
    double width,
    TextDirection direction,
  ) {
    if (text.isEmpty) return;
    final painter = TextPainter(
      text: TextSpan(text: text, style: labelStyle),
      textDirection: direction,
      maxLines: 1,
      ellipsis: '…',
    )..layout(minWidth: position == null ? 0 : width, maxWidth: width);
    painter
      ..paint(canvas, position ?? -painter.size.center(Offset.zero))
      ..dispose();
  }

  @override
  bool shouldRepaint(SceneBackgroundPainter oldDelegate) => true;
}
