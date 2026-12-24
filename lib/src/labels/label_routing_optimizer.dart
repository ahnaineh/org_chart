import 'package:flutter/painting.dart';
import 'package:flutter/foundation.dart';
import '../edges/edge_models.dart';
import '../geometry/path_collision.dart';
import 'edge_label_layout.dart';
import '../edges/edge_stroke_plan.dart';
import '../geometry/scene_index.dart';

/// Bounded alternating optimization. A pass is accepted only when the joint
/// objective improves; infeasible scenes retain the best result and diagnostics.
class LabelRoutingOptions {
  final int maxPasses;
  final double padding;

  /// Allow additional routing passes to avoid measured edge labels. Disabling
  /// this retains label placement and node-safety repair, and reports unresolved
  /// label conflicts rather than silently treating them as solved.
  final bool routeAroundLabels;

  /// Count remaining conflicts. Moving scenes skip this diagnostic, and with it
  /// every pass that depends on it.
  final bool measureConflicts;
  const LabelRoutingOptions({
    this.maxPasses = 3,
    this.padding = 4,
    this.routeAroundLabels = true,
    this.measureConflicts = true,
  });
}

class LabelRoutingResult<E> {
  final List<EdgeInfo<E>> edges;
  final EdgeStrokePlan<E> strokes;
  final Map<String, EdgeLabelPlacement> labels;
  final int remainingConflicts;
  final int passes;
  final int routeConflicts, placementConflicts;
  const LabelRoutingResult(
    this.edges,
    this.strokes,
    this.labels,
    this.remainingConflicts,
    this.passes,
    this.routeConflicts,
    this.placementConflicts,
  );
}

class LabelRoutingOptimizer {
  static LabelRoutingResult<E> solve<E>({
    required List<EdgeInfo<E>> initial,
    required List<EdgeInfo<E>> Function(Map<String, Rect>) reroute,
    required Map<String, Size> labelSizes,
    List<EdgeInfo<E>> Function(List<EdgeInfo<E>>)? labelEdges,
    Map<String, EdgeLabelPlacement> fixedLabels = const {},
    required List<Rect> nodeBounds,
    required Size graphSize,
    required EdgeLabelConfig config,
    required Paint linePaint,
    EdgeStyle Function(EdgeInfo<E>)? style,
    LabelRoutingOptions options = const LabelRoutingOptions(),
    EdgeStrokePlan<E>? initialStrokes,
  }) {
    late LabelRoutingResult<E> result;
    for (final step in _steps<E>(
      initial: initial,
      labelSizes: labelSizes,
      labelEdges: labelEdges,
      fixedLabels: fixedLabels,
      nodeBounds: nodeBounds,
      graphSize: graphSize,
      config: config,
      linePaint: linePaint,
      style: style,
      options: options,
      initialStrokes: initialStrokes,
      complete: (value) => result = value,
    )) {
      if (step is _LabelRoutingStep<E>) {
        step.result = reroute(step.obstacles);
      } else {
        (step as _PlacementStep<E>).run();
      }
    }
    return result;
  }

  static Future<LabelRoutingResult<E>> solveAsync<E>({
    required List<EdgeInfo<E>> initial,
    required Future<List<EdgeInfo<E>>> Function(Map<String, Rect>) reroute,
    required Map<String, Size> labelSizes,
    List<EdgeInfo<E>> Function(List<EdgeInfo<E>>)? labelEdges,
    Map<String, EdgeLabelPlacement> fixedLabels = const {},
    required List<Rect> nodeBounds,
    required Size graphSize,
    required EdgeLabelConfig config,
    required Paint linePaint,
    EdgeStyle Function(EdgeInfo<E>)? style,
    LabelRoutingOptions options = const LabelRoutingOptions(),
    void Function()? checkCancelled,
    EdgeStrokePlan<E>? initialStrokes,
  }) async {
    checkCancelled?.call();
    late LabelRoutingResult<E> result;
    for (final step in _steps<E>(
      initial: initial,
      labelSizes: labelSizes,
      labelEdges: labelEdges,
      fixedLabels: fixedLabels,
      nodeBounds: nodeBounds,
      graphSize: graphSize,
      config: config,
      linePaint: linePaint,
      style: style,
      options: options,
      checkCancelled: checkCancelled,
      initialStrokes: initialStrokes,
      complete: (value) => result = value,
    )) {
      checkCancelled?.call();
      if (step is _LabelRoutingStep<E>) {
        step.result = await reroute(step.obstacles);
      } else {
        await (step as _PlacementStep<E>).runAsync();
      }
    }
    checkCancelled?.call();
    return result;
  }

