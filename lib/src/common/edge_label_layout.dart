import 'dart:math' as math;
import 'dart:collection';
import 'package:flutter/foundation.dart';
import 'package:flutter/painting.dart';
import 'edge_models.dart';
import 'edge_label_geometry.dart';
import 'path_collision.dart';
import '../diagram/scene/scene_index.dart';

/// Measured placement shared by routing, painting, hit testing and virtualization.
class EdgeLabelPlacement {
  final Offset position;
  final double angle;
  final Rect bounds;
  const EdgeLabelPlacement(this.position, this.angle, this.bounds);
}

class EdgeLabelLayout {
  /// Move a solved label with the displayed route without running placement or
  /// routing again. Preserve its arc-length anchor and collision-avoidance offset.
  static EdgeLabelPlacement followPath(
    EdgeLabelPlacement placement,
    List<Offset> target,
    List<Offset> displayed, {
    bool rotate = false,
  }) {
    if (target.length < 2 ||
        displayed.length < 2 ||
        listEquals(target, displayed)) {
      return placement;
    }
    var total = 0.0;
    for (var i = 1; i < target.length; i++) {
      total += (target[i] - target[i - 1]).distance;
    }
    if (total == 0) return placement;
    var best = double.infinity, traversed = 0.0, anchor = 0.0;
    var projection = target.first, direction = const Offset(1, 0);
    for (var i = 1; i < target.length; i++) {
      final d = target[i] - target[i - 1], length = d.distance;
      if (length == 0) continue;
      final delta = placement.position - target[i - 1];
      final t = ((delta.dx * d.dx + delta.dy * d.dy) / (length * length)).clamp(
        0.0,
        1.0,
      );
      final p = target[i - 1] + d * t;
      final distance = (placement.position - p).distanceSquared;
      if (distance < best) {
        best = distance;
        projection = p;
        direction = d / length;
        anchor = (traversed + length * t) / total;
      }
      traversed += length;
    }
    var displayLength = 0.0;
    for (var i = 1; i < displayed.length; i++) {
      displayLength += (displayed[i] - displayed[i - 1]).distance;
    }
    var remaining = anchor * displayLength;
    var position = displayed.last, tangent = direction;
    for (var i = 1; i < displayed.length; i++) {
      final d = displayed[i] - displayed[i - 1], length = d.distance;
      if (length == 0) continue;
      tangent = d / length;
      if (remaining <= length) {
        position = displayed[i - 1] + tangent * remaining;
        break;
      }
      remaining -= length;
    }
    position += placement.position - projection;
    final angle = rotate
        ? placement.angle +
              math.atan2(tangent.dy, tangent.dx) -
              math.atan2(direction.dy, direction.dx)
        : placement.angle;
    // Translation preserves the placement solver's measured bounds. Rotation
    // uses their conservative enclosing circle until the final route is reached.
    final bounds = rotate && angle != placement.angle
        ? Rect.fromCircle(
            center: position,
            radius: placement.bounds.size.longestSide / math.sqrt2,
          )
        : placement.bounds.shift(position - placement.position);
    return EdgeLabelPlacement(position, angle, bounds);
  }

  static Map<String, EdgeLabelPlacement> place<E>({
    required List<EdgeInfo<E>> edges,
    required Map<String, Size> sizes,
    required EdgeLabelConfig config,
    required Size graphSize,
    List<Rect> nodeBounds = const [],
    Map<String, List<Offset>>? paths,
    List<({List<Offset> points, Set<String> owners})> physicalPaths = const [],
    EdgeStyle Function(EdgeInfo<E>)? edgeStyleProvider,
    Set<String>? labelIds,
    Map<String, EdgeLabelPlacement> fixedPlacements = const {},
  }) {
    late Map<String, EdgeLabelPlacement> result;
    for (final _ in _placeSteps<E>(
      edges: edges,
      sizes: sizes,
      config: config,
      graphSize: graphSize,
      nodeBounds: nodeBounds,
      paths: paths,
      physicalPaths: physicalPaths,
      edgeStyleProvider: edgeStyleProvider,
      labelIds: labelIds,
      fixedPlacements: fixedPlacements,
      complete: (value) => result = value,
    )) {}
    return result;
  }

