import 'package:flutter/foundation.dart';
import 'package:flutter/painting.dart';
import '../labels/edge_labels.dart';
import '../layout/layout.dart';
import '../model/node.dart';
import 'edge_style.dart';

export 'edge_style.dart';

/// What an edge stands for.
enum EdgeType { connection, parentChild, marriage }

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

/// A routed edge. Coordinates are document coordinates, like node positions.
class EdgeInfo<E> {
  final String id;

  /// Tells the labels of this edge apart. Set only while labels are built.
  final EdgeLabel? label;

  /// Identifies this edge's label among all labels of the diagram.
  final String labelKey;
  final EdgeType type;
  final Node<E> source;
  final Node<E> target;
  final GraphOrientation orientation;
  final List<Offset> points;
  final List<Offset>? branchPoints;
  final List<SharedEdgePath> sharedPaths;
  final EdgeDecoration? decoration;
  final EdgeJunction? sourceJunction;
  final EdgeStyle style;

  /// What the application attached to the edge: [DiagramEdge.data], or the
  /// [MarriageStatus] of a marriage.
  final Object? data;

  /// Whether the edge found a way that does not cross a node.
  final bool avoidedObstacles;

  const EdgeInfo({
    required this.id,
    required this.type,
    this.label,
    String? labelKey,
    required this.source,
    required this.target,
    required this.orientation,
    required this.points,
    required this.style,
    this.branchPoints,
    this.sharedPaths = const [],
    this.decoration,
    this.sourceJunction,
    this.data,
    this.avoidedObstacles = true,
  }) : labelKey = labelKey ?? id;

  /// Whether [other] would be drawn the same way, between the same nodes.
  bool sameGeometry(EdgeInfo<E> other) {
    if (!identical(source, other.source) ||
        !identical(target, other.target) ||
        type != other.type ||
        orientation != other.orientation ||
        !identical(style, other.style) ||
        !identical(decoration, other.decoration) ||
        sourceJunction != null ||
        other.sourceJunction != null ||
        sharedPaths.length != other.sharedPaths.length ||
        !listEquals(points, other.points) ||
        !listEquals(branchPoints, other.branchPoints) ||
        data != other.data ||
        avoidedObstacles != other.avoidedObstacles) {
      return false;
    }
    for (var i = 0; i < sharedPaths.length; i++) {
      final a = sharedPaths[i], b = other.sharedPaths[i];
      if (a.id != b.id ||
          !identical(a.style, b.style) ||
          !listEquals(a.points, b.points)) {
        return false;
      }
    }
    return true;
  }

  EdgeInfo<E> copyWith({
    EdgeLabel? label,
    String? labelKey,
    EdgeType? type,
    Node<E>? source,
    Node<E>? target,
    GraphOrientation? orientation,
    List<Offset>? points,
    List<Offset>? branchPoints,
    List<SharedEdgePath>? sharedPaths,
    EdgeDecoration? decoration,
    EdgeJunction? sourceJunction,
    EdgeStyle? style,
    Object? data,
    bool? avoidedObstacles,
  }) {
    return EdgeInfo<E>(
      id: id,
      label: label ?? this.label,
      labelKey: labelKey ?? this.labelKey,
      type: type ?? this.type,
      source: source ?? this.source,
      target: target ?? this.target,
      orientation: orientation ?? this.orientation,
      points: points ?? this.points,
      branchPoints: branchPoints ?? this.branchPoints,
      sharedPaths: sharedPaths ?? this.sharedPaths,
      decoration: decoration ?? this.decoration,
      sourceJunction: sourceJunction ?? this.sourceJunction,
      style: style ?? this.style,
      data: data ?? this.data,
      avoidedObstacles: avoidedObstacles ?? this.avoidedObstacles,
    );
  }
}

/// Resolves the final style of edges from the diagram's defaults, the
/// relationship's own style and the application's override.
class EdgeStyler<E> {
  final EdgeStyle base;
  final EdgeStyle? Function(EdgeInfo<E>)? styleOf;
  // Not const: a constant default would be an EdgeStyler<Never>.
  EdgeStyler([this.base = const EdgeStyle(), this.styleOf]);

  EdgeStyle of(EdgeInfo<E> edge) =>
      base.merge(edge.style).merge(styleOf?.call(edge));

  /// Shared strokes belong to several edges, so per-edge overrides do not apply.
  EdgeStyle ofShared(SharedEdgePath path) => base.merge(path.style);

  @override
  bool operator ==(Object other) =>
      other is EdgeStyler<E> && other.base == base && other.styleOf == styleOf;

  @override
  int get hashCode => Object.hash(base, styleOf);
}
