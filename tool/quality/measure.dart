import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;
import 'dart:ui' as ui;
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/edges/edge_stroke_plan.dart';
import 'package:dgramz/src/labels/edge_label_layout.dart';
import 'package:dgramz/src/labels/label_routing_optimizer.dart';
import 'package:dgramz/src/relationships/relationship_layout.dart';
import 'package:dgramz/src/routing/route_quality.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'scenes.dart';

/// Draws every scene and writes what it measured to `OUT`. `SEED` generates
/// other graphs. The scenes named in `RENDER` are also saved as pictures.
void main() {
  test('measure drawings', () async {
    final environment = Platform.environment;
    final render = (environment['RENDER'] ?? '').split(',').toSet();
    final out = File(environment['OUT']!);
    final results = <String, Object>{};
    for (final scene in scenes(int.parse(environment['SEED'] ?? '0'))) {
      final drawing = scene.typed(_draw);
      results[scene.name] = {'family': scene.family, ..._measure(drawing)};
      if (render.contains(scene.name)) {
        await _save(drawing, '${out.parent.path}/${scene.name}.png');
      }
    }
    out.writeAsStringSync(jsonEncode(results));
  }, timeout: Timeout.none);
}

class _Drawing {
  final Rect bounds;
  final Map<String, Rect> nodes;
  final List<EdgeInfo<Object>> edges;
  final EdgeStrokePlan<Object> strokes;
  final Map<String, PlacedLabel> labels;
  final bool isVertical;
  _Drawing(
    this.bounds,
    this.nodes,
    this.edges,
    this.strokes,
    this.labels, {
    required this.isVertical,
  });
}

_Drawing _draw<E extends Object>(Scene<E> scene) {
  final graph = scene.graph;
  final layout = scene.layout.layout(
    LayoutRequest(
      graph: graph,
      sizes: scene.sizes,
      orientation: scene.orientation,
      spacing: scene.spacing,
      levelSpacing: scene.levelSpacing,
    ),
  );
  final nodes = {
    for (final id in graph.nodeIds)
      id: Node<E>(
        id: id,
        data: scene.document.itemById(id) as E,
        size: scene.sizes[id]!,
        position: layout.positions[id]!,
        renderPosition: layout.positions[id]!,
      ),
  };
  final relationships = scene.relationships.describe(
    RelationshipContext(
      document: scene.document,
      visibleIds: graph.nodeIds.toSet(),
      feedbackEdges: layout.feedbackEdges,
    ),
  );
  List<EdgeInfo<E>> route(Map<String, Rect> labels) =>
      RelationshipLayout(router: scene.router).build(
        RelationshipScene(
          relationships: relationships,
          nodes: nodes,
          orientation: scene.orientation,
          labelObstacles: labels,
          groups: graph.groups,
          groupBounds: layout.groupBounds,
          boundaryRouting: scene.boundaries,
        ),
      );
  final initial = route(const {});
  final result = LabelRoutingOptimizer<E>(
    initial: initial,
    labelSizes: {
      if (scene.labels case (final size, _)?)
        for (final edge in initial) edge.id: size,
    },
    nodeBounds: [for (final node in nodes.values) node.bounds],
    placement: scene.labels?.$2 ?? const LabelPlacement(),
    options: LabelRouting(maxPasses: scene.labels == null ? 0 : 3),
  ).solve(route);
  return _Drawing(
    layout.bounds,
    {for (final node in nodes.values) node.id: node.bounds},
    result.edges,
    result.strokes,
    result.labels,
    isVertical: scene.orientation.isVertical,
  );
}

Map<String, Object> _measure(_Drawing drawing) {
  final quality = RouteQuality.measure([
    ...drawing.strokes.terminalPoints.values,
    for (final (path, _) in drawing.strokes.sharedStrokes) path,
  ]);
  // How far each node is from being in line with a neighbour.
  final drift = <String, double>{};
  var straight = 0, malformed = 0, crowding = 0.0;
  for (final EdgeInfo(:source, :target, :points) in drawing.edges) {
    final from = drawing.nodes[source.id]!.center;
    final to = drawing.nodes[target.id]!.center;
    final (along, across) = drawing.isVertical
        ? (to.dy - from.dy, to.dx - from.dx)
        : (to.dx - from.dx, to.dy - from.dy);
    if (source.id != target.id && along != 0) {
      drift.update(
        source.id,
        (best) => math.min(best, across.abs()),
        ifAbsent: across.abs,
      );
    }
    if (points.length == 2) straight++;
    for (var i = 1; i < points.length; i++) {
      final step = points[i] - points[i - 1];
      final before = i == 1 ? Offset.zero : points[i - 1] - points[i - 2];
      final isDiagonal = step.dx.abs() > 1e-6 && step.dy.abs() > 1e-6;
      final turnsBack = step.dx * before.dx + step.dy * before.dy < -1e-6;
      if (isDiagonal || turnsBack) malformed++;
      final segment = Rect.fromPoints(points[i - 1], points[i]).inflate(.01);
      for (final MapEntry(key: id, value: node) in drawing.nodes.entries) {
        if (id == source.id || id == target.id) continue;
        final near = node.inflate(8).intersect(segment);
        if (near.width > 0 && near.height > 0) crowding += near.longestSide;
      }
    }
  }
  return {
    'crossings': quality.crossings,
    'overlap': quality.overlap,
    'contacts': quality.contacts,
    'bends': quality.bends,
    'length': quality.length,
    'proximity': quality.proximity,
    'area': drawing.bounds.width * drawing.bounds.height,
    'drift': drift.values.fold<double>(0, (a, b) => a + b),
    'straight': straight,
    'crowding': crowding,
    'malformed': malformed,
  };
}

Future<void> _save(_Drawing drawing, String path) async {
  const margin = 40.0;
  final area = drawing.bounds.inflate(margin);
  final scale = math.min(1.0, 2400 / area.longestSide);
  final recorder = ui.PictureRecorder();
  final canvas = Canvas(recorder)
    ..drawPaint(Paint()..color = Colors.white)
    ..scale(scale)
    ..translate(-area.left, -area.top);
  Paint stroke(Color color, double width) => Paint()
    ..color = color
    ..strokeWidth = width
    ..style = PaintingStyle.stroke;
  for (final path in drawing.strokes.physicalPaths) {
    canvas.drawPath(
      Path()..addPolygon(path.points, false),
      stroke(const Color(0xff1565c0), 1.8),
    );
  }
  for (final (rects, fill, border) in [
    (drawing.nodes.values, 0xffeef4fa, 0xff37474f),
    ([for (final l in drawing.labels.values) l.bounds], 0xccfff9c4, 0xfff57f17),
  ]) {
    for (final rect in rects) {
      canvas
        ..drawRect(rect, Paint()..color = Color(fill))
        ..drawRect(rect, stroke(Color(border), 1.2));
    }
  }
  final image = await recorder.endRecording().toImage(
    (area.width * scale).ceil(),
    (area.height * scale).ceil(),
  );
  final bytes = await image.toByteData(format: ui.ImageByteFormat.png);
  File(path).writeAsBytesSync(bytes!.buffer.asUint8List());
  image.dispose();
}