  static Future<Map<String, EdgeLabelPlacement>> placeAsync<E>({
    required List<EdgeInfo<E>> edges,
    required Map<String, Size> sizes,
    required EdgeLabelConfig config,
    required Size graphSize,
    List<Rect> nodeBounds = const [],
    Map<String, List<Offset>>? paths,
    List<({List<Offset> points, Set<String> owners})> physicalPaths = const [],
    EdgeStyle Function(EdgeInfo<E>)? edgeStyleProvider,
    Set<String>? labelIds,
    Map<String, EdgeLabelPlacement> fixedPlacements = const {},
    void Function()? checkCancelled,
  }) async {
    checkCancelled?.call();
    late Map<String, EdgeLabelPlacement> result;
    final budget = Stopwatch()..start();
    for (final _ in _placeSteps<E>(
      edges: edges,
      sizes: sizes,
      config: config,
      graphSize: graphSize,
      nodeBounds: nodeBounds,
      paths: paths,
      physicalPaths: physicalPaths,
      edgeStyleProvider: edgeStyleProvider,
      labelIds: labelIds,
      fixedPlacements: fixedPlacements,
      complete: (value) => result = value,
    )) {
      checkCancelled?.call();
      if (budget.elapsedMicroseconds >= 4000) {
        await Future<void>.delayed(Duration.zero);
        checkCancelled?.call();
        budget.reset();
      }
    }
    return result;
  }

