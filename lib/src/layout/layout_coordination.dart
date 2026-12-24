import 'dart:async';
import 'dart:math' as math;
import 'dart:ui';
import 'layout.dart';
import '../model/graph.dart';
import 'layouts/routing_layout.dart';
import 'layouts/constrained_layout.dart';
import 'layouts/reflected_layout.dart';
import '../routing/edge_router.dart';
import '../routing/route_quality.dart';

/// Domain adapters can evaluate their actual buses, ports and measured labels
/// and request more space. The coordinator has no chart-specific semantics.
class RoutingFeedback {
  final int conflicts;
  final double cost;
  final Map<String, RoutingReservation> reservations;
  const RoutingFeedback({
    required this.conflicts,
    required this.cost,
    this.reservations = const {},
  });
}

class CoordinatedLayoutResult {
  final LayoutResult layout;
  final RoutingFeedback feedback;
  final int passes;
  const CoordinatedLayoutResult(this.layout, this.feedback, this.passes);
}

/// Bounded placement -> routing -> reservation feedback. Only strictly better
/// evaluated candidates are accepted. Pins and group semantics stay in [base].
class LayoutRoutingCoordinator {
  final int maxPasses;
  final double growth;
  final EdgeRouter router;
  const LayoutRoutingCoordinator({
    this.maxPasses = 4,
    this.growth = 16,
    this.router = const OrthogonalEdgeRouter(),
  });

  CoordinatedLayoutResult solve({
    required DiagramLayout base,
    required LayoutRequest request,
    Map<String, List<Size>> labels = const {},
    RoutingFeedback Function(LayoutResult)? evaluate,
  }) {
    final run = _CoordinationRun(this, base, request, labels, evaluate);
    while (!run.done) {
      final candidate = run.next();
      run.accept(candidate.$1.layout(candidate.$2));
    }
    return run.result;
  }

  /// Placement may execute in a worker; feedback stays with the scene owner.
  Future<CoordinatedLayoutResult?> solveAsync({
    required DiagramLayout base,
    required LayoutRequest request,
    required Future<LayoutResult?> Function(DiagramLayout, LayoutRequest) place,
    Map<String, List<Size>> labels = const {},
    FutureOr<RoutingFeedback> Function(LayoutResult)? evaluate,
    bool Function()? cancelled,
  }) async {
    final run = _CoordinationRun(this, base, request, labels, null);
    while (!run.done) {
      if (cancelled?.call() ?? false) return null;
      final candidate = run.next();
      final result = await place(candidate.$1, candidate.$2);
      if (result == null || (cancelled?.call() ?? false)) return null;
      final feedback = await evaluate?.call(result);
      if (cancelled?.call() ?? false) return null;
      run.accept(result, feedback: feedback);
    }
    return run.result;
  }

  RoutingFeedback _evaluate(
    LayoutRequest request,
    LayoutResult result,
    Map<String, List<Size>> labels,
  ) {
    final boxes = {
      for (final e in result.positions.entries)
        e.key: e.value & request.sizes[e.key]!,
    };
    final edges = request.graph.edges.toList()
      ..sort((a, b) => a.id.compareTo(b.id));
    List<DiagramEdge> ordered(String node, bool incoming) {
      final list = edges
          .where(
            (e) =>
                (incoming ? e.target : e.source) == node &&
                e.source != e.target &&
                !result.feedbackEdges.contains(e.id),
          )
          .toList();
      double coordinate(DiagramEdge e) {
        final center = boxes[incoming ? e.source : e.target]!.center;
        return request.orientation.isVertical ? center.dx : center.dy;
      }

      list.sort((a, b) {
        final cmp = coordinate(a).compareTo(coordinate(b));
        return cmp == 0 ? a.id.compareTo(b.id) : cmp;
      });
      return list;
    }

    final incoming = {
      for (final id in request.graph.nodeIds) id: ordered(id, true),
    };
    final outgoing = {
      for (final id in request.graph.nodeIds) id: ordered(id, false),
    };
    final routes = router.routeAll({
      for (final e in edges)
        e.id: EdgeRouteRequest(
          source: boxes[e.source]!,
          target: boxes[e.target]!,
          orientation: request.orientation,
          sourceIndex: math.max(0, outgoing[e.source]!.indexOf(e)),
          sourceCount: math.max(1, outgoing[e.source]!.length),
          targetIndex: math.max(0, incoming[e.target]!.indexOf(e)),
          targetCount: math.max(1, incoming[e.target]!.length),
          selfLoop: e.source == e.target,
          feedback: result.feedbackEdges.contains(e.id),
          obstacles: boxes.values.toList(),
        ),
    });
    final demands = <String, RoutingReservation>{};
    var conflicts = routes.values.where((r) => !r.avoidedObstacles).length;
    void demand(String id) {
      demands[id] = RoutingReservation(
        left: growth / 2,
        right: growth / 2,
        top: growth / 2,
        bottom: growth / 2,
      );
    }

    final placed = <Rect>[];
    for (final e in edges) {
      final route = routes[e.id]!;
      if (!route.avoidedObstacles) {
        demand(e.source);
        demand(e.target);
      }
      final p = route.points;
      if (p.length < 2) continue;
      var longest = 1;
      for (var i = 2; i < p.length; i++) {
        if ((p[i] - p[i - 1]).distance >
            (p[longest] - p[longest - 1]).distance) {
          longest = i;
        }
      }
      final sizes = labels[e.id] ?? const <Size>[];
      for (var i = 0; i < sizes.length; i++) {
        final center =
            p[longest - 1] +
            (p[longest] - p[longest - 1]) * ((i + 1) / (sizes.length + 1));
        final rect = Rect.fromCenter(
          center: center,
          width: sizes[i].width,
          height: sizes[i].height,
        ).inflate(4);
        if (boxes.values.any(rect.overlaps) || placed.any(rect.overlaps)) {
          conflicts++;
          demand(e.source);
          demand(e.target);
        }
        placed.add(rect);
      }
    }
    final quality = RouteQuality.measure(routes.values.map((r) => r.points));
    if (quality.crossings + quality.contacts > 0 || quality.proximity > 0) {
      for (final e in edges) {
        demand(e.source);
        demand(e.target);
      }
    }
    return RoutingFeedback(
      conflicts: conflicts,
      cost:
          quality.cost() +
          math.max(0, result.bounds.width * result.bounds.height) * .0001,
      reservations: demands,
    );
  }
}

