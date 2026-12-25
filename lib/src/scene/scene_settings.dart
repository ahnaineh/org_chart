import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../edges/edge_models.dart';
import '../labels/edge_labels.dart';
import '../routing/branch_router.dart';
import '../routing/edge_router.dart';
import '../routing/orthogonal_router.dart';
import '../routing/group_boundaries.dart';

/// How edges find their way.
@immutable
class RoutingOptions {
  final EdgeRouter router;

  /// Routes edges that share a stem, such as a parent's children.
  final BranchRouter? branchRouter;

  /// Makes edges enter and leave groups through a gate in their border.
  final GroupBoundaryRouting? groupBoundaries;

  /// Areas that edges avoid, in document coordinates.
  final List<Rect> obstacles;

  /// Diagrams with at least this many edges are routed in the background when
  /// nothing is moving. Null always routes them on the UI thread.
  final int? backgroundThreshold;

  const RoutingOptions({
    this.router = const OrthogonalEdgeRouter(),
    this.branchRouter,
    this.groupBoundaries,
    this.obstacles = const [],
    this.backgroundThreshold = 32,
  }) : assert(backgroundThreshold == null || backgroundThreshold >= 0);

  BranchRouter get effectiveBranchRouter =>
      branchRouter ?? BranchRouter(clearance: router.preferredClearance);

  @override
  bool operator ==(Object other) =>
      other is RoutingOptions &&
      other.router == router &&
      other.branchRouter == branchRouter &&
      other.groupBoundaries == groupBoundaries &&
      other.backgroundThreshold == backgroundThreshold &&
      listEquals(other.obstacles, obstacles);

  @override
  int get hashCode => Object.hash(
    router,
    branchRouter,
    groupBoundaries,
    backgroundThreshold,
    Object.hashAll(obstacles),
  );
}

/// What edge geometry depends on besides the document.
class SceneSettings<E> {
  final RoutingOptions routing;
  final EdgeStyler<E> styler;
  final EdgeLabels<E>? labels;
  SceneSettings({
    this.routing = const RoutingOptions(),
    EdgeStyler<E>? styler,
    this.labels,
  }) : styler = styler ?? EdgeStyler<E>();

  LabelPlacement get labelPlacement =>
      labels?.placement ?? const LabelPlacement();
  LabelRouting get labelRouting =>
      labels?.options.routing ?? const LabelRouting();

  /// Whether everything except the results of callbacks is the same.
  bool sameValues(SceneSettings<E> other) =>
      routing == other.routing &&
      (labels == null) == (other.labels == null) &&
      labelPlacement == other.labelPlacement &&
      labelRouting == other.labelRouting;
}
