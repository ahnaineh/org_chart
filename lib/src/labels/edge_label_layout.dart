import 'dart:math' as math;
import 'package:flutter/foundation.dart';
import 'package:flutter/painting.dart';
import '../edges/edge_models.dart';
import '../geometry/path_collision.dart';
import '../geometry/scene_index.dart';
import 'edge_label_geometry.dart';
import 'edge_labels.dart';
import 'label_search.dart';

/// Where a label is shown.
class PlacedLabel {
  /// The center of the label.
  final Offset position;
  final double angle;

  /// The area it covers, rotation included.
  final Rect bounds;
  const PlacedLabel(this.position, this.angle, this.bounds);

  /// Where the label belongs while its edge, which it was placed on along
  /// [path], is [displayed] elsewhere for an animation. It keeps its place along
  /// the edge and its distance from it.
  PlacedLabel following(
    List<Offset> path,
    List<Offset> displayed, {
    bool rotate = false,
  }) {
    if (path.length < 2 ||
        displayed.length < 2 ||
        listEquals(path, displayed)) {
      return this;
    }
    final total = _length(path);
    if (total == 0) return this;
    final (along, nearest, direction) = _project(path, position);
    final (point, tangent) = _pointAt(displayed, along / total);
    final moved = point + position - nearest;
    final turned = rotate
        ? angle + tangent.direction - direction.direction
        : angle;
    if (turned == angle) {
      return PlacedLabel(moved, angle, bounds.shift(moved - position));
    }
    return PlacedLabel(
      moved,
      turned,
      // Covers every rotation until the edge arrives.
      Rect.fromCircle(
        center: moved,
        radius: bounds.size.longestSide / math.sqrt2,
      ),
    );
  }
}

double _length(List<Offset> path) {
  var length = 0.0;
  for (var i = 1; i < path.length; i++) {
    length += (path[i] - path[i - 1]).distance;
  }
  return length;
}

/// How far along [path] its point nearest to [position] is, that point, and the
/// direction there.
(double, Offset, Offset) _project(List<Offset> path, Offset position) {
  var best = double.infinity, traversed = 0.0, along = 0.0;
  var nearest = path.first, direction = const Offset(1, 0);
  for (var i = 1; i < path.length; i++) {
    final d = path[i] - path[i - 1], length = d.distance;
    if (length == 0) continue;
    final offset = position - path[i - 1];
    final t = ((offset.dx * d.dx + offset.dy * d.dy) / (length * length)).clamp(
      0.0,
      1.0,
    );
    final point = path[i - 1] + d * t;
    final distance = (position - point).distanceSquared;
    if (distance < best) {
      best = distance;
      nearest = point;
      direction = d;
      along = traversed + length * t;
    }
    traversed += length;
  }
  return (along, nearest, direction);
}

/// The point at [fraction] of the length of [path], and the direction there.
(Offset, Offset) _pointAt(List<Offset> path, double fraction) {
  if (path.isEmpty) return (Offset.zero, const Offset(1, 0));
  var remaining = _length(path) * fraction;
  var direction = const Offset(1, 0);
  for (var i = 1; i < path.length; i++) {
    final d = path[i] - path[i - 1], length = d.distance;
    if (length == 0) continue;
    direction = d / length;
    if (remaining <= length) {
      return (path[i - 1] + direction * remaining, direction);
    }
    remaining -= length;
  }
  return (path.last, direction);
}

/// Places labels along their edges, one after the other, each as close to its
/// anchor as nodes, other edges and earlier labels allow.
class LabelPlacer<E> {
  /// One entry per label.
  final List<EdgeInfo<E>> edges;

  /// The measured sizes. A label without one is placed as a point.
  final Map<String, Size> sizes;

  /// The labels to place, or null for all of them.
  final Set<String>? only;

  /// Labels that stay where they are.
  final Map<String, PlacedLabel> fixed;
  final LabelPlacement placement;
  final List<Rect> nodeBounds;

