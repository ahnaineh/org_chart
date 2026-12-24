import 'dart:math' as math;
import '../geometry/geometry.dart';
import '../graph.dart';
import '../layout.dart';

/// Sources aligns starting nodes; sinks pulls short branches toward their
/// terminal/root nodes; compact minimizes total edge span by bounded rank moves.
enum LayerRanking { sources, sinks, compact }

/// Deterministic layered layout. Feedback edges inside strongly connected
/// components are omitted only from ranking; the original graph and its edge
/// directions are never changed. Each component uses the better of input order
/// and DFS reverse postorder to avoid needlessly discarding forward chains.
class LayeredLayout extends DiagramLayout {
  final int crossingSweeps;
  final int maxDummyNodes;

  /// Pair comparisons available for local crossing refinement after sweeps.
  /// Zero disables refinement; work remains bounded on dense graphs.
  final int crossingRefinementBudget;
  final LayerRanking ranking;

  /// Optional exact, one-based ranks for selected nodes. These are independent
  /// of drawing orientation. Conflicting constraints fail before placement.
  final Map<String, int> fixedRanks;
  const LayeredLayout({
    this.crossingSweeps = 4,
    this.maxDummyNodes = 10000,
    this.crossingRefinementBudget = 20000,
    this.ranking = LayerRanking.compact,
    this.fixedRanks = const {},
  });
  Map<String, int> _rank(DiagramGraph graph) {
    final earliest = Map<String, int>.of(graph.levels());
    if (ranking == LayerRanking.sources || earliest.isEmpty) return earliest;
    final ordered = graph.nodeIds.toList()
      ..sort((a, b) => earliest[a]!.compareTo(earliest[b]!));
    final heights = <String, int>{};
    for (final root in graph.nodeIds) {
      if (heights.containsKey(root)) continue;
      final members = <String>{root}, queue = [root];
      var height = earliest[root]!;
      for (var i = 0; i < queue.length; i++) {
        final id = queue[i];
        height = math.max(height, earliest[id]!);
        for (final next in [
          ...graph.incoming[id]!.map((e) => e.source),
          ...graph.outgoing[id]!.map((e) => e.target),
        ]) {
          if (members.add(next)) queue.add(next);
        }
      }
      for (final id in members) {
        heights[id] = height;
      }
    }
    final latest = <String, int>{};
    for (final id in ordered.reversed) {
      latest[id] = graph.outgoing[id]!.isEmpty
          ? heights[id]!
          : graph.outgoing[id]!
                .map((e) => latest[e.target]! - 1)
                .reduce(math.min);
    }
    if (ranking == LayerRanking.sinks) return latest;
    int cost(Map<String, int> levels) => graph.edges.fold(
      0,
      (sum, e) => sum + levels[e.target]! - levels[e.source]!,
    );
    final levels = cost(latest) < cost(earliest) ? latest : earliest;
    // Each accepted rank move strictly reduces integer total edge span. A pass
    // budget bounds large graphs; feasibility is preserved after every move.
    for (var pass = 0; pass < 8; pass++) {
      var changed = false;
      for (final id in pass.isEven ? ordered.reversed : ordered) {
        final incoming = graph.incoming[id]!, outgoing = graph.outgoing[id]!;
        final coefficient = incoming.length - outgoing.length;
        if (coefficient == 0) continue;
        final low = incoming.isEmpty
            ? 1
            : incoming.map((e) => levels[e.source]! + 1).reduce(math.max);
        final high = outgoing.isEmpty
            ? heights[id]!
            : outgoing.map((e) => levels[e.target]! - 1).reduce(math.min);
        final candidate = coefficient < 0 ? high : low;
        if (coefficient * (candidate - levels[id]!) < 0) {
          levels[id] = candidate;
          changed = true;
        }
      }
      if (!changed) break;
    }
    return levels;
  }

