import 'dart:math' as math;
import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../geometry/scene_index.dart';
import 'edge_path_renderer.dart';

/// How a crossing of two edges is drawn.
enum EdgeCrossingStyle {
  /// Both edges are drawn through.
  none,

  /// One edge is interrupted.
  gap,

  /// One edge jumps over the other.
  bridge,
}

/// How edges are drawn where they cross. Places where they join or end on each
/// other are not crossings.
@immutable
class EdgeCrossings {
  final EdgeCrossingStyle style;

  /// Half the width of a gap or bridge. Less is used where space is short.
  final double radius;
  const EdgeCrossings({this.style = EdgeCrossingStyle.none, this.radius = 5});

  @override
  bool operator ==(Object other) =>
      other is EdgeCrossings && other.style == style && other.radius == radius;
  @override
  int get hashCode => Object.hash(style, radius);
}

/// A line that is drawn as one.
class CrossingStroke {
  final List<Offset> points;

  /// The edges it belongs to. Strokes of the same edge never jump over another.
  final Set<String> owners;

  /// Whether it ends with an arrow or a dot, which stays free.
  final bool hasEnding;
  const CrossingStroke(this.points, this.owners, {this.hasEnding = false});
}

/// Rounds the corners of strokes and decorates their crossings. Drawing,
/// animation and hit testing all use the resulting paths.
class EdgeCrossingResolver {
  /// Pairs of segments to compare before giving up on further crossings.
  final int maxComparisons;
  EdgeCrossingResolver({this.maxComparisons = 100000});

  List<Object?> _signature = [];
  List<Object?> _roundingSignature = [];
  Set<Rect> _roundingObstacles = {};
  final _rounded = <String, _RoundedPath>{};
  Map<String, Path> _paths = {};

  /// The parts of each edge, for finding out which one was hit.
  Map<String, List<PathMetric>> hitPaths = {};

  /// How many crossings are drawn with a gap or a bridge.
  int crossings = 0;

  static const _minimumRadius = 2.0;

  Map<String, Path> resolve(
    Map<String, CrossingStroke> strokes,
    EdgePathRenderer renderer,
    EdgeCrossings settings,
  ) {
    if (!settings.radius.isFinite || settings.radius <= 0) {
      throw ArgumentError.value(settings.radius, 'radius');
    }
    final ids = strokes.keys.toList()..sort();
    final signature = <Object?>[
      settings,
      renderer.arrowHeadLength,
      renderer.runtimeType,
      renderer.geometryKey,
      renderer.cornerRadius,
      ...renderer.obstacles,
      for (final id in ids) ...[
        id,
        strokes[id]!.hasEnding,
        strokes[id]!.points.length,
        ...strokes[id]!.points,
        ...(strokes[id]!.owners.toList()..sort()),
      ],
    ];
    if (listEquals(signature, _signature)) return _paths;
    _signature = signature;
    _roundCorners(ids, strokes, renderer);
    crossings = 0;
    _paths = {for (final id in ids) id: _rounded[id]!.path};
    if (settings.style != EdgeCrossingStyle.none) {
      _decorate(ids, strokes, renderer, settings);
    }
    hitPaths = {};
    for (final id in ids) {
      final rounded = _rounded[id]!;
      final metrics = identical(_paths[id], rounded.path)
          ? rounded.metrics
          : _paths[id]!.computeMetrics().toList();
      for (final owner in strokes[id]!.owners) {
        hitPaths.putIfAbsent(owner, () => []).addAll(metrics);
      }
    }
    return _paths;
  }

  /// Builds the paths that changed. A corner only depends on obstacles within
  /// the bounds of its own path, so that moving one node leaves most alone.
  void _roundCorners(
    List<String> ids,
    Map<String, CrossingStroke> strokes,
    EdgePathRenderer renderer,
  ) {
    final signature = [
      renderer.runtimeType,
      renderer.geometryKey,
      renderer.cornerRadius,
    ];
    if (!listEquals(signature, _roundingSignature)) {
      _roundingSignature = signature;
      _rounded.clear();
    }
    final obstacles = renderer.obstacles.toSet();
    final moved = [
      ...obstacles.difference(_roundingObstacles),
      ..._roundingObstacles.difference(obstacles),
    ];
    _roundingObstacles = obstacles;
    _rounded.removeWhere((id, rounded) {
      if (!strokes.containsKey(id)) return true;
      final bounds = SceneIndex.pathBounds(rounded.points);
      return moved.any(bounds.overlaps);
    });
    for (final id in ids) {
      final points = strokes[id]!.points;
      if (listEquals(_rounded[id]?.points, points)) continue;
      _rounded[id] = _RoundedPath(
        id,
        List.of(points),
        renderer.buildPath(points),
      );
    }
  }

