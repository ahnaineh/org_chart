import '../../geometry/geometry.dart';
import '../layout.dart';

/// Positions use scene top-left coordinates. Alignment groups align top-left
/// coordinates on the chosen axis; ordering groups preserve a minimum gap.
enum ConstraintAxis { horizontal, vertical }

class AxisConstraint {
  final ConstraintAxis axis;
  final List<String> nodes;
  AxisConstraint(this.axis, Iterable<String> nodes)
    : nodes = List.unmodifiable(nodes);
}

class LayoutConstraints {
  final Map<String, Offset> pinned;
  final List<AxisConstraint> alignments, ordering;
  final double gap;
  LayoutConstraints({
    Map<String, Offset> pinned = const {},
    Iterable<AxisConstraint> alignments = const [],
    Iterable<AxisConstraint> ordering = const [],
    this.gap = 20,
  }) : pinned = Map.unmodifiable(pinned),
       alignments = List.unmodifiable(alignments),
       ordering = List.unmodifiable(ordering);
}

/// Applies explicit placement constraints to any algorithm. Conflicts fail
/// explicitly instead of silently moving a fixed node or dropping a constraint.
class ConstrainedLayout extends DiagramLayout {
  final DiagramLayout base;
  final LayoutConstraints constraints;
  const ConstrainedLayout({required this.base, required this.constraints});
  @override
  bool get delegatesDirection => true;

  @override
  LayoutResult computeLayout(LayoutRequest request) {
    final original = base.layout(request);
    final positions = Map<String, Offset>.of(original.positions);
    final ids = positions.keys.toSet();
    final all = [
      ...constraints.pinned.keys,
      for (final c in [...constraints.alignments, ...constraints.ordering])
        ...c.nodes,
    ];
    if (!all.every(ids.contains) ||
        !constraints.gap.isFinite ||
        constraints.gap < 0 ||
        constraints.pinned.values.any(
          (p) => !p.dx.isFinite || !p.dy.isFinite || p.dx < 0 || p.dy < 0,
        )) {
      throw ArgumentError('Invalid layout constraints');
    }
    // Independent difference-constraint systems for x/y. Alignment merges
    // coordinates; ordering is a directed lower-bound constraint.
    for (final axis in ConstraintAxis.values) {
      final parent = {for (final id in ids) id: id};
      String root(String id) {
        while (parent[id] != id) {
          id = parent[id]!;
        }
        return id;
      }

      for (final c in constraints.alignments.where((c) => c.axis == axis)) {
        if (c.nodes.isEmpty) continue;
        for (final id in c.nodes.skip(1)) {
          parent[root(id)] = root(c.nodes.first);
        }
      }
      double coordinate(Offset p) =>
          axis == ConstraintAxis.horizontal ? p.dx : p.dy;
      double extent(String id) => axis == ConstraintAxis.horizontal
          ? request.sizes[id]!.width
          : request.sizes[id]!.height;
      final fixed = <String, double>{}, values = <String, double>{};
      for (final id in ids) {
        final r = root(id);
        values.putIfAbsent(r, () => coordinate(positions[id]!));
        if (constraints.pinned[id] case final Offset point) {
          final v = coordinate(point);
          if (fixed.containsKey(r) && (fixed[r]! - v).abs() > 1e-7) {
            throw ArgumentError('Conflicting pinned alignment');
          }
          fixed[r] = v;
          values[r] = v;
        }
      }
      final edges = <(String, String, double)>[];
      for (final c in constraints.ordering.where((c) => c.axis == axis)) {
        for (var i = 1; i < c.nodes.length; i++) {
          edges.add((
            root(c.nodes[i - 1]),
            root(c.nodes[i]),
            extent(c.nodes[i - 1]) + constraints.gap,
          ));
        }
      }
      // Propagate upper bounds independently from exact pins: multiple
      // successors may tighten a bound without fixing that predecessor.
      final upper = {
        for (final id in values.keys) id: fixed[id] ?? double.infinity,
      };
      for (var pass = 0; pass <= values.length; pass++) {
        var changed = false;
        for (final (a, b, gap) in edges) {
          final limit = upper[b]! - gap;
          if (limit < upper[a]! - 1e-7) {
            upper[a] = limit;
            changed = true;
          }
        }
        if (!changed) break;
        if (pass == values.length) {
          throw ArgumentError('Cyclic ordering constraints');
        }
      }
      for (final id in values.keys) {
        if (upper[id]! < 0 ||
            (fixed.containsKey(id) && fixed[id]! > upper[id]! + 1e-7)) {
          throw ArgumentError('Conflicting pinned ordering');
        }
        values[id] = values[id]!.clamp(0, upper[id]!);
      }
      for (var pass = 0; pass <= values.length; pass++) {
        var changed = false;
        for (final (a, b, gap) in edges) {
          final lower = values[a]! + gap;
          if (values[b]! < lower - 1e-7) {
            if (lower > upper[b]! + 1e-7) {
              throw ArgumentError('Conflicting ordering constraints');
            }
            values[b] = lower;
            changed = true;
          }
        }
        if (!changed) break;
        if (pass == values.length) {
          throw ArgumentError('Cyclic ordering constraints');
        }
      }
      for (final id in ids) {
        final p = positions[id]!, value = values[root(id)]!;
        positions[id] = axis == ConstraintAxis.horizontal
            ? Offset(value, p.dy)
            : Offset(p.dx, value);
      }
    }
    // Preserve each container's original insets while recomputing its bounds
    // from moved descendants. Stale bounds would break compound routing.
    final bounds = <String, Rect>{};
    for (final entry in original.groupBounds.entries) {
      Rect? before, after;
      for (final id in request.graph.groupMembers(entry.key)) {
        final oldRect = original.positions[id]! & request.sizes[id]!;
        final newRect = positions[id]! & request.sizes[id]!;
        before = before?.expandToInclude(oldRect) ?? oldRect;
        after = after?.expandToInclude(newRect) ?? newRect;
      }
      if (before != null && after != null) {
        bounds[entry.key] = Rect.fromLTRB(
          after.left - (before.left - entry.value.left),
          after.top - (before.top - entry.value.top),
          after.right + (entry.value.right - before.right),
          after.bottom + (entry.value.bottom - before.bottom),
        );
      }
    }
    return LayoutResult(
      positions: positions,
      sizes: request.sizes,
      feedbackEdges: original.feedbackEdges,
      diagnostics: original.diagnostics,
      groupBounds: bounds,
    );
  }
}
