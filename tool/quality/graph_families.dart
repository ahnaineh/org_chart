// ignore_for_file: avoid_print, unused_import, unnecessary_import, unused_element_parameter, no_leading_underscores_for_local_identifiers
// Head-to-head quality fuzzer runnable inside either org_chart_orig or new/org_chart.
// Invoke with: OUT_JSON=/path/out.json RENDER_DIR=/path/imgs flutter test --no-pub <this_file>
import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;
import 'dart:ui' as ui;

import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/common/edge_label_layout.dart';
import 'package:dgramz/src/common/edge_stroke_plan.dart';
import 'package:dgramz/src/common/label_routing_optimizer.dart';
import 'package:dgramz/src/common/path_collision.dart';
import 'package:dgramz/src/diagram/relationships/relationship_layout.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';
import 'package:dgramz/src/diagram/routing/route_quality.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

class _CaseSpec {
  final String name;
  final String family;
  final DiagramGraph graph;
  final Map<String, Size> sizes;
  final DiagramLayout layout;
  final GraphOrientation orientation;
  final bool treeRelationships;
  final bool withLabels;
  final EdgeLabelAnchor labelAnchor;
  final double spacing;
  final double runSpacing;
  final GroupBoundaryRouting? boundaryRouting;

  _CaseSpec({
    required this.name,
    required this.family,
    required this.graph,
    required this.sizes,
    required this.layout,
    this.orientation = GraphOrientation.topToBottom,
    this.treeRelationships = false,
    this.withLabels = false,
    this.labelAnchor = EdgeLabelAnchor.longestSegment,
    this.spacing = 32,
    this.runSpacing = 80,
    this.boundaryRouting,
  });
}