  /// The part of each edge that is drawn for it alone, by edge ID.
  final Map<String, List<Offset>>? paths;
  final List<PhysicalPath> physicalPaths;
  final EdgeStyler<E> styler;

  LabelPlacer({
    required this.edges,
    required this.sizes,
    this.only,
    this.fixed = const {},
    required this.placement,
    this.nodeBounds = const [],
    this.paths,
    this.physicalPaths = const [],
    EdgeStyler<E>? styler,
  }) : styler = styler ?? EdgeStyler<E>();

  late final Map<String, PlacedLabel> _result = {...fixed};
  late final List<Rect> _placed = [
    for (final label in fixed.values) label.bounds.inflate(placement.padding),
  ];
  late final _nodes = SceneIndex<int>({
    for (final (i, rect) in nodeBounds.indexed) i: rect,
  });
  late final _routes = SceneIndex<int>({
    for (final (i, path) in physicalPaths.indexed)
      i: SceneIndex.pathBounds(path.points),
  });

  /// The visible edges, for telling where they run side by side.
  late final _drawn = {
    for (final edge in edges)
      if (styler.of(edge).isVisible) edge.id: _pathOf(edge),
  };
  late final _drawnIndex = SceneIndex<String>({
    for (final MapEntry(key: id, value: path) in _drawn.entries)
      id: SceneIndex.pathBounds(path),
  });

  List<Offset> _pathOf(EdgeInfo<E> edge) =>
      paths?[edge.id] ?? edge.branchPoints ?? edge.points;

  Map<String, PlacedLabel> place() {
    for (final _ in _steps()) {}
    return _result;
  }

  /// Counterpart of [place] that lets other work go on in between.
  Future<Map<String, PlacedLabel>> placeAsync({
    void Function()? checkCancelled,
  }) async {
    final elapsed = Stopwatch()..start();
    for (final _ in _steps()) {
      checkCancelled?.call();
      if (elapsed.elapsedMicroseconds >= 4000) {
        await Future<void>.delayed(Duration.zero);
        checkCancelled?.call();
        elapsed.reset();
      }
    }
    return _result;
  }

  Iterable<void> _steps() sync* {
    for (final edge in edges) {
      final key = edge.labelKey;
      if (fixed.containsKey(key) ||
          !(only?.contains(key) ?? true) ||
          !styler.of(edge).isVisible) {
        continue;
      }
      final placement = edge.label?.placement ?? this.placement;
      final (anchor, direction) = _anchor(edge, placement.anchor);
      final angle = placement.rotation == LabelRotation.followEdge
          ? direction.direction
          : 0.0;
      final target = anchor + placement.offset;
      final size = sizes[key] ?? Size.zero;
      if (size == Size.zero) {
        _result[key] = PlacedLabel(target, angle, target & Size.zero);
        continue;
      }
      final cos = math.cos(angle).abs(), sin = math.sin(angle).abs();
      final extent = Size(
        size.width * cos + size.height * sin,
        size.width * sin + size.height * cos,
      );
      final search = _LabelSearch(
        this,
        edge.id,
        _pathOf(edge),
        placement,
        extent,
      );
      yield* search.run(anchor, direction);
      final bounds = Rect.fromCenter(
        center: search.position,
        width: extent.width,
        height: extent.height,
      );
      _placed.add(bounds.inflate(placement.padding));
      _result[key] = PlacedLabel(search.position, angle, bounds);
      yield null;
    }
  }

  (Offset, Offset) _anchor(EdgeInfo<E> edge, LabelAnchor anchor) {
    final path = _pathOf(edge);
    if (anchor != LabelAnchor.longestSegment || path.length < 2) {
      return _pointAt(path, switch (anchor) {
        LabelAnchor.start => 0,
        LabelAnchor.end => 1,
        _ => .5,
      });
    }
    final own = exclusiveLabelPath(path, [
      for (final id in _drawnIndex.query(SceneIndex.pathBounds(path)))
        if (id != edge.id) _drawn[id]!,
    ]);
    var longest = 1;
    for (var i = 2; i < own.length; i++) {
      if ((own[i] - own[i - 1]).distance >
          (own[longest] - own[longest - 1]).distance) {
        longest = i;
      }
    }
    return _pointAt([own[longest - 1], own[longest]], .5);
  }
}

