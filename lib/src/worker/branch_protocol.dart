import '../geometry/geometry.dart';
import '../model/graph.dart';
import '../layout/layout.dart';
import '../routing/edge_router.dart';
import '../routing/branch_router.dart';
import '../routing/branch_request.dart';
import '../routing/group_boundaries.dart';
import 'routing_protocol.dart';

class BranchProtocol {
  static List<double> point(Offset p) => [p.dx, p.dy];
  static List<double> rect(Rect r) => [r.left, r.top, r.right, r.bottom];
  static Offset readPoint(dynamic p) {
    final result = Offset((p[0] as num).toDouble(), (p[1] as num).toDouble());
    if (!result.isFinite) {
      throw const FormatException('Non-finite branch point');
    }
    return result;
  }

  static Rect readRect(dynamic r) {
    final result = Rect.fromLTRB(
      (r[0] as num).toDouble(),
      (r[1] as num).toDouble(),
      (r[2] as num).toDouble(),
      (r[3] as num).toDouble(),
    );
    if (!result.isFinite || result.width < 0 || result.height < 0) {
      throw const FormatException('Invalid branch rectangle');
    }
    return result;
  }

  static Map<String, Object?> encode(
    EdgeRouter router,
    BranchRouter branches,
    BranchRequest request,
  ) {
    if (branches.runtimeType != BranchRouter ||
        (request.boundary != null &&
            request.boundary.runtimeType != GroupBoundaryRouting)) {
      throw UnsupportedError('Custom branch policies execute synchronously');
    }
    return {
      'operation': 'branch',
      'version': 1,
      'router': RoutingProtocol.router(router),
      'clearance': branches.clearance,
      'fraction': branches.branchFraction,
      'source': request.source,
      'targetIds': request.targetIds,
      'origin': point(request.origin),
      'parent': rect(request.parentBounds),
      'targets': {
        for (final e in request.targets.entries) e.key: rect(e.value),
      },
      'ports': {
        for (final e in request.targetPorts.entries) e.key: point(e.value),
      },
      'obstacles': request.obstacles.map(rect).toList(),
      'occupied': request.occupiedRoutes
          .map((p) => p.map(point).toList())
          .toList(),
      'orientation': request.orientation.name,
      'boundary': request.boundary == null
          ? null
          : [request.boundary!.wallThickness, request.boundary!.portalWidth],
      'groups': [
        for (final g in request.groups)
          {'id': g.id, 'parent': g.parentId, 'members': g.members.toList()},
      ],
      'bounds': {
        for (final e in request.groupBounds.entries) e.key: rect(e.value),
      },
    };
  }

  static Map<String, Object?> execute(Map m) {
    if (m['version'] != 1 || m['operation'] != 'branch') {
      throw const FormatException('Unsupported branch protocol');
    }
    final boundary = m['boundary'];
    final request = BranchRequest(
      source: m['source'] as String,
      targetIds: Map<String, String>.from(m['targetIds'] as Map),
      origin: readPoint(m['origin']),
      parentBounds: readRect(m['parent']),
      targets: {
        for (final e in (m['targets'] as Map).entries)
          e.key as String: readRect(e.value),
      },
      targetPorts: {
        for (final e in (m['ports'] as Map).entries)
          e.key as String: readPoint(e.value),
      },
      obstacles: [for (final r in m['obstacles']) readRect(r)],
      occupiedRoutes: [
        for (final p in m['occupied']) [for (final v in p) readPoint(v)],
      ],
      orientation: GraphOrientation.values.byName(m['orientation'] as String),
      boundary: boundary == null
          ? null
          : GroupBoundaryRouting(
              wallThickness: (boundary[0] as num).toDouble(),
              portalWidth: (boundary[1] as num).toDouble(),
            ),
      groups: [
        for (final g in m['groups'])
          DiagramGroup(
            id: g['id'],
            parentId: g['parent'],
            members: List<String>.from(g['members']),
          ),
      ],
      groupBounds: {
        for (final e in (m['bounds'] as Map).entries)
          e.key as String: readRect(e.value),
      },
    );
    final result = request.route(
      RoutingProtocol.readRouter(m['router'] as Map),
      BranchRouter(
        clearance: (m['clearance'] as num).toDouble(),
        branchFraction: (m['fraction'] as num?)?.toDouble(),
      ),
    );
    return {
      'version': 1,
      'stem': result.stem.map(point).toList(),
      'bus': result.bus.map(point).toList(),
      'branches': {
        for (final e in result.branches.entries)
          e.key: e.value.map(point).toList(),
      },
      'paths': {
        for (final e in result.paths.entries)
          e.key: e.value.map(point).toList(),
      },
      'avoided': result.avoidedObstacles,
    };
  }

  static BranchRoute decode(Map m, Set<String> ids) {
    if (m['version'] != 1) {
      throw const FormatException('Unsupported branch result');
    }
    Map<String, List<Offset>> paths(Map values) {
      if (values.length != ids.length || !ids.every(values.containsKey)) {
        throw const FormatException('Branch result IDs do not match request');
      }
      return {
        for (final e in values.entries)
          e.key as String: [for (final p in e.value) readPoint(p)],
      };
    }

    return BranchRoute(
      stem: [for (final p in m['stem']) readPoint(p)],
      bus: [for (final p in m['bus']) readPoint(p)],
      branches: paths(m['branches'] as Map),
      paths: paths(m['paths'] as Map),
      avoidedObstacles: m['avoided'] as bool,
    );
  }
}
