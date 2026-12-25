import 'dart:math' as math;
import 'dart:ui';
import 'package:dgramz/dgramz.dart';

/// A diagram whose drawing is measured.
class Scene<E extends Object> {
  final String family;
  final int number;
  final DiagramDocument<E> document;
  final Map<String, Size> sizes;
  final DiagramLayout layout;
  final GraphOrientation orientation;
  final double spacing, levelSpacing;
  final DiagramRelationships<E> relationships;
  final EdgeRouter router;
  final GroupBoundaryRouting? boundaries;

  /// How large the labels are and where they go, if there are any.
  final (Size, LabelPlacement)? labels;

  Scene(
    this.family,
    this.number, {
    required this.document,
    required this.sizes,
    this.layout = const LayeredLayout(),
    this.orientation = GraphOrientation.topToBottom,
    this.spacing = 32,
    this.levelSpacing = 80,
    required this.relationships,
    this.router = const OrthogonalEdgeRouter(),
    this.boundaries,
    this.labels,
  });

  DiagramGraph get graph => document.graph;
  String get name => '${family}_$number';

  /// Calls [use] with the actual type of the items.
  T typed<T>(T Function<X extends Object>(Scene<X>) use) => use<E>(this);
}

/// Generated graphs of every kind. Add [seed] for ones nobody has looked at.
Iterable<Scene<Object>> scenes(int seed) sync* {
  yield* _trees(seed);
  yield* _forests(seed);
  yield* _acyclic(seed);
  yield* _dense(seed);
  yield* _cyclic(seed);
  yield* _parallel(seed);
  yield* _fixedRanks(seed);
  yield* _grouped(seed);
  yield* _extremeSizes(seed);
  yield* _genograms();
  yield* _tight(seed);
  yield* _tightByHand(seed);
  yield* _labelled(seed);
  yield* _large(seed);
}

Scene<String> _scene(
  String family,
  int number,
  _Builder graph,
  Map<String, Size> sizes, {
  DiagramLayout layout = const LayeredLayout(),
  GraphOrientation? orientation,
  double spacing = 32,
  double levelSpacing = 80,
  DiagramRelationships<String>? relationships,
  EdgeRouter router = const OrthogonalEdgeRouter(),
  GroupBoundaryRouting? boundaries,
  bool labelled = false,
  (Size, LabelPlacement)? labels,
}) => Scene(
  family,
  number,
  document: DiagramDocument(
    items: graph.nodes,
    idOf: (id) => id,
    graph: DiagramGraph(
      nodes: graph.nodes,
      edges: graph.edges,
      groups: graph.groups,
    ),
  ),
  sizes: sizes,
  layout: layout,
  orientation: orientation ?? GraphOrientation.values[number % 4],
  spacing: spacing,
  levelSpacing: levelSpacing,
  relationships: relationships ?? const GraphRelationships(),
  router: router,
  boundaries: boundaries,
  labels: labelled
      ? (
          const Size(54, 18),
          const LabelPlacement(anchor: LabelAnchor.longestSegment),
        )
      : labels,
);

class _Builder {
  final List<String> nodes;
  final List<DiagramEdge> edges = [];
  final List<DiagramGroup> groups = [];
  _Builder([Iterable<String> nodes = const []]) : nodes = [...nodes];
  _Builder.count(int count) : this([for (var i = 0; i < count; i++) 'n$i']);

  void connect(int a, int b) => edges.add(
    DiagramEdge(id: 'e${edges.length}', source: nodes[a], target: nodes[b]),
  );
}

Map<String, Size> _uniform(List<String> ids, Size size) => {
  for (final id in ids) id: size,
};

Map<String, Size> _varied(List<String> ids, math.Random random) => {
  for (final id in ids)
    id: Size(40.0 + random.nextInt(14) * 18, 28.0 + random.nextInt(8) * 12),
};

Map<String, Size> _extreme(List<String> ids, math.Random random) => {
  for (final (i, id) in ids.indexed)
    id: switch (i % 5) {
      0 => const Size(24, 20),
      1 => const Size(340, 36),
      2 => const Size(38, 220),
      3 => const Size(260, 140),
      _ => Size(60.0 + random.nextInt(80), 40.0 + random.nextInt(40)),
    },
};

