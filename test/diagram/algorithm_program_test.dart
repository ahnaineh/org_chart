import 'dart:math' as math;
import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/layouts/force_tree.dart';

void main() {
  test('Barnes-Hut approximates exact forces with far fewer interactions', () {
    final random = math.Random(73);
    final points = {
      for (var i = 0; i < 1000; i++)
        '$i': Offset(random.nextDouble() * 10000, random.nextDouble() * 10000),
    };
    final tree = ForceTree(points), exact = ForceTree(points);
    var error = 0.0, magnitude = 0.0;
    for (final e in points.entries) {
      final a = tree.repulsion(e.key, e.value, 100, .5),
          b = exact.repulsion(e.key, e.value, 100, 0);
      error += (a - b).distance;
      magnitude += b.distance;
    }
    expect(error / magnitude, lessThan(.03));
    expect(tree.interactions, lessThan(exact.interactions ~/ 3));
    final coincident = ForceTree({'a': Offset.zero, 'b': Offset.zero});
    expect(
      coincident.repulsion('a', Offset.zero, 1, .7),
      -coincident.repulsion('b', Offset.zero, 1, .7),
    );
  });
  test('force layout is deterministic and packs measured rectangles', () {
    final graph = DiagramGraph(
      nodes: [for (var i = 0; i < 150; i++) '$i'],
      edges: [
        for (var i = 1; i < 150; i++)
          DiagramEdge(id: 'e$i', source: '${i - 1}', target: '$i'),
      ],
    );
    final request = LayoutRequest(
      graph: graph,
      sizes: {
        for (final id in graph.nodeIds)
          id: Size(30 + (int.parse(id) % 5) * 20, 40),
      },
      spacing: 8,
    );
    const algorithm = ForceDirectedLayout(iterations: 20);
    final result = algorithm.layout(request);
    expect(algorithm.layout(request).positions, result.positions);
    final rects = [
      for (final e in result.positions.entries)
        (e.value & request.sizes[e.key]!).inflate(3.99),
    ];
    for (var i = 0; i < rects.length; i++) {
      for (var j = i + 1; j < rects.length; j++) {
        expect(rects[i].overlaps(rects[j]), isFalse);
      }
    }
  });
  test(
    'registry supports nested custom configuration and rejects ambiguity',
    () {
      final registry = LayoutRegistry.builtins();
      registry.register(
        LayoutCodec<_Custom>(
          id: 'custom',
          encode: (a) => {'x': a.x},
          decode: (c) => _Custom((c['x'] as num).toDouble()),
        ),
      );
      final decoded =
          registry.decode(
                registry.encode(
                  GroupedLayout(
                    inner: const _Custom(42),
                    outer: const TreeLayout(),
                  ),
                ),
              )
              as GroupedLayout;
      expect((decoded.inner as _Custom).x, 42);
      expect(
        () => registry.register(
          LayoutCodec<_Custom>(
            id: 'custom',
            encode: (_) => {},
            decode: (_) => const _Custom(0),
          ),
        ),
        throwsArgumentError,
      );
      expect(() => registry.decode({'type': 'missing'}), throwsFormatException);
    },
  );
  test(
    'default scheduler terminates cancelled native work and remains usable',
    () async {
      final scheduler = LayoutScheduler();
      final r = LayoutRequest(
        graph: DiagramGraph(nodes: ['a']),
        sizes: {'a': const Size(20, 20)},
      );
      final running = scheduler.schedule(const _Endless(), r);
      scheduler.cancel();
      expect(await running.timeout(const Duration(seconds: 5)), isNull);
      expect(await scheduler.schedule(const TreeLayout(), r), isNotNull);
      scheduler.dispose();
    },
  );
  test('topology policies also apply when sockets are not configured', () {
    final c = DiagramController(
      items: ['a'],
      idProvider: (String s) => s,
      connectionPolicy: const ConnectionPolicy(allowSelfLoops: false),
    );
    expect(
      () => c.connect(const DiagramEdge(id: 'e', source: 'a', target: 'a')),
      throwsA(isA<ConnectionRejected>()),
    );
    c.dispose();
  });
}

class _Custom extends DiagramLayout {
  final double x;
  const _Custom(this.x);
  @override
  LayoutResult computeLayout(LayoutRequest r) => LayoutResult(
    positions: {for (final id in r.graph.nodeIds) id: Offset(x, 0)},
    sizes: r.sizes,
  );
}

class _Endless extends DiagramLayout {
  const _Endless();
  @override
  LayoutResult computeLayout(LayoutRequest r) {
    while (true) {}
  }
}
