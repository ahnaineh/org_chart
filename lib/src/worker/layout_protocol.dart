import '../geometry/geometry.dart';
import '../layout/layout.dart';
import '../model/graph.dart';
import 'geometry_json.dart';
import 'layout_codec.dart';

/// Sends a layout to the worker and back. Application data stays behind.
abstract final class LayoutProtocol {
  static Map<String, Object?> encode(
    DiagramLayout layout,
    LayoutRequest request,
  ) => {
    'version': protocolVersion,
    'operation': 'layout',
    'layout': encodeLayout(layout),
    'nodes': request.graph.nodeIds,
    'edges': [
      for (final edge in request.graph.edges)
        [edge.id, edge.source, edge.target],
    ],
    'groups': encodeGroups(request.graph.groups),
    'sizes': encodeMap(request.sizes, (s) => [s.width, s.height]),
    'orientation': request.orientation.name,
    'levelAlignment': request.levelAlignment.name,
    'spacing': request.spacing,
    'levelSpacing': request.levelSpacing,
  };

  static Map<String, Object?> execute(Map message) {
    final result = decodeLayout((message['layout'] as Map).cast()).layout(
      LayoutRequest(
        graph: DiagramGraph(
          nodes: (message['nodes'] as List).cast<String>(),
          edges: [
            for (final [id as String, source as String, target as String]
                in (message['edges'] as List).cast<List>())
              DiagramEdge(id: id, source: source, target: target),
          ],
          groups: decodeGroups(message['groups']),
        ),
        sizes: decodeMap(message['sizes'], (json) {
          final Offset(:dx, :dy) = decodePoint(json);
          return Size(dx, dy);
        }),
        orientation: GraphOrientation.values.byName(
          message['orientation'] as String,
        ),
        levelAlignment: LevelAlignment.values.byName(
          message['levelAlignment'] as String,
        ),
        spacing: decodeDouble(message['spacing']),
        levelSpacing: decodeDouble(message['levelSpacing']),
      ),
    );
    return {
      'positions': encodeMap(result.positions, encodePoint),
      'groupBounds': encodeMap(result.groupBounds, encodeRect),
      'feedbackEdges': result.feedbackEdges.toList(),
      'diagnostics': result.diagnostics,
    };
  }

  static LayoutResult decode(Map reply, LayoutRequest request) {
    final positions = decodeMap(reply['positions'], decodePoint);
    if (positions.length != request.graph.nodeIds.length ||
        !request.graph.nodeIds.every(positions.containsKey)) {
      throw const FormatException('Incomplete layout');
    }
    return LayoutResult(
      positions: positions,
      sizes: request.sizes,
      groupBounds: decodeMap(reply['groupBounds'], decodeRect),
      feedbackEdges: Set.from(reply['feedbackEdges'] as List),
      diagnostics: List.from(reply['diagnostics'] as List),
    );
  }
}