Iterable<Scene<String>> _trees(int seed) sync* {
  for (var s = 0; s < 15; s++) {
    final random = math.Random(seed + 100 + s);
    final graph = _Builder.count(12 + random.nextInt(55));
    for (var i = 1; i < graph.nodes.length; i++) {
      graph.connect(s.isEven ? random.nextInt(i) : (i - 1) ~/ (2 + s % 3), i);
    }
    final sizes = s % 3 == 0
        ? _extreme(graph.nodes, random)
        : _varied(graph.nodes, random);
    yield _scene('tree_layered', s, graph, sizes, labelled: s % 3 == 0);
    yield _scene(
      'tree_rel',
      s,
      graph,
      sizes,
      layout: const TreeLayout(),
      relationships: const TreeRelationships(),
      labelled: s % 3 == 0,
    );
  }
}

Iterable<Scene<String>> _forests(int seed) sync* {
  for (var s = 0; s < 12; s++) {
    final random = math.Random(seed + 200 + s);
    final graph = _Builder();
    final parts = 2 + random.nextInt(5);
    for (var c = 0; c < parts; c++) {
      final count = c == 0 ? 1 : 2 + random.nextInt(14);
      final base = graph.nodes.length;
      graph.nodes.addAll([for (var i = 0; i < count; i++) 'c${c}_n$i']);
      for (var i = 1; i < count; i++) {
        final parent = random.nextInt(i);
        graph.connect(base + parent, base + i);
        if (s >= 6 && i > 2 && random.nextBool()) {
          final other = random.nextInt(i - 1);
          if (other != parent) graph.connect(base + other, base + i);
        }
      }
    }
    yield _scene(
      'forest',
      s,
      graph,
      _varied(graph.nodes, random),
      labelled: s % 4 == 0,
    );
  }
}

Iterable<Scene<String>> _acyclic(int seed) sync* {
  for (var s = 0; s < 30; s++) {
    final random = math.Random(seed + 300 + s);
    final n = 10 + random.nextInt(45);
    final graph = _Builder.count(n);
    final seen = <(int, int)>{};
    for (var i = 1; i < n; i++) {
      final parent = random.nextInt(i);
      seen.add((parent, i));
      graph.connect(parent, i);
    }
    final extra = (n * (.3 + (s % 5) * .25)).round();
    for (var k = 0; k < extra; k++) {
      final a = random.nextInt(n - 1);
      final b = a + 1 + random.nextInt(n - a - 1);
      if (seen.add((a, b))) graph.connect(a, b);
    }
    yield _scene(
      'dag',
      s,
      graph,
      s % 4 == 0 ? _extreme(graph.nodes, random) : _varied(graph.nodes, random),
      layout: LayeredLayout(ranking: LayerRanking.values[s % 3]),
      labelled: s % 5 == 0,
    );
  }
}

Iterable<Scene<String>> _dense(int seed) sync* {
  for (var s = 0; s < 12; s++) {
    final random = math.Random(seed + 400 + s);
    final n = 8 + random.nextInt(16);
    final graph = _Builder.count(n);
    if (s < 4) {
      // Bipartite.
      for (var i = 0; i < n ~/ 2; i++) {
        for (var j = n ~/ 2; j < n; j++) {
          if (s < 2 || random.nextDouble() < .7) graph.connect(i, j);
        }
      }
    } else {
      _connectRandomly(graph, random, .35);
    }
    yield _scene(
      'dense',
      s,
      graph,
      _uniform(graph.nodes, const Size(84, 44)),
      labelled: s % 3 == 0,
    );
  }
}

void _connectRandomly(
  _Builder graph,
  math.Random random,
  double chance, {
  int reach = 1 << 20,
}) {
  final n = graph.nodes.length;
  for (var i = 0; i < n; i++) {
    for (var j = i + 1; j < math.min(n, i + reach); j++) {
      if (random.nextDouble() < chance) graph.connect(i, j);
    }
  }
}

Iterable<Scene<String>> _cyclic(int seed) sync* {
  for (var s = 0; s < 15; s++) {
    final random = math.Random(seed + 500 + s);
    final n = 8 + random.nextInt(25);
    final graph = _Builder.count(n);
    final seen = <(int, int)>{};
    for (var i = 0; i < n - 1; i++) {
      seen.add((i, i + 1));
      graph.connect(i, i + 1);
    }
    for (var k = 0; k < n; k++) {
      final a = random.nextInt(n), b = random.nextInt(n);
      if (a != b && seen.add((a, b))) graph.connect(a, b);
    }
    yield _scene(
      'cyclic',
      s,
      graph,
      _varied(graph.nodes, random),
      labelled: s % 4 == 0,
    );
  }
}

