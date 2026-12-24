import 'dart:math' as math;
import '../../geometry/geometry.dart';
import '../layout.dart';

class CircularLayout extends DiagramLayout {
  const CircularLayout();
  @override
  LayoutResult computeLayout(LayoutRequest r) {
    final ids = r.graph.nodeIds;
    final diameter = r.sizes.values.fold<double>(
      0,
      (value, s) =>
          math.max(value, math.sqrt(s.width * s.width + s.height * s.height)),
    );
    final radius = ids.length < 2
        ? 0.0
        : (diameter + r.spacing) / (2 * math.sin(math.pi / ids.length));
    final positions = <String, Offset>{};
    for (var i = 0; i < ids.length; i++) {
      final angle = 2 * math.pi * i / ids.length - math.pi / 2;
      final size = r.sizes[ids[i]]!;
      positions[ids[i]] = Offset(
        radius + diameter / 2 + radius * math.cos(angle) - size.width / 2,
        radius + diameter / 2 + radius * math.sin(angle) - size.height / 2,
      );
    }
    return LayoutResult(positions: positions, sizes: r.sizes);
  }
}
