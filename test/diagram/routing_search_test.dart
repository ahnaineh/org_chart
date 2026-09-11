import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';

void main() {
  test(
    'distant occupied lanes do not consume a short connection search budget',
    () {
      const source = Rect.fromLTWH(0, 0, 80, 60);
      const target = Rect.fromLTWH(300, 0, 80, 60);
      final route = const OrthogonalEdgeRouter(searchLimit: 32).route(
        EdgeRouteRequest(
          source: source,
          target: target,
          orientation: GraphOrientation.leftToRight,
          occupiedRoutes: [
            for (var i = 0; i < 1000; i++)
              [Offset(i / 3, 10000), Offset(i / 3, 11000)],
          ],
        ),
      );
      expect(route.avoidedObstacles, isTrue);
      expect(pathAvoidsRectangles(route.points, [source, target]), isTrue);
    },
  );
  test(
    '100 variable-size nodes retain feasible routes when congestion is dense',
    () {
      const count = 100;
      final graph = DiagramGraph(
        nodes: [for (var i = 0; i < count; i++) 'n$i'],
        edges: [
          for (var i = 1; i < count; i++)
            DiagramEdge(id: 'e$i', source: 'n${(i - 1) ~/ 3}', target: 'n$i'),
          for (var i = 7; i < count; i += 11)
            DiagramEdge(id: 'cross$i', source: 'n${i ~/ 2}', target: 'n$i'),
        ],
      );
      final sizes = {
        for (var i = 0; i < count; i++)
          'n$i': Size(80 + (i % 4) * 20, 50 + (i % 3) * 15),
      };
      final placed = const LayeredLayout().layout(
        LayoutRequest(graph: graph, sizes: sizes, spacing: 35, runSpacing: 90),
      );
      final rectangles = {
        for (final id in graph.nodeIds) id: placed.positions[id]! & sizes[id]!,
      };
      final obstacles = rectangles.values.toList();
      final routes = const OrthogonalEdgeRouter(optimizationBudget: 8)
          .routeAll({
            for (final edge in graph.edges)
              edge.id: EdgeRouteRequest(
                source: rectangles[edge.source]!,
                target: rectangles[edge.target]!,
                obstacles: obstacles,
              ),
          });
      for (final edge in graph.edges) {
        final route = routes[edge.id]!;
        expect(route.avoidedObstacles, isTrue, reason: edge.id);
        expect(
          pathAvoidsRectangles(route.points, obstacles),
          isTrue,
          reason: edge.id,
        );
        for (var i = 1; i < route.points.length; i++) {
          expect(
            route.points[i].dx == route.points[i - 1].dx ||
                route.points[i].dy == route.points[i - 1].dy,
            isTrue,
          );
        }
      }
    },
  );
}
