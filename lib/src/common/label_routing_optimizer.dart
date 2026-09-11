import 'package:flutter/painting.dart';
import 'package:flutter/foundation.dart';
import 'edge_models.dart';
import 'edge_label_layout.dart';
import 'edge_stroke_plan.dart';

/// Bounded alternating optimization. A pass is accepted only when the joint
/// objective improves; infeasible scenes retain the best result and diagnostics.
class LabelRoutingOptions {
  final int maxPasses;
  final double padding;
  const LabelRoutingOptions({this.maxPasses = 3, this.padding = 4});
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
  }) {
    if (options.maxPasses < 0 ||
        options.maxPasses > 16 ||
        !options.padding.isFinite ||
        options.padding < 0) {
      throw ArgumentError('Invalid label routing budget or padding');
    }
    if (labelSizes.isEmpty) {
      return LabelRoutingResult(
        initial,
        EdgeStrokePlan<E>.build(
          geometry: initial,
          linePaint: linePaint,
          style: style,
        ),
        const {},
        0,
        0,
        0,
        0,
      );
    }
    final original = {for (final e in initial) e.id: e.points};
    LabelRoutingResult<E> evaluate(List<EdgeInfo<E>> edges, int passes) {
      final strokes = EdgeStrokePlan<E>.build(
        geometry: edges,
        linePaint: linePaint,
        style: style,
      );
      final labeling = labelEdges?.call(edges) ?? edges;
      final owners = {for (final e in labeling) e.id: e.relationshipId};
      final labels = EdgeLabelLayout.place(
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
        edgeStyleProvider: style,
        labelIds: labelSizes.keys.toSet(),
      );
      var conflicts = 0, routeConflicts = 0, placementConflicts = 0;
      for (final edge in strokes.edges) {
        routeConflicts += nodeBounds
            .where((r) => intersects(edge.points, r.deflate(0.001)))
            .length;
      }
      final placed = <Rect>[];
      for (final entry in labels.entries) {
        final rect = entry.value.bounds.inflate(options.padding);
        placementConflicts += nodeBounds.where(rect.overlaps).length;
        placementConflicts += placed.where(rect.overlaps).length;
        placed.add(rect);
        for (final edge in edges) {
          if (edge.id == (owners[entry.key] ?? entry.key) ||
              edge.baseStyle.merge(style?.call(edge)).isHidden) {
            continue;
          }
          if (intersects(edge.points, rect)) conflicts++;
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

    double length(LabelRoutingResult<E> scene) => scene.edges.fold(0, (sum, e) {
      for (var i = 1; i < e.points.length; i++) {
        sum += (e.points[i] - e.points[i - 1]).distance;
      }
      return sum;
    });
    var best = evaluate(initial, 0);
    for (
      var pass = 1;
      pass <= options.maxPasses && best.remainingConflicts > 0;
      pass++
    ) {
      final next = evaluate(
        reroute({
          for (final e in best.labels.entries)
            e.key: e.value.bounds.inflate(options.padding),
        }),
        pass,
      );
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
    return best;
  }

  /// Segment/rectangle intersection, including diagonal authored routes.
  static bool intersects(List<Offset> path, Rect rect) {
    for (var i = 1; i < path.length; i++) {
      final a = path[i - 1], d = path[i] - a;
      var lo = 0.0, hi = 1.0;
      bool clip(double p, double q) {
        if (p == 0) return q >= 0;
        final t = q / p;
        if (p < 0) {
          if (t > hi) return false;
          if (t > lo) lo = t;
        } else {
          if (t < lo) return false;
          if (t < hi) hi = t;
        }
        return true;
      }

      if (clip(-d.dx, a.dx - rect.left) &&
          clip(d.dx, rect.right - a.dx) &&
          clip(-d.dy, a.dy - rect.top) &&
          clip(d.dy, rect.bottom - a.dy) &&
          hi >= lo) {
        return true;
      }
    }
    return false;
  }
}
