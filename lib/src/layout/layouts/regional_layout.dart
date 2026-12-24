import 'dart:math' as math;
import '../../geometry/geometry.dart';
import '../layout.dart';

/// Recomputes an arbitrary induced region while every outside node stays fixed.
/// The region keeps its relative layout as a rigid block. An anchored region
/// reports conflicts instead of silently moving its anchor or outside nodes.
class RegionalLayout extends DiagramLayout {
  final DiagramLayout base;
  final Set<String> region;
  final Map<String, Offset> positions;
  final String? anchor;
  final Map<String, Rect> groupBounds;
  final Set<String> feedbackEdges;
  RegionalLayout({
    required this.base,
    required Iterable<String> region,
    required Map<String, Offset> positions,
    this.anchor,
    Map<String, Rect> groupBounds = const {},
    Set<String> feedbackEdges = const {},
  }) : groupBounds = Map.unmodifiable(groupBounds),
       feedbackEdges = Set.unmodifiable(feedbackEdges),
       region = Set.unmodifiable(region),
       positions = Map.unmodifiable(positions);
  @override
  bool get delegatesDirection => true;

  @override
  LayoutResult computeLayout(LayoutRequest request) {
    if (region.isEmpty ||
        !region.every(request.graph.nodeIds.contains) ||
        !request.graph.nodeIds.every(positions.containsKey) ||
        anchor != null && !region.contains(anchor)) {
      throw ArgumentError('Invalid regional layout selection or positions');
    }
    if (positions.values.any((p) => !p.dx.isFinite || !p.dy.isFinite)) {
      throw ArgumentError('Invalid fixed positions');
    }
    // A container is indivisible unless every member is included. This avoids
    // giving a local layout partial ownership of an expanded group.
    for (final group in request.graph.groups) {
      final members = request.graph.groupMembers(group.id);
      if (members.any(region.contains) && !region.containsAll(members)) {
        throw ArgumentError('Region splits container ${group.id}');
      }
    }
    final local = base.layout(
      LayoutRequest(
        graph: request.graph.induced(region),
        sizes: request.sizes,
        orientation: request.orientation,
        levelAlignment: request.levelAlignment,
        spacing: request.spacing,
        runSpacing: request.runSpacing,
      ),
    );
    Rect bounds(Map<String, Offset> values) => region
        .map((id) => values[id]! & request.sizes[id]!)
        .reduce((a, b) => a.expandToInclude(b));
    final old = bounds(positions), fresh = bounds(local.positions);
    var shift = anchor == null
        ? old.topLeft - fresh.topLeft
        : positions[anchor]! - local.positions[anchor]!;
    final outside = [
      for (final id in request.graph.nodeIds)
        if (!region.contains(id))
          (positions[id]! & request.sizes[id]!).inflate(request.spacing),
    ];
    bool free(Offset delta) => region.every((id) {
      final rect = (local.positions[id]! & request.sizes[id]!).shift(delta);
      return !outside.any(rect.overlaps);
    });
    if (!free(shift)) {
      if (anchor != null) {
        throw StateError('Anchored region conflicts with fixed nodes');
      }
      final xs = <double>{shift.dx}, ys = <double>{shift.dy};
      for (final rect in outside) {
        xs.addAll([rect.left - fresh.right, rect.right - fresh.left]);
        ys.addAll([rect.top - fresh.bottom, rect.bottom - fresh.top]);
      }
      final orderedX = xs.toList()
        ..sort((a, b) => (a - shift.dx).abs().compareTo((b - shift.dx).abs()));
      final orderedY = ys.toList()
        ..sort((a, b) => (a - shift.dy).abs().compareTo((b - shift.dy).abs()));
      final far = Offset(
        outside.fold<double>(old.right, (v, r) => math.max(v, r.right)) -
            fresh.left +
            request.spacing,
        old.top - fresh.top,
      );
      final candidates =
          [
            far,
            for (final x in orderedX.take(32))
              for (final y in orderedY.take(32)) Offset(x, y),
          ]..sort(
            (a, b) => (a - shift).distanceSquared.compareTo(
              (b - shift).distanceSquared,
            ),
          );
      shift = candidates.firstWhere(
        free,
        orElse: () => throw StateError('No free regional placement'),
      );
    }
    final all = {
      ...positions,
      for (final e in local.positions.entries) e.key: e.value + shift,
    };
    return LayoutResult(
      positions: all,
      sizes: request.sizes,
      feedbackEdges: {
        ...local.feedbackEdges,
        ...feedbackEdges.where(
          (id) => request.graph.edges.any(
            (e) =>
                e.id == id &&
                (!region.contains(e.source) || !region.contains(e.target)),
          ),
        ),
      },
      groupBounds: {
        ...groupBounds,
        for (final e in local.groupBounds.entries) e.key: e.value.shift(shift),
      },
      diagnostics: local.diagnostics,
    );
  }
}
