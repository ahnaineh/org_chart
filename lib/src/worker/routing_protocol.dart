import 'dart:convert';
import '../geometry/geometry.dart';
import '../layout/layout.dart';
import '../routing/edge_router.dart';
import '../routing/polyline_router.dart';

/// Data-only transport for a whole routing batch. Node measurements and port
/// positions are supplied by the host; the same routing algorithms run remotely.
class RoutingProtocol {
  static List<double> _point(Offset p) => [p.dx, p.dy];
  static List<double> _rect(Rect r) => [r.left, r.top, r.right, r.bottom];
  static Offset _readPoint(dynamic p) {
    final value = Offset((p[0] as num).toDouble(), (p[1] as num).toDouble());
    if (!value.isFinite) throw const FormatException('Non-finite route point');
    return value;
  }

  static Rect _readRect(dynamic r) {
    final value = Rect.fromLTRB(
      (r[0] as num).toDouble(),
      (r[1] as num).toDouble(),
      (r[2] as num).toDouble(),
      (r[3] as num).toDouble(),
    );
    if (!value.isFinite || value.width < 0 || value.height < 0) {
      throw const FormatException('Invalid route rectangle');
    }
    return value;
  }

  static Map<String, Object?> router(EdgeRouter router) {
    if (router is StraightEdgeRouter &&
        router.runtimeType == StraightEdgeRouter) {
      return {'type': 'straight', 'distributePorts': router.distributePorts};
    }
    if (router is PolylineEdgeRouter &&
        router.runtimeType == PolylineEdgeRouter) {
      return {
        'type': 'polyline',
        'clearance': router.clearance,
        'maxVertices': router.maxVertices,
        'maxVisibilityTests': router.maxVisibilityTests,
        'fallback': RoutingProtocol.router(router.fallback),
      };
    }
    if (router is OrthogonalEdgeRouter &&
        router.runtimeType == OrthogonalEdgeRouter) {
      return {
        'type': 'orthogonal',
        'clearance': router.clearance,
        'searchLimit': router.searchLimit,
        'bendPenalty': router.bendPenalty,
        'crossingPenalty': router.crossingPenalty,
        'contactPenalty': router.contactPenalty,
        'overlapPenalty': router.overlapPenalty,
        'edgeSeparation': router.edgeSeparation,
        'parallelSpacing': router.parallelSpacing,
        'loopExtent': router.loopExtent,
        'feedbackSide': router.feedbackSide?.name,
        'selfLoopSide': router.selfLoopSide.name,
        'distributePorts': router.distributePorts,
        'coordinateSharedPorts': router.coordinateSharedPorts,
        'optimizationPasses': router.optimizationPasses,
        'optimizationBudget': router.optimizationBudget,
        'optimizationEdgeLimit': router.optimizationEdgeLimit,
        'optimizationSegmentLimit': router.optimizationSegmentLimit,
      };
    }
    throw UnsupportedError('Router ${router.runtimeType} has no worker codec');
  }

  static EdgeRouter readRouter(Map m) {
    double number(String key) => (m[key] as num).toDouble();
    switch (m['type']) {
      case 'straight':
        return StraightEdgeRouter(
          distributePorts: m['distributePorts'] as bool,
        );
      case 'polyline':
        return PolylineEdgeRouter(
          clearance: number('clearance'),
          maxVertices: m['maxVertices'] as int,
          maxVisibilityTests: m['maxVisibilityTests'] as int,
          fallback: readRouter(m['fallback'] as Map) as OrthogonalEdgeRouter,
        );
      case 'orthogonal':
        return OrthogonalEdgeRouter(
          clearance: number('clearance'),
          searchLimit: m['searchLimit'] as int,
          bendPenalty: number('bendPenalty'),
          crossingPenalty: number('crossingPenalty'),
          contactPenalty: number('contactPenalty'),
          overlapPenalty: number('overlapPenalty'),
          edgeSeparation: number('edgeSeparation'),
          parallelSpacing: number('parallelSpacing'),
          loopExtent: number('loopExtent'),
          feedbackSide: m['feedbackSide'] == null
              ? null
              : PortSide.values.byName(m['feedbackSide'] as String),
          selfLoopSide: PortSide.values.byName(m['selfLoopSide'] as String),
          distributePorts: m['distributePorts'] as bool,
          coordinateSharedPorts: m['coordinateSharedPorts'] as bool,
          optimizationPasses: m['optimizationPasses'] as int,
          optimizationBudget: m['optimizationBudget'] as int,
          optimizationEdgeLimit: m['optimizationEdgeLimit'] as int,
          optimizationSegmentLimit: m['optimizationSegmentLimit'] as int,
        );
      default:
        throw FormatException('Unknown worker router ${m['type']}');
    }
  }

