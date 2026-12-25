import 'dart:math' as math;
import '../../geometry/geometry.dart';
import '../layout.dart';

/// Lets another layout place larger boxes, so that every node has room around
/// it for its edges: to fan out, and to leave and arrive.
class RoutingLayout extends DiagramLayout {
  final DiagramLayout base;

  /// Room for edges to leave a node, and between the ports on one side.
  final double clearance, portSpacing;

  /// Extra room on every side.
  final double margin;
  const RoutingLayout({
    required this.base,
    this.clearance = 16,
    this.portSpacing = 12,
    this.margin = 0,
  });

  @override
  bool get delegatesDirection => true;
  @override
  bool get arrangesGroups => base.arrangesGroups;

  @override
  LayoutResult computeLayout(LayoutRequest request) {
    final graph = request.graph;
    final insets = {
      for (final id in graph.nodeIds)
        id: () {
          final ports = math.max(
            graph.incoming[id]!.length,
            graph.outgoing[id]!.length,
          );
          final fanOut = (ports - 1) * portSpacing - request.cross(id);
          return request.point(
            margin + math.max(0, fanOut) / 2,
            margin + clearance,
          );
        }(),
    };
    final result = base.layout(
      request.copyWith(
        sizes: {
          for (final MapEntry(key: id, value: inset) in insets.entries)
            id: Size(
              request.sizes[id]!.width + 2 * inset.dx,
              request.sizes[id]!.height + 2 * inset.dy,
            ),
        },
      ),
    );
    return LayoutResult(
      positions: {
        for (final MapEntry(key: id, value: position)
            in result.positions.entries)
          id: position + insets[id]!,
      },
      sizes: request.sizes,
      groupBounds: result.groupBounds,
      feedbackEdges: result.feedbackEdges,
      diagnostics: result.diagnostics,
    );
  }
}