Iterable<Scene<String>> _parallel(int seed) sync* {
  for (var s = 0; s < 10; s++) {
    final random = math.Random(seed + 600 + s);
    final n = 6 + random.nextInt(12);
    final graph = _Builder.count(n);
    for (var i = 0; i < n - 1; i++) {
      final copies = 1 + random.nextInt(3);
      for (var c = 0; c < copies; c++) {
        graph.connect(i, i + 1);
      }
      if (random.nextBool()) graph.connect(i + 1, i);
    }
    for (var i = 0; i < n; i += 2) {
      graph.connectLoop(i);
      if (s.isEven && i == 0) graph.connectLoop(i);
    }
    yield _scene(
      'parallel',
      s,
      graph,
      _varied(graph.nodes, random),
      labelled: s.isEven,
    );
  }
}

extension on _Builder {
  void connectLoop(int node) => edges.add(
    DiagramEdge(
      id: 'loop_${edges.length}',
      source: nodes[node],
      target: nodes[node],
    ),
  );
}

Iterable<Scene<String>> _fixedRanks(int seed) sync* {
  for (var s = 0; s < 8; s++) {
    final random = math.Random(seed + 700 + s);
    final n = 12 + random.nextInt(16);
    final graph = _Builder.count(n);
    for (var i = 1; i < n; i++) {
      graph.connect(random.nextInt(i), i);
    }
    yield _scene(
      'fixed_ranks',
      s,
      graph,
      _varied(graph.nodes, random),
      layout: LayeredLayout(fixedRanks: {'n0': 1, 'n${n - 1}': n + 2}),
    );
  }
}

Iterable<Scene<String>> _grouped(int seed) sync* {
  for (var s = 0; s < 8; s++) {
    final random = math.Random(seed + 800 + s);
    const n = 16;
    final graph = _Builder.count(n)
      ..groups.addAll([
        DiagramGroup(id: 'g1', members: ['n0', 'n1', 'n2', 'n3']),
        DiagramGroup(
          id: 'g2',
          members: ['n4', 'n5', 'n6', 'n7'],
          parentId: s.isEven ? 'g1' : null,
        ),
        DiagramGroup(id: 'g3', members: ['n8', 'n9', 'n10', 'n11']),
      ]);
    for (var i = 0; i < n - 1; i++) {
      graph.connect(i, i + 1);
      if (i + 4 < n && random.nextBool()) graph.connect(i, i + 4);
    }
    yield _scene(
      'grouped',
      s,
      graph,
      _varied(graph.nodes, random),
      layout: const GroupedLayout(),
      boundaries: s.isEven ? const GroupBoundaryRouting() : null,
    );
  }
}

Iterable<Scene<String>> _extremeSizes(int seed) sync* {
  for (var s = 0; s < 8; s++) {
    final random = math.Random(seed + 900 + s);
    final graph = _Builder.count(16);
    for (var i = 1; i < 16; i++) {
      graph.connect((i - 1) ~/ 2, i);
      if (i > 3 && i % 3 == 0) graph.connect(i - 3, i);
    }
    yield _scene(
      'extreme_sizes',
      s,
      graph,
      _extreme(graph.nodes, random),
      labelled: s.isEven,
    );
  }
}

typedef _Person = ({
  String id,
  String? father,
  String? mother,
  List<String> spouses,
});

/// Three generations with remarriage.
Iterable<Scene<_Person>> _genograms() sync* {
  _Person person(
    String id, {
    String? father,
    String? mother,
    List<String> spouses = const [],
  }) => (id: id, father: father, mother: mother, spouses: spouses);
  for (var s = 0; s < 4; s++) {
    final controller = GenogramController<_Person>(
      items: [
        person('gp1'),
        person('gp2', spouses: ['gp1']),
        person('p1', father: 'gp1', mother: 'gp2'),
        person('p2', spouses: ['p1']),
        person('p3', father: 'gp1', mother: 'gp2'),
        person('p4', spouses: ['p3']),
        person('p5', spouses: ['p1']),
        person('c1', father: 'p1', mother: 'p2'),
        person('c2', father: 'p1', mother: 'p2'),
        person('c3', father: 'p1', mother: 'p5'),
        person('c4', father: 'p4', mother: 'p3'),
        if (s >= 2) person('c5', father: 'p4', mother: 'p3'),
      ],
      idOf: (p) => p.id,
      fatherOf: (p) => p.father,
      motherOf: (p) => p.mother,
      spousesOf: (p) => p.spouses,
      orientation: s.isEven
          ? GraphOrientation.topToBottom
          : GraphOrientation.leftToRight,
    );
    for (final node in controller.nodes) {
      node.size = const Size(90, 56);
    }
    controller.performLayout();
    yield Scene(
      'genogram',
      s,
      document: controller.sceneDocument,
      sizes: {for (final node in controller.nodes) node.id: node.size},
      layout: _FixedLayout({
        for (final node in controller.nodes) node.id: node.position,
      }),
      orientation: controller.orientation,
      relationships: controller.relationships,
    );
    controller.dispose();
  }
}