  static Iterable<void> _placeSteps<E>({
    required List<EdgeInfo<E>> edges,
    required Map<String, Size> sizes,
    required EdgeLabelConfig config,
    required Size graphSize,
    List<Rect> nodeBounds = const [],
    Map<String, List<Offset>>? paths,
    List<({List<Offset> points, Set<String> owners})> physicalPaths = const [],
    EdgeStyle Function(EdgeInfo<E>)? edgeStyleProvider,
    Set<String>? labelIds,
    Map<String, EdgeLabelPlacement> fixedPlacements = const {},
    required void Function(Map<String, EdgeLabelPlacement>) complete,
  }) sync* {
    final defaultConfig = config;
    final placedRects = <Rect>[
      for (final p in fixedPlacements.values)
        p.bounds.inflate(config.overlapPadding),
    ];
    final result = <String, EdgeLabelPlacement>{...fixedPlacements};
    final nodeIndex = SceneIndex<int>({
      for (var i = 0; i < nodeBounds.length; i++) i: nodeBounds[i],
    });
    final routeIndex = SceneIndex<int>({
      for (var i = 0; i < physicalPaths.length; i++)
        i: SceneIndex.pathBounds(physicalPaths[i].points),
    });
    for (final edge in edges) {
      if (fixedPlacements.containsKey(edge.id)) continue;
      final config = edge.label?.config ?? defaultConfig;
      if (labelIds != null && !labelIds.contains(edge.id)) continue;
      if (edge.baseStyle.merge(edgeStyleProvider?.call(edge)).isHidden) {
        continue;
      }
      final Size size = sizes[edge.id] ?? Size.zero;
      final path =
          paths?[edge.relationshipId] ?? edge.branchPoints ?? edge.points;
      final labelPath = config.anchor == EdgeLabelAnchor.longestSegment
          ? exclusiveLabelPath(path, [
              for (final other in edges)
                if (other.relationshipId != edge.relationshipId &&
                    !other.baseStyle
                        .merge(edgeStyleProvider?.call(other))
                        .isHidden)
                  paths?[other.relationshipId] ??
                      other.branchPoints ??
                      other.points,
            ])
          : path;
      final _PathProbe probe = _EdgeLabelLayout.probe(labelPath, config.anchor);
      Offset position = probe.point + config.offset;
      if (config.avoidOverlaps && size != Size.zero) {
        position = _EdgeLabelLayout.resolveOverlap(
          position: position,
          size: size,
          normal: probe.normal,
          placedRects: placedRects,
          config: config,
        );
      }

      if (config.clampToBounds && size != Size.zero) {
        position = _EdgeLabelLayout.clampToBounds(
          position: position,
          size: size,
          bounds: graphSize,
        );
      }

      // Start/end anchors identify an attachment, not a license to cover its node.
      // Use measured (and rotated) label bounds to find the nearest clear position.
      final rotation = config.rotation == EdgeLabelRotation.followEdge
          ? probe.angle
          : 0.0;
      final extent = Size(
        size.width * math.cos(rotation).abs() +
            size.height * math.sin(rotation).abs(),
        size.width * math.sin(rotation).abs() +
            size.height * math.cos(rotation).abs(),
      );
      if (size != Size.zero) {
        final padding = config.overlapPadding;
        Rect labelRect(Offset p) => Rect.fromCenter(
          center: p,
          width: extent.width + 2 * padding,
          height: extent.height + 2 * padding,
        );
        // Stop once a candidate cannot beat the incumbent. Scores below the
        // limit remain exact; rejected candidates need no further collisions.
        int hardConflicts(Offset p, [int? limit]) {
          final rect = labelRect(p);
          var count = 0;
          for (final _ in nodeIndex.query(rect)) {
            if (++count == limit) return count;
          }
          if (config.avoidOverlaps) {
            for (final placed in placedRects) {
              if (rect.overlaps(placed) && ++count == limit) return count;
            }
          }
          return count;
        }

        int routeConflicts(Offset p, [int? limit]) {
          if (!config.avoidOverlaps) return 0;
          final rect = labelRect(p);
          var count = 0;
          for (final i in routeIndex.query(rect)) {
            if (!physicalPaths[i].owners.contains(edge.relationshipId) &&
                pathIntersectsRect(physicalPaths[i].points, rect) &&
                ++count == limit) {
              return count;
            }
          }
          return count;
        }

        var bestHard = hardConflicts(position);
        var bestRoutes = routeConflicts(position);
        if (bestHard != 0 || bestRoutes != 0) {
          // The nearest point outside a union of axis-aligned forbidden
          // rectangles lies on an obstacle boundary or a projection of the
          // desired point. Include intersections, not just single-axis nudges:
          // a crowded corner can require movement on both axes.
          var bestPosition = position;
          final radius = math.max(32.0, extent.longestSide * 2 + padding);
          for (final region in <Rect?>[
            Rect.fromCircle(center: position, radius: radius),
            Rect.fromCircle(center: position, radius: radius * 4),
            null,
          ]) {
            final obstacles = <Rect>[
              if (region == null)
                ...nodeBounds
              else
                ...nodeIndex.query(region).map((i) => nodeBounds[i]),
              if (config.avoidOverlaps)
                ...placedRects.where(
                  (r) => region == null || r.overlaps(region),
                ),
            ];
            final foreignPaths = <List<Offset>>[
              if (config.avoidOverlaps)
                for (final i
                    in region == null
                        ? Iterable<int>.generate(physicalPaths.length)
                        : routeIndex.query(region))
                  if (!physicalPaths[i].owners.contains(edge.relationshipId))
                    physicalPaths[i].points,
            ];
            final xs = <double>{position.dx};
            final ys = <double>{position.dy};
            for (final rect in obstacles) {
              xs.addAll([
                rect.left - extent.width / 2 - padding,
                rect.right + extent.width / 2 + padding,
              ]);
              ys.addAll([
                rect.top - extent.height / 2 - padding,
                rect.bottom + extent.height / 2 + padding,
              ]);
            }
            final nodeXs = Set<double>.of(xs), nodeYs = Set<double>.of(ys);
            for (final path in foreignPaths) {
              for (final p in path) {
                xs.addAll([
                  p.dx - extent.width / 2 - padding - .001,
                  p.dx + extent.width / 2 + padding + .001,
                ]);
                ys.addAll([
                  p.dy - extent.height / 2 - padding - .001,
                  p.dy + extent.height / 2 + padding + .001,
                ]);
              }
            }
            List<double> nearest(Set<double> values, double origin) {
              // Near-identical boundaries must not exhaust the search budget.
              final unique = <int, double>{};
              for (final v in values) {
                unique.putIfAbsent((v * 100).round(), () => v);
              }
              return unique.values.toList()..sort(
                (a, b) => (a - origin).abs().compareTo((b - origin).abs()),
              );
            }

            final orderedX = nearest(xs, position.dx),
                orderedY = nearest(ys, position.dy);
            final candidates = _nearestCandidates([
              (orderedX.take(32).toList(), orderedY.take(32).toList()),
              (
                nearest(nodeXs, position.dx).take(32).toList(),
                nearest(nodeYs, position.dy).take(32).toList(),
              ),
            ], position);
            var candidateIndex = 0;
            for (var candidate in candidates) {
              // The async driver can yield within a difficult label, not just
              // between labels. The synchronous driver consumes the same search.
              if (candidateIndex++ % 16 == 0) yield null;
              if (config.clampToBounds) {
                candidate = _EdgeLabelLayout.clampToBounds(
                  position: candidate,
                  size: extent,
                  bounds: graphSize,
                );
              }
              final hard = hardConflicts(candidate, bestHard + 1);
              if (hard > bestHard) continue;
              if (hard == bestHard && bestRoutes == 0) continue;
              final routes = routeConflicts(
                candidate,
                hard == bestHard ? bestRoutes + 1 : null,
              );
              if (hard < bestHard ||
                  (hard == bestHard && routes < bestRoutes)) {
                bestHard = hard;
                bestRoutes = routes;
                bestPosition = candidate;
              }
              if (hard == 0 && routes == 0) {
                bestPosition = candidate;
                break;
              }
            }
            if (bestHard == 0 && bestRoutes == 0) break;
          }
          position = bestPosition;
        }
      }
      if (size != Size.zero) {
        placedRects.add(
          _EdgeLabelLayout.rectFor(
            position,
            extent,
            padding: config.overlapPadding,
          ),
        );
      }

      final double angle = config.rotation == EdgeLabelRotation.followEdge
          ? probe.angle
          : 0.0;

      result[edge.id] = EdgeLabelPlacement(
        position,
        angle,
        _EdgeLabelLayout.rectFor(position, extent),
      );
      yield null;
    }
    complete(result);
  }
}