  Map<String, int> _constrainedRanks(DiagramGraph graph) {
    final preferred = _rank(graph);
    if (fixedRanks.isEmpty) return preferred;
    for (final entry in fixedRanks.entries) {
      if (!preferred.containsKey(entry.key) || entry.value < 1) {
        throw ArgumentError('Invalid fixed rank for ${entry.key}');
      }
    }
    final topological = graph.levels();
    final order = graph.nodeIds.toList()
      ..sort((a, b) => topological[a]!.compareTo(topological[b]!));
    final lower = <String, int>{};
    for (final id in order) {
      var minimum = 1;
      for (final edge in graph.incoming[id]!) {
        minimum = math.max(minimum, lower[edge.source]! + 1);
      }
      final fixed = fixedRanks[id];
      if (fixed != null && fixed < minimum) {
        throw ArgumentError('Fixed ranks conflict at $id');
      }
      lower[id] = fixed ?? minimum;
    }
    final upper = <String, int>{};
    for (final id in order.reversed) {
      int? maximum = fixedRanks[id];
      for (final edge in graph.outgoing[id]!) {
        final next = upper[edge.target];
        if (next != null) {
          maximum = maximum == null ? next - 1 : math.min(maximum, next - 1);
        }
      }
      if (maximum != null) {
        if (maximum < lower[id]!) {
          throw ArgumentError('Fixed ranks conflict at $id');
        }
        upper[id] = maximum;
      }
    }
    final result = <String, int>{};
    for (final id in order) {
      var minimum = lower[id]!;
      for (final edge in graph.incoming[id]!) {
        minimum = math.max(minimum, result[edge.source]! + 1);
      }
      var rank = math.max(minimum, preferred[id]!);
      if (upper[id] != null) rank = math.min(rank, upper[id]!);
      result[id] = fixedRanks[id] ?? rank;
    }
    return result;
  }