Iterable<Scene<String>> _tight(int seed) sync* {
  for (var s = 0; s < 10; s++) {
    final random = math.Random(seed + 1000 + s);
    final graph = _Builder.count(15 + random.nextInt(25));
    _connectRandomly(graph, random, s.isEven ? .22 : .14);
    final sizes = {
      for (final id in graph.nodes)
        id: Size(60.0 + random.nextInt(80), 34.0 + random.nextInt(30)),
    };
    for (final ranking in LayerRanking.values) {
      yield _scene(
        'rank_${ranking.name}',
        s,
        graph,
        sizes,
        layout: LayeredLayout(ranking: ranking),
        orientation: GraphOrientation.topToBottom,
        spacing: 10,
        levelSpacing: 28,
      );
    }
    yield _scene(
      'shared_ports',
      s,
      graph,
      sizes,
      orientation: GraphOrientation.topToBottom,
      spacing: 24,
      levelSpacing: 48,
      router: const OrthogonalEdgeRouter(distributePorts: false),
    );
  }
}

/// Nodes a few pixels apart, as people leave them.
Iterable<Scene<String>> _tightByHand(int seed) sync* {
  for (var s = 0; s < 25; s++) {
    final random = math.Random(seed + 2000 + s);
    final graph = _Builder.count(18);
    final positions = <String, Offset>{}, sizes = <String, Size>{};
    for (final (i, id) in graph.nodes.indexed) {
      sizes[id] = Size(70.0 + random.nextInt(30), 36.0 + random.nextInt(14));
      positions[id] = Offset(
        i % 6 * 105.0 + random.nextInt(6),
        i ~/ 6 * 56.0 + random.nextInt(5),
      );
    }
    _connectRandomly(graph, random, .25);
    yield _scene(
      'by_hand',
      s,
      graph,
      sizes,
      layout: _FixedLayout(positions),
      orientation: GraphOrientation.topToBottom,
      router: const OrthogonalEdgeRouter(clearance: 12),
    );
  }
}

class _FixedLayout extends DiagramLayout {
  final Map<String, Offset> positions;
  const _FixedLayout(this.positions);
  @override
  LayoutResult computeLayout(LayoutRequest request) =>
      LayoutResult(positions: positions, sizes: request.sizes);
}

Iterable<Scene<String>> _labelled(int seed) sync* {
  for (var s = 0; s < 6; s++) {
    final random = math.Random(seed + 3000 + s);
    final graph = _Builder.count(16);
    _connectRandomly(graph, random, .4, reach: 5);
    for (final anchor in LabelAnchor.values) {
      yield _scene(
        'label_${anchor.name}',
        s,
        graph,
        _uniform(graph.nodes, const Size(84, 42)),
        orientation: GraphOrientation.topToBottom,
        spacing: 24,
        levelSpacing: 48,
        labels: (
          const Size(44, 16),
          LabelPlacement(
            anchor: anchor,
            rotation: s.isOdd ? LabelRotation.followEdge : LabelRotation.none,
          ),
        ),
      );
    }
  }
}

Iterable<Scene<String>> _large(int seed) sync* {
  for (final n in [80, 150]) {
    final random = math.Random(seed + 4000 + n);
    final graph = _Builder.count(n);
    final seen = <(int, int)>{};
    for (var i = 0; i < n; i++) {
      final count = 1 + random.nextInt(3);
      for (var k = 0; k < count; k++) {
        final j = i + 1 + random.nextInt(math.min(12, n - i - 1).clamp(1, n));
        if (j < n && seen.add((i, j))) graph.connect(i, j);
      }
    }
    yield _scene(
      'large_dag',
      n,
      graph,
      _uniform(graph.nodes, const Size(110, 48)),
      orientation: GraphOrientation.topToBottom,
      spacing: 24,
      levelSpacing: 48,
    );
  }
}
