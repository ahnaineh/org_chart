import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'internals.dart';

/// Lets background work finish between frames until [done], or for a while.
Future<void> settle(WidgetTester tester, {bool Function()? done}) async {
  for (var i = 0; i < (done == null ? 20 : 3000); i++) {
    await tester.runAsync(
      () => Future<void>.delayed(const Duration(milliseconds: 5)),
    );
    await tester.pump(const Duration(milliseconds: 5));
    if (done != null && done()) return;
  }
  if (done != null) fail('The diagram did not settle in time');
}

/// The path along which each edge is drawn, by edge.
Map<String, List<Offset>> paintedRoutes(WidgetTester tester) =>
    paintedStrokes(tester).terminalPoints;

/// All lines that the diagram paints for its edges.
EdgeStrokePlan<Object?> paintedStrokes(WidgetTester tester) => tester
    .widgetList<CustomPaint>(find.byType(CustomPaint))
    .map((paint) => paint.painter)
    .whereType<EdgeScenePainter<Object?>>()
    .single
    .plan();

/// Labels that cover a node, another label or somebody else's edge.
List<String> labelConflicts(EdgeScene<Object?> scene, List<Rect> nodes) {
  final conflicts = <String>[], labels = scene.labels.entries.toList();
  for (final edge in scene.labelEdges) {
    final label = scene.labels[edge.labelKey];
    if (label == null) continue;
    final rect = label.bounds.deflate(.01);
    if (nodes.any(rect.overlaps)) conflicts.add('${edge.labelKey} on a node');
    if (labels.any(
      (e) => e.key != edge.labelKey && rect.overlaps(e.value.bounds),
    )) {
      conflicts.add('${edge.labelKey} on a label');
    }
    if (scene.strokes.physicalPaths.any(
      (p) => !p.owners.contains(edge.id) && pathIntersectsRect(p.points, rect),
    )) {
      conflicts.add('${edge.labelKey} on an edge');
    }
  }
  return conflicts;
}

/// Mounts [labels] on [edges] alone, without nodes or routing.
Widget labelLayer<E>({
  required List<EdgeInfo<E>> edges,
  required EdgeLabels<E> labels,
  List<Rect> nodeBounds = const [],
  Map<String, List<Offset>>? paths,
  Size size = const Size(800, 600),
}) => Directionality(
  textDirection: TextDirection.ltr,
  child: Align(
    alignment: Alignment.topLeft,
    child: SizedBox.fromSize(
      size: size,
      child: _LabelLayer(edges, labels, nodeBounds, paths),
    ),
  ),
);

class _LabelLayer<E> extends StatefulWidget {
  final List<EdgeInfo<E>> edges;
  final EdgeLabels<E> labels;
  final List<Rect> nodeBounds;
  final Map<String, List<Offset>>? paths;
  const _LabelLayer(this.edges, this.labels, this.nodeBounds, this.paths);
  @override
  State<_LabelLayer<E>> createState() => _LabelLayerState<E>();
}

class _LabelLayerState<E> extends State<_LabelLayer<E>> {
  final _sizes = <String, Size>{};
  @override
  Widget build(BuildContext context) => EdgeLabelLayer<E>(
    labels: widget.labels,
    styler: EdgeStyler(),
    scene: () => EdgeScene(
      look: const Object(),
      edges: widget.edges,
      strokes: EdgeStrokePlan.build(geometry: widget.edges),
      labelEdges: expandLabels(widget.edges, widget.labels),
      labels: LabelPlacer<E>(
        edges: expandLabels(widget.edges, widget.labels),
        sizes: _sizes,
        placement: widget.labels.placement,
        nodeBounds: widget.nodeBounds,
        paths: widget.paths,
      ).place(),
    ),
    viewport: () => null,
    coordinates: () => const SceneCoordinates(Rect.zero, TextDirection.ltr),
    animate: (_, path) => path,
    onMeasured: (key, size) => setState(() => _sizes[key] = size),
    isVisible: () => true,
    repaint: const AlwaysStoppedAnimation(0),
  );
}