List<_CaseSpec> _buildCases() {
  final cases = <_CaseSpec>[];

  Map<String, Size> uniformSizes(
    List<String> ids, [
    Size s = const Size(90, 48),
  ]) => {for (final id in ids) id: s};

  Map<String, Size> variedSizes(List<String> ids, math.Random rng) => {
    for (final id in ids)
      id: Size(
        (40 + rng.nextInt(14) * 18).toDouble(),
        (28 + rng.nextInt(8) * 12).toDouble(),
      ),
  };

  Map<String, Size> extremeSizes(List<String> ids, math.Random rng) => {
    for (var i = 0; i < ids.length; i++)
      ids[i]: switch (i % 5) {
        0 => const Size(24, 20),
        1 => const Size(340, 36),
        2 => const Size(38, 220),
        3 => const Size(260, 140),
        _ => Size(60.0 + rng.nextInt(80), 40.0 + rng.nextInt(40)),
      },
  };

  // 1. Random Trees (with TreeLayout + TreeRelationships AND LayeredLayout + GraphRelationships)
  for (var seed = 0; seed < 15; seed++) {
    final rng = math.Random(100 + seed);
    final n = 12 + rng.nextInt(55);
    final ids = [for (var i = 0; i < n; i++) 'n$i'];
    final edges = <DiagramEdge>[];
    for (var i = 1; i < n; i++) {
      final parent = seed.isEven ? rng.nextInt(i) : (i - 1) ~/ (2 + seed % 3);
      edges.add(DiagramEdge(id: 'e$i', source: 'n$parent', target: 'n$i'));
    }
    final g = DiagramGraph(nodes: ids, edges: edges);
    final sz = seed % 3 == 0 ? extremeSizes(ids, rng) : variedSizes(ids, rng);
    final orient = GraphOrientation.values[seed % 4];
    cases.add(
      _CaseSpec(
        name: 'tree_layered_$seed',
        family: 'tree_layered',
        graph: g,
        sizes: sz,
        layout: const LayeredLayout(),
        orientation: orient,
        withLabels: seed % 3 == 0,
      ),
    );
    cases.add(
      _CaseSpec(
        name: 'tree_rel_$seed',
        family: 'tree_rel',
        graph: g,
        sizes: sz,
        layout: const TreeLayout(),
        orientation: orient,
        treeRelationships: true,
        withLabels: seed % 3 == 0,
      ),
    );
  }

  // 2. Forests & Disconnected components + isolated singletons
  for (var seed = 0; seed < 12; seed++) {
    final rng = math.Random(200 + seed);
    final ids = <String>[];
    final edges = <DiagramEdge>[];
    var eid = 0;
    final compCount = 2 + rng.nextInt(5);
    for (var c = 0; c < compCount; c++) {
      final sz = c == 0 ? 1 : (2 + rng.nextInt(14));
      final base = ids.length;
      for (var i = 0; i < sz; i++) {
        ids.add('c${c}_n$i');
      }
      for (var i = 1; i < sz; i++) {
        final p = rng.nextInt(i);
        edges.add(
          DiagramEdge(
            id: 'e${eid++}',
            source: ids[base + p],
            target: ids[base + i],
          ),
        );
        if (seed >= 6 && i > 2 && rng.nextBool()) {
          final q = rng.nextInt(i - 1);
          if (q != p) {
            edges.add(
              DiagramEdge(
                id: 'e${eid++}',
                source: ids[base + q],
                target: ids[base + i],
              ),
            );
          }
        }
      }
    }
    cases.add(
      _CaseSpec(
        name: 'forest_disconn_$seed',
        family: 'forest_disconnected',
        graph: DiagramGraph(nodes: ids, edges: edges),
        sizes: variedSizes(ids, rng),
        layout: const LayeredLayout(),
        orientation: GraphOrientation.values[seed % 4],
        withLabels: seed % 4 == 0,
      ),
    );
  }

  // 3. Random DAGs (sparse, medium, skip-edges, diamonds)
  for (var seed = 0; seed < 30; seed++) {
    final rng = math.Random(300 + seed);
    final n = 10 + rng.nextInt(45);
    final ids = [for (var i = 0; i < n; i++) 'n$i'];
    final edges = <DiagramEdge>[];
    final seen = <(int, int)>{};
    var eid = 0;
    for (var i = 1; i < n; i++) {
      final p = rng.nextInt(i);
      seen.add((p, i));
      edges.add(DiagramEdge(id: 'e${eid++}', source: 'n$p', target: 'n$i'));
    }
    final extra = (n * (0.3 + (seed % 5) * 0.25)).round();
    for (var k = 0; k < extra; k++) {
      final a = rng.nextInt(n - 1);
      final b = a + 1 + rng.nextInt(n - a - 1);
      if (seen.add((a, b))) {
        edges.add(DiagramEdge(id: 'e${eid++}', source: 'n$a', target: 'n$b'));
      }
    }
    final ranking = LayerRanking.values[seed % 3];
    cases.add(
      _CaseSpec(
        name: 'dag_$seed',
        family: 'dag',
        graph: DiagramGraph(nodes: ids, edges: edges),
        sizes: seed % 4 == 0 ? extremeSizes(ids, rng) : variedSizes(ids, rng),
        layout: LayeredLayout(ranking: ranking),
        orientation: GraphOrientation.values[seed % 4],
        withLabels: seed % 5 == 0,
      ),
    );
  }

  // 4. Dense graphs & bipartite
  for (var seed = 0; seed < 12; seed++) {
    final rng = math.Random(400 + seed);
    final n = 8 + rng.nextInt(16);
    final ids = [for (var i = 0; i < n; i++) 'n$i'];
    final edges = <DiagramEdge>[];
    var eid = 0;
    if (seed < 4) {
      // Complete/dense bipartite
      final left = n ~/ 2;
      for (var i = 0; i < left; i++) {
        for (var j = left; j < n; j++) {
          if (seed < 2 || rng.nextDouble() < 0.7) {
            edges.add(
              DiagramEdge(id: 'e${eid++}', source: 'n$i', target: 'n$j'),
            );
          }
        }
      }
    } else {
      for (var i = 0; i < n; i++) {
        for (var j = i + 1; j < n; j++) {
          if (rng.nextDouble() < 0.35) {
            edges.add(
              DiagramEdge(id: 'e${eid++}', source: 'n$i', target: 'n$j'),
            );
          }
        }
      }
    }
    cases.add(
      _CaseSpec(
        name: 'dense_$seed',
        family: 'dense',
        graph: DiagramGraph(nodes: ids, edges: edges),
        sizes: uniformSizes(ids, const Size(84, 44)),
        layout: const LayeredLayout(),
        orientation: GraphOrientation.values[seed % 4],
        withLabels: seed % 3 == 0,
      ),
    );
  }

  // 5. Cyclic graphs (SCCs, feedback edges, mutual 2-cycles)
  for (var seed = 0; seed < 15; seed++) {
    final rng = math.Random(500 + seed);
    final n = 8 + rng.nextInt(25);
    final ids = [for (var i = 0; i < n; i++) 'n$i'];
    final edges = <DiagramEdge>[];
    final seen = <(int, int)>{};
    var eid = 0;
    // Create backbone + back-edges
    for (var i = 0; i < n - 1; i++) {
      seen.add((i, i + 1));
      edges.add(
        DiagramEdge(id: 'e${eid++}', source: 'n$i', target: 'n${i + 1}'),
      );
    }
    for (var k = 0; k < n; k++) {
      final a = rng.nextInt(n);
      final b = rng.nextInt(n);
      if (a != b && seen.add((a, b))) {
        edges.add(DiagramEdge(id: 'e${eid++}', source: 'n$a', target: 'n$b'));
      }
    }
    cases.add(
      _CaseSpec(
        name: 'cyclic_$seed',
        family: 'cyclic',
        graph: DiagramGraph(nodes: ids, edges: edges),
        sizes: variedSizes(ids, rng),
        layout: const LayeredLayout(),
        orientation: GraphOrientation.values[seed % 4],
        withLabels: seed % 4 == 0,
      ),
    );
  }

  // 6. Parallel edges & Self loops
  for (var seed = 0; seed < 10; seed++) {
    final rng = math.Random(600 + seed);
    final n = 6 + rng.nextInt(12);
    final ids = [for (var i = 0; i < n; i++) 'n$i'];
    final edges = <DiagramEdge>[];
    var eid = 0;
    for (var i = 0; i < n - 1; i++) {
      final copies = 1 + rng.nextInt(3);
      for (var c = 0; c < copies; c++) {
        edges.add(
          DiagramEdge(id: 'e${eid++}', source: 'n$i', target: 'n${i + 1}'),
        );
      }
      if (rng.nextBool()) {
        edges.add(
          DiagramEdge(id: 'e${eid++}', source: 'n${i + 1}', target: 'n$i'),
        );
      }
    }
    for (var i = 0; i < n; i += 2) {
      edges.add(DiagramEdge(id: 'loop_${eid++}', source: 'n$i', target: 'n$i'));
      if (seed.isEven && i == 0) {
        edges.add(
          DiagramEdge(id: 'loop_${eid++}', source: 'n$i', target: 'n$i'),
        );
      }
    }
    cases.add(
      _CaseSpec(
        name: 'parallel_loops_$seed',
        family: 'parallel_loops',
        graph: DiagramGraph(nodes: ids, edges: edges),
        sizes: variedSizes(ids, rng),
        layout: const LayeredLayout(),
        orientation: GraphOrientation.values[seed % 4],
        withLabels: seed % 2 == 0,
      ),
    );
  }

  // 7. Fixed ranks (including gaps and multi-node pinned ranks)
  for (var seed = 0; seed < 8; seed++) {
    final rng = math.Random(700 + seed);
    final n = 12 + rng.nextInt(16);
    final ids = [for (var i = 0; i < n; i++) 'n$i'];
    final edges = <DiagramEdge>[];
    var eid = 0;
    for (var i = 1; i < n; i++) {
      edges.add(
        DiagramEdge(
          id: 'e${eid++}',
          source: 'n${rng.nextInt(i)}',
          target: 'n$i',
        ),
      );
    }
    final fixed = <String, int>{'n0': 1, 'n${n - 1}': n + 2};
    cases.add(
      _CaseSpec(
        name: 'fixed_ranks_$seed',
        family: 'fixed_ranks',
        graph: DiagramGraph(nodes: ids, edges: edges),
        sizes: variedSizes(ids, rng),
        layout: LayeredLayout(fixedRanks: fixed),
        orientation: GraphOrientation.values[seed % 4],
      ),
    );
  }

  // 8. Grouped layouts (nested groups + cross-group edges)
  for (var seed = 0; seed < 8; seed++) {
    final rng = math.Random(800 + seed);
    final n = 16;
    final ids = [for (var i = 0; i < n; i++) 'n$i'];
    final edges = <DiagramEdge>[];
    var eid = 0;
    for (var i = 0; i < n - 1; i++) {
      edges.add(
        DiagramEdge(id: 'e${eid++}', source: 'n$i', target: 'n${i + 1}'),
      );
      if (i + 4 < n && rng.nextBool()) {
        edges.add(
          DiagramEdge(id: 'e${eid++}', source: 'n$i', target: 'n${i + 4}'),
        );
      }
    }
    final groups = [
      DiagramGroup(id: 'g1', members: ['n0', 'n1', 'n2', 'n3']),
      DiagramGroup(
        id: 'g2',
        members: ['n4', 'n5', 'n6', 'n7'],
        parentId: seed.isEven ? 'g1' : null,
      ),
      DiagramGroup(id: 'g3', members: ['n8', 'n9', 'n10', 'n11']),
    ];
    cases.add(
      _CaseSpec(
        name: 'grouped_$seed',
        family: 'grouped',
        graph: DiagramGraph(nodes: ids, edges: edges, groups: groups),
        sizes: variedSizes(ids, rng),
        layout: const GroupedLayout(),
        orientation: GraphOrientation.values[seed % 4],
        boundaryRouting: seed.isEven ? const GroupBoundaryRouting() : null,
      ),
    );
  }

  // 9. Extreme node sizes + port-sliding adversarial setups
  for (var seed = 0; seed < 8; seed++) {
    final rng = math.Random(900 + seed);
    final n = 16;
    final ids = [for (var i = 0; i < n; i++) 'n$i'];
    final edges = <DiagramEdge>[];
    var eid = 0;
    for (var i = 1; i < n; i++) {
      edges.add(
        DiagramEdge(id: 'e${eid++}', source: 'n${(i - 1) ~/ 2}', target: 'n$i'),
      );
      if (i > 3 && i % 3 == 0) {
        edges.add(
          DiagramEdge(id: 'e${eid++}', source: 'n${i - 3}', target: 'n$i'),
        );
      }
    }
    cases.add(
      _CaseSpec(
        name: 'extreme_sizes_$seed',
        family: 'extreme_sizes',
        graph: DiagramGraph(nodes: ids, edges: edges),
        sizes: extremeSizes(ids, rng),
        layout: const LayeredLayout(),
        orientation: GraphOrientation.values[seed % 4],
        withLabels: seed % 2 == 0,
      ),
    );
  }

  return cases;
}

