import 'dart:convert';
import '../geometry/scene_index.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/painting.dart';
import '../edges/edge_models.dart';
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

  /// Reproject cached paths when the canvas origin changes; document geometry
  /// remains unchanged. Placement rectangles are projected by the scene owner.
  void translatePaths(Offset delta) {
    if (delta == Offset.zero) return;
    _paths = {
      for (final e in _paths.entries)
        e.key: [for (final p in e.value) p + delta],
    };
  }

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
    bool interactive = false,
  }) {
    final fixed = <String, EdgeLabelPlacement>{};
    if (labels.isEmpty ||
        placements.isEmpty ||
        !listEquals(settings, _settings)) {
      return fixed;
    }
    bool samePath(List<Offset>? old, List<Offset> current) {
      if (translation == Offset.zero) return listEquals(old, current);
      if (old == null || old.length != current.length) return false;
      for (var i = 0; i < old.length; i++) {
        if (old[i] + translation != current[i]) return false;
      }
      return true;
    }

    final nodeIndex = SceneIndex<int>({
      for (var i = 0; i < nodeBounds.length; i++) i: nodeBounds[i],
    });
    final paths =
        physicalPaths ??
        [
          for (final route in routes)
            (points: route.points, owners: {route.id}),
        ];
    final pathIndex = SceneIndex<int>({
      for (var i = 0; i < paths.length; i++)
        i: SceneIndex.pathBounds(paths[i].points),
    });
    final labelIndex = SceneIndex<String>({
      for (final e in placements.entries)
        e.key: e.value.bounds.shift(translation),
    });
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
      // While nodes move, labels of unmoved routes stay put unless a node covers
      // them. Lane and label conflicts are negotiated again after movement.
      if (nodeIndex.query(rect).isNotEmpty) continue;
      if (interactive) {
        fixed[edge.id] = old;
        continue;
      }
      if (labelIndex.query(rect).any(fixed.containsKey) ||
          pathIndex
              .query(rect)
              .any(
                (i) =>
                    !paths[i].owners.contains(edge.relationshipId) &&
                    LabelRoutingOptimizer.intersects(paths[i].points, rect),
              )) {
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
