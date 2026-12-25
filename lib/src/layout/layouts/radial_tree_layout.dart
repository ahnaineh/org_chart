import 'dart:math' as math;
import '../../geometry/geometry.dart';
import '../layout.dart';

/// A forest laid out on concentric generation rings. Subtrees receive angular
/// sectors proportional to leaf count; measured diagonals determine safe radii.
class RadialTreeLayout extends DiagramLayout {
  final double startAngle;
  const RadialTreeLayout({this.startAngle = -math.pi / 2});
  @override
  LayoutResult computeLayout(LayoutRequest r) {
    if (!startAngle.isFinite) {
      throw ArgumentError.value(startAngle, 'startAngle');
    }
    if (r.graph.incoming.values.any((edges) => edges.length > 1)) {
      throw ArgumentError('RadialTreeLayout requires a forest.');
    }
    final order = r.graph.topologicalOrder();
    if (order.isEmpty) return LayoutResult(positions: const {}, sizes: r.sizes);
    final weights = <String, int>{};
    for (final id in order.reversed) {
      weights[id] = math.max(
        1,
        r.graph.outgoing[id]!.fold<int>(
          0,
          (sum, edge) => sum + weights[edge.target]!,
        ),
      );
    }
    final roots = order.where((id) => r.graph.incoming[id]!.isEmpty).toList();
    final total = roots.fold<int>(0, (sum, id) => sum + weights[id]!);
    final sectors = <String, (double, double)>{};
    var cursor = startAngle;
    for (final id in roots) {
      final span = 2 * math.pi * weights[id]! / total;
      sectors[id] = (cursor, span);
      cursor += span;
    }
    final levels = r.graph.levels();
    final rings = <int, List<String>>{};
    for (final id in order) {
      final sector = sectors[id]!;
      var angle = sector.$1;
      for (final edge in r.graph.outgoing[id]!) {
        final span = sector.$2 * weights[edge.target]! / weights[id]!;
        sectors[edge.target] = (angle, span);
        angle += span;
      }
      rings.putIfAbsent(levels[id]!, () => []).add(id);
    }
    double angle(String id) => sectors[id]!.$1 + sectors[id]!.$2 / 2;
    final diagonal = r.sizes.values.fold<double>(
      0,
      (max, size) => math.max(
        max,
        math.sqrt(size.width * size.width + size.height * size.height),
      ),
    );
    final positions = <String, Offset>{};
    var radius = 0.0;
    for (final level in rings.keys.toList()..sort()) {
      final ids = rings[level]!..sort((a, b) => angle(a).compareTo(angle(b)));
      if (level != rings.keys.first) radius += diagonal + r.levelSpacing;
      if (ids.length > 1) {
        var minimum = 2 * math.pi;
        for (var i = 0; i < ids.length; i++) {
          final next = i + 1 < ids.length
              ? angle(ids[i + 1])
              : angle(ids.first) + 2 * math.pi;
          minimum = math.min(minimum, next - angle(ids[i]));
        }
        radius = math.max(
          radius,
          (diagonal + r.spacing) / (2 * math.sin(minimum / 2)),
        );
      }
      for (final id in ids) {
        final size = r.sizes[id]!;
        positions[id] = Offset(
          radius * math.cos(angle(id)) - size.width / 2,
          radius * math.sin(angle(id)) - size.height / 2,
        );
      }
    }
    final minX = positions.values.map((p) => p.dx).reduce(math.min);
    final minY = positions.values.map((p) => p.dy).reduce(math.min);
    return LayoutResult(
      positions: positions.map((id, p) => MapEntry(id, p - Offset(minX, minY))),
      sizes: r.sizes,
    );
  }
}