  void _decorate(
    List<String> ids,
    Map<String, CrossingStroke> strokes,
    EdgePathRenderer renderer,
    EdgeCrossings settings,
  ) {
    final segments = [for (final id in ids) ..._rounded[id]!.segments];
    final index = SceneIndex<int>({
      for (final (i, segment) in segments.indexed) i: segment.bounds,
    });
    final bodies = SceneIndex<int>({
      for (final (i, rect) in renderer.obstacles.indexed) i: rect,
    });
    bool isBlocked(Rect area) => bodies.query(area).isNotEmpty;

    final hops = <String, List<_Hop>>{};
    var comparisons = 0;
    for (final (i, a) in segments.indexed) {
      for (final j in index.query(a.bounds)) {
        if (j <= i) continue;
        final b = segments[j];
        if (a.id == b.id ||
            strokes[a.id]!.owners.any(strokes[b.id]!.owners.contains)) {
          continue;
        }
        if (++comparisons > maxComparisons) break;
        final at = a.crossing(b);
        if (at == null) continue;
        _Hop hop(_Segment segment, double distance) => _Hop(
          segment,
          distance,
          radius: settings.radius,
          reserved: strokes[segment.id]!.hasEnding
              ? renderer.arrowHeadLength
              : 0,
        );
        final chosen = _choose(
          hop(a, at.$1),
          hop(b, at.$2),
          (hop) =>
              settings.style == EdgeCrossingStyle.bridge &&
              hop.openSide(isBlocked) == null,
        );
        if (chosen != null) {
          hops.putIfAbsent(chosen.segment.id, () => []).add(chosen);
        }
      }
      if (comparisons > maxComparisons) break;
    }
    for (final MapEntry(key: id, value: found) in hops.entries) {
      _paths[id] = _withHops(
        _rounded[id]!.metrics,
        _merge(found),
        settings.style,
        isBlocked,
      );
    }
  }

  /// Picks the edge that gives way. By convention that is the flatter one, so
  /// that hops look the same everywhere. It needs a straight run around the
  /// crossing; beside a corner, an arrow or a node, the other edge or a smaller
  /// hop is used instead.
  static _Hop? _choose(
    _Hop first,
    _Hop second,
    bool Function(_Hop hop) isBlocked,
  ) {
    // Ending on another edge is a contact, not a crossing.
    if (first.isAtEnd || second.isAtEnd) return null;
    final difference = first.segment.slope - second.segment.slope;
    final firstGives = difference.abs() < 1e-6
        ? first.segment.id.compareTo(second.segment.id) > 0
        : difference < 0;
    final options = [
      for (final hop in firstGives ? [first, second] : [second, first])
        if (hop.radius >= _minimumRadius && !isBlocked(hop)) hop,
    ];
    if (options.isEmpty) return null;
    return options.length > 1 && options[1].radius > options[0].radius
        ? options[1]
        : options[0];
  }

  /// Edges that lie close together are crossed with one long hop.
  static List<_Hop> _merge(List<_Hop> hops) {
    hops.sort((a, b) {
      final order = a.segment.metric.compareTo(b.segment.metric);
      return order == 0 ? a.start.compareTo(b.start) : order;
    });
    final result = <_Hop>[];
    for (final hop in hops) {
      if (result.isNotEmpty &&
          identical(result.last.segment, hop.segment) &&
          hop.start - result.last.end < _minimumRadius) {
        result.add(result.removeLast().joined(hop));
      } else {
        result.add(hop);
      }
    }
    return result;
  }

  Path _withHops(
    List<PathMetric> metrics,
    List<_Hop> hops,
    EdgeCrossingStyle style,
    bool Function(Rect) isBlocked,
  ) {
    final result = Path();
    for (final (m, metric) in metrics.indexed) {
      var cursor = 0.0;
      // Dashes and corners continue through a bridge, but not through a gap.
      var continues = false;
      void line(double end) {
        final part = metric.extractPath(cursor, end);
        continues
            ? result.extendWithPath(part, Offset.zero)
            : result.addPath(part, Offset.zero);
        cursor = end;
      }

      for (final hop in hops) {
        if (hop.segment.metric != m) continue;
        if (style == EdgeCrossingStyle.gap) {
          line(hop.start);
          continues = false;
        } else {
          final side = hop.openSide(isBlocked);
          // Without room beside the line, an ordinary crossing is clearer than
          // a broken edge.
          if (side == null) continue;
          line(hop.start);
          hop.addTo(result, side);
          continues = true;
        }
        cursor = hop.end;
        crossings += hop.count;
      }
      line(metric.length);
    }
    return result;
  }
}

/// The path of a stroke before crossings are drawn on it.
class _RoundedPath {
  final String id;
  final List<Offset> points;
  final Path path;
  late final List<PathMetric> metrics = path.computeMetrics().toList();

  /// The path as straight lines, with long runs in one piece.
  late final List<_Segment> segments = [
    for (final (m, metric) in metrics.indexed) ..._segmentsOf(m, metric),
  ];
  _RoundedPath(this.id, this.points, this.path);

