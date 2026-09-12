import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:flutter/painting.dart';
import 'edge_models.dart';
import 'edge_label_layout.dart';
import 'label_routing_optimizer.dart';

/// Label identity and incremental placement history, independent of the widget
/// lifecycle. A cached placement survives only while its dependencies remain
/// unchanged and its bounds are clear of the current scene.
class EdgeLabelState<E> {
  final Map<String, String> owners = {};
  Map<String, Size> _sizes = {};
  Map<String, EdgeLabelConfig?> _configs = {};
  List<Object?> _settings = [];
  Map<String, List<Offset>> _paths = {};
  List<EdgeInfo<E>> expand(
    List<EdgeInfo<E>> geometry,
    List<EdgeLabelSpec> Function(EdgeInfo<E>)? provider,
  ) {
    if (provider == null) return geometry;
    final result = <EdgeInfo<E>>[], ids = <String>{};
    for (final edge in geometry) {
      for (final label in provider(edge)) {
        final id = jsonEncode([edge.id, label.id]);
        if (label.id.isEmpty || !ids.add(id)) {
          throw ArgumentError('Label IDs must be nonempty and unique per edge');
        }
        owners[id] = edge.id;
        result.add(edge.copyWith(id: id, label: label, ownerId: edge.id));
      }
    }
    return result;
  }

  Map<String, EdgeLabelPlacement> preserve({
    required List<EdgeInfo<E>> labels,
    required List<EdgeInfo<E>> routes,
    required List<Object?> settings,
    required Map<String, Size> sizes,
    required Map<String, EdgeLabelPlacement> placements,
    required List<Rect> nodeBounds,
    required EdgeLabelConfig config,
    List<({List<Offset> points, Set<String> owners})>? physicalPaths,
    Offset translation = Offset.zero,
    Size? graphSize,
  }) {
    final fixed = <String, EdgeLabelPlacement>{};
    if (!listEquals(settings, _settings)) return fixed;
    bool samePath(List<Offset>? old, List<Offset> current) {
      if (translation == Offset.zero) return listEquals(old, current);
      if (old == null || old.length != current.length) return false;
      for (var i = 0; i < old.length; i++) {
        if (old[i] + translation != current[i]) return false;
      }
      return true;
    }

    for (final edge in labels) {
      var old = placements[edge.id];
      if (old == null ||
          _sizes[edge.id] != sizes[edge.id] ||
          _configs[edge.id] != edge.label?.config ||
          !samePath(_paths[edge.id], edge.branchPoints ?? edge.points)) {
        continue;
      }
      if (translation != Offset.zero) {
        old = EdgeLabelPlacement(
          old.position + translation,
          old.angle,
          old.bounds.shift(translation),
        );
      }
      final effectiveConfig = edge.label?.config ?? config;
      if (effectiveConfig.clampToBounds &&
          graphSize != null &&
          (old.bounds.left < 0 ||
              old.bounds.top < 0 ||
              old.bounds.right > graphSize.width ||
              old.bounds.bottom > graphSize.height)) {
        continue;
      }
      final rect = old.bounds.inflate(
        (edge.label?.config ?? config).overlapPadding,
      );
      if (nodeBounds.any(rect.overlaps) ||
          fixed.values.any((p) => rect.overlaps(p.bounds)) ||
          (physicalPaths == null
              ? routes.any(
                  (other) =>
                      other.id != edge.relationshipId &&
                      LabelRoutingOptimizer.intersects(other.points, rect),
                )
              : physicalPaths.any(
                  (path) =>
                      !path.owners.contains(edge.relationshipId) &&
                      LabelRoutingOptimizer.intersects(path.points, rect),
                ))) {
        continue;
      }
      fixed[edge.id] = old;
    }
    return fixed;
  }

  void commit(
    List<EdgeInfo<E>> labels,
    Map<String, Size> sizes,
    List<Object?> settings,
  ) {
    _settings = List.of(settings);
    _sizes = Map.of(sizes);
    _configs = {for (final edge in labels) edge.id: edge.label?.config};
    _paths = {
      for (final edge in labels)
        edge.id: List.of(edge.branchPoints ?? edge.points),
    };
  }
}
