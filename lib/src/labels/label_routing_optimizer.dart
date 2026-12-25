import 'dart:math' as math;
import 'package:flutter/foundation.dart';
import 'package:flutter/painting.dart';
import '../edges/edge_models.dart';
import '../edges/edge_stroke_plan.dart';
import '../geometry/path_collision.dart';
import '../geometry/scene_index.dart';
import 'edge_label_layout.dart';
import 'edge_labels.dart';

/// Routed edges with their labels.
class LabelRoutingResult<E> {
  final List<EdgeInfo<E>> edges;
  final EdgeStrokePlan<E> strokes;
  final Map<String, PlacedLabel> labels;

  /// How many times the edges were routed again to get here.
  final int passes;

  /// How often an edge covers a node, a label covers a node or another label,
  /// and an edge covers a label.
  final int routeConflicts, placementConflicts, labelConflicts;
  LabelRoutingResult({
    required this.edges,
    required this.strokes,
    required this.labels,
    this.passes = 0,
    this.routeConflicts = 0,
    this.placementConflicts = 0,
    this.labelConflicts = 0,
  });

  int get conflicts => routeConflicts + placementConflicts + labelConflicts;

  bool isBetterThan(LabelRoutingResult<E> other) {
    for (final difference in [
      routeConflicts - other.routeConflicts,
      placementConflicts - other.placementConflicts,
      labelConflicts - other.labelConflicts,
    ]) {
      if (difference != 0) return difference < 0;
    }
    return _length < other._length - .01;
  }

  late final double _length = strokes.physicalPaths.fold(0, (sum, path) {
    for (var i = 1; i < path.points.length; i++) {
      sum += (path.points[i] - path.points[i - 1]).distance;
    }
    return sum;
  });
}

/// Alternates between placing labels and routing edges around them. A pass is
/// kept only when it improves the scene.
class LabelRoutingOptimizer<E> {
  /// The edges as routed without regard to labels, and how they are drawn.
  final List<EdgeInfo<E>> initial;
  final EdgeStrokePlan<E>? initialStrokes;

  /// Lists the labels of edges, for edges that carry several.
  final List<EdgeInfo<E>> Function(List<EdgeInfo<E>>)? labelEdges;
  final Map<String, Size> labelSizes;

  /// Labels that stay in place unless their edge is routed again.
  final Map<String, PlacedLabel> fixedLabels;
  final List<Rect> nodeBounds;
  final LabelPlacement placement;
  final EdgeStyler<E>? styler;
  final LabelRouting options;

  /// Whether to repair conflicts. Moving scenes only place their labels, and do
  /// not count conflicts, to keep up with the pointer.
  final bool repair;

  LabelRoutingOptimizer({
    required this.initial,
    this.initialStrokes,
    this.labelEdges,
    required this.labelSizes,
    this.fixedLabels = const {},
    required this.nodeBounds,
    this.placement = const LabelPlacement(),
    this.styler,
    this.options = const LabelRouting(),
    this.repair = true,
  }) {
    RangeError.checkValueInInterval(options.maxPasses, 0, 16, 'maxPasses');
    if (!options.padding.isFinite || options.padding < 0) {
      throw ArgumentError.value(options.padding, 'padding');
    }
  }

  late LabelRoutingResult<E> _best;

  /// [reroute] routes all edges around the given areas, by label.
  LabelRoutingResult<E> solve(
    List<EdgeInfo<E>> Function(Map<String, Rect> labels) reroute,
  ) {
    for (final step in _steps()) {
      switch (step) {
        case _Place<E>():
          step.labels = step.placer.place();
        case _Reroute<E>():
          step.edges = reroute(step.labels);
      }
    }
    return _best;
  }

  /// Counterpart of [solve] that lets other work go on in between.
  Future<LabelRoutingResult<E>> solveAsync(
    Future<List<EdgeInfo<E>>> Function(Map<String, Rect> labels) reroute, {
    void Function()? checkCancelled,
  }) async {
    for (final step in _steps()) {
      checkCancelled?.call();
      switch (step) {
        case _Place<E>():
          step.labels = await step.placer.placeAsync(
            checkCancelled: checkCancelled,
          );
        case _Reroute<E>():
          step.edges = await reroute(step.labels);
      }
    }
    checkCancelled?.call();
    return _best;
  }

