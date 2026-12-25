import 'dart:convert';
import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../edges/edge_models.dart';
import '../geometry/path_collision.dart';
import '../geometry/scene_index.dart';
import 'edge_label_layout.dart';
import 'edge_labels.dart';

/// One entry per label for edges that carry several.
List<EdgeInfo<E>> expandLabels<E>(
  List<EdgeInfo<E>> edges,
  EdgeLabels<E>? labels,
) {
  final labelsOf = labels?.labelsOf;
  if (labelsOf == null) return edges;
  return [
    for (final edge in edges)
      for (final label in _unique(labelsOf(edge)))
        edge.copyWith(label: label, labelKey: jsonEncode([edge.id, label.id])),
  ];
}

List<EdgeLabel> _unique(List<EdgeLabel> labels) {
  final ids = <String>{};
  for (final label in labels) {
    if (label.id.isEmpty || !ids.add(label.id)) {
      throw ArgumentError('Label IDs must be nonempty and unique per edge');
    }
  }
  return labels;
}

/// Remembers what the last label placement depended on, so that labels whose
/// surroundings did not change stay where they are.
class EdgeLabelState<E> {
  Object? _settings;
  Map<String, Size> _sizes = {};
  Map<String, (LabelPlacement?, List<Offset>)> _anchors = {};

  /// The labels among [placed] that are still valid for the current scene.
  Map<String, PlacedLabel> preserve({
    required List<EdgeInfo<E>> labels,
    required Object settings,
    required Map<String, Size> sizes,
    required Map<String, PlacedLabel> placed,
    required List<Rect> nodeBounds,
    required LabelPlacement placement,
    required List<PhysicalPath> paths,
    bool interactive = false,
  }) {
    final fixed = <String, PlacedLabel>{};
    if (labels.isEmpty || placed.isEmpty || settings != _settings) return fixed;
    final nodeIndex = SceneIndex<int>({
      for (var i = 0; i < nodeBounds.length; i++) i: nodeBounds[i],
    });
    final pathIndex = SceneIndex<int>({
      for (var i = 0; i < paths.length; i++)
        i: SceneIndex.pathBounds(paths[i].points),
    });
    final labelIndex = SceneIndex<String>({
      for (final e in placed.entries) e.key: e.value.bounds,
    });
    for (final edge in labels) {
      final key = edge.labelKey, old = placed[key], anchor = _anchors[key];
      if (old == null ||
          anchor == null ||
          _sizes[key] != sizes[key] ||
          anchor.$1 != edge.label?.placement ||
          !listEquals(anchor.$2, edge.branchPoints ?? edge.points)) {
        continue;
      }
      final rect = old.bounds.inflate(
        (edge.label?.placement ?? placement).padding,
      );
      // While nodes move, labels of unmoved routes stay put unless a node covers
      // them. Lane and label conflicts are negotiated again after movement.
      if (nodeIndex.query(rect).isNotEmpty) continue;
      if (interactive ||
          !labelIndex.query(rect).any(fixed.containsKey) &&
              !pathIndex
                  .query(rect)
                  .any(
                    (i) =>
                        !paths[i].owners.contains(edge.id) &&
                        pathIntersectsRect(paths[i].points, rect),
                  )) {
        fixed[key] = old;
      }
    }
    return fixed;
  }

  void commit(
    List<EdgeInfo<E>> labels,
    Map<String, Size> sizes,
    Object settings,
  ) {
    _settings = settings;
    _sizes = Map.of(sizes);
    _anchors = {
      for (final edge in labels)
        edge.labelKey: (
          edge.label?.placement,
          edge.branchPoints ?? edge.points,
        ),
    };
  }
}
