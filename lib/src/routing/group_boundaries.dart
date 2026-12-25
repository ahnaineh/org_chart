import 'dart:math' as math;
import '../geometry/geometry.dart';
import '../model/graph.dart';

class GroupRouteConstraints {
  final List<Offset> exits, entries;
  final List<Rect> walls;
  const GroupRouteConstraints(this.exits, this.entries, this.walls);
}

/// Nested containers have explicit walls and ordered portals. Common ancestors
/// remain closed: an internal connection cannot escape its enclosing container.
/// This is a routing policy, independent of how groups are painted or laid out.
class GroupBoundaryRouting {
  final double wallThickness, portalWidth;
  const GroupBoundaryRouting({this.wallThickness = 1, this.portalWidth = 24});

  @override
  bool operator ==(Object other) =>
      other is GroupBoundaryRouting &&
      other.wallThickness == wallThickness &&
      other.portalWidth == portalWidth;
  @override
  int get hashCode => Object.hash(wallThickness, portalWidth);

  GroupRouteConstraints plan({
    required List<DiagramGroup> groups,
    required Map<String, Rect> bounds,
    required String source,
    required String target,
    required Offset sourcePoint,
    required Offset targetPoint,
    required double clearance,
  }) {
    if (!wallThickness.isFinite ||
        wallThickness <= 0 ||
        !portalWidth.isFinite ||
        portalWidth <= 0 ||
        !clearance.isFinite ||
        clearance < 0) {
      throw ArgumentError('Invalid group boundary routing settings');
    }
    final byId = {for (final g in groups) g.id: g};
    List<String> ancestors(String node) {
      final owners = groups.where((g) => g.members.contains(node)).toList();
      if (owners.length > 1) {
        throw ArgumentError('Node belongs to multiple direct containers');
      }
      final result = <String>[];
      String? id = owners.firstOrNull?.id;
      while (id != null) {
        if (result.contains(id) || !byId.containsKey(id)) {
          throw ArgumentError('Invalid group hierarchy');
        }
        result.add(id);
        id = byId[id]!.parentId;
      }
      return result;
    }

    final from = ancestors(source), to = ancestors(target);
    final gates = <String, List<Offset>>{};
    Offset gate(String id, Offset toward) {
      final rect = bounds[id];
      if (rect == null || rect.isEmpty) {
        throw ArgumentError('Missing container bounds for $id');
      }
      final delta = toward - rect.center;
      final scale = math.max(
        delta.dx.abs() / (rect.width / 2),
        delta.dy.abs() / (rect.height / 2),
      );
      final point = scale == 0 ? rect.centerRight : rect.center + delta / scale;
      (gates[id] ??= []).add(point);
      return point;
    }

    final exits = [
      for (final id in from)
        if (!to.contains(id)) gate(id, targetPoint),
    ];
    final entries = [
      for (final id in to.reversed)
        if (!from.contains(id)) gate(id, sourcePoint),
    ];
    final walls = <Rect>[];
    final half = math.max(portalWidth / 2, clearance + wallThickness + 1);
    for (final group in groups) {
      final rect = bounds[group.id];
      if (rect == null || rect.isEmpty) continue;
      void side(bool horizontal, double fixed, double low, double high) {
        final cuts = <(double, double)>[];
        for (final p in gates[group.id] ?? const <Offset>[]) {
          if (((horizontal ? p.dy : p.dx) - fixed).abs() < 1e-6) {
            final center = horizontal ? p.dx : p.dy;
            cuts.add((
              math.max(low, center - half),
              math.min(high, center + half),
            ));
          }
        }
        cuts.sort((a, b) => a.$1.compareTo(b.$1));
        var start = low;
        void add(double end) {
          if (end <= start) return;
          walls.add(
            horizontal
                ? Rect.fromLTRB(
                    start,
                    fixed - wallThickness / 2,
                    end,
                    fixed + wallThickness / 2,
                  )
                : Rect.fromLTRB(
                    fixed - wallThickness / 2,
                    start,
                    fixed + wallThickness / 2,
                    end,
                  ),
          );
        }

        for (final cut in cuts) {
          add(cut.$1);
          start = math.max(start, cut.$2);
        }
        add(high);
      }

      side(true, rect.top, rect.left, rect.right);
      side(true, rect.bottom, rect.left, rect.right);
      side(false, rect.left, rect.top, rect.bottom);
      side(false, rect.right, rect.top, rect.bottom);
    }
    return GroupRouteConstraints(exits, entries, walls);
  }
}
