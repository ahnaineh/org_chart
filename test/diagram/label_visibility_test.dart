import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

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
        idProvider: (s) => s,
        edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
      );
      addTearDown(c.dispose);
      var builds = 0;
      Widget scene(EdgeLabelVisibility policy) => MaterialApp(
        home: Diagram<String>(
          controller: c,
          virtualize: false,
          duration: Duration.zero,
          edgeLabelVisibility: policy,
          nodeSizeProvider: (_) => const Size(100, 60),
          builder: (d) => SizedBox(width: 100, height: 60, child: Text(d.item)),
          edgeLabelBuilder: (_) {
            builds++;
            return const Text('deferred label');
          },
        ),
      );
      await tester.pumpWidget(
        scene(const EdgeLabelVisibility(hideBelow: 10, showAbove: 11)),
      );
      await tester.pumpAndSettle();
      expect(builds, 0);
      final position = c.nodePosition('b');
      await tester.pumpWidget(scene(const EdgeLabelVisibility()));
      await tester.pumpAndSettle();
      expect(builds, greaterThan(0));
      expect(find.text('deferred label'), findsOneWidget);
      expect(c.nodePosition('b'), position);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('zoom hides labels without rebuilding routes or moving nodes', (
    tester,
  ) async {
    final c = DiagramController<String>(
      items: ['a', 'b'],
      idProvider: (s) => s,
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
          viewerController: viewer,
          zoomConfig: const ZoomConfig(minScale: .1),
          router: router,
          incrementalRouting: false,
          virtualize: false,
          duration: Duration.zero,
          edgeLabelVisibility: const EdgeLabelVisibility(
            hideBelow: .5,
            showAbove: .6,
          ),
          nodeSizeProvider: (_) => const Size(100, 60),
          builder: (d) => SizedBox(width: 100, height: 60, child: Text(d.item)),
          edgeLabelBuilder: (_) {
            builds++;
            return const Text('relationship');
          },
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
    final position = c.nodePosition('b');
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
    expect(c.nodePosition('b'), position);
    expect(router.calls, routeCalls);
    await scale(.4);
    final beforeExport = builds;
    await tester.runAsync(() async {
      final exported = c.exportAsImage();
      await tester.pumpAndSettle();
      expect(await exported, isNotNull);
    });
    await tester.pumpAndSettle();
    expect(builds, greaterThan(beforeExport));
    expect(find.text('relationship'), findsNothing);
    expect(tester.takeException(), isNull);
  });
}
