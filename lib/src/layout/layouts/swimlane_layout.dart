import 'dart:math' as math;
import '../../geometry/geometry.dart';
import '../../model/graph.dart';
import '../group_bounds.dart';
import '../layout.dart';
import 'layered_layout.dart';

/// Gives every lane a band along the flow. Levels run through all lanes, so
/// that steps at the same stage of a process line up across them.
///
/// Controllers use this for documents with lanes. Nodes that are in none are
/// placed after the last lane.
class SwimlaneLayout extends DiagramLayout {
  final LayeredLayout base;
  const SwimlaneLayout({this.base = const LayeredLayout()});

  @override
  bool get arrangesGroups => true;

  @override
  LayoutResult computeLayout(LayoutRequest r) {
    final (:levels, :forward) = base.rank(r.graph);
    final whole = base.computeLayout(r);
    double across(Offset position) =>
        r.orientation.isVertical ? position.dx : position.dy;
    double along(Offset position) =>
        r.orientation.isVertical ? position.dy : position.dx;
    // Neighbors in the whole diagram stay neighbors within their lane.
    final order = r.graph.nodeIds.toList()
      ..sort(
        (a, b) =>
            across(whole.positions[a]!).compareTo(across(whole.positions[b]!)),
      );

    final positions = <String, Offset>{}, lanes = <String, Rect>{};
    var start = 0.0;

    /// Places [members] in a band from [start], and returns its extent.
    double place(Set<String> members) {
      final layout = base
          .withRanks({for (final id in members) id: levels[id]!})
          .computeLayout(
            r.copyWith(
              graph: DiagramGraph(
                nodes: order.where(members.contains),
                edges: forward.edges.where(
                  (e) =>
                      members.contains(e.source) && members.contains(e.target),
                ),
              ),
            ),
          );
      var extent = members.isEmpty ? _emptyLane : 0.0;
      for (final id in members) {
        final offset = across(layout.positions[id]!);
        extent = math.max(extent, offset + r.cross(id));
        positions[id] = r.point(
          start + groupPadding + offset,
          laneHeader + groupPadding + along(whole.positions[id]!),
        );
      }
      return extent + 2 * groupPadding;
    }

    for (final lane in r.graph.groups) {
      final extent = place(lane.members);
      lanes[lane.id] =
          r.point(start, 0) &
          (r.orientation.isVertical ? Size(extent, 1) : Size(1, extent));
      start += extent;
    }
    final others = r.graph.nodeIds.toSet().difference(positions.keys.toSet());
    if (others.isNotEmpty) place(others);

    return LayoutResult(
      positions: positions,
      sizes: r.sizes,
      feedbackEdges: whole.feedbackEdges,
      diagnostics: whole.diagnostics,
      groupBounds: boundsOfGroups(
        r.graph.groups,
        {
          for (final MapEntry(:key, :value) in positions.entries)
            key: value & r.sizes[key]!,
        },
        orientation: r.orientation,
        placed: lanes,
      ),
    );
  }

  static const _emptyLane = 64.0;
}
