import 'dart:convert';
import '../geometry/geometry.dart';
import '../layout/layout.dart';
import '../routing/curved_router.dart';
import '../routing/edge_router.dart';
import '../routing/orthogonal_router.dart';
import '../routing/polyline_router.dart';
import '../routing/route_quality.dart';
import '../routing/straight_router.dart';
import 'geometry_json.dart';

/// Sends the routing of many edges to the worker and back.
abstract final class RoutingProtocol {
  /// Throws an [UnsupportedError] for routers that the worker does not know.
  static Map<String, Object?> router(EdgeRouter router) => switch (router) {
    // Subclasses may route differently.
    StraightEdgeRouter() when router.runtimeType == StraightEdgeRouter => {
      'type': 'straight',
      'distributePorts': router.distributePorts,
    },
    PolylineEdgeRouter() when router.runtimeType == PolylineEdgeRouter => {
      'type': 'polyline',
      'clearance': router.clearance,
      'maxVertices': router.maxVertices,
      'maxVisibilityTests': router.maxVisibilityTests,
      'fallback': RoutingProtocol.router(router.fallback),
    },
    CurvedEdgeRouter() when router.runtimeType == CurvedEdgeRouter => {
      'type': 'curved',
      'guide': RoutingProtocol.router(router.guide),
    },
    OrthogonalEdgeRouter() when router.runtimeType == OrthogonalEdgeRouter => {
      'type': 'orthogonal',
      'clearance': router.clearance,
      'edgeSeparation': router.edgeSeparation,
      'loopExtent': router.loopExtent,
      'selfLoopSide': router.selfLoopSide.name,
      'feedbackSide': router.feedbackSide?.name,
      'distributePorts': router.distributePorts,
      'costs': [
        router.costs.bend,
        router.costs.crossing,
        router.costs.contact,
        router.costs.overlap,
      ],
      'searchLimit': router.searchLimit,
      'refine': router.refine,
    },
    _ => throw UnsupportedError(
      '${router.runtimeType} is not a built-in router',
    ),
  };

  static EdgeRouter readRouter(Map json) {
    switch (json['type']) {
      case 'straight':
        return StraightEdgeRouter(
          distributePorts: json['distributePorts'] as bool,
        );
      case 'polyline':
        return PolylineEdgeRouter(
          clearance: decodeDouble(json['clearance']),
          maxVertices: json['maxVertices'] as int,
          maxVisibilityTests: json['maxVisibilityTests'] as int,
          fallback: readRouter(json['fallback'] as Map) as OrthogonalEdgeRouter,
        );
      case 'curved':
        return CurvedEdgeRouter(
          guide: readRouter(json['guide'] as Map) as OrthogonalEdgeRouter,
        );
      case 'orthogonal':
        final [bend, crossing, contact, overlap] = (json['costs'] as List)
            .cast<num>();
        final feedbackSide = json['feedbackSide'] as String?;
        return OrthogonalEdgeRouter(
          clearance: decodeDouble(json['clearance']),
          edgeSeparation: decodeDouble(json['edgeSeparation']),
          loopExtent: decodeDouble(json['loopExtent']),
          selfLoopSide: PortSide.values.byName(json['selfLoopSide'] as String),
          feedbackSide: feedbackSide == null
              ? null
              : PortSide.values.byName(feedbackSide),
          distributePorts: json['distributePorts'] as bool,
          costs: RoutingCosts(
            bend: bend.toDouble(),
            crossing: crossing.toDouble(),
            contact: contact.toDouble(),
            overlap: overlap.toDouble(),
          ),
          searchLimit: json['searchLimit'] as int,
          refine: json['refine'] as bool,
        );
      default:
        throw FormatException('Unknown router ${json['type']}');
    }
  }

  static Map<String, Object?> encode(
    EdgeRouter router,
    Map<String, EdgeRouteRequest> requests,
  ) {
    // Most edges avoid the same obstacles, so that each set is sent once.
    final sets = <List<List<double>>>[];
    final byIdentity = Map<List<Rect>, int>.identity();
    final byContent = <String, int>{};
    int obstacles(List<Rect> rects) => byIdentity.putIfAbsent(rects, () {
      final encoded = [for (final rect in rects) encodeRect(rect)];
      return byContent.putIfAbsent(jsonEncode(encoded), () {
        sets.add(encoded);
        return sets.length - 1;
      });
    });
    List<double>? port(Offset? point) =>
        point == null ? null : encodePoint(point);

    return {
      'version': protocolVersion,
      'operation': 'routing',
      'router': RoutingProtocol.router(router),
      'requests': encodeMap(
        requests,
        (request) => {
          'source': encodeRect(request.source),
          'target': encodeRect(request.target),
          'orientation': request.orientation.name,
          'selfLoop': request.selfLoop,
          'feedback': request.feedback,
          'parallelIndex': request.parallelIndex,
          'sourceIndex': request.sourceIndex,
          'sourceCount': request.sourceCount,
          'targetIndex': request.targetIndex,
          'targetCount': request.targetCount,
          'sourcePort': port(request.sourcePort),
          'targetPort': port(request.targetPort),
          'obstacles': obstacles(request.obstacles),
          'occupiedRoutes': [
            for (final path in request.occupiedRoutes) encodePath(path),
          ],
          'waypoints': encodePath(request.waypoints),
        },
      ),
      // After the requests, which collect them.
      'obstacleSets': sets,
    };
  }

  static Map<String, Object?> execute(Map message) {
    final obstacleSets = [
      for (final rects in message['obstacleSets'] as List)
        [for (final rect in rects as List) decodeRect(rect)],
    ];
    Offset? port(Object? json) => json == null ? null : decodePoint(json);
    final routes = readRouter(message['router'] as Map).routeAll(
      decodeMap(message['requests'], (value) {
        final json = value as Map;
        return EdgeRouteRequest(
          source: decodeRect(json['source']),
          target: decodeRect(json['target']),
          orientation: GraphOrientation.values.byName(
            json['orientation'] as String,
          ),
          selfLoop: json['selfLoop'] as bool,
          feedback: json['feedback'] as bool,
          parallelIndex: json['parallelIndex'] as int,
          sourceIndex: json['sourceIndex'] as int,
          sourceCount: json['sourceCount'] as int,
          targetIndex: json['targetIndex'] as int,
          targetCount: json['targetCount'] as int,
          sourcePort: port(json['sourcePort']),
          targetPort: port(json['targetPort']),
          obstacles: obstacleSets[json['obstacles'] as int],
          occupiedRoutes: [
            for (final path in json['occupiedRoutes'] as List) decodePath(path),
          ],
          waypoints: decodePath(json['waypoints']),
        );
      }),
    );
    return {
      'routes': encodeMap(
        routes,
        (route) => {
          'points': encodePath(route.points),
          'avoidedObstacles': route.avoidedObstacles,
        },
      ),
    };
  }

  static Map<String, EdgeRoute> decode(Map reply, Iterable<String> requested) {
    final routes = decodeMap(reply['routes'], (value) {
      final json = value as Map;
      return EdgeRoute(
        decodePath(json['points']),
        avoidedObstacles: json['avoidedObstacles'] as bool,
      );
    });
    final ids = requested.toSet();
    if (ids.length != routes.length || !ids.every(routes.containsKey)) {
      throw const FormatException('Incomplete routes');
    }
    return Map.unmodifiable(routes);
  }
}
