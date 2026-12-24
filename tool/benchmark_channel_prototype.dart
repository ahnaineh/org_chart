// Routing-only trial. Use qualify_channel_trial.dart for measured labels.
import 'dart:convert';
import 'dart:io';
import 'experiments/channel_edge_router.dart';
import 'package:dgramz/diagram_layout.dart';
import 'experiments/channel_fixture.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';
import 'package:dgramz/src/diagram/routing/route_quality.dart';

void main(List<String> args) {
  final spacing = args.isEmpty ? 90.0 : double.parse(args.first);
  final output = <Object>[];
  for (final count in [100, 250]) {
    for (final crossLinks in [false, true]) {
      final fixture = channelFixture(
        count,
        crossLinks,
        spacing,
        alignParents: args.contains('align'),
      );
      final requests = fixture.requests, obstacles = fixture.obstacles;
      const router = OrthogonalEdgeRouter();
      final clock = Stopwatch()..start();
      final reference = router.routeAll(requests);
      final baseline = clock.elapsedMicroseconds;
      clock.reset();
      var fastCount = 0, totalCount = 0;
      var requiredGap = 0.0;
      final fast = ChannelEdgeRouter(
        onPlan: (a, b, c) {
          fastCount = a;
          totalCount = b;
          requiredGap = c;
        },
      ).routeAll(requests);
      final elapsed = clock.elapsedMicroseconds;
      Map<String, Object> quality(Map<String, EdgeRoute> routes) {
        final q = RouteQuality.measure(routes.values.map((r) => r.points));
        return {
          'nodeConflicts': routes.values
              .where((r) => !pathAvoidsRectangles(r.points, obstacles))
              .length,
          'crossings': q.crossings,
          'overlap': q.overlap,
          'bends': q.bends,
          'length': q.length,
        };
      }

      output.add({
        'nodes': count,
        'crossLinks': crossLinks,
        'baselineUs': baseline,
        'prototypeUs': elapsed,
        'fastEdges': fastCount,
        'fallbackEdges': totalCount - fastCount,
        'requiredGap': requiredGap,
        'spacing': spacing,

        'baselineQuality': quality(reference),
        'prototypeQuality': quality(fast),
      });
    }
  }
  stdout.writeln(
    jsonEncode({
      'scope':
          'Single-run headless lane-routing experiment with equivalent distributed ports. No labels; JIT effects included.',
      'results': output,
    }),
  );
}