  Iterable<_Step<E>> _steps() sync* {
    final strokes =
        initialStrokes ??
        EdgeStrokePlan<E>.build(geometry: initial, styler: styler);
    final placed = _place(initial, strokes);
    yield placed;
    if (!repair) {
      _best = LabelRoutingResult(
        edges: initial,
        strokes: strokes,
        labels: placed.labels,
      );
      return;
    }
    _best = _evaluate(initial, strokes, placed.labels, 0);
    for (var pass = 1; pass <= options.maxPasses; pass++) {
      final needsRepair = options.routeAroundLabels
          ? _best.conflicts > 0
          : _best.routeConflicts > 0;
      if (!needsRepair) return;
      final rerouted = _Reroute<E>({
        if (options.routeAroundLabels)
          for (final MapEntry(:key, :value) in _best.labels.entries)
            key: value.bounds.inflate(options.padding),
      });
      yield rerouted;
      final edges = rerouted.edges;
      final strokes = EdgeStrokePlan<E>.build(geometry: edges, styler: styler);
      final placed = _place(edges, strokes);
      yield placed;
      final next = _evaluate(edges, strokes, placed.labels, pass);
      if (!next.isBetterThan(_best)) return;
      _best = next;
    }
  }

  late final _original = {for (final edge in initial) edge.id: edge.points};

  _Place<E> _place(List<EdgeInfo<E>> edges, EdgeStrokePlan<E> strokes) {
    final labels = labelEdges?.call(edges) ?? edges;
    return _Place(
      LabelPlacer<E>(
        edges: labels,
        sizes: labelSizes,
        only: labelSizes.keys.toSet(),
        fixed: {
          for (final edge in labels)
            if (fixedLabels[edge.labelKey] case final label?
                when listEquals(edge.points, _original[edge.id]))
              edge.labelKey: label,
        },
        placement: placement,
        nodeBounds: nodeBounds,
        paths: strokes.terminalPoints,
        physicalPaths: strokes.physicalPaths,
        styler: styler,
      ),
    );
  }

  late final _nodes = SceneIndex<int>({
    for (final (i, rect) in nodeBounds.indexed) i: rect,
  });

  LabelRoutingResult<E> _evaluate(
    List<EdgeInfo<E>> edges,
    EdgeStrokePlan<E> strokes,
    Map<String, PlacedLabel> labels,
    int passes,
  ) {
    final paths = strokes.physicalPaths;
    final routes = SceneIndex<int>({
      for (final (i, path) in paths.indexed)
        i: SceneIndex.pathBounds(path.points),
    });
    var routeConflicts = 0, placementConflicts = 0, labelConflicts = 0;
    for (final path in paths) {
      routeConflicts += _nodes
          .query(SceneIndex.pathBounds(path.points))
          .where(
            (i) => pathIntersectsRect(path.points, nodeBounds[i].deflate(.001)),
          )
          .length;
    }
    final owners = {
      for (final edge in labelEdges?.call(edges) ?? edges)
        edge.labelKey: edge.id,
    };
    final others = SceneIndex<String>({
      for (final MapEntry(:key, :value) in labels.entries) key: value.bounds,
    });
    var pairs = 0;
    for (final MapEntry(:key, value: label) in labels.entries) {
      placementConflicts += _nodes.query(label.bounds).length;
      pairs += others.query(label.bounds).where((other) => other != key).length;
      // Less than what routing aims for, because placement may settle for it.
      final area = label.bounds.inflate(math.min(options.padding, 1));
      labelConflicts += routes
          .query(area)
          .where(
            (i) =>
                !paths[i].owners.contains(owners[key]) &&
                pathIntersectsRect(paths[i].points, area),
          )
          .length;
    }
    return LabelRoutingResult(
      edges: edges,
      strokes: strokes,
      labels: labels,
      passes: passes,
      routeConflicts: routeConflicts,
      placementConflicts: placementConflicts + pairs ~/ 2,
      labelConflicts: labelConflicts,
    );
  }
}

sealed class _Step<E> {}

class _Place<E> extends _Step<E> {
  final LabelPlacer<E> placer;
  late Map<String, PlacedLabel> labels;
  _Place(this.placer);
}

class _Reroute<E> extends _Step<E> {
  final Map<String, Rect> labels;
  late List<EdgeInfo<E>> edges;
  _Reroute(this.labels);
}
