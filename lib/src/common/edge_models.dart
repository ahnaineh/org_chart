import 'package:flutter/material.dart';
import 'package:dgramz/src/base/base_controller.dart';
import 'package:dgramz/src/common/node.dart';

/// Supported edge types across chart variants.
enum EdgeType { diagram, parentChild, genogramMarriage, genogramParentChild }

/// Domain decoration drawn after the shared edge stroke.
typedef EdgeDecoration =
    void Function(Canvas canvas, List<Offset> points, Paint paint);

/// Explicit attachment to a relationship junction rather than a node boundary.
class EdgeJunction {
  final String id;
  final Offset position;
  final List<String> members;
  EdgeJunction({
    required this.id,
    required this.position,
    required Iterable<String> members,
  }) : members = List.unmodifiable(members);
}

/// A stroke shared by logical edges. Its stable ID ensures it is painted once.
class SharedEdgePath {
  final String id;
  final List<Offset> points;
  final EdgeStyle style;
  SharedEdgePath({
    required this.id,
    required Iterable<Offset> points,
    this.style = const EdgeStyle(),
  }) : points = List.unmodifiable(points);
}

/// Edge metadata shared with painters and label builders.
class EdgeInfo<E> {
  final String id;

  /// Present only in label-building contexts; physical edges keep canonical IDs.
  final EdgeLabelSpec? label;
  final String? ownerId;
  String get relationshipId => ownerId ?? id;
  final EdgeType type;
  final Node<E> source;
  final Node<E> target;
  final GraphOrientation orientation;
  final List<Offset> points;
  final List<Offset>? branchPoints;
  final List<SharedEdgePath> sharedPaths;
  final EdgeDecoration? decoration;
  final EdgeJunction? sourceJunction;
  final bool drawArrow;
  final EdgeStyle baseStyle;
  final Map<String, Object?> data;

  const EdgeInfo({
    required this.id,
    required this.type,
    this.label,
    this.ownerId,
    required this.source,
    required this.target,
    required this.orientation,
    required this.points,
    required this.baseStyle,
    this.branchPoints,
    this.sharedPaths = const [],
    this.decoration,
    this.sourceJunction,
    this.drawArrow = true,
    this.data = const {},
  });

  EdgeInfo<E> copyWith({
    String? id,
    EdgeLabelSpec? label,
    String? ownerId,
    EdgeType? type,
    Node<E>? source,
    Node<E>? target,
    GraphOrientation? orientation,
    List<Offset>? points,
    List<Offset>? branchPoints,
    List<SharedEdgePath>? sharedPaths,
    EdgeDecoration? decoration,
    EdgeJunction? sourceJunction,
    bool? drawArrow,
    EdgeStyle? baseStyle,
    Map<String, Object?>? data,
  }) {
    return EdgeInfo<E>(
      id: id ?? this.id,
      label: label ?? this.label,
      ownerId: ownerId ?? this.ownerId,
      type: type ?? this.type,
      source: source ?? this.source,
      target: target ?? this.target,
      orientation: orientation ?? this.orientation,
      points: points ?? this.points,
      branchPoints: branchPoints ?? this.branchPoints,
      sharedPaths: sharedPaths ?? this.sharedPaths,
      decoration: decoration ?? this.decoration,
      sourceJunction: sourceJunction ?? this.sourceJunction,
      drawArrow: drawArrow ?? this.drawArrow,
      baseStyle: baseStyle ?? this.baseStyle,
      data: data ?? this.data,
    );
  }
}

/// Styling overrides for edges, applied on top of painter defaults.
class EdgeStyle {
  final Color? color;
  final double? strokeWidth;
  final double? opacity;
  final PaintingStyle? paintStyle;
  final StrokeCap? strokeCap;
  final bool hidden;

  const EdgeStyle({
    this.color,
    this.strokeWidth,
    this.opacity,
    this.paintStyle,
    this.strokeCap,
    this.hidden = false,
  });

  bool get isHidden => hidden || (opacity != null && opacity! <= 0);

  EdgeStyle merge(EdgeStyle? other) {
    if (other == null) return this;
    return EdgeStyle(
      color: other.color ?? color,
      strokeWidth: other.strokeWidth ?? strokeWidth,
      opacity: other.opacity ?? opacity,
      paintStyle: other.paintStyle ?? paintStyle,
      strokeCap: other.strokeCap ?? strokeCap,
      hidden: other.hidden || hidden,
    );
  }

  Paint applyTo(Paint basePaint) {
    final Color baseColor = color ?? basePaint.color;
    final double opacityValue = (opacity ?? 1.0).clamp(0.0, 1.0).toDouble();
    final double mergedOpacity = (baseColor.a * opacityValue)
        .clamp(0.0, 1.0)
        .toDouble();

    return Paint()
      ..blendMode = basePaint.blendMode
      ..isAntiAlias = basePaint.isAntiAlias
      ..strokeJoin = basePaint.strokeJoin
      ..strokeMiterLimit = basePaint.strokeMiterLimit
      ..color = baseColor.withValues(alpha: mergedOpacity)
      ..strokeWidth = strokeWidth ?? basePaint.strokeWidth
      ..style = paintStyle ?? basePaint.style
      ..strokeCap = strokeCap ?? basePaint.strokeCap;
  }
}

/// Anchor position for edge labels along an edge path.
enum EdgeLabelAnchor { start, center, end, longestSegment }

/// Rotation behavior for edge labels.
enum EdgeLabelRotation { none, followEdge }

/// Configuration for edge label placement.
class EdgeLabelConfig {
  final EdgeLabelAnchor anchor;
  final EdgeLabelRotation rotation;
  final Offset offset;
  final bool clampToBounds;
  final bool avoidOverlaps;
  final double overlapPadding;
  final int maxShiftSteps;
  final double shiftStep;

  const EdgeLabelConfig({
    this.anchor = EdgeLabelAnchor.center,
    this.rotation = EdgeLabelRotation.none,
    this.offset = Offset.zero,
    this.clampToBounds = true,
    this.avoidOverlaps = false,
    this.overlapPadding = 6.0,
    this.maxShiftSteps = 4,
    this.shiftStep = 12.0,
  });

  EdgeLabelConfig copyWith({
    EdgeLabelAnchor? anchor,
    EdgeLabelRotation? rotation,
    Offset? offset,
    bool? clampToBounds,
    bool? avoidOverlaps,
    double? overlapPadding,
    int? maxShiftSteps,
    double? shiftStep,
  }) {
    return EdgeLabelConfig(
      anchor: anchor ?? this.anchor,
      rotation: rotation ?? this.rotation,
      offset: offset ?? this.offset,
      clampToBounds: clampToBounds ?? this.clampToBounds,
      avoidOverlaps: avoidOverlaps ?? this.avoidOverlaps,
      overlapPadding: overlapPadding ?? this.overlapPadding,
      maxShiftSteps: maxShiftSteps ?? this.maxShiftSteps,
      shiftStep: shiftStep ?? this.shiftStep,
    );
  }
}

/// A separately measured label on one connection. Stable IDs preserve label
/// measurements; config can override the diagram-wide anchor and overlap policy.
class EdgeLabelSpec {
  final String id;
  final EdgeLabelConfig? config;
  final Object? data;
  const EdgeLabelSpec(this.id, {this.config, this.data});
}
