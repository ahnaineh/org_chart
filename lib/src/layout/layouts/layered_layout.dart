import 'dart:math' as math;
import 'dart:typed_data';
import '../../model/graph.dart';
import '../layout.dart';
import 'layer_solver.dart';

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

  /// The same layout with other [fixedRanks].
  LayeredLayout withRanks(Map<String, int> fixedRanks) => LayeredLayout(
    crossingSweeps: crossingSweeps,
    maxDummyNodes: maxDummyNodes,
    crossingRefinementBudget: crossingRefinementBudget,
    ranking: ranking,
    fixedRanks: fixedRanks,
  );

  /// The level of every node, starting at 1, and the graph without the edges
  /// that run against the flow because they close a cycle.
  ({Map<String, int> levels, DiagramGraph forward}) rank(DiagramGraph graph) {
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
    final forward = DiagramGraph(
      nodes: graph.nodeIds,
      edges: graph.edges.where((e) => !feedback.contains(e.id)),
    );
    return (levels: _constrainedRanks(forward), forward: forward);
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
    final graph = r.graph, diagnostics = <String>[];
    final (:levels, forward: dag) = rank(graph);
    final vertex = {
      for (var i = 0; i < graph.nodeIds.length; i++) graph.nodeIds[i]: i,
    };
    final rankKeys = levels.values.toSet().toList()..sort();
    // Virtual points may occupy ranks that contain no node.
    final lastRank = rankKeys.isEmpty ? 0 : rankKeys.last;
    final layerOf = [for (final id in graph.nodeIds) levels[id]! - 1];
    final links = <(int, int)>[];
    var virtual = 0;
    for (final edge in dag.edges) {
      final from = levels[edge.source]!, to = levels[edge.target]!;
      final span = to - from;
      if (span > 1 && virtual + span - 1 > maxDummyNodes) {
        diagnostics.add('Long-edge normalization budget reached: ${edge.id}');
        continue;
      }
      var previous = vertex[edge.source]!;
      for (var rank = from + 1; rank < to; rank++) {
        final point = layerOf.length;
        layerOf.add(rank - 1);
        virtual++;
        links.add((previous, point));
        previous = point;
      }
      links.add((previous, vertex[edge.target]!));
    }
    final extent = Float64List(layerOf.length);
    for (var i = 0; i < graph.nodeIds.length; i++) {
      extent[i] = r.cross(graph.nodeIds[i]);
    }
    final solver =
        LayerSolver(
          realCount: graph.nodeIds.length,
          layerOf: Int32List.fromList(layerOf),
          extent: extent,
          spacing: r.spacing,
          links: links,
          layerCount: lastRank,
        )..order(
          sweeps: crossingSweeps,
          refinementBudget: crossingRefinementBudget,
        );
    if (solver.budgetReached) {
      diagnostics.add('Crossing refinement budget reached');
    }
    final heights = Float64List(lastRank), starts = Float64List(lastRank);
    for (var i = 0; i < graph.nodeIds.length; i++) {
      final layer = layerOf[i];
      heights[layer] = math.max(heights[layer], r.main(graph.nodeIds[i]));
    }
    var main = 0.0;
    for (var layer = 0; layer < lastRank; layer++) {
      starts[layer] = main;
      main += heights[layer] + r.levelSpacing;
    }
    final centers = solver.align(layerPitch: r.spacing + r.levelSpacing);
    var origin = double.infinity;
    for (var i = 0; i < graph.nodeIds.length; i++) {
      origin = math.min(origin, centers[i] - extent[i] / 2);
    }
    final positions = {
      for (final (i, id) in graph.nodeIds.indexed)
        id: r.point(
          centers[i] - extent[i] / 2 - origin,
          starts[layerOf[i]] +
              r.levelAlignment.offset(heights[layerOf[i]], r.main(id)),
        ),
    };
    return LayoutResult(
      positions: positions,
      sizes: r.sizes,
      feedbackEdges: {
        for (final edge in graph.edges)
          if (dag.edgeById(edge.id) == null) edge.id,
      },
      diagnostics: [...diagnostics, 'Layer crossings: ${solver.crossings}'],
    );
  }
}
