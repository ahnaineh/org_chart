import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';
import '../scene_testing.dart';

class RecordingRouter extends EdgeRouter {
  final requests = <EdgeRouteRequest>[];
  @override
  EdgeRoute route(EdgeRouteRequest request) {
    requests.add(request);
    return EdgeRoute([request.source.centerRight, request.target.centerLeft]);
  }
}

void main() {
  testWidgets('all presets use one surface state and the supplied router', (
    tester,
  ) async {
    final controllers = <GraphController<String>>[
      DiagramController(
        items: ['a', 'b'],
        idOf: (s) => s,
        edges: [const DiagramEdge(id: 'ab', source: 'a', target: 'b')],
      ),
      DiagramController.tree(
        items: ['a', 'b'],
        idOf: (s) => s,
        parentIdOf: (s) => s == 'b' ? 'a' : null,
      ),
      GenogramController(
        items: ['a', 'b'],
        idOf: (s) => s,
        fatherOf: (s) => s == 'b' ? 'a' : null,
        motherOf: (_) => null,
        spousesOf: (_) => [],
      ),
    ];
    Type? stateType;
    for (final controller in controllers) {
      final router = RecordingRouter();
      Widget builder(NodeDetails<String> details) =>
          SizedBox(width: 100, height: 50, child: Text(details.data));
      final surface = switch (controller) {
        DiagramController<String> c => Diagram<String>(
          controller: c,
          nodeBuilder: (_, node) => builder(node),
          routing: RoutingOptions(router: router),
        ),
        GenogramController<String> c => Diagram<String>(
          controller: c,
          nodeBuilder: (_, node) => builder(node),
          routing: RoutingOptions(router: router),
        ),
        _ => Diagram<String>(
          controller: controller,
          nodeBuilder: (_, node) => builder(node),
          routing: RoutingOptions(router: router),
        ),
      };
      await tester.pumpWidget(MaterialApp(home: surface));
      await tester.pumpAndSettle();
      final type = tester.state(find.byWidget(surface)).runtimeType;
      stateType ??= type;
      expect(type, stateType);
      expect(router.requests, isNotEmpty);
      controller.layout = const CircularLayout();
      await tester.pumpAndSettle();
      expect(controller.lastLayout!.positions.length, 2);
      controller.layout = null;
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox());
      controller.dispose();
    }
  });

  for (final type in EdgeType.values) {
    testWidgets('label anchors obey the same rule for ${type.name}', (
      tester,
    ) async {
      final edge = EdgeInfo<String>(
        id: 'edge',
        type: type,
        source: Node(id: 'a', data: 'a'),
        target: Node(id: 'b', data: 'b'),
        orientation: GraphOrientation.leftToRight,
        points: const [Offset(40, 60), Offset(240, 60), Offset(240, 160)],
        style: const EdgeStyle(),
        // Old magic metadata must no longer override the public contract.
      );
      for (final entry in {
        LabelAnchor.start: const Offset(40, 60),
        LabelAnchor.center: const Offset(190, 60),
        LabelAnchor.end: const Offset(240, 160),
        LabelAnchor.longestSegment: const Offset(140, 60),
      }.entries) {
        await tester.pumpWidget(
          MaterialApp(
            home: Align(
              alignment: Alignment.topLeft,
              child: SizedBox(
                width: 800,
                height: 600,
                child: labelLayer<String>(
                  edges: [edge],
                  labels: EdgeLabels(
                    builder: (context, _) => const SizedBox(
                      key: ValueKey('label'),
                      width: 20,
                      height: 10,
                    ),
                    options: LabelOptions(
                      placement: LabelPlacement(anchor: entry.key),
                    ),
                  ),
                ),
              ),
            ),
          ),
        );
        await tester.pumpAndSettle();
        expect(
          tester.getCenter(find.byKey(const ValueKey('label'))),
          entry.value,
        );
      }
    });
  }

  test(
    'orthogonal routing exposes endpoint separation, feedback side and loop extent',
    () {
      const source = Rect.fromLTWH(0, 0, 100, 100);
      const target = Rect.fromLTWH(300, 0, 100, 100);
      const router = OrthogonalEdgeRouter(
        loopExtent: 50,
        feedbackSide: PortSide.top,
      );
      EdgeRoute forward(int index) => router.route(
        EdgeRouteRequest(
          source: source,
          target: target,
          orientation: GraphOrientation.leftToRight,
          targetCount: 2,
          targetIndex: index,
        ),
      );
      expect(forward(0).points.last.dy, closeTo(100 / 3, 0.001));
      expect(forward(1).points.last.dy, closeTo(200 / 3, 0.001));
      final feedback = router.route(
        const EdgeRouteRequest(
          source: target,
          target: source,
          orientation: GraphOrientation.leftToRight,
          feedback: true,
        ),
      );
      expect(feedback.points.first, target.topCenter);
      expect(feedback.points.last, source.topCenter);
      final topLoop = const OrthogonalEdgeRouter(selfLoopSide: PortSide.top)
          .route(
            const EdgeRouteRequest(
              source: source,
              target: source,
              selfLoop: true,
            ),
          );
      expect(topLoop.points.first, source.topCenter);
      expect(topLoop.points.last, source.centerRight);
      final loop = router.route(
        const EdgeRouteRequest(source: source, target: source, selfLoop: true),
      );
      expect(loop.points.map((p) => p.dx).reduce((a, b) => a > b ? a : b), 150);
      expect(
        () => const OrthogonalEdgeRouter(
          costs: RoutingCosts(bend: -1),
        ).route(const EdgeRouteRequest(source: source, target: target)),
        throwsArgumentError,
      );
    },
  );
}
