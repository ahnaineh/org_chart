import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';
import 'package:flutter/painting.dart';
import 'package:flutter_test/flutter_test.dart';

class RecordingRouter extends OrthogonalEdgeRouter {
  final routed = <String>[];
  RecordingRouter() : super(optimizationPasses: 0);
  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    routed.addAll(requests.keys);
    return super.routeAll(requests);
  }
}

Map<String, Node<String>> scene() => {
  for (final (id, x, y) in [
    ('a', 0.0, 0.0),
    ('b', 0.0, 200.0),
    ('c', 400.0, 0.0),
    ('d', 400.0, 200.0),
  ])
    id: Node(data: id, size: const Size(100, 50), renderPosition: Offset(x, y)),
};
const relationships = [
  DiagramRelationship(id: 'ab', source: 'a', target: 'b'),
  DiagramRelationship(id: 'cd', source: 'c', target: 'd'),
];
Map<String, EdgeRoute> imported() => {
  'ab': EdgeRoute([const Offset(50, 50), const Offset(50, 200)]),
  'cd': EdgeRoute([
    const Offset(450, 50),
    const Offset(450, 70),
    const Offset(380, 70),
    const Offset(380, 180),
    const Offset(450, 180),
    const Offset(450, 200),
  ]),
};

void main() {
  test(
    'handoff preserves accepted unrelated geometry through local movement',
    () {
      final delegate = RecordingRouter(), nodes = scene(), seeds = imported();
      final router = IncrementalRouter(delegate);
      // Use the same persistent router for handoff and subsequent local edits.
      final pipeline = RelationshipLayout(router: router);
      final first = pipeline.build(
        relationships: relationships,
        nodes: nodes,
        orientation: GraphOrientation.topToBottom,
        idProvider: (s) => s,
        seededRoutes: seeds,
      );
      expect(delegate.routed, isEmpty);
      expect(first.last.points, seeds['cd']!.points);
      nodes['a']!.renderPosition += const Offset(20, 0);
      final next = pipeline.build(
        relationships: relationships,
        nodes: nodes,
        orientation: GraphOrientation.topToBottom,
        idProvider: (s) => s,
      );
      expect(delegate.routed, ['ab']);
      expect(next.last.points, seeds['cd']!.points);
    },
  );

  test(
    'actual attachment policy rejects incompatible imported port positions',
    () {
      final router = IncrementalRouter(RecordingRouter());
      final pipeline = RelationshipLayout(router: router);
      final edges = pipeline.build(
        relationships: const [
          DiagramRelationship(
            id: 'ab',
            source: 'a',
            target: 'b',
            sourceAnchor: NodeAttachment(AttachmentSide.flowEnd, fraction: .25),
          ),
          DiagramRelationship(id: 'cd', source: 'c', target: 'd'),
        ],
        nodes: scene(),
        orientation: GraphOrientation.topToBottom,
        idProvider: (s) => s,
        seededRoutes: imported(),
      );
      expect((router.delegate as RecordingRouter).routed, ['ab']);
      expect(edges.first.points.first, const Offset(25, 50));
    },
  );

  test(
    'routing obstacles are enforced at handoff before unsafe routes render',
    () {
      final router = IncrementalRouter(RecordingRouter());
      const obstacle = Rect.fromLTWH(370, 100, 20, 30);
      final edges = RelationshipLayout(router: router).build(
        relationships: relationships,
        nodes: scene(),
        orientation: GraphOrientation.topToBottom,
        idProvider: (s) => s,
        routingObstacles: [obstacle],
        seededRoutes: imported(),
      );
      expect((router.delegate as RecordingRouter).routed, ['cd']);
      expect(pathAvoidsRectangles(edges.last.points, [obstacle]), true);
    },
  );

  test('direct links and bundled branches keep domain-specific geometry', () {
    final router = IncrementalRouter(RecordingRouter());
    final edges = RelationshipLayout(router: router).build(
      relationships: const [
        DiagramRelationship(
          id: 'direct',
          source: 'c',
          target: 'd',
          direct: true,
        ),
        DiagramRelationship(
          id: 'child:b',
          source: 'a',
          target: 'b',
          bundleId: 'children',
        ),
        DiagramRelationship(
          id: 'child:d',
          source: 'a',
          target: 'd',
          bundleId: 'children',
        ),
      ],
      nodes: scene(),
      orientation: GraphOrientation.topToBottom,
      idProvider: (s) => s,
      seededRoutes: {
        for (final id in ['direct', 'child:b', 'child:d'])
          id: EdgeRoute([const Offset(-999, -999), const Offset(-998, -998)]),
      },
    );
    expect(edges.first.points, [const Offset(450, 50), const Offset(450, 200)]);
    expect(edges[1].sharedPaths, isNotEmpty);
    expect(edges[2].sharedPaths, isNotEmpty);
    expect(edges.every((e) => e.points.every((p) => p.dx > -999)), true);
  });

  test(
    'async handoff reuses accepted paths and skips worker routing',
    () async {
      final session = RoutingSession(), delegate = RecordingRouter();
      addTearDown(session.cancel);
      final edges =
          await RelationshipLayout(
            router: IncrementalRouter(delegate),
          ).buildAsync(
            relationships: relationships,
            nodes: scene(),
            orientation: GraphOrientation.topToBottom,
            idProvider: (s) => s,
            seededRoutes: imported(),
            session: session,
          );
      expect(edges.last.points, imported()['cd']!.points);
      expect(delegate.routed, isEmpty);
      expect(session.remoteOperations, 0);
      expect(session.synchronousOperations, 0);
    },
  );

  test(
    'cancelled async handoff does not replace the accepted checkpoint',
    () async {
      final delegate = RecordingRouter(), nodes = scene();
      final router = IncrementalRouter(delegate);
      final pipeline = RelationshipLayout(router: router);
      pipeline.build(
        relationships: relationships,
        nodes: nodes,
        orientation: GraphOrientation.topToBottom,
        idProvider: (s) => s,
        seededRoutes: imported(),
      );
      final session = RoutingSession()..cancel();
      await expectLater(
        pipeline.buildAsync(
          relationships: relationships,
          nodes: nodes,
          orientation: GraphOrientation.topToBottom,
          idProvider: (s) => s,
          seededRoutes: {},
          session: session,
        ),
        throwsA(isA<GeometryCancelled>()),
      );
      final edges = pipeline.build(
        relationships: relationships,
        nodes: nodes,
        orientation: GraphOrientation.topToBottom,
        idProvider: (s) => s,
      );
      expect(delegate.routed, isEmpty);
      expect(edges.last.points, imported()['cd']!.points);
    },
  );
}
