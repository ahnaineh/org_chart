import 'dart:math' as math;
import '../geometry/geometry.dart';
import '../model/graph.dart';

/// The direction edges flow in, from parents or sources to their targets.
///
/// Diagrams mirror their whole scene under a right-to-left [Directionality],
/// so [leftToRight] always follows the reading direction on screen.
enum GraphOrientation {
  topToBottom,
  leftToRight,
  bottomToTop,
  rightToLeft;

  bool get isVertical => this == topToBottom || this == bottomToTop;
  bool get isReversed => this == bottomToTop || this == rightToLeft;
  GraphOrientation get forward => isVertical ? topToBottom : leftToRight;
}

/// Alignment within a level's largest flow-axis extent. Start and end follow
/// the graph's reading direction, including reversed orientations.
enum LevelAlignment {
  start(0),
  center(0.5),
  end(1);

  const LevelAlignment(this.fraction);
  final double fraction;
  double offset(double levelExtent, double nodeExtent) =>
      (levelExtent - nodeExtent) * fraction;
}

/// Measured geometry and constraints for a single synchronous layout pass.
class LayoutRequest {
  final DiagramGraph graph;
  final Map<String, Size> sizes;
  final GraphOrientation orientation;
  final LevelAlignment levelAlignment;

  /// Gap between nodes of one level.
  final double spacing;

  /// Gap between levels, along the flow.
  final double levelSpacing;
  LayoutRequest({
    required this.graph,
    required Map<String, Size> sizes,
    this.orientation = GraphOrientation.topToBottom,
    this.levelAlignment = LevelAlignment.center,
    this.spacing = 20,
    this.levelSpacing = 50,
  }) : sizes = Map.unmodifiable({
         for (final e in sizes.entries)
           e.key: Size(e.value.width, e.value.height),
       }) {
    if (!spacing.isFinite ||
        spacing < 0 ||
        !levelSpacing.isFinite ||
        levelSpacing < 0) {
      throw ArgumentError('Layout spacing must be finite and nonnegative.');
    }
    for (final id in graph.nodeIds) {
      final s = sizes[id];
      if (s == null ||
          !s.width.isFinite ||
          !s.height.isFinite ||
          s.width < 0 ||
          s.height < 0) {
        throw ArgumentError('Missing or invalid size for $id.');
      }
    }
  }

  /// The same settings for another graph or other measurements.
  LayoutRequest copyWith({
    DiagramGraph? graph,
    Map<String, Size>? sizes,
    GraphOrientation? orientation,
    double? spacing,
    double? levelSpacing,
  }) => LayoutRequest(
    graph: graph ?? this.graph,
    sizes: sizes ?? this.sizes,
    orientation: orientation ?? this.orientation,
    levelAlignment: levelAlignment,
    spacing: spacing ?? this.spacing,
    levelSpacing: levelSpacing ?? this.levelSpacing,
  );

  double cross(String id) =>
      orientation.isVertical ? sizes[id]!.width : sizes[id]!.height;
  double main(String id) =>
      orientation.isVertical ? sizes[id]!.height : sizes[id]!.width;
  Offset point(double cross, double main) =>
      orientation.isVertical ? Offset(cross, main) : Offset(main, cross);
}

class LayoutResult {
  final Map<String, Offset> positions;
  final Rect bounds;
  final Map<String, Rect> groupBounds;
  final Set<String> feedbackEdges;
  final List<String> diagnostics;
  LayoutResult({
    required Map<String, Offset> positions,
    required Map<String, Size> sizes,
    Set<String> feedbackEdges = const {},
    List<String> diagnostics = const [],
    Map<String, Rect> groupBounds = const {},
  }) : groupBounds = Map.unmodifiable(groupBounds),
       positions = Map.unmodifiable(positions),
       feedbackEdges = Set.unmodifiable(feedbackEdges),
       diagnostics = List.unmodifiable(diagnostics),
       bounds = groupBounds.values.fold(
         measureBounds(positions, sizes),
         (bounds, group) => bounds.expandToInclude(group),
       );

  static Rect measureBounds(
    Map<String, Offset> positions,
    Map<String, Size> sizes,
  ) {
    if (positions.isEmpty) return Rect.zero;
    double left = 0, top = 0, right = 0, bottom = 0;
    for (final entry in positions.entries) {
      final p = entry.value;
      final s = sizes[entry.key]!;
      if (!p.dx.isFinite || !p.dy.isFinite) {
        throw StateError('Layout produced non-finite coordinates.');
      }
      left = math.min(left, p.dx);
      top = math.min(top, p.dy);
      right = math.max(right, p.dx + s.width);
      bottom = math.max(bottom, p.dy + s.height);
    }
    return Rect.fromLTRB(left, top, right, bottom);
  }
}

/// Layout implementations know nothing about controllers or Flutter widgets.
abstract class DiagramLayout {
  const DiagramLayout();

  /// Compositional layouts apply constraints after their base handles direction.
  bool get delegatesDirection => false;

  /// Whether this layout places [DiagramGraph.groups] itself. Controllers wrap
  /// any other layout in a [GroupedLayout] when the document has groups.
  bool get arrangesGroups => false;

  LayoutResult layout(LayoutRequest request) {
    if (!request.orientation.isReversed || delegatesDirection) {
      return computeLayout(request);
    }
    final result = computeLayout(
      request.copyWith(orientation: request.orientation.forward),
    );
    Rect reflect(Rect rect) => request.orientation.isVertical
        ? Rect.fromLTWH(
            rect.left,
            result.bounds.top + result.bounds.bottom - rect.bottom,
            rect.width,
            rect.height,
          )
        : Rect.fromLTWH(
            result.bounds.left + result.bounds.right - rect.right,
            rect.top,
            rect.width,
            rect.height,
          );
    return LayoutResult(
      positions: {
        for (final e in result.positions.entries)
          e.key: reflect(e.value & request.sizes[e.key]!).topLeft,
      },
      sizes: request.sizes,
      groupBounds: {
        for (final e in result.groupBounds.entries) e.key: reflect(e.value),
      },
      feedbackEdges: result.feedbackEdges,
      diagnostics: result.diagnostics,
    );
  }

  LayoutResult computeLayout(LayoutRequest request);
}
