import 'dart:math';
import 'dart:ui';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  Map<String, EdgeRoute> route(int seed, EdgeRouter router, List<Rect> nodes) {
    final random = Random(seed);
    for (var i = 0; i < 20; i++) {
      nodes.add(
        Rect.fromLTWH(
          i % 5 * 190.0 + random.nextInt(50),
          i ~/ 5 * 150.0 + random.nextInt(40),
          70.0 + random.nextInt(50),
          36.0 + random.nextInt(30),
        ),
      );
    }
    return router.routeAll({
      for (var i = 0; i < 28; i++)
        if ((random.nextInt(20), random.nextInt(20)) case (
          final a,
          final b,
        ) when a != b)
          'e$i': EdgeRouteRequest(
            source: nodes[a],
            target: nodes[b],
            obstacles: nodes,
          ),
    });
  }

  test('repaired routes stay orthogonal, connected and clear of nodes', () {
    for (var seed = 0; seed < 25; seed++) {
      final nodes = <Rect>[];
      final routes = route(seed, const OrthogonalEdgeRouter(), nodes);
      final plain = route(
        seed,
        const OrthogonalEdgeRouter(optimizationPasses: 0),
        <Rect>[],
      );
      for (final entry in routes.entries) {
        final points = entry.value.points, reason = '$seed ${entry.key}';
        expect(points.first, plain[entry.key]!.points.first, reason: reason);
        expect(points.last, plain[entry.key]!.points.last, reason: reason);
        if (!entry.value.avoidedObstacles) continue;
        expect(pathAvoidsRectangles(points, nodes), isTrue, reason: reason);
        for (var i = 1; i < points.length; i++) {
          final d = points[i] - points[i - 1];
          expect(d.dx == 0 || d.dy == 0, isTrue, reason: '$reason $points');
          if (i == 1) continue;
          final before = points[i - 1] - points[i - 2];
          expect(
            d.dx * before.dx + d.dy * before.dy,
            0,
            reason: '$reason must turn, never double back: $points',
          );
        }
      }
      double cost(Map<String, EdgeRoute> scene) =>
          RouteQuality.measure(scene.values.map((r) => r.points)).cost();
      expect(cost(routes), lessThanOrEqualTo(cost(plain) + 1e-6));
    }
  });

  test('edges leaving one side are ordered by where they go', () {
    // Both targets are to the right; the nearer one is blocked from above, so
    // ordering ports by target height alone makes the two edges cross.
    const source = Rect.fromLTWH(0, 100, 80, 80);
    const nodes = [
      source,
      Rect.fromLTWH(200, 190, 60, 40),
      Rect.fromLTWH(420, 200, 80, 60),
      Rect.fromLTWH(120, 190, 50, 60),
    ];
    EdgeRouteRequest request(int target, int index) => EdgeRouteRequest(
      source: source,
      target: nodes[target],
      orientation: GraphOrientation.leftToRight,
      sourceIndex: index,
      sourceCount: 2,
      obstacles: nodes,
    );
    for (final order in [(0, 1), (1, 0)]) {
      final routes = const OrthogonalEdgeRouter().routeAll({
        'near': request(1, order.$1),
        'far': request(2, order.$2),
      });
      expect(
        RouteQuality.measure(routes.values.map((r) => r.points)).crossings,
        0,
        reason: '$order',
      );
    }
  });

  test('dragging never attaches two edges to the same port', () {
    for (var seed = 0; seed < 12; seed++) {
      final random = Random(seed);
      const count = 16;
      final ids = [for (var i = 0; i < count; i++) 'n$i'];
      final links = <(int, int)>{
        for (var i = 1; i < count; i++) (random.nextInt(i), i),
        for (var i = 0; i < 14; i++)
          if ((random.nextInt(count - 1), random.nextInt(count)) case (
            final a,
            final b,
          ) when a < b)
            (a, b),
      };
      final graph = DiagramGraph(
        nodes: ids,
        edges: [
          for (final (a, b) in links)
            DiagramEdge(id: '$a-$b', source: 'n$a', target: 'n$b'),
        ],
      );
      final sizes = {
        for (final id in ids) id: Size(80.0 + random.nextInt(60), 50),
      };
      final placed = const LayeredLayout().layout(
        LayoutRequest(graph: graph, sizes: sizes),
      );
      final nodes = {
        for (final id in ids)
          id: Node<String>(
            data: id,
            size: sizes[id]!,
            position: placed.positions[id]!,
            renderPosition: placed.positions[id]!,
          ),
      };
      final description = const GraphRelationships<String>().describe(
        RelationshipContext(
          document: DiagramDocument(
            items: ids,
            idProvider: (s) => s,
            graph: graph,
          ),
          visibleIds: ids.toSet(),
        ),
      );
      final router = IncrementalRouter(const OrthogonalEdgeRouter());
      for (var step = 0; step < 30; step++) {
        router.provisional = step % 6 != 0;
        final edges = RelationshipLayout(router: router).build<String>(
          relationships: description,
          nodes: nodes,
          orientation: GraphOrientation.topToBottom,
          idProvider: (s) => s,
        );
        final ports = <(String, Offset)>{};
        for (final edge in edges) {
          for (final port in [
            (edge.source.data, edge.points.first),
            (edge.target.data, edge.points.last),
          ]) {
            expect(ports.add(port), isTrue, reason: '$seed/$step ${edge.id}');
          }
        }
        final node = nodes['n${random.nextInt(count)}']!;
        node.renderPosition = node.position =
            node.position +
            Offset(random.nextInt(80) - 40.0, random.nextInt(60) - 30.0);
      }
    }
  });
}
