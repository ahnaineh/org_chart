import 'package:flutter/material.dart';
import '../edges/edge_models.dart';
import '../edges/edge_path_renderer.dart';
import '../model/graph.dart';
import '../scene/scene_coordinates.dart';

/// Paints what lies behind the edges: groups, highlighted edges, and the
/// connection being drawn by a tool.
class SceneBackgroundPainter extends CustomPainter {
  final SceneCoordinates Function() coordinates;
  final List<DiagramGroup> groups;
  final Map<String, Rect> Function() groupBounds;
  final Iterable<EdgeInfo<Object?>> Function() highlightedEdges;
  final List<List<Offset>> Function() previews;
  final EdgeStyle previewStyle;
  final Color color;
  final TextStyle labelStyle;

  const SceneBackgroundPainter({
    required this.coordinates,
    required this.groups,
    required this.groupBounds,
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
      final box = RRect.fromRectAndRadius(rect, const Radius.circular(16));
      canvas
        ..drawRRect(box, fill)
        ..drawRRect(box, border);
      if (group.label.isEmpty) continue;
      final label = TextPainter(
        text: TextSpan(text: group.label, style: labelStyle),
        textDirection: coordinates.direction,
        maxLines: 1,
        ellipsis: '…',
      )..layout(minWidth: rect.width - 24, maxWidth: rect.width - 24);
      label
        ..paint(canvas, rect.topLeft + const Offset(12, 8))
        ..dispose();
    }
  }

  @override
  bool shouldRepaint(SceneBackgroundPainter oldDelegate) => true;
}