  List<_Segment> _segmentsOf(int m, PathMetric metric) {
    final result = <_Segment>[];
    Offset at(double distance) =>
        metric.getTangentForOffset(distance)!.position;
    void add(double start, double end, Offset a, Offset b) {
      if (result.isNotEmpty) {
        final last = result.last;
        final u = last.b - last.a, v = b - last.a;
        if ((v.distance - (end - last.start)).abs() < 1e-3 &&
            (u.dx * v.dy - u.dy * v.dx).abs() < 1e-2 * v.distance) {
          result.last = _Segment(
            id,
            m,
            metric.length,
            last.start,
            end,
            last.a,
            b,
          );
          return;
        }
      }
      result.add(_Segment(id, m, metric.length, start, end, a, b));
    }

    // Halves what is not straight yet.
    void split(double start, double end, Offset a, Offset b) {
      final length = end - start;
      if (length <= 1 || length - (b - a).distance < .05) {
        return add(start, end, a, b);
      }
      final middle = (start + end) / 2, p = at(middle);
      split(start, middle, a, p);
      split(middle, end, p, b);
    }

    split(0, metric.length, at(0), at(metric.length));
    return result;
  }
}

/// A straight part of a path, from [start] to [end] along it.
class _Segment {
  final String id;
  final int metric;
  final double pathLength, start, end;
  final Offset a, b;
  _Segment(
    this.id,
    this.metric,
    this.pathLength,
    this.start,
    this.end,
    this.a,
    this.b,
  );

  late final Rect bounds = Rect.fromPoints(a, b).inflate(.001);
  double get slope => end == start ? 1 : (b.dy - a.dy).abs() / (end - start);

  /// How far along both paths this segment crosses [other].
  (double, double)? crossing(_Segment other) {
    final u = b - a, v = other.b - other.a, w = other.a - a;
    double cross(Offset x, Offset y) => x.dx * y.dy - x.dy * y.dx;
    final denominator = cross(u, v);
    if (denominator.abs() < 1e-8) return null;
    final t = cross(w, v) / denominator, s = cross(w, u) / denominator;
    if (t < -1e-7 || t >= 1 || s < -1e-7 || s >= 1) return null;
    return (
      start + (end - start) * t,
      other.start + (other.end - other.start) * s,
    );
  }
}

/// A gap or bridge on a straight part of an edge.
class _Hop {
  final _Segment segment;
  final double start, end, radius;

  /// How many edges it crosses.
  final int count;

  /// A hop around the point [at] along the path, as wide as there is room.
  factory _Hop(
    _Segment segment,
    double at, {
    required double radius,
    required double reserved,
  }) {
    final room = [
      radius,
      at - segment.start,
      segment.end - at,
      at - 1,
      segment.pathLength - reserved - at,
    ].reduce(math.min);
    return _Hop._(segment, at - room, at + room, room, 1);
  }
  _Hop._(this.segment, this.start, this.end, this.radius, this.count);

  _Hop joined(_Hop next) => _Hop._(
    segment,
    start,
    math.max(end, next.end),
    math.min(radius, next.radius),
    count + next.count,
  );

  bool get isAtEnd {
    final at = start + radius;
    return at < 1 || at > segment.pathLength - 1;
  }

  Offset get _along => (segment.b - segment.a) / (segment.end - segment.start);
  Offset _point(double distance) =>
      segment.a + _along * (distance - segment.start);

  /// The direction to jump in: up, or right for vertical runs, unless a node is
  /// in the way. Null when neither side is open.
  Offset? openSide(bool Function(Rect area) isBlocked) {
    final along = _along;
    final across = Offset(along.dy, -along.dx);
    final up = along.dx.abs() > along.dy.abs() ? along.dx > 0 : along.dy > 0;
    final from = _point(start), to = _point(end);
    for (final side in up ? [across, -across] : [-across, across]) {
      final area = Rect.fromPoints(from, to).expandToInclude(
        Rect.fromPoints(from + side * radius, to + side * radius),
      );
      if (!isBlocked(area.inflate(1))) return side;
    }
    return null;
  }

  void addTo(Path path, Offset side) {
    final along = _along, up = side * radius, corner = Radius.circular(radius);
    final clockwise = along.dx * side.dy - along.dy * side.dx < 0;
    final rise = _point(start + radius) + up;
    final fall = _point(end - radius) + up, to = _point(end);
    path
      ..arcToPoint(rise, radius: corner, clockwise: clockwise)
      ..lineTo(fall.dx, fall.dy)
      ..arcToPoint(to, radius: corner, clockwise: clockwise);
  }
}

/// Draws a path that is already decorated.
class CrossingPathRenderer extends EdgePathRenderer {
  final Path path;
  CrossingPathRenderer(EdgePathRenderer base, this.path)
    : super(
        style: base.style,
        cornerRadius: base.cornerRadius,
        obstacles: base.obstacles,
        arrowHeadLength: base.arrowHeadLength,
        arrowHeadAngle: base.arrowHeadAngle,
      );
  @override
  Object get geometryKey => path;
  @override
  Path buildPath(List<Offset> points) => path;
}