  @override
  LayoutResult computeLayout(LayoutRequest r) {
    for (final setting in {
      'crossingSweeps': crossingSweeps,
      'maxDummyNodes': maxDummyNodes,
      'crossingRefinementBudget': crossingRefinementBudget,
    }.entries) {
      if (setting.value < 0) {
        throw ArgumentError.value(
          setting.value,
          setting.key,
          'Must be nonnegative',
        );
      }
    }
    final graph = r.graph;
    // Iterative Kosaraju decomposition avoids recursion on deep diagrams.
    final visited = <String>{}, finished = <String>[];
    for (final root in graph.nodeIds) {
      if (!visited.add(root)) continue;
      final stack = <(String, int)>[(root, 0)];
      while (stack.isNotEmpty) {
        final (id, index) = stack.last;
        final edges = graph.outgoing[id]!;
        if (index == edges.length) {
          finished.add(id);
          stack.removeLast();
          continue;
        }
        stack[stack.length - 1] = (id, index + 1);
        if (visited.add(edges[index].target)) {
          stack.add((edges[index].target, 0));
        }
      }
    }
    final component = <String, int>{};
    var number = 0;
    for (final root in finished.reversed) {
      if (component.containsKey(root)) continue;
      final stack = [root];
      component[root] = number;
      while (stack.isNotEmpty) {
        final id = stack.removeLast();
        for (final edge in graph.incoming[id]!) {
          if (!component.containsKey(edge.source)) {
            component[edge.source] = number;
            stack.add(edge.source);
          }
        }
      }
      number++;
    }
    final order = {
      for (var i = 0; i < graph.nodeIds.length; i++) graph.nodeIds[i]: i,
    };
    final depthFirstOrder = {
      for (var i = 0; i < finished.length; i++)
        finished[finished.length - 1 - i]: i,
    };
    final inputFeedback = List<int>.filled(number, 0);
    final depthFirstFeedback = List<int>.filled(number, 0);
    for (final edge in graph.edges) {
      final group = component[edge.source]!;
      if (group != component[edge.target]) continue;
      if (order[edge.source]! >= order[edge.target]!) {
        inputFeedback[group]++;
      }
      if (depthFirstOrder[edge.source]! >= depthFirstOrder[edge.target]!) {
        depthFirstFeedback[group]++;
      }
    }
    // Choose per component, retaining input order on ties. A total order within
    // each SCC always yields a DAG. Comparing edge counts also respects parallel
    // links and never marks more feedback edges than the original policy.
    final cycleOrder = {
      for (final id in graph.nodeIds)
        id: depthFirstFeedback[component[id]!] < inputFeedback[component[id]!]
            ? depthFirstOrder[id]!
            : order[id]!,
    };
    final feedback = graph.edges
        .where(
          (e) =>
              component[e.source] == component[e.target] &&
              cycleOrder[e.source]! >= cycleOrder[e.target]!,
        )
        .map((e) => e.id)
        .toSet();
    final dag = DiagramGraph(
      nodes: graph.nodeIds,
      edges: graph.edges.where((e) => !feedback.contains(e.id)),
    );
    final levels = _constrainedRanks(dag);
    final normalizedNodes = [...graph.nodeIds];
    final normalizedEdges = <DiagramEdge>[];
    final ids = graph.nodeIds.toSet();
    var dummyCount = 0;
    final diagnostics = <String>[];
    for (final edge in dag.edges) {
      final span = levels[edge.target]! - levels[edge.source]!;
      if (span <= 1 || dummyCount + span - 1 > maxDummyNodes) {
        normalizedEdges.add(edge);
        if (span > 1) {
          diagnostics.add('Long-edge normalization budget reached: ${edge.id}');
        }
        continue;
      }
      var previous = edge.source;
      for (
        var rank = levels[edge.source]! + 1;
        rank < levels[edge.target]!;
        rank++
      ) {
        var id = '__rank:${dummyCount++}';
        while (ids.contains(id)) {
          id = '_$id';
        }
        ids.add(id);
        normalizedNodes.add(id);
        levels[id] = rank;
        normalizedEdges.add(
          DiagramEdge(
            id: 'normalized:${normalizedEdges.length}',
            source: previous,
            target: id,
          ),
        );
        previous = id;
      }
      normalizedEdges.add(
        DiagramEdge(
          id: 'normalized:${normalizedEdges.length}',
          source: previous,
          target: edge.target,
        ),
      );
    }
    // Normalize every edge ID as well: caller IDs may use any prefix.
    final normalized = DiagramGraph(
      nodes: normalizedNodes,
      edges: [
        for (var i = 0; i < normalizedEdges.length; i++)
          DiagramEdge(
            id: '$i',
            source: normalizedEdges[i].source,
            target: normalizedEdges[i].target,
          ),
      ],
    );
    double crossSize(String id) =>
        r.graph.outgoing.containsKey(id) ? r.cross(id) : 0;
    double mainSize(String id) =>
        r.graph.outgoing.containsKey(id) ? r.main(id) : 0;
    final layers = <int, List<String>>{};
    for (final id in normalizedNodes) {
      layers.putIfAbsent(levels[id]!, () => []).add(id);
    }
    final rankKeys = layers.keys.toList()..sort();
    // These memberships do not change during sweeps. Group once rather than
    // scanning all edges for every rank in every crossing-count evaluation.
    final adjacentEdges = <int, List<DiagramEdge>>{};
    for (final edge in normalized.edges) {
      final rank = levels[edge.source]!;
      if (levels[edge.target] == rank + 1) {
        adjacentEdges.putIfAbsent(rank, () => []).add(edge);
      }
    }
    int crossingCount() {
      final index = {
        for (final layer in layers.values)
          for (var i = 0; i < layer.length; i++) layer[i]: i,
      };
      var count = 0;
      for (final entry in adjacentEdges.entries) {
        final rank = entry.key;
        final edges = entry.value;
        // Inversion counting avoids quadratic comparisons on dense ranks.
        edges.sort((a, b) => index[a.source]!.compareTo(index[b.source]!));
        final tree = List<int>.filled((layers[rank + 1]?.length ?? 0) + 1, 0);
        int prefix(int at) {
          var sum = 0;
          for (var i = at + 1; i > 0; i -= i & -i) {
            sum += tree[i];
          }
          return sum;
        }

        void insert(int at) {
          for (var i = at + 1; i < tree.length; i += i & -i) {
            tree[i]++;
          }
        }

        var seen = 0, start = 0;
        while (start < edges.length) {
          var end = start + 1;
          while (end < edges.length &&
              edges[end].source == edges[start].source) {
            end++;
          }
          // Edges sharing a source are not crossings.
          for (var i = start; i < end; i++) {
            count += seen - prefix(index[edges[i].target]!);
          }
          for (var i = start; i < end; i++) {
            insert(index[edges[i].target]!);
          }
          seen += end - start;
          start = end;
        }
      }
      return count;
    }

    var bestCrossings = crossingCount();
    var best = {
      for (final e in layers.entries) e.key: [...e.value],
    };
    for (var pass = 0; pass < crossingSweeps; pass++) {
      final down = pass.isEven;
      final indices = {
        for (final layer in layers.values)
          for (var i = 0; i < layer.length; i++) layer[i]: i,
      };
      for (final rank in down ? rankKeys : rankKeys.reversed) {
        final layer = layers[rank]!;
        double weight(String id) {
          final neighbors =
              (down ? normalized.incoming[id]! : normalized.outgoing[id]!)
                  .map((e) => down ? e.source : e.target)
                  .toSet();
          if (neighbors.isEmpty) return indices[id]!.toDouble();
          return neighbors.fold<double>(0, (sum, n) => sum + indices[n]!) /
              neighbors.length;
        }

        final weights = {for (final id in layer) id: weight(id)};
        layer.sort((a, b) {
          final cmp = weights[a]!.compareTo(weights[b]!);
          return cmp != 0 ? cmp : indices[a]!.compareTo(indices[b]!);
        });
        for (var i = 0; i < layer.length; i++) {
          indices[layer[i]] = i;
        }
      }
      final crossings = crossingCount();
      if (crossings < bestCrossings) {
        bestCrossings = crossings;
        best = {
          for (final e in layers.entries) e.key: [...e.value],
        };
      }
    }
    layers
      ..clear()
      ..addAll(best);
    // Adjacent exchanges can improve barycentric plateaus. Only edges incident
    // to the two exchanged nodes change crossing status, so score locally.
    final indices = {
      for (final layer in layers.values)
        for (var i = 0; i < layer.length; i++) layer[i]: i,
    };
    var remaining = crossingRefinementBudget;
    for (var pass = 0; pass < 2 && remaining > 0; pass++) {
      var changed = false;
      for (final rank in rankKeys) {
        final layer = layers[rank]!;
        for (var i = 0; i + 1 < layer.length; i++) {
          final a = layer[i], b = layer[i + 1];
          var delta = 0, complete = true;
          for (final incoming in [true, false]) {
            final ae = incoming
                ? normalized.incoming[a]!
                : normalized.outgoing[a]!;
            final be = incoming
                ? normalized.incoming[b]!
                : normalized.outgoing[b]!;
            for (final x in ae) {
              final xn = incoming ? x.source : x.target;
              if ((levels[xn]! - rank).abs() != 1) continue;
              for (final y in be) {
                final yn = incoming ? y.source : y.target;
                if ((levels[yn]! - rank).abs() != 1) continue;
                if (remaining == 0) {
                  complete = false;
                  break;
                }
                remaining--;
                delta += indices[yn]!.compareTo(indices[xn]!);
              }
              if (!complete) break;
            }
            if (!complete) break;
          }
          if (!complete) break;
          if (delta < 0) {
            layer[i] = b;
            layer[i + 1] = a;
            indices[b] = i;
            indices[a] = i + 1;
            bestCrossings += delta;
            changed = true;
          }
        }
        if (remaining == 0) break;
      }
      if (!changed) break;
    }
    if (remaining == 0 && crossingRefinementBudget > 0) {
      diagnostics.add('Crossing refinement budget reached');
    }
    final layerWidths = {
      for (final rank in rankKeys)
        rank:
            layers[rank]!.fold<double>(0, (s, id) => s + crossSize(id)) +
            math.max(0, layers[rank]!.length - 1) * r.spacing,
    };
    final width = layerWidths.values.fold<double>(0, math.max);
    final positions = <String, Offset>{};
    double main = 0;
    var previousRank = 0;
    for (final rank in rankKeys) {
      main += math.max(0, rank - previousRank - 1) * r.runSpacing;
      previousRank = rank;
      double cross = (width - layerWidths[rank]!) / 2;
      final height = layers[rank]!.fold<double>(
        0,
        (h, id) => math.max(h, mainSize(id)),
      );
      for (final id in layers[rank]!) {
        if (r.graph.outgoing.containsKey(id)) {
          positions[id] = r.point(
            cross,
            main + r.levelAlignment.offset(height, mainSize(id)),
          );
        }
        cross += crossSize(id) + r.spacing;
      }
      main += height + r.runSpacing;
    }
    return LayoutResult(
      positions: positions,
      sizes: r.sizes,
      feedbackEdges: feedback,
      diagnostics: [...diagnostics, 'Layer crossings: $bestCrossings'],
    );
  }
}