/// Cartesian products of distance-ordered axes are monotone. Enumerate their
/// nearest points lazily instead of constructing and sorting thousands of pairs
/// before testing the first candidate.
Iterable<Offset> _nearestCandidates(
  List<(List<double>, List<double>)> grids,
  Offset origin,
) sync* {
  final queue = SplayTreeMap<double, List<(int, int, int)>>();
  final visited = <(int, int, int)>{};
  final emitted = <Offset>{};
  void add(int grid, int x, int y) {
    final axes = grids[grid];
    if (x >= axes.$1.length ||
        y >= axes.$2.length ||
        !visited.add((grid, x, y))) {
      return;
    }
    final point = Offset(axes.$1[x], axes.$2[y]);
    queue.putIfAbsent((point - origin).distanceSquared, () => []).add((
      grid,
      x,
      y,
    ));
  }

  for (var i = 0; i < grids.length; i++) {
    add(i, 0, 0);
  }
  while (queue.isNotEmpty) {
    final key = queue.firstKey()!, bucket = queue[key]!;
    final (grid, x, y) = bucket.removeLast();
    if (bucket.isEmpty) queue.remove(key);
    final point = Offset(grids[grid].$1[x], grids[grid].$2[y]);
    if (emitted.add(point)) yield point;
    add(grid, x + 1, y);
    add(grid, x, y + 1);
  }
}

class _PathProbe {
  final Offset point;
  final Offset direction;

  const _PathProbe(this.point, this.direction);

  double get angle => math.atan2(direction.dy, direction.dx);

  Offset get normal {
    if (direction.distance == 0) return const Offset(0, 1);
    return Offset(-direction.dy, direction.dx);
  }
}