Future<void> _renderScenePng(
  String path,
  Map<String, Rect> rects,
  List<EdgeInfo<String>> edges,
  Map<String, EdgeLabelPlacement> labels,
  Rect bounds,
) async {
  const pad = 40.0;
  final w = (bounds.width + pad * 2).clamp(200.0, 2400.0);
  final h = (bounds.height + pad * 2).clamp(200.0, 2400.0);
  final sx = w / (bounds.width + pad * 2);
  final sy = h / (bounds.height + pad * 2);
  final scale = math.min(1.0, math.min(sx, sy));
  final imgW = ((bounds.width + pad * 2) * scale).ceil().clamp(64, 2400);
  final imgH = ((bounds.height + pad * 2) * scale).ceil().clamp(64, 2400);

  final rec = ui.PictureRecorder();
  final canvas = Canvas(rec);
  canvas.drawRect(
    Rect.fromLTWH(0, 0, imgW.toDouble(), imgH.toDouble()),
    Paint()..color = Colors.white,
  );
  canvas.scale(scale);
  canvas.translate(-bounds.left + pad, -bounds.top + pad);

  final edgePaint = Paint()
    ..color = const Color(0xff1565c0)
    ..strokeWidth = 1.8
    ..style = PaintingStyle.stroke;
  final badPaint = Paint()
    ..color = const Color(0xffd32f2f)
    ..strokeWidth = 2.6
    ..style = PaintingStyle.stroke;

  final nodeRects = rects.values.toList();
  for (final e in edges) {
    if (e.points.length < 2) continue;
    final p = Path()..moveTo(e.points.first.dx, e.points.first.dy);
    for (final pt in e.points.skip(1)) {
      p.lineTo(pt.dx, pt.dy);
    }
    final bad =
        !pathAvoidsRectangles(e.points, nodeRects) ||
        e.data['avoidedObstacles'] == false;
    canvas.drawPath(p, bad ? badPaint : edgePaint);
  }

  final fill = Paint()..color = const Color(0xffeef4fa);
  final stroke = Paint()
    ..color = const Color(0xff37474f)
    ..strokeWidth = 1.5
    ..style = PaintingStyle.stroke;
  for (final entry in rects.entries) {
    canvas.drawRect(entry.value, fill);
    canvas.drawRect(entry.value, stroke);
  }

  final lblFill = Paint()..color = const Color(0xccfff9c4);
  final lblStroke = Paint()
    ..color = const Color(0xfff57f17)
    ..strokeWidth = 1.0
    ..style = PaintingStyle.stroke;
  for (final p in labels.values) {
    canvas.drawRect(p.bounds, lblFill);
    canvas.drawRect(p.bounds, lblStroke);
  }

  final pic = rec.endRecording();
  final img = await pic.toImage(imgW, imgH);
  final bytes = await img.toByteData(format: ui.ImageByteFormat.png);
  if (bytes != null) {
    File(path).writeAsBytesSync(bytes.buffer.asUint8List());
  }
  img.dispose();
  pic.dispose();
}

