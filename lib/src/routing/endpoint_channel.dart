import 'dart:math' as math;
import '../geometry/geometry.dart';
import '../geometry/route_geometry.dart';

/// Plans one common approach column for links sharing an automatic endpoint.
/// Coordinates are normalized to left-to-right flow by the caller. A channel
/// is accepted only when every complete path avoids every node interior.
/// Failure leaves the caller free to use obstacle search independently.
Map<String, List<Offset>>? planEndpointChannel({
  required Map<String, (Offset, Offset)> endpoints,
  required List<Rect> obstacles,
  required double clearance,
}) {
  if (endpoints.length < 2) return null;
  final low = endpoints.values.map((e) => e.$1.dx).reduce(math.max);
  final high = endpoints.values.map((e) => e.$2.dx).reduce(math.min);
  if (high <= low) return null;
  final margin = math.min(clearance, (high - low) / 2);
  final preferred = (low + high) / 2;
  // Try preferred clearance first; relax only when it closes a usable gap.
  for (final padding in <double>{margin, margin / 2, 0}) {
    final min = low + padding, max = high - padding;
    final candidates = <double>{preferred, min, max};
    for (final rect in obstacles) {
      candidates.addAll([rect.left - padding, rect.right + padding]);
    }
    final ordered = candidates.where((x) => x >= min && x <= max).toList()
      ..sort((a, b) {
        final d = (a - preferred).abs().compareTo((b - preferred).abs());
        return d == 0 ? a.compareTo(b) : d;
      });
    for (final x in ordered) {
      final paths = {
        for (final e in endpoints.entries)
          e.key: [
            e.value.$1,
            Offset(x, e.value.$1.dy),
            Offset(x, e.value.$2.dy),
            e.value.$2,
          ],
      };
      if (paths.values.every((path) => pathAvoidsRectangles(path, obstacles))) {
        return paths;
      }
    }
  }
  return null;
}
