import '../geometry/geometry.dart';
import '../graph.dart';
import '../layout.dart';
import '../layout_geometry.dart';
import 'layout_registry.dart';

/// Versioned, data-only worker transport. Application payloads never cross the
/// worker boundary. Unknown algorithms fail explicitly rather than blocking UI.
class LayoutProtocol {
  static final LayoutRegistry registry = LayoutRegistry.builtins();
  static Map<String, Object?> algorithm(DiagramLayout a) => registry.encode(a);
  static DiagramLayout readAlgorithm(Map a) => registry.decode(a);
  static Map<String, Offset> offsets(Map values) => {
    for (final e in values.entries)
      e.key as String: Offset(
        (e.value[0] as num).toDouble(),
        (e.value[1] as num).toDouble(),
      ),
  };
  static Map<String, Object?> encode(DiagramLayout a, LayoutRequest r) => {
    'version': 1,
    'algorithm': algorithm(a),
    'nodes': r.graph.nodeIds,
    'edges': [
      for (final e in r.graph.edges) [e.id, e.source, e.target],
    ],
    'groups': [
      for (final g in r.graph.groups)
        {'id': g.id, 'parent': g.parentId, 'members': g.members.toList()},
    ],
    'sizes': {
      for (final e in r.sizes.entries) e.key: [e.value.width, e.value.height],
    },
    'orientation': r.orientation.index,
    'spacing': r.spacing,
    'runSpacing': r.runSpacing,
    'levelAlignment': r.levelAlignment.name,
  };
  static Map<String, Object?> execute(Map message) {
    if (message['version'] != 1) {
      throw FormatException('Unsupported layout protocol');
    }
    final graph = DiagramGraph(
      nodes: List<String>.from(message['nodes']),
      edges: [
        for (final e in message['edges'])
          DiagramEdge(id: e[0], source: e[1], target: e[2]),
      ],
      groups: [
        for (final g in message['groups'])
          DiagramGroup(
            id: g['id'],
            parentId: g['parent'],
            members: List<String>.from(g['members']),
          ),
      ],
    );
    final sizes = {
      for (final e in (message['sizes'] as Map).entries)
        e.key as String: Size(
          (e.value[0] as num).toDouble(),
          (e.value[1] as num).toDouble(),
        ),
    };
    final result = readAlgorithm(message['algorithm']).layout(
      LayoutRequest(
        graph: graph,
        sizes: sizes,
        orientation: GraphOrientation.values[message['orientation']],
        spacing: (message['spacing'] as num).toDouble(),
        runSpacing: (message['runSpacing'] as num).toDouble(),
        levelAlignment: LevelAlignment.values.byName(
          (message['levelAlignment'] as String?) ?? 'center',
        ),
      ),
    );
    return {
      'version': 1,
      'positions': {
        for (final e in result.positions.entries)
          e.key: [e.value.dx, e.value.dy],
      },
      'bounds': {
        for (final e in result.groupBounds.entries)
          e.key: [e.value.left, e.value.top, e.value.right, e.value.bottom],
      },
      'feedback': result.feedbackEdges.toList(),
      'diagnostics': result.diagnostics,
      if (result.geometry case final geometry?)
        'geometry': {
          'routes': {
            for (final e in geometry.routes.entries)
              e.key: [
                for (final p in e.value) [p.dx, p.dy],
              ],
          },
          'labels': {
            for (final e in geometry.labels.entries)
              e.key: [e.value.left, e.value.top, e.value.width, e.value.height],
          },
          'labelSizes': {
            for (final e in geometry.labelSizes.entries)
              e.key: [e.value.width, e.value.height],
          },
        },
    };
  }

  static LayoutResult decode(Map message, LayoutRequest r) {
    if (message['version'] != 1) {
      throw FormatException('Unsupported worker result');
    }
    final positions = offsets(message['positions']);
    if (positions.length != r.graph.nodeIds.length ||
        !positions.keys.every(r.graph.outgoing.containsKey)) {
      throw FormatException('Incomplete worker layout');
    }
    return LayoutResult(
      positions: positions,
      sizes: r.sizes,
      geometry: message['geometry'] == null
          ? null
          : _geometry(message['geometry'] as Map),
      feedbackEdges: Set<String>.from(message['feedback']),
      diagnostics: List<String>.from(message['diagnostics']),
      groupBounds: {
        for (final e in (message['bounds'] as Map).entries)
          e.key as String: Rect.fromLTRB(
            (e.value[0] as num).toDouble(),
            (e.value[1] as num).toDouble(),
            (e.value[2] as num).toDouble(),
            (e.value[3] as num).toDouble(),
          ),
      },
    );
  }

  static LayoutGeometry _geometry(Map data) => LayoutGeometry(
    routes: {
      for (final e in (data['routes'] as Map).entries)
        e.key as String: [
          for (final p in e.value as List)
            Offset((p[0] as num).toDouble(), (p[1] as num).toDouble()),
        ],
    },
    labels: {
      for (final e in (data['labels'] as Map).entries)
        e.key as String: Rect.fromLTWH(
          (e.value[0] as num).toDouble(),
          (e.value[1] as num).toDouble(),
          (e.value[2] as num).toDouble(),
          (e.value[3] as num).toDouble(),
        ),
    },
    labelSizes: {
      for (final e in (data['labelSizes'] as Map).entries)
        e.key as String: Size(
          (e.value[0] as num).toDouble(),
          (e.value[1] as num).toDouble(),
        ),
    },
  );
}