void main() {
  test('quality fuzzer across graph families + genograms', () async {
    final outPath =
        Platform.environment['OUT_JSON'] ??
        '/tmp/neon-dgramz.LNKOez/fuzz_out.json';
    final renderList = (Platform.environment['RENDER_CASES'] ?? '')
        .split(',')
        .where((s) => s.isNotEmpty)
        .toSet();
    final renderDir = Platform.environment['RENDER_DIR'];

    final cases = _buildCases();
    final results = <String, Object?>{};
    final linePaint = Paint()
      ..color = Colors.black
      ..strokeWidth = 1.5
      ..style = PaintingStyle.stroke;

    for (final c in cases) {
      try {
        final req = LayoutRequest(
          graph: c.graph,
          sizes: c.sizes,
          orientation: c.orientation,
          spacing: c.spacing,
          runSpacing: c.runSpacing,
        );
        final layoutRes = c.layout.layout(req);
        final nodes = <String, Node<String>>{
          for (final id in c.graph.nodeIds)
            id: Node<String>(
              data: id,
              size: c.sizes[id]!,
              position: layoutRes.positions[id]!,
              renderPosition: layoutRes.positions[id]!,
            ),
        };
        var nonFinite = 0;
        final rects = <String, Rect>{};
        for (final e in nodes.entries) {
          final r = e.value.position & e.value.size;
          if (!r.isFinite) nonFinite++;
          rects[e.key] = r;
        }
        var nodeOverlaps = 0;
        final rectList = rects.values.toList();
        for (var i = 0; i < rectList.length; i++) {
          for (var j = i + 1; j < rectList.length; j++) {
            if (rectList[i].overlaps(rectList[j])) nodeOverlaps++;
          }
        }
        final rels = c.treeRelationships
            ? const TreeRelationships<String>()
            : const GraphRelationships<String>();
        final doc = DiagramDocument<String>(
          items: c.graph.nodeIds,
          idProvider: (s) => s,
          graph: c.graph,
        );
        final desc = rels.describe(
          RelationshipContext(
            document: doc,
            visibleIds: c.graph.nodeIds.toSet(),
            feedbackEdges: layoutRes.feedbackEdges,
          ),
        );
        final rl = RelationshipLayout(router: const OrthogonalEdgeRouter());
        final routed = rl.build<String>(
          relationships: desc,
          nodes: nodes,
          orientation: c.orientation,
          idProvider: (s) => s,
          canvasSize: layoutRes.bounds.size,
          groupBounds: layoutRes.groupBounds,
          groups: c.graph.groups,
          boundaryRouting: c.boundaryRouting,
        );
        var finalEdges = routed;
        Map<String, EdgeLabelPlacement> labelPlacements = {};
        int remainingConflicts = 0, routeConflicts = 0, placementConflicts = 0;
        if (c.withLabels) {
          final labelSizes = {for (final e in routed) e.id: const Size(54, 18)};
          final opt = LabelRoutingOptimizer.solve<String>(
            initial: routed,
            reroute: (obs) => rl.build<String>(
              relationships: desc,
              nodes: nodes,
              orientation: c.orientation,
              idProvider: (s) => s,
              canvasSize: layoutRes.bounds.size,
              labelObstacles: obs,
              groupBounds: layoutRes.groupBounds,
              groups: c.graph.groups,
              boundaryRouting: c.boundaryRouting,
            ),
            labelSizes: labelSizes,
            nodeBounds: rectList,
            graphSize: layoutRes.bounds.size,
            config: EdgeLabelConfig(
              anchor: c.labelAnchor,
              clampToBounds: false,
            ),
            linePaint: linePaint,
          );
          finalEdges = opt.edges;
          labelPlacements = opt.labels;
          remainingConflicts = opt.remainingConflicts;
          routeConflicts = opt.routeConflicts;
          placementConflicts = opt.placementConflicts;
        }

        final strokes = EdgeStrokePlan<String>.build(
          geometry: finalEdges,
          linePaint: linePaint,
        );
        final physicalList = [
          ...strokes.terminalPoints.values,
          ...strokes.sharedStrokes.map((s) => s.$1),
        ];
        final q = RouteQuality.measure(physicalList);
        var routeNodeHits = 0;
        var avoidedFalse = 0;
        var portOffBoundary = 0;
        for (final e in finalEdges) {
          if (e.points.any((p) => !p.isFinite)) nonFinite++;
          if (!pathAvoidsRectangles(e.points, rectList)) routeNodeHits++;
          if (e.data['avoidedObstacles'] == false) avoidedFalse++;
          if (e.points.length >= 2) {
            final sr = rects[e.source.data]!;
            final tr = rects[e.target.data]!;
            bool onBoundary(Offset p, Rect r) =>
                (p.dx >= r.left - 0.5 &&
                    p.dx <= r.right + 0.5 &&
                    p.dy >= r.top - 0.5 &&
                    p.dy <= r.bottom + 0.5) &&
                ((p.dx - r.left).abs() <= 0.5 ||
                    (p.dx - r.right).abs() <= 0.5 ||
                    (p.dy - r.top).abs() <= 0.5 ||
                    (p.dy - r.bottom).abs() <= 0.5);
            if (!onBoundary(e.points.first, sr) ||
                !onBoundary(e.points.last, tr)) {
              portOffBoundary++;
            }
          }
        }
        var labelNodeHits = 0, labelLabelHits = 0, labelRouteHits = 0;
        final lpList = labelPlacements.entries.toList();
        for (var i = 0; i < lpList.length; i++) {
          final r = lpList[i].value.bounds;
          if (rectList.any(r.overlaps)) labelNodeHits++;
          for (var j = i + 1; j < lpList.length; j++) {
            if (r.overlaps(lpList[j].value.bounds)) labelLabelHits++;
          }
          for (final p in strokes.physicalPaths) {
            if (p.owners.contains(lpList[i].key)) continue;
            if (pathIntersectsRect(p.points, r)) labelRouteHits++;
          }
        }
        int? layerCrossings;
        for (final d in layoutRes.diagnostics) {
          if (d.startsWith('Layer crossings: ')) {
            layerCrossings = int.tryParse(
              d.substring('Layer crossings: '.length),
            );
          }
        }
        if (renderDir != null && renderList.contains(c.name)) {
          Directory(renderDir).createSync(recursive: true);
          await _renderScenePng(
            '$renderDir/${c.name}.png',
            rects,
            finalEdges,
            labelPlacements,
            layoutRes.bounds,
          );
        }
        results[c.name] = {
          'family': c.family,
          'nodes': c.graph.nodeIds.length,
          'edges': c.graph.edges.length,
          'orientation': c.orientation.name,
          'withLabels': c.withLabels,
          'nonFinite': nonFinite,
          'nodeOverlaps': nodeOverlaps,
          'boundsW': double.parse(layoutRes.bounds.width.toStringAsFixed(1)),
          'boundsH': double.parse(layoutRes.bounds.height.toStringAsFixed(1)),
          'area': double.parse(
            (layoutRes.bounds.width * layoutRes.bounds.height).toStringAsFixed(
              1,
            ),
          ),
          'layerCrossings': layerCrossings,
          'routeCrossings': q.crossings,
          'routeContacts': q.contacts,
          'routeOverlap': double.parse(q.overlap.toStringAsFixed(2)),
          'routeBends': q.bends,
          'routeLength': double.parse(q.length.toStringAsFixed(1)),
          'routeNodeHits': routeNodeHits,
          'avoidedFalse': avoidedFalse,
          'portOffBoundary': portOffBoundary,
          'remainingConflicts': remainingConflicts,
          'routeConflicts': routeConflicts,
          'placementConflicts': placementConflicts,
          'labelNodeHits': labelNodeHits,
          'labelLabelHits': labelLabelHits,
          'labelRouteHits': labelRouteHits,
          'proximity': q.proximity,
          ...readability(
            c.graph.edges.map((e) => (e.source, e.target)),
            rects,
            {
              for (final e in finalEdges)
                (e.source.data, e.target.data): [
                  for (final o in finalEdges)
                    if (o.source.data == e.source.data &&
                        o.target.data == e.target.data)
                      o.points,
                ],
            },
            c.orientation.isVertical,
          ),
        };
      } catch (e, st) {
        results[c.name] = {
          'family': c.family,
          'error': '$e',
          'stack': '$st'.split('\n').take(6).join('\n'),
        };
      }
    }

    // 10. Genogram families (3 generations + remarriage + twins)
    for (var gSeed = 0; gSeed < 4; gSeed++) {
      final people = [
        _GPerson('gp1', name: 'GP1', gender: Gender.male),
        _GPerson('gp2', name: 'GP2', gender: Gender.female, spouses: ['gp1']),
        _GPerson(
          'p1',
          name: 'P1',
          gender: Gender.male,
          father: 'gp1',
          mother: 'gp2',
        ),
        _GPerson('p2', name: 'P2', gender: Gender.female, spouses: ['p1']),
        _GPerson(
          'p3',
          name: 'P3',
          gender: Gender.female,
          father: 'gp1',
          mother: 'gp2',
        ),
        _GPerson('p4', name: 'P4', gender: Gender.male, spouses: ['p3']),
        _GPerson('p5', name: 'P5', gender: Gender.female, spouses: ['p1']),
        _GPerson(
          'c1',
          name: 'C1',
          gender: Gender.male,
          father: 'p1',
          mother: 'p2',
        ),
        _GPerson(
          'c2',
          name: 'C2',
          gender: Gender.female,
          father: 'p1',
          mother: 'p2',
        ),
        _GPerson(
          'c3',
          name: 'C3',
          gender: Gender.male,
          father: 'p1',
          mother: 'p5',
        ),
        _GPerson(
          'c4',
          name: 'C4',
          gender: Gender.female,
          father: 'p4',
          mother: 'p3',
        ),
        if (gSeed >= 2)
          _GPerson(
            'c5',
            name: 'C5',
            gender: Gender.male,
            father: 'p4',
            mother: 'p3',
          ),
      ];
      final gc = GenogramController<_GPerson>(
        items: people,
        idProvider: (p) => p.id,
        fatherProvider: (p) => p.father,
        motherProvider: (p) => p.mother,
        spousesProvider: (p) => p.spouses,
        genderProvider: (p) => p.gender == Gender.male ? 0 : 1,
        axis: gSeed.isEven ? GraphAxis.vertical : GraphAxis.horizontal,
      );
      for (final n in gc.nodes) {
        n.size = const Size(90, 56);
      }
      gc.performLayout();
      for (final n in gc.visibleNodes) {
        n.renderPosition = n.position;
      }
      final rects = {
        for (final n in gc.visibleNodes) n.data.id: n.position & n.size,
      };
      final rectList = rects.values.toList();
      var nodeOverlaps = 0;
      for (var i = 0; i < rectList.length; i++) {
        for (var j = i + 1; j < rectList.length; j++) {
          if (rectList[i].overlaps(rectList[j])) nodeOverlaps++;
        }
      }
      final desc =
          GenogramRelationships<_GPerson>(
            fatherProvider: (p) => p.father,
            motherProvider: (p) => p.mother,
            spousesProvider: (p) => p.spouses,
          ).describe(
            RelationshipContext(
              document: gc.sceneDocument,
              visibleIds: gc.visibleIds,
            ),
          );
      final rl = RelationshipLayout(router: const OrthogonalEdgeRouter());
      final routed = rl.build<_GPerson>(
        relationships: desc,
        nodes: {for (final n in gc.visibleNodes) n.data.id: n},
        orientation: gc.orientation,
        idProvider: gc.idProvider,
        canvasSize: gc.lastLayout!.bounds.size,
      );
      final strokes = EdgeStrokePlan<_GPerson>.build(
        geometry: routed,
        linePaint: linePaint,
      );
      final q = RouteQuality.measure([
        ...strokes.terminalPoints.values,
        ...strokes.sharedStrokes.map((s) => s.$1),
      ]);
      var routeNodeHits = 0;
      for (final e in routed) {
        if (!pathAvoidsRectangles(e.points, rectList)) routeNodeHits++;
      }
      results['genogram_$gSeed'] = {
        'family': 'genogram',
        'nodes': people.length,
        'edges': routed.length,
        'orientation': gc.orientation.name,
        'withLabels': false,
        'nonFinite': 0,
        'nodeOverlaps': nodeOverlaps,
        'boundsW': double.parse(gc.lastLayout!.bounds.width.toStringAsFixed(1)),
        'boundsH': double.parse(
          gc.lastLayout!.bounds.height.toStringAsFixed(1),
        ),
        'area': double.parse(
          (gc.lastLayout!.bounds.width * gc.lastLayout!.bounds.height)
              .toStringAsFixed(1),
        ),
        'layerCrossings': null,
        'routeCrossings': q.crossings,
        'routeContacts': q.contacts,
        'routeOverlap': double.parse(q.overlap.toStringAsFixed(2)),
        'routeBends': q.bends,
        'routeLength': double.parse(q.length.toStringAsFixed(1)),
        'routeNodeHits': routeNodeHits,
        'avoidedFalse': routed
            .where((e) => e.data['avoidedObstacles'] == false)
            .length,
        'portOffBoundary': 0,
        'remainingConflicts': 0,
        'routeConflicts': 0,
        'placementConflicts': 0,
        'labelNodeHits': 0,
        'labelLabelHits': 0,
        'labelRouteHits': 0,
      };
      gc.dispose();
    }

    File(
      outPath,
    ).writeAsStringSync(const JsonEncoder.withIndent('  ').convert(results));
  });
}

