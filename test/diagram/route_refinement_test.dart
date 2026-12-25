import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

bool _touches(Offset p, Rect r) =>
    r.inflate(1e-3).contains(p) && !r.deflate(1e-3).contains(p);

double _stub(List<Offset> points) =>
    (points.last - points[points.length - 2]).distance;

void main() {
  const size = Size(80, 40);

  test('stacked nodes with different degrees keep their ports', () {
    final positions = {
      'a': Offset.zero,
      'b': Offset.zero,
      for (var i = 0; i < 4; i++) 'a$i': Offset(-400 + i * 100, 180),
      for (var i = 0; i < 2; i++) 'b$i': Offset(200 + i * 100, 180),
    };
    final edges = const RelationshipLayout().build(
      RelationshipScene(
        relationships: [
          for (var i = 0; i < 4; i++)
            DiagramRelationship(id: 'a$i', source: 'a', target: 'a$i'),
          for (var i = 0; i < 2; i++)
            DiagramRelationship(id: 'b$i', source: 'b', target: 'b$i'),
        ],
        nodes: {
          for (final MapEntry(key: id, value: at) in positions.entries)
            id: Node(id: id, data: id, renderPosition: at, size: size),
        },
      ),
    );
    for (final edge in edges) {
      expect(_touches(edge.points.first, Offset.zero & size), isTrue);
    }
  });

  test('ports of one side are not taken for those of another', () {
    const node = Rect.fromLTWH(100, 200, 80, 40);
    EdgeRouteRequest edge(Offset target, int index, int count) =>
        EdgeRouteRequest(
          source: node,
          target: target & size,
          sourceIndex: index,
          sourceCount: count,
        );
    final router = IncrementalRouter(const OrthogonalEdgeRouter());
    final requests = {
      'up0': edge(const Offset(50, 0), 0, 2),
      'up1': edge(const Offset(150, 0), 1, 2),
      for (var i = 0; i < 4; i++) 'down$i': edge(Offset(i * 100, 400), i, 4),
    };
    router.routeAll(requests);
    final moved = router.routeAll({
      ...requests,
      'up1': edge(const Offset(160, 0), 1, 2),
      'down0': edge(const Offset(10, 400), 0, 4),
    });
    final ports = {for (final route in moved.values) route.points.first};
    expect(ports, hasLength(requests.length));
    expect(ports.every((p) => _touches(p, node)), isTrue);
  });

  test('exchanging ports leaves room for arrow heads', () {
    final nodes = [
      for (var i = 0; i < 3; i++) 'l$i',
      for (var i = 0; i < 7; i++) 'r$i',
    ];
    final edges = [
      for (final a in nodes.take(3))
        for (final b in nodes.skip(3))
          DiagramEdge(id: '$a$b', source: a, target: b),
    ];
    final layout = const LayeredLayout().layout(
      LayoutRequest(
        graph: DiagramGraph(nodes: nodes, edges: edges),
        sizes: {for (final id in nodes) id: const Size(96, 44)},
      ),
    );
    final routes = const RelationshipLayout().build(
      RelationshipScene(
        relationships: [
          for (final e in edges)
            DiagramRelationship(id: e.id, source: e.source, target: e.target),
        ],
        nodes: {
          for (final id in nodes)
            id: Node(
              id: id,
              data: id,
              renderPosition: layout.positions[id]!,
              size: const Size(96, 44),
            ),
        },
      ),
    );
    for (final edge in routes) {
      expect(_stub(edge.points), greaterThanOrEqualTo(8), reason: edge.id);
    }
  });

  test('touching nodes and loops on empty nodes still have a path', () {
    const router = OrthogonalEdgeRouter();
    final touching = router.route(
      EdgeRouteRequest(
        source: Offset.zero & size,
        target: Offset(0, 40) & size,
      ),
    );
    expect(touching.points, [const Offset(40, 40), const Offset(40, 40)]);
    const point = Rect.fromLTWH(10, 10, 0, 0);
    final loop = router.route(
      const EdgeRouteRequest(source: point, target: point, selfLoop: true),
    );
    expect(loop.points, hasLength(5));
  });

  test('refining costs no more than a few times the first routing', () {
    // Everything connected to everything leaves nothing to gain, but much to try.
    final nodes = [for (var i = 0; i < 9; i++) 'n$i'];
    final edges = [
      for (final a in nodes)
        for (final b in nodes)
          if (a != b) DiagramEdge(id: '$a$b', source: a, target: b),
    ];
    final graph = DiagramGraph(nodes: nodes, edges: edges);
    final layout = const LayeredLayout().layout(
      LayoutRequest(graph: graph, sizes: {for (final id in nodes) id: size}),
    );
    int work(EdgeRouter router) {
      final start = searchWork;
      router.routeAll({
        for (final e in edges)
          e.id: EdgeRouteRequest(
            source: layout.positions[e.source]! & size,
            target: layout.positions[e.target]! & size,
            feedback: layout.feedbackEdges.contains(e.id),
            obstacles: [for (final p in layout.positions.values) p & size],
          ),
      });
      return searchWork - start;
    }

    expect(
      work(const OrthogonalEdgeRouter()),
      lessThan(3.5 * work(const OrthogonalEdgeRouter(refine: false))),
    );
  });
}
