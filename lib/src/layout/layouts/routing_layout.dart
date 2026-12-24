import 'dart:math' as math;
import '../../geometry/geometry.dart';
import '../layout.dart';

/// Space outside a measured node, occupied by sockets, labels or decorations.
class RoutingReservation {
  final double left, top, right, bottom;
  const RoutingReservation({
    this.left = 0,
    this.top = 0,
    this.right = 0,
    this.bottom = 0,
  });
  void validate() {
    if ([left, top, right, bottom].any((v) => !v.isFinite || v < 0)) {
      throw ArgumentError('Reservations must be finite and nonnegative');
    }
  }
}

enum RoutingSpaceConflict { report, reject }

/// Reserves measured routing envelopes before placement. This coordinates any
/// placement algorithm with port fanout and label space without moving nodes in
/// the painter. Explicit pins should wrap this layout with ConstrainedLayout.
/// Tight or manually pinned scenes remain the router's diagnosed responsibility.
class RoutingLayout extends DiagramLayout {
  final DiagramLayout base;
  final double clearance, portSpacing;
  final Map<String, RoutingReservation> reservations;
  final Map<String, List<Size>> labels;
  final RoutingSpaceConflict conflict;
  RoutingLayout({
    required this.base,
    this.clearance = 16,
    this.portSpacing = 12,
    Map<String, RoutingReservation> reservations = const {},
    Map<String, List<Size>> labels = const {},
    this.conflict = RoutingSpaceConflict.report,
  }) : reservations = Map.unmodifiable(reservations),
       labels = Map.unmodifiable({
         for (final e in labels.entries)
           e.key: List<Size>.unmodifiable(e.value),
       });
  @override
  bool get delegatesDirection => true;

  @override
  LayoutResult computeLayout(LayoutRequest request) {
    if (!clearance.isFinite ||
        clearance < 0 ||
        !portSpacing.isFinite ||
        portSpacing < 0) {
      throw ArgumentError('Invalid routing space settings');
    }
    final known = request.graph.nodeIds.toSet(),
        edgeIds = request.graph.edges.map((e) => e.id).toSet();
    if (!reservations.keys.every(known.contains) ||
        !labels.keys.every(edgeIds.contains)) {
      throw ArgumentError('Unknown routing reservation owner');
    }
    for (final reservation in reservations.values) {
      reservation.validate();
    }
    for (final sizes in labels.values) {
      for (final size in sizes) {
        if (!size.width.isFinite ||
            !size.height.isFinite ||
            size.width < 0 ||
            size.height < 0) {
          throw ArgumentError('Invalid reserved label size');
        }
      }
    }
    final vertical = request.orientation.isVertical;
    final envelopes = <String, RoutingReservation>{};
    final expanded = <String, Size>{};
    for (final id in request.graph.nodeIds) {
      final explicit = reservations[id] ?? const RoutingReservation();
      double requiredMain(Iterable<String> edges) {
        var result = 0.0;
        for (final edge in edges) {
          final measured = labels[edge] ?? const <Size>[];
          final length = measured.fold<double>(
            0,
            (sum, s) => sum + (vertical ? s.height : s.width) + portSpacing,
          );
          result = math.max(result, length);
        }
        return clearance + result / 2;
      }

      final incoming = request.graph.incoming[id]!,
          outgoing = request.graph.outgoing[id]!;
      final before = requiredMain(incoming.map((e) => e.id)),
          after = requiredMain(outgoing.map((e) => e.id));
      final cross =
          math.max(
            0.0,
            (math.max(incoming.length, outgoing.length) - 1) * portSpacing -
                request.cross(id),
          ) /
          2;
      final envelope = RoutingReservation(
        left: explicit.left + (vertical ? cross : before),
        right: explicit.right + (vertical ? cross : after),
        top: explicit.top + (vertical ? before : cross),
        bottom: explicit.bottom + (vertical ? after : cross),
      );
      envelopes[id] = envelope;
      final size = request.sizes[id]!;
      expanded[id] = Size(
        size.width + envelope.left + envelope.right,
        size.height + envelope.top + envelope.bottom,
      );
    }
    final result = base.layout(
      LayoutRequest(
        graph: request.graph,
        sizes: expanded,
        orientation: request.orientation,
        levelAlignment: request.levelAlignment,
        spacing: request.spacing,
        runSpacing: request.runSpacing,
      ),
    );
    final positions = {
      for (final e in result.positions.entries)
        e.key: e.value + Offset(envelopes[e.key]!.left, envelopes[e.key]!.top),
    };
    final collisions = <String>[];
    final ordered = result.positions.keys.toList()
      ..sort(
        (a, b) => result.positions[a]!.dx.compareTo(result.positions[b]!.dx),
      );
    final active = <String>[];
    for (final id in ordered) {
      final rect = result.positions[id]! & expanded[id]!;
      active.removeWhere(
        (other) =>
            (result.positions[other]! & expanded[other]!).right <= rect.left,
      );
      for (final other in active) {
        if (rect.overlaps(result.positions[other]! & expanded[other]!)) {
          collisions.add('$other/$id');
        }
      }
      active.add(id);
    }
    if (collisions.isNotEmpty && conflict == RoutingSpaceConflict.reject) {
      throw StateError(
        'Placement violates reserved routing space: ${collisions.take(8).join(', ')}',
      );
    }
    return LayoutResult(
      positions: positions,
      sizes: request.sizes,
      groupBounds: result.groupBounds,
      feedbackEdges: result.feedbackEdges,
      diagnostics: [
        ...result.diagnostics,
        if (collisions.isNotEmpty)
          '${collisions.length} routing envelopes overlap',
      ],
    );
  }
}