/// Readability beyond route length: how far each node sits from its best aligned
/// successor, and how closely edges pass unrelated nodes.
Map<String, Object> readability(
  Iterable<(String, String)> links,
  Map<String, Rect> rects,
  Map<(String, String), List<List<Offset>>> routes,
  bool vertical,
) {
  final best = <String, double>{};
  for (final (a, b) in links) {
    if (a == b) continue;
    final p = rects[a]!.center, q = rects[b]!.center;
    if (vertical ? q.dy == p.dy : q.dx == p.dx) continue;
    final d = vertical ? (p.dx - q.dx).abs() : (p.dy - q.dy).abs();
    if (d < (best[a] ?? double.infinity)) best[a] = d;
  }
  var straight = 0, crowding = 0.0, malformed = 0;
  for (final entry in routes.entries) {
    for (final points in entry.value) {
      if (points.length == 2) straight++;
      for (var i = 1; i < points.length; i++) {
        final d = points[i] - points[i - 1];
        final diagonal = d.dx.abs() > 1e-6 && d.dy.abs() > 1e-6;
        final back =
            i > 1 &&
            d.dx * (points[i - 1] - points[i - 2]).dx +
                    d.dy * (points[i - 1] - points[i - 2]).dy <
                -1e-6;
        if (diagonal || back) malformed++;
      }
      for (var i = 1; i < points.length; i++) {
        final segment = Rect.fromPoints(points[i - 1], points[i]);
        for (final node in rects.entries) {
          if (node.key == entry.key.$1 || node.key == entry.key.$2) continue;
          final near = node.value.inflate(8).intersect(segment.inflate(.01));
          if (near.width > 0 && near.height > 0) {
            crowding += near.longestSide;
          }
        }
      }
    }
  }
  return {
    'drift': best.values.fold<double>(0, (a, b) => a + b),
    'straight': straight,
    'malformed': malformed,
    'crowding': crowding,
  };
}

class _GPerson {
  final String id, name;
  final Gender gender;
  final String? father, mother;
  final List<String> spouses;
  const _GPerson(
    this.id, {
    required this.name,
    required this.gender,
    this.father,
    this.mother,
    this.spouses = const [],
  });
}
