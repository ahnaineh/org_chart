import 'dart:ui' as ui;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/common/edge_path_renderer.dart';

List<DiagramPort> ports(String id) => [
  const DiagramPort(
    'in',
    direction: PortDirection.input,
    dataType: 'number',
    capacity: 1,
    alignment: Offset(0, .5),
  ),
  const DiagramPort(
    'out',
    direction: PortDirection.output,
    dataType: 'number',
    alignment: Offset(1, .5),
  ),
  const DiagramPort('text', direction: PortDirection.input, dataType: 'text'),
];
void main() {
  test('connection rules apply atomically to editing and replacement', () {
    final c = DiagramController(
      items: ['a', 'b', 'c'],
      idProvider: (String s) => s,
      portsProvider: ports,
      connectionPolicy: const ConnectionPolicy(
        requirePorts: true,
        allowCycles: false,
      ),
    );
    const ab = DiagramEdge(
      id: 'ab',
      source: 'a',
      target: 'b',
      sourcePort: 'out',
      targetPort: 'in',
    );
    c.connect(ab);
    final before = c.document;
    expect(
      () => c.connect(
        const DiagramEdge(
          id: 'cb',
          source: 'c',
          target: 'b',
          sourcePort: 'out',
          targetPort: 'in',
        ),
      ),
      throwsA(isA<ConnectionRejected>()),
    );
    expect(c.document, same(before));
    expect(
      c
          .connectionProblem(
            const DiagramEdge(
              id: 'wrong',
              source: 'a',
              target: 'c',
              sourcePort: 'out',
              targetPort: 'text',
            ),
          )!
          .code,
      ConnectionProblemCode.type,
    );
    expect(
      c
          .connectionProblem(
            const DiagramEdge(
              id: 'back',
              source: 'b',
              target: 'a',
              sourcePort: 'out',
              targetPort: 'in',
            ),
          )!
          .code,
      ConnectionProblemCode.cycle,
    );
    c.reconnect(
      'ab',
      source: 'c',
      target: 'b',
      sourcePort: 'out',
      targetPort: 'in',
    );
    expect(c.edgeById('ab').source, 'c');
    c.commands.undo();
    expect(c.edgeById('ab').source, 'a');
    c.dispose();
  });
  test(
    'initial documents reject invalid sockets and port positions are dynamic',
    () {
      expect(
        () => DiagramController(
          items: ['a', 'b'],
          idProvider: (String s) => s,
          portsProvider: ports,
          edges: const [
            DiagramEdge(
              id: 'e',
              source: 'a',
              target: 'b',
              sourcePort: 'in',
              targetPort: 'out',
            ),
          ],
        ),
        throwsA(isA<ConnectionRejected>()),
      );
      expect(
        const DiagramPort(
          'row',
          offset: Offset(0, 78),
        ).position(const Size(200, 200)),
        const Offset(0, 78),
      );
    },
  );
  test(
    'rounded path metrics are shared and dash validation runs on straight paths',
    () {
      final renderer = EdgePathRenderer(
        linePaint: Paint(),
        cornerRadius: 10,
        arrowStyle: const DashedGraphArrow(pattern: [0, 5]),
      );
      final recorder = ui.PictureRecorder();
      final canvas = Canvas(recorder);
      expect(
        () => renderer.drawPath(canvas, [Offset.zero, const Offset(100, 0)]),
        throwsArgumentError,
      );
      final motion = EdgeMotionRenderer();
      final first = motion.metrics(
        'e',
        [Offset.zero, const Offset(100, 0)],
        10,
        renderer,
      );
      expect(
        motion.metrics('e', [Offset.zero, const Offset(100, 0)], 10, renderer),
        same(first),
      );
      expect(first.single.length, 100);
      recorder.endRecording().dispose();
    },
  );
  test(
    'incremental routing preserves stable paths and repairs new obstacles',
    () {
      final delegate = _Router(), router = IncrementalRouter(_Router());
      EdgeRouteRequest request(List<Rect> obstacles) => EdgeRouteRequest(
        source: const Rect.fromLTWH(0, 0, 50, 50),
        target: const Rect.fromLTWH(300, 0, 50, 50),
        orientation: GraphOrientation.leftToRight,
        obstacles: obstacles,
      );
      final first = router.routeAll({'e': request([])})['e']!;
      final second = router.routeAll({
        'e': request([const Rect.fromLTWH(100, 300, 50, 50)]),
      })['e']!;
      expect(second, same(first));
      expect(router.reused, 1);
      final third = router.routeAll({
        'e': request([const Rect.fromLTWH(100, 0, 50, 50)]),
      })['e']!;
      expect(third.points, isNot(first.points));
      expect(third.avoidedObstacles, isTrue);
      expect(router.recomputed, 1);
      expect(delegate.calls, 0);
    },
  );
  testWidgets('edge animation does not reroute or rearrange nodes', (
    tester,
  ) async {
    final c = DiagramController(
      items: ['a', 'b'],
      idProvider: (String s) => s,
      edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
    );
    final router = _Router();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Diagram<String>(
            controller: c,
            duration: Duration.zero,
            router: router,
            edgeMotionProvider: (_) => const EdgeMotion(),
            builder: (d) =>
                SizedBox(width: 100, height: 60, child: Text(d.item)),
          ),
        ),
      ),
    );
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    final calls = router.calls, layout = c.lastLayout;
    for (var i = 0; i < 10; i++) {
      await tester.pump(const Duration(milliseconds: 50));
    }
    expect(router.calls, calls);
    expect(c.lastLayout, same(layout));
    await tester.pumpWidget(const SizedBox());
    c.dispose();
  });
}

class _Router extends OrthogonalEdgeRouter {
  int calls = 0;
  @override
  EdgeRoute route(EdgeRouteRequest r) {
    calls++;
    return super.route(r);
  }
}
