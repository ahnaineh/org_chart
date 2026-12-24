import 'dart:math' as math;
import 'package:flutter/foundation.dart';
import 'package:flutter/painting.dart';
import '../edges/edge_models.dart';
import 'edge_label_geometry.dart';
import '../geometry/path_collision.dart';
import '../geometry/scene_index.dart';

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
    if (labelIds != null && labelIds.every(fixedPlacements.containsKey)) {
      complete({...fixedPlacements});
      return;
    }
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
            final candidates = _NearestCandidates([
              (orderedX.take(32).toList(), orderedY.take(32).toList()),
              (
                nearest(nodeXs, position.dx).take(32).toList(),
                nearest(nodeYs, position.dy).take(32).toList(),
              ),
            ], position);
            var candidateIndex = 0;
            final scene = _CandidateScene(
              candidates.bounds(extent, padding, graphSize, config),
              nodeBounds: nodeBounds,
              nodeIndex: nodeIndex,
              placedRects: config.avoidOverlaps ? placedRects : const [],
              paths: physicalPaths,
              routeIndex: config.avoidOverlaps ? routeIndex : null,
              owner: edge.relationshipId,
            );
            final halfWidth = (extent.width + 2 * padding) / 2;
            final halfHeight = (extent.height + 2 * padding) / 2;
            while (candidates.moveNext()) {
              var candidate = candidates.current;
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
              final left = candidate.dx - halfWidth;
              final right = candidate.dx + halfWidth;
              final top = candidate.dy - halfHeight;
              final bottom = candidate.dy + halfHeight;
              final hard = scene.bodies(left, top, right, bottom, bestHard + 1);
              if (hard > bestHard) continue;
              if (hard == bestHard && bestRoutes == 0) continue;
              final routes = scene.routes(
                left,
                top,
                right,
                bottom,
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
/// before testing the first candidate. Equal distances pop most recent first.
class _NearestCandidates {
  final List<(List<double>, List<double>)> _grids;
  final Offset _origin;
  final List<Uint8List> _visited;
  // Heap entries: squared distance, insertion order, and packed grid cell.
  final List<double> _distances = [];
  final List<int> _orders = [], _cells = [];
  int _sequence = 0;
  late Offset current;

  _NearestCandidates(this._grids, this._origin)
    : _visited = [
        for (final grid in _grids) Uint8List(grid.$1.length * grid.$2.length),
      ] {
    for (var i = 0; i < _grids.length; i++) {
      _add(i, 0, 0);
    }
  }

  /// Area any candidate rectangle can cover, after optional clamping.
  Rect bounds(Size extent, double padding, Size graph, EdgeLabelConfig config) {
    var left = double.infinity, top = double.infinity;
    var right = double.negativeInfinity, bottom = double.negativeInfinity;
    for (final (xs, ys) in _grids) {
      for (final x in xs) {
        left = math.min(left, x);
        right = math.max(right, x);
      }
      for (final y in ys) {
        top = math.min(top, y);
        bottom = math.max(bottom, y);
      }
    }
    if (config.clampToBounds) {
      for (final corner in [Offset(left, top), Offset(right, bottom)]) {
        final p = _EdgeLabelLayout.clampToBounds(
          position: corner,
          size: extent,
          bounds: graph,
        );
        left = math.min(left, p.dx);
        right = math.max(right, p.dx);
        top = math.min(top, p.dy);
        bottom = math.max(bottom, p.dy);
      }
    }
    final dx = extent.width / 2 + padding + 1;
    final dy = extent.height / 2 + padding + 1;
    return Rect.fromLTRB(left - dx, top - dy, right + dx, bottom + dy);
  }

  bool _before(int a, int b) =>
      _distances[a] < _distances[b] ||
      (_distances[a] == _distances[b] && _orders[a] > _orders[b]);

  void _swap(int a, int b) {
    final distance = _distances[a], order = _orders[a], cell = _cells[a];
    _distances[a] = _distances[b];
    _orders[a] = _orders[b];
    _cells[a] = _cells[b];
    _distances[b] = distance;
    _orders[b] = order;
    _cells[b] = cell;
  }

  void _add(int grid, int x, int y) {
    final (xs, ys) = _grids[grid];
    if (x >= xs.length || y >= ys.length) return;
    final cell = y * xs.length + x;
    if (_visited[grid][cell] != 0) return;
    _visited[grid][cell] = 1;
    _distances.add((Offset(xs[x], ys[y]) - _origin).distanceSquared);
    _orders.add(_sequence++);
    _cells.add(cell * _grids.length + grid);
    var i = _cells.length - 1;
    while (i > 0) {
      final parent = (i - 1) >> 1;
      if (!_before(i, parent)) break;
      _swap(i, parent);
      i = parent;
    }
  }

  bool moveNext() {
    if (_cells.isEmpty) return false;
    final packed = _cells.first;
    _swap(0, _cells.length - 1);
    _distances.removeLast();
    _orders.removeLast();
    _cells.removeLast();
    for (var i = 0; ;) {
      var child = i * 2 + 1;
      if (child >= _cells.length) break;
      if (child + 1 < _cells.length && _before(child + 1, child)) child++;
      if (!_before(child, i)) break;
      _swap(i, child);
      i = child;
    }
    final grid = packed % _grids.length, cell = packed ~/ _grids.length;
    final (xs, ys) = _grids[grid];
    final x = cell % xs.length, y = cell ~/ xs.length;
    current = Offset(xs[x], ys[y]);
    _add(grid, x + 1, y);
    _add(grid, x, y + 1);
    return true;
  }
}

/// Flat snapshot of everything one label's candidates can collide with. Each
/// candidate is a short numeric scan instead of several tree queries.
class _CandidateScene {
  final List<double> _bodies = [];

  /// Path bounds with their segment ranges, and segment coordinates.
  final List<double> _pathBounds = [], _segments = [];
  final List<int> _ends = [];

  _CandidateScene(
    Rect area, {
    required List<Rect> nodeBounds,
    required SceneIndex<int> nodeIndex,
    required List<Rect> placedRects,
    required List<({List<Offset> points, Set<String> owners})> paths,
    required SceneIndex<int>? routeIndex,
    required String owner,
  }) {
    void body(Rect rect) => _bodies
      ..add(rect.left)
      ..add(rect.top)
      ..add(rect.right)
      ..add(rect.bottom);
    for (final i in nodeIndex.query(area)) {
      body(nodeBounds[i]);
    }
    for (final rect in placedRects) {
      if (rect.overlaps(area)) body(rect);
    }
    if (routeIndex == null) return;
    for (final i in routeIndex.query(area)) {
      final path = paths[i];
      if (path.owners.contains(owner)) continue;
      final bounds = SceneIndex.pathBounds(path.points);
      _pathBounds
        ..add(bounds.left)
        ..add(bounds.top)
        ..add(bounds.right)
        ..add(bounds.bottom);
      for (var p = 1; p < path.points.length; p++) {
        final a = path.points[p - 1], b = path.points[p];
        _segments
          ..add(a.dx)
          ..add(a.dy)
          ..add(b.dx)
          ..add(b.dy);
      }
      _ends.add(_segments.length);
    }
  }

  static bool _overlaps(
    List<double> rects,
    int at,
    double left,
    double top,
    double right,
    double bottom,
  ) =>
      rects[at] < right &&
      rects[at + 2] > left &&
      rects[at + 1] < bottom &&
      rects[at + 3] > top;

  int bodies(double left, double top, double right, double bottom, int limit) {
    var count = 0;
    for (var i = 0; i < _bodies.length; i += 4) {
      if (_overlaps(_bodies, i, left, top, right, bottom) && ++count == limit) {
        return count;
      }
    }
    return count;
  }

  int routes(double left, double top, double right, double bottom, int? limit) {
    var count = 0, from = 0;
    for (var i = 0; i < _ends.length; i++) {
      final end = _ends[i];
      if (_overlaps(_pathBounds, i * 4, left, top, right, bottom)) {
        for (var at = from; at < end; at += 4) {
          if (_segmentIntersects(at, left, top, right, bottom)) {
            if (++count == limit) return count;
            break;
          }
        }
      }
      from = end;
    }
    return count;
  }

  bool _segmentIntersects(
    int at,
    double left,
    double top,
    double right,
    double bottom,
  ) {
    final ax = _segments[at], ay = _segments[at + 1];
    final bx = _segments[at + 2], by = _segments[at + 3];
    if ((ax < left && bx < left) ||
        (ax > right && bx > right) ||
        (ay < top && by < top) ||
        (ay > bottom && by > bottom)) {
      return false;
    }
    // Axis-aligned segments within the rectangle's span always intersect it.
    if (ax == bx || ay == by) return true;
    return pathIntersectsRect([
      Offset(ax, ay),
      Offset(bx, by),
    ], Rect.fromLTRB(left, top, right, bottom));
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
