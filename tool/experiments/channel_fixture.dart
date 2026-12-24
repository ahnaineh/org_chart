import 'package:dgramz/diagram_layout.dart';
import 'package:dgramz/src/diagram/layouts/layered_layout.dart';

({
  DiagramGraph graph,
  LayoutResult placed,
  Map<String, EdgeRouteRequest> requests,
  List<Rect> obstacles,
})
channelFixture(
  int count,
  bool crossLinks,
  double spacing, {
  bool alignParents = false,
}) {
  final graph = DiagramGraph(
    nodes: [for (var i = 0; i < count; i++) 'n$i'],
    edges: [
      for (var i = 1; i < count; i++)
        DiagramEdge(id: 'e$i', source: 'n${(i - 1) ~/ 3}', target: 'n$i'),
      if (crossLinks)
        for (var i = 7; i < count; i += 11)
          DiagramEdge(id: 'x$i', source: 'n${i ~/ 2}', target: 'n$i'),
    ],
  );
  final sizes = {
    for (var i = 0; i < count; i++)
      'n$i': Size(80 + (i % 4) * 20, 50 + (i % 3) * 15),
  };
  var placed = const LayeredLayout().layout(
    LayoutRequest(graph: graph, sizes: sizes, spacing: 35, runSpacing: spacing),
  );
  if (alignParents) {
    final positions = Map<String, Offset>.of(placed.positions);
    // Trial coordinate assignment: bottom-up neighbor medians, with rank order
    // and measured node separation preserved. Rank membership stays unchanged.
    final rows = <double, List<String>>{};
    for (final id in graph.nodeIds) {
      final center = positions[id]!.dy + sizes[id]!.height / 2;
      rows.putIfAbsent(center, () => []).add(id);
    }
    for (final y in rows.keys.toList()..sort((a, b) => b.compareTo(a))) {
      final row = rows[y]!
        ..sort((a, b) => positions[a]!.dx.compareTo(positions[b]!.dx));
      final desired = <String, double>{};
      for (final id in row) {
        final children = graph.outgoing[id]!
            .map((e) => e.target)
            .where((child) => positions[child]!.dy > positions[id]!.dy)
            .toList();
        final centers =
            children
                .map((id) => positions[id]!.dx + sizes[id]!.width / 2)
                .toList()
              ..sort();
        desired[id] = centers.isEmpty
            ? positions[id]!.dx
            : (centers[(centers.length - 1) ~/ 2] +
                          centers[centers.length ~/ 2]) /
                      2 -
                  sizes[id]!.width / 2;
      }
      var right = double.negativeInfinity, shift = 0.0;
      for (final id in row) {
        final x = desired[id]! > right ? desired[id]! : right;
        positions[id] = Offset(x, positions[id]!.dy);
        shift += x - desired[id]!;
        right = x + sizes[id]!.width + 35;
      }
      for (final id in row) {
        positions[id] = positions[id]! - Offset(shift / row.length, 0);
      }
    }
    placed = LayoutResult(
      positions: positions,
      sizes: sizes,
      feedbackEdges: placed.feedbackEdges,
    );
  }
  final rectangles = {
    for (final id in graph.nodeIds) id: placed.positions[id]! & sizes[id]!,
  };
  final obstacles = rectangles.values.toList();
  final outgoing = <String, List<DiagramEdge>>{};
  final incoming = <String, List<DiagramEdge>>{};
  for (final e in graph.edges) {
    outgoing.putIfAbsent(e.source, () => []).add(e);
    incoming.putIfAbsent(e.target, () => []).add(e);
  }
  for (final edges in outgoing.values) {
    edges.sort(
      (a, b) => rectangles[a.target]!.center.dx.compareTo(
        rectangles[b.target]!.center.dx,
      ),
    );
  }
  for (final edges in incoming.values) {
    edges.sort(
      (a, b) => rectangles[a.source]!.center.dx.compareTo(
        rectangles[b.source]!.center.dx,
      ),
    );
  }
  final requests = {
    for (final e in graph.edges)
      e.id: EdgeRouteRequest(
        source: rectangles[e.source]!,
        target: rectangles[e.target]!,
        obstacles: obstacles,
        sourceIndex: outgoing[e.source]!.indexOf(e),
        sourceCount: outgoing[e.source]!.length,
        targetIndex: incoming[e.target]!.indexOf(e),
        targetCount: incoming[e.target]!.length,
      ),
  };

  return (
    graph: graph,
    placed: placed,
    requests: requests,
    obstacles: obstacles,
  );
}