  static Map<String, Object?> encode(
    EdgeRouter algorithm,
    Map<String, EdgeRouteRequest> requests,
  ) {
    final sets = <List<List<double>>>[];
    final identities = Map<List<Rect>, int>.identity();
    final contents = <String, int>{};
    int obstacles(List<Rect> rectangles) =>
        identities.putIfAbsent(rectangles, () {
          final encoded = rectangles.map(_rect).toList();
          final key = jsonEncode(encoded);
          return contents.putIfAbsent(key, () {
            sets.add(encoded);
            return sets.length - 1;
          });
        });
    final result = <String, Object?>{
      'version': 1,
      'operation': 'routing',
      'router': router(algorithm),
      'requests': {
        for (final e in requests.entries)
          e.key: {
            'source': _rect(e.value.source),
            'target': _rect(e.value.target),
            'orientation': e.value.orientation.name,
            'selfLoop': e.value.selfLoop,
            'feedback': e.value.feedback,
            'parallelIndex': e.value.parallelIndex,
            'sourceIndex': e.value.sourceIndex,
            'sourceCount': e.value.sourceCount,
            'targetIndex': e.value.targetIndex,
            'targetCount': e.value.targetCount,
            'sourcePort': e.value.sourcePort == null
                ? null
                : _point(e.value.sourcePort!),
            'targetPort': e.value.targetPort == null
                ? null
                : _point(e.value.targetPort!),
            'obstacles': obstacles(e.value.obstacles),
            'occupiedRoutes': e.value.occupiedRoutes
                .map((p) => p.map(_point).toList())
                .toList(),
            'waypoints': e.value.waypoints.map(_point).toList(),
          },
      },
    };
    result['obstacleSets'] = sets;
    return result;
  }

  static Map<String, Object?> execute(Map message) {
    if (message['version'] != 1 || message['operation'] != 'routing') {
      throw const FormatException('Unsupported routing protocol');
    }
    final obstacleSets = <List<Rect>>[
      for (final values in message['obstacleSets'])
        [for (final r in values) _readRect(r)],
    ];
    final requests = <String, EdgeRouteRequest>{};
    for (final entry in (message['requests'] as Map).entries) {
      final m = entry.value as Map;
      requests[entry.key as String] = EdgeRouteRequest(
        source: _readRect(m['source']),
        target: _readRect(m['target']),
        orientation: GraphOrientation.values.byName(m['orientation'] as String),
        selfLoop: m['selfLoop'] as bool,
        feedback: m['feedback'] as bool,
        parallelIndex: m['parallelIndex'] as int,
        sourceIndex: m['sourceIndex'] as int,
        sourceCount: m['sourceCount'] as int,
        targetIndex: m['targetIndex'] as int,
        targetCount: m['targetCount'] as int,
        sourcePort: m['sourcePort'] == null
            ? null
            : _readPoint(m['sourcePort']),
        targetPort: m['targetPort'] == null
            ? null
            : _readPoint(m['targetPort']),
        obstacles: obstacleSets[m['obstacles'] as int],
        occupiedRoutes: [
          for (final path in m['occupiedRoutes'])
            [for (final p in path) _readPoint(p)],
        ],
        waypoints: [for (final p in m['waypoints']) _readPoint(p)],
      );
    }
    final routes = readRouter(message['router'] as Map).routeAll(requests);
    return {
      'version': 1,
      'operation': 'routing',
      'routes': {
        for (final e in routes.entries)
          e.key: {
            'points': e.value.points.map(_point).toList(),
            'avoidedObstacles': e.value.avoidedObstacles,
          },
      },
    };
  }

  static Map<String, EdgeRoute> decode(
    Map message,
    Iterable<String> requestedIds,
  ) {
    if (message['version'] != 1 || message['operation'] != 'routing') {
      throw const FormatException('Unsupported routing result');
    }
    final values = message['routes'] as Map;
    final ids = requestedIds.toSet();
    if (ids.length != values.length || !values.keys.every(ids.contains)) {
      throw const FormatException('Incomplete routing result');
    }
    return Map.unmodifiable({
      for (final e in values.entries)
        e.key as String: EdgeRoute([
          for (final p in e.value['points']) _readPoint(p),
        ], avoidedObstacles: e.value['avoidedObstacles'] as bool),
    });
  }
}