/// Finds a place for one label.
class _LabelSearch {
  final LabelPlacer<Object?> _placer;
  final String _edge;
  final List<Offset> _path;
  final LabelPlacement _placement;
  final Size _extent;
  late Offset position;

  /// What the label covers at [position]. Nodes and other labels count first.
  late int _bodies, _lines;
  _LabelSearch(
    this._placer,
    this._edge,
    this._path,
    this._placement,
    this._extent,
  );

  /// The space to keep, and the least that will do on the edge itself.
  late double _padding = _placement.padding;
  static const _leastPadding = 2.0;

  bool get _isClear => _bodies == 0 && _lines == 0;

  Rect _rectAt(Offset center) => Rect.fromCenter(
    center: center,
    width: _extent.width + 2 * _padding,
    height: _extent.height + 2 * _padding,
  );

  Iterable<void> run(Offset anchor, Offset direction) sync* {
    final target = anchor + _placement.offset;
    _moveTo(target);
    if (_isClear && !_coversBend) return;
    if (_placement.avoidOverlaps && _slide(anchor, direction)) return;
    _moveTo(_besideLabels(target, Offset(-direction.dy, direction.dx)));
    if (_isClear) return;
    final origin = position;
    final radius = math.max(32.0, _extent.longestSide * 2 + _padding);
    for (final region in [
      Rect.fromCircle(center: origin, radius: radius),
      Rect.fromCircle(center: origin, radius: radius * 4),
      null,
    ]) {
      yield* _searchIn(region, origin);
      if (_isClear) return;
    }
  }

  void _moveTo(Offset center) {
    position = center;
    final rect = _rectAt(center);
    _bodies = _placer._nodes.query(rect).length;
    _lines = 0;
    if (!_placement.avoidOverlaps) return;
    _bodies += _placer._placed.where(rect.overlaps).length;
    _lines = _placer._routes.query(rect).where((i) {
      final path = _placer.physicalPaths[i];
      return !path.owners.contains(_edge) &&
          pathIntersectsRect(path.points, rect);
    }).length;
  }

  /// Whether the label hides a turn of its edge, which makes the edge hard to
  /// follow.
  bool get _coversBend {
    // Turns are drawn rounded.
    final rect = _rectAt(position).inflate(8);
    return _bends.any(rect.contains);
  }

  /// Where the edge turns sharply. Curves are easy to follow.
  late final List<Offset> _bends = [
    for (var i = 1; i < _path.length - 1; i++)
      if (_turn(_path[i] - _path[i - 1], _path[i + 1] - _path[i]) > math.pi / 6)
        _path[i],
  ];

  static double _turn(Offset a, Offset b) =>
      math.atan2(a.dx * b.dy - a.dy * b.dx, a.dx * b.dx + a.dy * b.dy).abs();

  /// Moves along the edge to the nearest free place, on a straight part if there
  /// is one.
  bool _slide(Offset anchor, Offset direction) {
    if (_path.length < 2) return false;
    final total = _length(_path);
    if (total == 0) return false;
    final (start, _, _) = _project(_path, anchor);
    final step = math.max(4.0, total / 128);
    final padding = _padding;
    Offset? onBend;
    for (final space in {padding, math.min(padding, _leastPadding)}) {
      _padding = space;
      for (var distance = 0.0; distance <= total; distance += step) {
        for (final along in {start + distance, start - distance}) {
          if (along < 0 || along > total) continue;
          final (point, tangent) = _pointAt(_path, along / total);
          // A label that follows its edge keeps its angle.
          if (_placement.rotation == LabelRotation.followEdge &&
              (tangent - direction).distanceSquared > 1e-6) {
            continue;
          }
          _moveTo(point + _placement.offset);
          if (!_isClear) continue;
          if (!_coversBend) return true;
          onBend ??= position;
        }
      }
    }
    _padding = padding;
    if (onBend == null) return false;
    position = onBend;
    return true;
  }

