import 'dart:convert';
import 'dart:io';
import 'package:dgramz/diagram_layout.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';
import 'package:dgramz/src/diagram/routing/route_quality.dart';

Rect rect(Map r) => Rect.fromLTWH(
  (r['x'] as num).toDouble(),
  (r['y'] as num).toDouble(),
  (r['width'] as num).toDouble(),
  (r['height'] as num).toDouble(),
);
Offset point(Map p) =>
    Offset((p['x'] as num).toDouble(), (p['y'] as num).toDouble());
Map<String, Object> quality(Map fixture, Map scene) {
  final nodes = {
    for (final n in scene['nodes'] as List) n['id'] as String: rect(n),
  };
  final inputNodes = {for (final n in fixture['nodes'] as List) n['id']: n};
  final inputEdges = {for (final e in fixture['edges'] as List) e['id']: e};
  final routes = {
    for (final e in scene['edges'] as List)
      e['id'] as String: [for (final p in e['points'] as List) point(p)],
  };
  final labels = {
    for (final e in scene['edges'] as List) e['id'] as String: rect(e['label']),
  };
  if (nodes.length != inputNodes.length || routes.length != inputEdges.length) {
    throw StateError('Missing geometry');
  }
  var maxPortError = 0.0;
  var nodeOverlaps = 0,
      nodeHits = 0,
      labelNodes = 0,
      labelLabels = 0,
      edgeLabels = 0,
      portErrors = 0,
      diagonal = 0,
      clearance = 0;
  final bodies = nodes.values.toList(), placed = labels.values.toList();
  for (final e in nodes.entries) {
    final n = inputNodes[e.key]!;
    if ((e.value.width - n['width']).abs() > 1e-6 ||
        (e.value.height - n['height']).abs() > 1e-6) {
      throw StateError('Node resized');
    }
  }
  for (var i = 0; i < bodies.length; i++) {
    for (var j = 0; j < i; j++) {
      if (bodies[i].overlaps(bodies[j])) nodeOverlaps++;
    }
  }
  for (var i = 0; i < placed.length; i++) {
    for (final r in bodies) {
      if (placed[i].inflate(4).overlaps(r)) labelNodes++;
    }
    for (var j = 0; j < i; j++) {
      if (placed[i].inflate(4).overlaps(placed[j])) labelLabels++;
    }
  }
  for (final e in routes.entries) {
    final spec = inputEdges[e.key]!, points = e.value;
    final source = nodes[spec['source']]!, target = nodes[spec['target']]!;
    if (points.length < 2 ||
        points.any((p) => !p.dx.isFinite || !p.dy.isFinite)) {
      throw StateError('Invalid route');
    }
    for (final delta in [
      (points.first - Offset(source.left + spec['sourcePortX'], source.bottom))
          .distance,
      (points.last - Offset(target.left + spec['targetPortX'], target.top))
          .distance,
    ]) {
      if (delta > 1e-6) portErrors++;
      if (delta > maxPortError) maxPortError = delta;
    }
    for (var i = 1; i < points.length; i++) {
      if ((points[i].dx - points[i - 1].dx).abs() > 1e-6 &&
          (points[i].dy - points[i - 1].dy).abs() > 1e-6) {
        diagonal++;
      }
    }
    if (!pathAvoidsRectangles(points, bodies.map((r) => r.deflate(.001)))) {
      nodeHits++;
    }
    if (!pathAvoidsRectangles(points, [
      for (final n in nodes.entries)
        if (n.key != spec['source'] && n.key != spec['target'])
          n.value.inflate(16 - .001),
    ])) {
      clearance++;
    }
    final label = labels[e.key]!;
    if ((label.width - spec['labelWidth']).abs() > 1e-6 ||
        (label.height - spec['labelHeight']).abs() > 1e-6) {
      throw StateError('Label resized');
    }
    for (final l in labels.entries) {
      if (l.key != e.key &&
          !pathAvoidsRectangles(points, [l.value.inflate(4)])) {
        edgeLabels++;
      }
    }
  }
  final q = RouteQuality.measure(routes.values);
  Rect bounds = bodies.first;
  for (final r in [...bodies, ...placed]) {
    bounds = bounds.expandToInclude(r);
  }
  for (final route in routes.values) {
    for (final p in route) {
      bounds = bounds.expandToInclude(Rect.fromLTWH(p.dx, p.dy, 0, 0));
    }
  }
  return {
    'nodeOverlaps': nodeOverlaps,
    'nodeRouteConflicts': nodeHits,
    'labelNodeConflicts': labelNodes,
    'labelLabelConflicts': labelLabels,
    'edgeLabelConflicts': edgeLabels,
    'portErrors': portErrors,
    'maxPortError': maxPortError,
    'diagonalSegments': diagonal,
    'nonincidentNodeClearanceViolations': clearance,
    'crossings': q.crossings,
    'overlapLength': q.overlap,
    'bends': q.bends,
    'routeLength': q.length,
    'width': bounds.width,
    'height': bounds.height,
    'area': bounds.width * bounds.height,
  };
}

void main() {
  final fixtures =
      jsonDecode(
            File('/tmp/dgramz-elk-fixtures.json').readAsStringSync(),
          )['fixtures']
          as List;
  final result =
      jsonDecode(File('/tmp/dgramz-elk-results.json').readAsStringSync())
          as Map<String, dynamic>;
  for (final r in result['records']) {
    final f = fixtures.firstWhere(
      (f) => f['count'] == r['count'] && f['crossLinks'] == r['crossLinks'],
    );
    r['elkQuality'] = quality(f, r['scene']);
    r['baselineQuality'] = quality(f, f['baseline']);
    r['baselineAlgorithmMs'] = f['baseline']['algorithmUs'] / 1000;
    r.remove('scene');
  }
  File(
    '/tmp/dgramz-elk-comparison.json',
  ).writeAsStringSync(const JsonEncoder.withIndent('  ').convert(result));
  stdout.writeln(const JsonEncoder.withIndent('  ').convert(result));
}
