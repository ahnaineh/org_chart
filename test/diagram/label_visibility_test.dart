import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

class _Router extends OrthogonalEdgeRouter {
  int calls = 0;
  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    calls++;
    return super.routeAll(requests);
  }
}

void main() {
  testWidgets(
    'initially hidden labels defer construction until policy enables them',
    (tester) async {
      final c = DiagramController<String>(
        items: ['a', 'b'],
        idOf: (s) => s,
        edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
      );
      addTearDown(c.dispose);
      var builds = 0;
      Widget scene(LabelVisibility policy) => MaterialApp(
        home: Diagram<String>(
          controller: c,
          nodeBuilder: (context, d) =>
              SizedBox(width: 100, height: 60, child: Text(d.data)),
          animation: DiagramAnimation(duration: Duration.zero),
          edgeLabelBuilder: (context, _) {
            builds++;
            return const Text('deferred label');
          },
          labels: LabelOptions(visibility: policy),
          nodeSizeOf: (_) => const Size(100, 60),
        ),
      );
      await tester.pumpWidget(
        scene(const LabelVisibility(hideBelow: 10, showAbove: 11)),
      );
      await tester.pumpAndSettle();
      expect(builds, 0);
      final position = c.nodeById('b')!.position;
      await tester.pumpWidget(scene(const LabelVisibility()));
      await tester.pumpAndSettle();
      expect(builds, greaterThan(0));
      expect(find.text('deferred label'), findsOneWidget);
      expect(c.nodeById('b')!.position, position);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('zoom hides labels without rebuilding routes or moving nodes', (
    tester,
  ) async {
    final c = DiagramController<String>(
      items: ['a', 'b'],
      idOf: (s) => s,
      edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
    );
    final viewer = CustomInteractiveViewerController();
    final router = _Router();
    addTearDown(c.dispose);
    addTearDown(viewer.dispose);
    var builds = 0;
    await tester.pumpWidget(
      MaterialApp(
        home: Diagram<String>(
          controller: c,
          nodeBuilder: (context, d) =>
              SizedBox(width: 100, height: 60, child: Text(d.data)),
          animation: DiagramAnimation(duration: Duration.zero),
          edgeLabelBuilder: (context, _) {
            builds++;
            return const Text('relationship');
          },
          labels: LabelOptions(
            visibility: const LabelVisibility(hideBelow: .5, showAbove: .6),
          ),
          routing: RoutingOptions(router: router),
          camera: DiagramCamera(
            controller: viewer,
            zoom: const ZoomConfig(minScale: .1),
          ),
          nodeSizeOf: (_) => const Size(100, 60),
        ),
      ),
    );
    await tester.pumpAndSettle();
    Future<void> scale(double target) async {
      final ratio = target / viewer.scale;
      await viewer.zoom(
        factor: ratio >= 1 ? ratio - 1 : -(1 / ratio - 1),
        animate: false,
      );
      await tester.pumpAndSettle();
    }

    await scale(1);
    expect(find.text('relationship'), findsOneWidget);
    final routeCalls = router.calls;
    final position = c.nodeById('b')!.position;
    await scale(.4);
    expect(find.text('relationship'), findsNothing);
    final hiddenBuilds = builds;
    await scale(.55);
    expect(find.text('relationship'), findsNothing);
    expect(builds, hiddenBuilds);
    await scale(.65);
    expect(find.text('relationship'), findsOneWidget);
    await scale(.55);
    expect(find.text('relationship'), findsOneWidget);
    expect(c.nodeById('b')!.position, position);
    expect(router.calls, routeCalls);
    await scale(.4);
    await tester.runAsync(() async {
      final exported = c.exportImage();
      await tester.pump();
      expect(find.text('relationship'), findsOneWidget);
      await tester.pumpAndSettle();
      expect(await exported, isNotNull);
    });
    await tester.pumpAndSettle();
    expect(find.text('relationship'), findsNothing);
    expect(tester.takeException(), isNull);
  });
}
