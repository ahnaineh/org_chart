import 'dart:async';
import 'layout.dart';
import 'layouts/constrained_layout.dart';
import 'layouts/reflected_layout.dart';
import 'layouts/routing_layout.dart';

/// How well the edges and labels of a layout can be drawn.
class RoutingFeedback {
  /// Edges and labels that cover something.
  final int conflicts;

  /// Compares layouts with equally many conflicts. Lower is better.
  final double cost;

  /// Whether more room between the nodes may help.
  final bool isCrowded;
  const RoutingFeedback({
    required this.conflicts,
    required this.cost,
    this.isCrowded = false,
  });

  bool isBetterThan(RoutingFeedback other) =>
      conflicts < other.conflicts ||
      conflicts == other.conflicts && cost < other.cost;
}

/// Lays out up to [maxPasses] times, each time with more room while the edges
/// are crowded, and returns the best result. Without [evaluate] there is
/// nothing to improve, so one pass is enough.
///
/// [place] may run in the background. Returns null when [isCancelled].
Future<LayoutResult?> arrangeForRouting({
  required DiagramLayout layout,
  required LayoutRequest request,
  required int maxPasses,
  required Future<LayoutResult?> Function(DiagramLayout, LayoutRequest) place,
  required Future<RoutingFeedback> Function(LayoutResult)? evaluate,
  required bool Function() isCancelled,
}) async {
  RangeError.checkValueInInterval(maxPasses, 1, 16, 'maxPasses');
  const growth = 16.0;
  LayoutResult? best;
  RoutingFeedback? bestFeedback;
  for (var pass = 0; pass < maxPasses; pass++) {
    final result = await place(
      _withRoom(layout, pass * growth / 2),
      request.copyWith(
        spacing: request.spacing + pass * growth,
        levelSpacing: request.levelSpacing + pass * growth,
      ),
    );
    if (result == null || isCancelled()) return null;
    if (evaluate == null) return result;
    final feedback = await evaluate(result);
    if (isCancelled()) return null;
    if (bestFeedback == null || feedback.isBetterThan(bestFeedback)) {
      best = result;
      bestFeedback = feedback;
    }
    if (!feedback.isCrowded) break;
  }
  return best;
}

/// Reserves room inside the layouts that must keep the last word.
DiagramLayout _withRoom(DiagramLayout layout, double margin) =>
    switch (layout) {
      ConstrainedLayout(:final base, :final constraints) => ConstrainedLayout(
        base: _withRoom(base, margin),
        constraints: constraints,
      ),
      ReflectedLayout(:final base, :final mainAxis, :final crossAxis) =>
        ReflectedLayout(
          base: _withRoom(base, margin),
          mainAxis: mainAxis,
          crossAxis: crossAxis,
        ),
      _ => RoutingLayout(base: layout, margin: margin),
    };