  static Iterable<Object> _steps<E>({
    required List<EdgeInfo<E>> initial,
    required Map<String, Size> labelSizes,
    List<EdgeInfo<E>> Function(List<EdgeInfo<E>>)? labelEdges,
    Map<String, EdgeLabelPlacement> fixedLabels = const {},
    required List<Rect> nodeBounds,
    required Size graphSize,
    required EdgeLabelConfig config,
    required Paint linePaint,
    EdgeStyle Function(EdgeInfo<E>)? style,
    LabelRoutingOptions options = const LabelRoutingOptions(),
    void Function()? checkCancelled,
    EdgeStrokePlan<E>? initialStrokes,
    required void Function(LabelRoutingResult<E>) complete,
  }) sync* {
    if (options.maxPasses < 0 ||
        options.maxPasses > 16 ||
        !options.padding.isFinite ||
        options.padding < 0) {
      throw ArgumentError('Invalid label routing budget or padding');
    }
    final nodeIndex = SceneIndex<int>({
      for (var i = 0; i < nodeBounds.length; i++) i: nodeBounds[i],
    });
    final original = {for (final e in initial) e.id: e.points};
    // Placement and evaluation describe the same routed scene.
    var planned = initial;
    var plan = initialStrokes;
    EdgeStrokePlan<E> strokesOf(List<EdgeInfo<E>> edges) {
      if (plan == null || !identical(planned, edges)) {
        planned = edges;
        plan = EdgeStrokePlan<E>.build(
          geometry: edges,
          linePaint: linePaint,
          style: style,
        );
      }
      return plan!;
    }

    _PlacementStep<E> placement(List<EdgeInfo<E>> edges) {
      final strokes = strokesOf(edges);
      final labeling = labelEdges?.call(edges) ?? edges;
      return _PlacementStep<E>(
        () => EdgeLabelLayout.place(
          edges: labeling,
          fixedPlacements: {
            for (final e in labeling)
              if (fixedLabels.containsKey(e.id) &&
                  listEquals(e.points, original[e.relationshipId]))
                e.id: fixedLabels[e.id]!,
          },
          sizes: labelSizes,
          config: config,
          graphSize: graphSize,
          nodeBounds: nodeBounds,
          paths: strokes.terminalPoints,
          physicalPaths: strokes.physicalPaths,
          edgeStyleProvider: style,
          labelIds: labelSizes.keys.toSet(),
        ),
        () => EdgeLabelLayout.placeAsync(
          checkCancelled: checkCancelled,
          edges: labeling,
          fixedPlacements: {
            for (final e in labeling)
              if (fixedLabels.containsKey(e.id) &&
                  listEquals(e.points, original[e.relationshipId]))
                e.id: fixedLabels[e.id]!,
          },
          sizes: labelSizes,
          config: config,
          graphSize: graphSize,
          nodeBounds: nodeBounds,
          paths: strokes.terminalPoints,
          physicalPaths: strokes.physicalPaths,
          edgeStyleProvider: style,
          labelIds: labelSizes.keys.toSet(),
        ),
      );
    }

    LabelRoutingResult<E> evaluate(
      List<EdgeInfo<E>> edges,
      int passes,
      Map<String, EdgeLabelPlacement> labels,
    ) {
      final strokes = strokesOf(edges);
      final labeling = labelEdges?.call(edges) ?? edges;
      final owners = {for (final e in labeling) e.id: e.relationshipId};
      final physicalPaths = strokes.physicalPaths;
      final routeIndex = SceneIndex<int>({
        for (var i = 0; i < physicalPaths.length; i++)
          i: SceneIndex.pathBounds(physicalPaths[i].points),
      });
      var conflicts = 0, routeConflicts = 0, placementConflicts = 0;
      for (final path in strokes.physicalPaths) {
        routeConflicts += nodeIndex
            .query(SceneIndex.pathBounds(path.points))
            .where((i) => intersects(path.points, nodeBounds[i].deflate(0.001)))
            .length;
      }
      final placed = <Rect>[];
      for (final entry in labels.entries) {
        final rect = entry.value.bounds.inflate(options.padding);
        placementConflicts += nodeIndex.query(rect).length;
        placementConflicts += placed.where(rect.overlaps).length;
        placed.add(rect);
        for (final i in routeIndex.query(rect)) {
          final path = physicalPaths[i];
          if (path.owners.contains(owners[entry.key] ?? entry.key)) continue;
          if (intersects(path.points, rect)) conflicts++;
        }
      }
      return LabelRoutingResult(
        edges,
        strokes,
        labels,
        conflicts + routeConflicts + placementConflicts,
        passes,
        routeConflicts,
        placementConflicts,
      );
    }

    double length(LabelRoutingResult<E> scene) =>
        scene.strokes.physicalPaths.fold(0, (sum, e) {
          for (var i = 1; i < e.points.length; i++) {
            sum += (e.points[i] - e.points[i - 1]).distance;
          }
          return sum;
        });
    final initialPlacement = placement(initial);
    yield initialPlacement;
    if (!options.measureConflicts) {
      complete(
        LabelRoutingResult(
          initial,
          strokesOf(initial),
          initialPlacement.result,
          0,
          0,
          0,
          0,
        ),
      );
      return;
    }
    var best = evaluate(initial, 0, initialPlacement.result);
    for (
      var pass = 1;
      pass <= options.maxPasses &&
          (options.routeAroundLabels
              ? best.remainingConflicts > 0
              : best.routeConflicts > 0);
      pass++
    ) {
      final step = _LabelRoutingStep<E>({
        if (options.routeAroundLabels)
          for (final e in best.labels.entries)
            e.key: e.value.bounds.inflate(options.padding),
      });
      yield step;
      final nextPlacement = placement(step.result);
      yield nextPlacement;
      final next = evaluate(step.result, pass, nextPlacement.result);
      // Hard route safety wins lexicographically, regardless of scene size.
      final improves = next.routeConflicts != best.routeConflicts
          ? next.routeConflicts < best.routeConflicts
          : next.placementConflicts != best.placementConflicts
          ? next.placementConflicts < best.placementConflicts
          : next.remainingConflicts != best.remainingConflicts
          ? next.remainingConflicts < best.remainingConflicts
          : length(next) < length(best) - 0.01;
      if (improves) {
        best = next;
      } else {
        break;
      }
    }
    complete(best);
  }

  /// Segment/rectangle intersection, including diagonal authored routes.
  static bool intersects(List<Offset> path, Rect rect) {
    return pathIntersectsRect(path, rect);
  }
}

class _LabelRoutingStep<E> {
  final Map<String, Rect> obstacles;
  late List<EdgeInfo<E>> result;
  _LabelRoutingStep(this.obstacles);
}

class _PlacementStep<E> {
  final Map<String, EdgeLabelPlacement> Function() compute;
  final Future<Map<String, EdgeLabelPlacement>> Function() computeAsync;
  late Map<String, EdgeLabelPlacement> result;
  _PlacementStep(this.compute, this.computeAsync);
  void run() => result = compute();
  Future<void> runAsync() async {
    result = await computeAsync();
  }
}