class _EdgeLabelLayout {
  static _PathProbe probe(List<Offset> points, EdgeLabelAnchor anchor) {
    if (points.length < 2) {
      return _PathProbe(
        points.isEmpty ? Offset.zero : points.first,
        const Offset(1, 0),
      );
    }

    if (anchor == EdgeLabelAnchor.longestSegment) {
      var index = 0;
      for (var i = 1; i < points.length - 1; i++) {
        if ((points[i + 1] - points[i]).distance >
            (points[index + 1] - points[index]).distance) {
          index = i;
        }
      }
      return _PathProbe(
        (points[index] + points[index + 1]) / 2,
        points[index + 1] - points[index],
      );
    }
    final double fraction;
    switch (anchor) {
      case EdgeLabelAnchor.start:
        fraction = 0.0;
        break;
      case EdgeLabelAnchor.end:
        fraction = 1.0;
        break;
      case EdgeLabelAnchor.longestSegment:
      case EdgeLabelAnchor.center:
        fraction = 0.5;
        break;
    }

    return _pointAtFraction(points, fraction);
  }

  static _PathProbe _pointAtFraction(List<Offset> points, double fraction) {
    if (points.length < 2) {
      return _PathProbe(
        points.isEmpty ? Offset.zero : points.first,
        const Offset(1, 0),
      );
    }

    double totalLength = 0;
    for (int i = 0; i < points.length - 1; i++) {
      totalLength += (points[i + 1] - points[i]).distance;
    }
    if (totalLength == 0) {
      return _PathProbe(points.first, const Offset(1, 0));
    }

    double target = totalLength * fraction;
    for (int i = 0; i < points.length - 1; i++) {
      final Offset start = points[i];
      final Offset end = points[i + 1];
      final double segmentLength = (end - start).distance;
      if (segmentLength <= 0) continue;

      if (target <= segmentLength) {
        final double t = target / segmentLength;
        final Offset point = Offset(
          start.dx + (end.dx - start.dx) * t,
          start.dy + (end.dy - start.dy) * t,
        );
        final Offset direction = Offset(
          (end.dx - start.dx) / segmentLength,
          (end.dy - start.dy) / segmentLength,
        );
        return _PathProbe(point, direction);
      }

      target -= segmentLength;
    }

    final Offset fallbackDirection = points.length >= 2
        ? (points.last - points[points.length - 2])
        : const Offset(1, 0);
    final double distance = fallbackDirection.distance;
    final Offset normalized = distance == 0
        ? const Offset(1, 0)
        : Offset(
            fallbackDirection.dx / distance,
            fallbackDirection.dy / distance,
          );
    return _PathProbe(points.last, normalized);
  }

  static Rect rectFor(Offset center, Size size, {double padding = 0}) {
    return Rect.fromLTWH(
      center.dx - size.width / 2 - padding,
      center.dy - size.height / 2 - padding,
      size.width + padding * 2,
      size.height + padding * 2,
    );
  }

  static Offset resolveOverlap({
    required Offset position,
    required Size size,
    required Offset normal,
    required List<Rect> placedRects,
    required EdgeLabelConfig config,
  }) {
    if (placedRects.isEmpty) return position;

    Rect rect = rectFor(position, size, padding: config.overlapPadding);
    if (!_intersectsAny(rect, placedRects)) return position;

    final Offset unitNormal = normal.distance == 0
        ? const Offset(0, 1)
        : normal / normal.distance;
    for (int step = 1; step <= config.maxShiftSteps; step++) {
      final double shift = config.shiftStep * step;
      for (final double direction in const [1, -1]) {
        final Offset candidate = position + unitNormal * shift * direction;
        final Rect candidateRect = rectFor(
          candidate,
          size,
          padding: config.overlapPadding,
        );
        if (!_intersectsAny(candidateRect, placedRects)) {
          return candidate;
        }
      }
    }

    return position;
  }

  static Offset clampToBounds({
    required Offset position,
    required Size size,
    required Size bounds,
  }) {
    if (bounds == Size.zero) return position;
    final double minX = size.width / 2;
    final double maxX = math.max(minX, bounds.width - size.width / 2);
    final double minY = size.height / 2;
    final double maxY = math.max(minY, bounds.height - size.height / 2);

    return Offset(
      position.dx.clamp(minX, maxX).toDouble(),
      position.dy.clamp(minY, maxY).toDouble(),
    );
  }

  static bool _intersectsAny(Rect rect, List<Rect> others) {
    for (final other in others) {
      if (rect.overlaps(other)) return true;
    }
    return false;
  }
}
