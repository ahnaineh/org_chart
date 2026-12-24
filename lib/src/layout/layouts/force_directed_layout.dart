import 'dart:math' as math;
import '../../geometry/geometry.dart';
import '../layout.dart';
import 'force_tree.dart';

/// Deterministic spring/repulsion layout for general graphs. Iterations are
/// bounded; a final measured-rectangle packing pass guarantees non-overlap.
/// Barnes-Hut repulsion and spatially indexed rectangle packing. Set theta to
/// zero for exact repulsion; larger values trade precision for fewer visits.
class ForceDirectedLayout extends DiagramLayout {
  final int iterations;
  final double idealLength;
  final double theta;
  const ForceDirectedLayout({
    this.iterations = 150,
    this.idealLength = 140,
    this.theta = .7,
  });
  @override
  LayoutResult computeLayout(LayoutRequest r) {
    if (!theta.isFinite ||
        theta < 0 ||
        theta > 2 ||
        iterations < 0 ||
        iterations > 10000 ||
        !idealLength.isFinite ||
        idealLength <= 0) {
      throw ArgumentError('Invalid force-layout settings');
    }
    final ids = r.graph.nodeIds.toList()..sort();
    final n = ids.length;
    final centers = <String, Offset>{};
    for (var i = 0; i < n; i++) {
      final angle = i * math.pi * (3 - math.sqrt(5));
      final radius = idealLength * math.sqrt(i + 1);
      centers[ids[i]] = Offset(
        radius * math.cos(angle),
        radius * math.sin(angle),
      );
    }
    final edges = r.graph.edges.toList()..sort((a, b) => a.id.compareTo(b.id));
    for (var iteration = 0; iteration < iterations; iteration++) {
      final forces = {for (final id in ids) id: -centers[id]! * 0.015};
      final tree = ForceTree(centers);
      for (final id in ids) {
        forces[id] =
            forces[id]! +
            tree.repulsion(id, centers[id]!, idealLength * idealLength, theta);
      }
      for (final edge in edges) {
        if (edge.source == edge.target) continue;
        final delta = centers[edge.target]! - centers[edge.source]!;
        final force = delta * (delta.distance / idealLength);
        forces[edge.source] = forces[edge.source]! + force;
        forces[edge.target] = forces[edge.target]! - force;
      }
      final temperature = idealLength * 0.15 * (1 - iteration / iterations);
      for (final id in ids) {
        final force = forces[id]!;
        if (force.distance > 0) {
          centers[id] =
              centers[id]! +
              force / force.distance * math.min(force.distance, temperature);
        }
      }
    }
    final positions = <String, Offset>{};
    final packing = PackingIndex(idealLength);
    var rightmost = 0.0;
    var displaced = 0;
    for (final id in ids) {
      final size = r.sizes[id]!;
      final preferred = centers[id]! - Offset(size.width / 2, size.height / 2);
      var position = preferred;
      bool fits(Offset p) =>
          !packing.overlaps((p & size).inflate(r.spacing / 2));
      if (!fits(position)) {
        displaced++;
        var found = false;
        for (var ring = 1; ring <= 16 && !found; ring++) {
          for (var step = 0; step < ring * 8; step++) {
            final angle = 2 * math.pi * step / (ring * 8);
            final candidate =
                preferred +
                Offset(math.cos(angle), math.sin(angle)) *
                    (ring * idealLength / 4);
            if (fits(candidate)) {
              position = candidate;
              found = true;
              break;
            }
          }
        }
        if (!found) {
          position = Offset(rightmost + r.spacing, preferred.dy);
        }
      }
      positions[id] = position;
      packing.add((position & size).inflate(r.spacing / 2));
      rightmost = math.max(rightmost, position.dx + size.width + r.spacing / 2);
    }
    final minX = positions.values.fold<double>(0, (v, p) => math.min(v, p.dx));
    final minY = positions.values.fold<double>(0, (v, p) => math.min(v, p.dy));
    return LayoutResult(
      positions: positions.map((id, p) => MapEntry(id, p - Offset(minX, minY))),
      sizes: r.sizes,
      diagnostics: displaced == 0
          ? const []
          : ['$displaced nodes adjusted to prevent rectangle overlap'],
    );
  }
}