class _CoordinationRun {
  final LayoutRoutingCoordinator owner;
  final DiagramLayout base;
  final LayoutRequest request;
  final Map<String, List<Size>> labels;
  final RoutingFeedback Function(LayoutResult)? evaluate;
  final reservations = <String, RoutingReservation>{};
  CoordinatedLayoutResult? best;
  int pass = 0;
  bool settled = false;
  _CoordinationRun(
    this.owner,
    this.base,
    this.request,
    this.labels,
    this.evaluate,
  ) {
    if (owner.maxPasses < 1 ||
        owner.maxPasses > 16 ||
        !owner.growth.isFinite ||
        owner.growth <= 0) {
      throw ArgumentError('Invalid coordination budget');
    }
  }
  bool get done => settled || pass >= owner.maxPasses;
  CoordinatedLayoutResult get result =>
      CoordinatedLayoutResult(best!.layout, best!.feedback, pass);
  (DiagramLayout, LayoutRequest) next() {
    DiagramLayout reserve(DiagramLayout layout) {
      if (layout is ConstrainedLayout) {
        return ConstrainedLayout(
          base: reserve(layout.base),
          constraints: layout.constraints,
        );
      }
      if (layout is ReflectedLayout) {
        return ReflectedLayout(
          base: reserve(layout.base),
          mainAxis: layout.mainAxis,
          crossAxis: layout.crossAxis,
        );
      }
      return RoutingLayout(
        base: layout,
        clearance: owner.router.preferredClearance,
        labels: labels,
        reservations: reservations,
      );
    }

    return (
      reserve(base),
      LayoutRequest(
        graph: request.graph,
        sizes: request.sizes,
        orientation: request.orientation,
        levelAlignment: request.levelAlignment,
        spacing: request.spacing + pass * owner.growth,
        runSpacing: request.runSpacing + pass * owner.growth,
      ),
    );
  }

  void accept(LayoutResult layout, {RoutingFeedback? feedback}) {
    feedback ??=
        evaluate?.call(layout) ?? owner._evaluate(request, layout, labels);
    if (feedback.conflicts < 0 ||
        !feedback.cost.isFinite ||
        feedback.cost < 0 ||
        !feedback.reservations.keys.every(request.graph.nodeIds.contains)) {
      throw StateError('Invalid routing feedback');
    }
    for (final value in feedback.reservations.values) {
      value.validate();
    }
    pass++;
    if (best == null ||
        feedback.conflicts < best!.feedback.conflicts ||
        (feedback.conflicts == best!.feedback.conflicts &&
            feedback.cost < best!.feedback.cost)) {
      best = CoordinatedLayoutResult(layout, feedback, pass);
    }
    settled = feedback.conflicts == 0 && feedback.reservations.isEmpty;
    for (final entry in feedback.reservations.entries) {
      final old = reservations[entry.key] ?? const RoutingReservation(),
          add = entry.value;
      reservations[entry.key] = RoutingReservation(
        left: old.left + add.left,
        top: old.top + add.top,
        right: old.right + add.right,
        bottom: old.bottom + add.bottom,
      );
    }
  }
}
