import 'package:flutter/widgets.dart';
import '../edges/edge_models.dart';

/// Where the labels of edges go, and when they are shown.
@immutable
class LabelOptions {
  final LabelPlacement placement;
  final LabelVisibility visibility;
  final LabelRouting routing;

  const LabelOptions({
    this.placement = const LabelPlacement(),
    this.visibility = const LabelVisibility(),
    this.routing = const LabelRouting(),
  });
}

/// The labels of a diagram.
class EdgeLabels<E> {
  final Widget? Function(BuildContext context, EdgeInfo<E> edge) builder;
  final List<EdgeLabel> Function(EdgeInfo<E> edge)? labelsOf;
  final LabelOptions options;

  const EdgeLabels({
    required this.builder,
    this.labelsOf,
    this.options = const LabelOptions(),
  });

  LabelPlacement get placement => options.placement;
}

/// One of several labels on an edge.
@immutable
class EdgeLabel {
  /// Unique among the labels of its edge.
  final String id;

  /// Overrides the placement of all labels.
  final LabelPlacement? placement;
  final Object? data;
  const EdgeLabel(this.id, {this.placement, this.data});

  @override
  bool operator ==(Object other) =>
      other is EdgeLabel &&
      other.id == id &&
      other.placement == placement &&
      other.data == data;

  @override
  int get hashCode => Object.hash(id, placement, data);
}

/// The point of an edge that a label belongs to.
enum LabelAnchor { start, center, end, longestSegment }

enum LabelRotation { none, followEdge }

/// Where labels are put along their edge.
@immutable
class LabelPlacement {
  final LabelAnchor anchor;
  final LabelRotation rotation;

  /// Moves labels away from their anchor.
  final Offset offset;

  /// Whether labels move out of the way of nodes, edges and each other.
  final bool avoidOverlaps;

  /// Space kept around labels while avoiding overlaps.
  final double padding;

  const LabelPlacement({
    this.anchor = LabelAnchor.center,
    this.rotation = LabelRotation.none,
    this.offset = Offset.zero,
    this.avoidOverlaps = true,
    this.padding = 6,
  });

  @override
  bool operator ==(Object other) =>
      other is LabelPlacement &&
      other.anchor == anchor &&
      other.rotation == rotation &&
      other.offset == offset &&
      other.avoidOverlaps == avoidOverlaps &&
      other.padding == padding;

  @override
  int get hashCode =>
      Object.hash(anchor, rotation, offset, avoidOverlaps, padding);
}

/// Hides labels while the diagram is zoomed out. Exports always include them.
@immutable
class LabelVisibility {
  /// Hide below this zoom. Zero keeps labels visible at every zoom.
  final double hideBelow;

  /// Restore hidden labels at this zoom. A value above [hideBelow] prevents
  /// flickering when the zoom oscillates near the threshold.
  final double showAbove;

  const LabelVisibility({this.hideBelow = 0, double? showAbove})
    : showAbove = showAbove ?? hideBelow,
      assert(hideBelow >= 0 && hideBelow < double.infinity),
      assert(
        showAbove == null ||
            showAbove >= hideBelow && showAbove < double.infinity,
      );

  bool visibleAt(double scale, {required bool wasVisible}) =>
      scale >= (wasVisible ? hideBelow : showAbove);
}

/// How far edges go out of their way for labels.
@immutable
class LabelRouting {
  /// How many times edges may be routed again around the labels. An attempt is
  /// kept only when it leaves fewer conflicts.
  final int maxPasses;

  /// Space that edges keep from labels.
  final double padding;

  /// Whether edges avoid labels at all. Labels still avoid edges.
  final bool routeAroundLabels;

  const LabelRouting({
    this.maxPasses = 3,
    this.padding = 4,
    this.routeAroundLabels = true,
  });

  @override
  bool operator ==(Object other) =>
      other is LabelRouting &&
      other.maxPasses == maxPasses &&
      other.padding == padding &&
      other.routeAroundLabels == routeAroundLabels;

  @override
  int get hashCode => Object.hash(maxPasses, padding, routeAroundLabels);
}