  /// Steps aside for earlier labels, at a right angle to the edge.
  Offset _besideLabels(Offset target, Offset normal) {
    if (!_placement.avoidOverlaps) return target;
    for (final distance in const <double>[
      0,
      12,
      -12,
      24,
      -24,
      36,
      -36,
      48,
      -48,
    ]) {
      final candidate = target + normal * distance;
      if (!_placer._placed.any(_rectAt(candidate).overlaps)) return candidate;
    }
    return target;
  }

  /// The nearest free point lies on the boundary of what is in the way, or
  /// where two boundaries meet: a crowded corner takes a step on both axes.
  Iterable<void> _searchIn(Rect? region, Offset origin) sync* {
    final dx = _extent.width / 2 + _padding, dy = _extent.height / 2 + _padding;
    final xs = {origin.dx}, ys = {origin.dy};
    for (final rect in [
      if (region == null)
        ..._placer.nodeBounds
      else
        for (final i in _placer._nodes.query(region)) _placer.nodeBounds[i],
      if (_placement.avoidOverlaps)
        for (final rect in _placer._placed)
          if (region == null || rect.overlaps(region)) rect,
    ]) {
      xs.addAll([rect.left - dx, rect.right + dx]);
      ys.addAll([rect.top - dy, rect.bottom + dy]);
    }
    final besideBodies = (_nearest(xs, origin.dx), _nearest(ys, origin.dy));
    if (_placement.avoidOverlaps) {
      for (final i
          in region == null
              ? Iterable<int>.generate(_placer.physicalPaths.length)
              : _placer._routes.query(region)) {
        final path = _placer.physicalPaths[i];
        if (path.owners.contains(_edge)) continue;
        for (final point in path.points) {
          xs.addAll([point.dx - dx - .001, point.dx + dx + .001]);
          ys.addAll([point.dy - dy - .001, point.dy + dy + .001]);
        }
      }
    }
    final candidates = NearestCandidates([
      (_nearest(xs, origin.dx), _nearest(ys, origin.dy)),
      besideBodies,
    ], origin);
    final scene = CandidateScene(
      candidates.bounds(_extent, _padding),
      nodeBounds: _placer.nodeBounds,
      nodeIndex: _placer._nodes,
      placedRects: _placement.avoidOverlaps ? _placer._placed : const [],
      paths: _placer.physicalPaths,
      routeIndex: _placement.avoidOverlaps ? _placer._routes : null,
      owner: _edge,
    );
    var tried = 0;
    while (!_isClear && candidates.moveNext()) {
      // A single label in a crowd can take longer than a frame.
      if (tried++ % 16 == 0) yield null;
      final Offset(dx: x, dy: y) = candidates.current;
      final left = x - dx, top = y - dy, right = x + dx, bottom = y + dy;
      // Counting stops once a candidate cannot win.
      final bodies = scene.bodies(left, top, right, bottom, _bodies + 1);
      if (bodies > _bodies || bodies == _bodies && _lines == 0) continue;
      final lines = scene.routes(
        left,
        top,
        right,
        bottom,
        bodies == _bodies ? _lines + 1 : null,
      );
      if (bodies < _bodies || lines < _lines) {
        _bodies = bodies;
        _lines = lines;
        position = candidates.current;
      }
    }
  }

  /// The [values] closest to [origin]. Almost equal ones count as one.
  static List<double> _nearest(Set<double> values, double origin) {
    final distinct = <double, double>{};
    for (final value in values) {
      distinct.putIfAbsent((value * 100).roundToDouble(), () => value);
    }
    return (distinct.values.toList()
          ..sort((a, b) => (a - origin).abs().compareTo((b - origin).abs())))
        .take(32)
        .toList();
  }
}
