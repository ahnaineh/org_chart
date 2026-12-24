// ignore_for_file: avoid_print, unused_import, unnecessary_import, unused_element_parameter, no_leading_underscores_for_local_identifiers
import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;

import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/common/edge_stroke_plan.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';
import 'package:dgramz/src/diagram/routing/route_quality.dart';
import 'package:dgramz/src/diagram/worker/routing_protocol.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

class _Node {
  final String id;
  _Node(this.id);
}

void main() {
  test(
    'Targeted quality sweep: tight spacing, distributePorts=false, all rankings, label anchors & rotation',
    () {
      final outPath = Platform.environment['OUT_JSON']!;
      final results = <String, Map<String, Object?>>{};
      final linePaint = Paint()
        ..color = Colors.black
        ..strokeWidth = 1.5
        ..style = PaintingStyle.stroke;

      void evalCase(
        String name, {
        required DiagramGraph graph,
        required Map<String, Size> sizes,
        required DiagramLayout layout,
        required EdgeRouter router,
        GraphOrientation orientation = GraphOrientation.topToBottom,
        double spacing = 24,
        double runSpacing = 48,
        bool labels = false,
        EdgeLabelConfig labelConfig = const EdgeLabelConfig(),
      }) {
        final lres = layout.computeLayout(
          LayoutRequest(
            graph: graph,
            sizes: sizes,
            orientation: orientation,
            spacing: spacing,
            runSpacing: runSpacing,
          ),
        );
        final nodes = <String, Node<_Node>>{
          for (final id in graph.nodeIds)
            id: Node<_Node>(
              data: _Node(id),
              position: lres.positions[id]!,
              renderPosition: lres.positions[id]!,
              size: sizes[id]!,
            ),
        };
        final rects = [for (final n in nodes.values) n.position & n.size];
        var overlaps = 0;
        for (var i = 0; i < rects.length; i++) {
          for (var j = i + 1; j < rects.length; j++) {
            if (rects[i].overlaps(rects[j])) {
              overlaps++;
            }
          }
        }
        final rels = [
          for (final e in graph.edges)
            DiagramRelationship(
              id: e.id,
              source: e.source,
              target: e.target,
              feedback: lres.feedbackEdges.contains(e.id),
            ),
        ];
        final rl = RelationshipLayout(router: router);
        final routed = rl.build<_Node>(
          relationships: rels,
          nodes: nodes,
          orientation: orientation,
          idProvider: (n) => n.id,
          canvasSize: lres.bounds.size,
        );
        var routeNodeHits = 0, avoidedFalse = 0;
        for (final e in routed) {
          if (!pathAvoidsRectangles(e.points, rects)) routeNodeHits++;
          if (e.data['avoidedObstacles'] == false) avoidedFalse++;
        }
        final strokes = EdgeStrokePlan<_Node>.build(
          geometry: routed,
          linePaint: linePaint,
        );
        final q = RouteQuality.measure([
          ...strokes.terminalPoints.values,
          ...strokes.sharedStrokes.map((s) => s.$1),
        ]);
        var remConf = 0;
        if (labels) {
          final lopt = LabelRoutingOptimizer.solve<_Node>(
            initial: routed,
            reroute: (obs) => rl.build<_Node>(
              relationships: rels,
              nodes: nodes,
              orientation: orientation,
              idProvider: (n) => n.id,
              canvasSize: lres.bounds.size,
              labelObstacles: obs,
            ),
            labelSizes: {for (final e in routed) e.id: const Size(44, 16)},
            nodeBounds: rects,
            graphSize: lres.bounds.size,
            config: labelConfig,
            linePaint: linePaint,
          );
          remConf = lopt.remainingConflicts;
        }
        int? lc;
        for (final d in lres.diagnostics) {
          if (d.startsWith('Layer crossings: '))
            lc = int.tryParse(d.substring(17));
        }
        results[name] = {
          'nodeOverlaps': overlaps,
          'routeNodeHits': routeNodeHits,
          'avoidedFalse': avoidedFalse,
          'layerCrossings': lc,
          'routeCrossings': q.crossings,
          'routeContacts': q.contacts,
          'routeOverlap': double.parse(q.overlap.toStringAsFixed(2)),
          'routeBends': q.bends,
          'routeLength': double.parse(q.length.toStringAsFixed(1)),
          'area': double.parse(
            (lres.bounds.width * lres.bounds.height).toStringAsFixed(1),
          ),
          'remainingConflicts': remConf,
          'proximity': q.proximity,
          ...readability(
            graph.edges.map((e) => (e.source, e.target)),
            {
              for (final e in nodes.entries)
                e.key: e.value.position & e.value.size,
            },
            {
              for (final e in routed)
                (e.source.data.id, e.target.data.id): [
                  for (final o in routed)
                    if (o.source.data.id == e.source.data.id &&
                        o.target.data.id == e.target.data.id)
                      o.points,
                ],
            },
            orientation.isVertical,
          ),
        };
      }

      // 1. Tight spacing & varied rankings (15 random DAGs x 3 rankings)
      for (var s = 0; s < 10; s++) {
        final rng = math.Random(1000 + s);
        final n = 15 + rng.nextInt(25);
        final ids = [for (var i = 0; i < n; i++) 'n$i'];
        final edges = <DiagramEdge>[];
        for (var i = 0; i < n; i++) {
          for (var j = i + 1; j < n; j++) {
            if (rng.nextDouble() < (s.isEven ? 0.22 : 0.14)) {
              edges.add(
                DiagramEdge(
                  id: 'e${edges.length}',
                  source: ids[i],
                  target: ids[j],
                ),
              );
            }
          }
        }
        final sizes = {
          for (final id in ids)
            id: Size(60.0 + rng.nextInt(80), 34.0 + rng.nextInt(30)),
        };
        final g = DiagramGraph(nodes: ids, edges: edges);
        for (final rk in LayerRanking.values) {
          evalCase(
            'rank_${rk.name}_$s',
            graph: g,
            sizes: sizes,
            layout: LayeredLayout(ranking: rk),
            router: const OrthogonalEdgeRouter(),
            spacing: 10,
            runSpacing: 28,
          );
        }
        evalCase(
          'sharedPorts_$s',
          graph: g,
          sizes: sizes,
          layout: const LayeredLayout(),
          router: const OrthogonalEdgeRouter(distributePorts: false),
        );
      }

      // 2. Manual/freeform tight obstacle scenes (testing _alignedPorts + routing in crowded positions!)
      for (var s = 0; s < 25; s++) {
        final rng = math.Random(2000 + s);
        final n = 18;
        final ids = [for (var i = 0; i < n; i++) 'n$i'];
        // Place nodes tightly on a perturbed grid (no overlaps, small gaps 0..8px!)
        final pos = <String, Offset>{};
        final sizes = <String, Size>{};
        for (var i = 0; i < n; i++) {
          final col = i % 6, row = i ~/ 6;
          final w = 70.0 + rng.nextInt(30);
          final h = 36.0 + rng.nextInt(14);
          sizes['n$i'] = Size(w, h);
          pos['n$i'] = Offset(
            col * 105.0 + rng.nextInt(6),
            row * 56.0 + rng.nextInt(5),
          );
        }
        final edges = <DiagramEdge>[];
        for (var i = 0; i < n; i++) {
          for (var j = i + 1; j < n; j++) {
            if (rng.nextDouble() < 0.25) {
              edges.add(
                DiagramEdge(
                  id: 'e${edges.length}',
                  source: 'n$i',
                  target: 'n$j',
                ),
              );
            }
          }
        }
        final g = DiagramGraph(nodes: ids, edges: edges);
        final manualLayout = _FixedPosLayout(pos);
        evalCase(
          'tight_manual_$s',
          graph: g,
          sizes: sizes,
          layout: manualLayout,
          router: const OrthogonalEdgeRouter(clearance: 12),
        );
      }

      // 3. Label anchors & rotation (center, start, end, longestSegment + followEdge)
      for (var s = 0; s < 6; s++) {
        final rng = math.Random(3000 + s);
        final n = 16;
        final ids = [for (var i = 0; i < n; i++) 'n$i'];
        final edges = <DiagramEdge>[];
        for (var i = 0; i < n; i++) {
          for (var j = i + 1; j < math.min(n, i + 5); j++) {
            if (rng.nextDouble() < 0.4) {
              edges.add(
                DiagramEdge(
                  id: 'e${edges.length}',
                  source: 'n$i',
                  target: 'n$j',
                ),
              );
            }
          }
        }
        final g = DiagramGraph(nodes: ids, edges: edges);
        final sizes = {for (final id in ids) id: const Size(84, 42)};
        for (final anchor in EdgeLabelAnchor.values) {
          evalCase(
            'lbl_${anchor.name}_$s',
            graph: g,
            sizes: sizes,
            layout: const LayeredLayout(),
            router: const OrthogonalEdgeRouter(),
            labels: true,
            labelConfig: EdgeLabelConfig(
              anchor: anchor,
              rotation: s.isOdd
                  ? EdgeLabelRotation.followEdge
                  : EdgeLabelRotation.none,
            ),
          );
        }
      }

      // 4. Larger DAGs (N=80, N=150)
      for (final n in [80, 150]) {
        final rng = math.Random(4000 + n);
        final ids = [for (var i = 0; i < n; i++) 'n$i'];
        final edges = <DiagramEdge>[];
        for (var i = 0; i < n; i++) {
          final out = 1 + rng.nextInt(3);
          for (var k = 0; k < out; k++) {
            final j = i + 1 + rng.nextInt(math.min(12, n - i - 1).clamp(1, n));
            if (j < n &&
                !edges.any((e) => e.source == ids[i] && e.target == ids[j])) {
              edges.add(
                DiagramEdge(
                  id: 'e${edges.length}',
                  source: ids[i],
                  target: ids[j],
                ),
              );
            }
          }
        }
        final g = DiagramGraph(nodes: ids, edges: edges);
        final sizes = {for (final id in ids) id: const Size(110, 48)};
        evalCase(
          'large_dag_$n',
          graph: g,
          sizes: sizes,
          layout: const LayeredLayout(),
          router: const OrthogonalEdgeRouter(),
        );
      }

      File(outPath).writeAsStringSync(jsonEncode(results));
      print('Wrote ${results.length} targeted cases to $outPath');
    },
  );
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

class _FixedPosLayout extends DiagramLayout {
  final Map<String, Offset> pos;
  const _FixedPosLayout(this.pos);
  @override
  LayoutResult computeLayout(LayoutRequest r) =>
      LayoutResult(positions: pos, sizes: r.sizes);
}
