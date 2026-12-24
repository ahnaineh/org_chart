import 'dart:ui';
import '../common/edge_models.dart';

import 'graph.dart';
import 'layout.dart';
import 'layout_execution.dart';
import 'relationships/relationships.dart';

/// A measured scene for a backend that solves placement, routes and labels
/// together. Coordinates and dimensions are logical document units.
class ArrangementRequest {
  final LayoutRequest layout;
  final List<DiagramRelationship> relationships;
  final Map<String, List<DiagramPort>> ports;
  final Map<String, Size> labelSizes;
  final Map<String, String> labelEdges;

  /// Resolved per-label placement intent. Backends must reject unsupported
  /// anchors or offsets rather than silently discarding them.
  final Map<String, EdgeLabelConfig> labelConfigs;
  final List<Rect> obstacles;

  ArrangementRequest({
    required this.layout,
    required Iterable<DiagramRelationship> relationships,
    required Map<String, List<DiagramPort>> ports,
    required Map<String, Size> labelSizes,
    required Map<String, String> labelEdges,
    Map<String, EdgeLabelConfig> labelConfigs = const {},
    Iterable<Rect> obstacles = const [],
  }) : relationships = List.unmodifiable(
         relationships.map(_snapshotRelationship),
       ),
       ports = Map.unmodifiable({
         for (final e in ports.entries)
           e.key: List<DiagramPort>.unmodifiable(e.value),
       }),
       labelSizes = Map.unmodifiable(labelSizes),
       labelEdges = Map.unmodifiable(labelEdges),
       labelConfigs = Map.unmodifiable(labelConfigs),
       obstacles = List.unmodifiable(obstacles) {
    final ids = <String>{};
    if (!this.labelConfigs.keys.every(this.labelSizes.containsKey)) {
      throw ArgumentError('Label configuration requires a measured label.');
    }
    final nodeIds = layout.graph.nodeIds.toSet();
    for (final relationship in this.relationships) {
      if (!ids.add(relationship.id) ||
          !nodeIds.contains(relationship.source) ||
          !nodeIds.contains(relationship.target)) {
        throw ArgumentError(
          'Relationships require unique IDs and visible endpoints.',
        );
      }
    }
    if (this.labelSizes.length != this.labelEdges.length ||
        !this.labelSizes.keys.every(this.labelEdges.containsKey) ||
        !this.labelEdges.values.every(ids.contains)) {
      throw ArgumentError(
        'Every measured label requires a relationship owner.',
      );
    }
    for (final size in this.labelSizes.values) {
      if (!size.width.isFinite ||
          !size.height.isFinite ||
          size.width < 0 ||
          size.height < 0) {
        throw ArgumentError('Label dimensions must be finite and nonnegative.');
      }
    }
    for (final entry in this.ports.entries) {
      if (!nodeIds.contains(entry.key) ||
          entry.value.map((port) => port.id).toSet().length !=
              entry.value.length) {
        throw ArgumentError(
          'Ports require a visible node and unique local IDs.',
        );
      }
    }
    for (final rect in this.obstacles) {
      if (![
            rect.left,
            rect.top,
            rect.right,
            rect.bottom,
          ].every((v) => v.isFinite) ||
          rect.width < 0 ||
          rect.height < 0) {
        throw ArgumentError(
          'Obstacles must be finite, nonnegative rectangles.',
        );
      }
    }
  }
}

DiagramRelationship _snapshotRelationship(DiagramRelationship r) =>
    DiagramRelationship(
      id: r.id,
      source: r.source,
      target: r.target,
      type: r.type,
      sourceAnchor: r.sourceAnchor,
      targetAnchor: r.targetAnchor,
      sourceJunction: r.sourceJunction,
      bundleId: r.bundleId,
      direct: r.direct,
      feedback: r.feedback,
      drawArrow: r.drawArrow,
      orderOnCrossAxis: r.orderOnCrossAxis,
      style: r.style,
      decoration: r.decoration,
      data: Map.unmodifiable(r.data),
      waypoints: List.unmodifiable(r.waypoints),
    );

/// An optional integrated arrangement engine. Implementations must return a
/// [LayoutResult] containing geometry, preserve relationship and label IDs,
/// and reject unsupported semantics explicitly. Cancellation releases the job.
abstract class ArrangementBackend {
  const ArrangementBackend();
  LayoutExecution start(ArrangementRequest request);
}
