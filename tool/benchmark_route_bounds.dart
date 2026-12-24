// Native geometry benchmark; excludes Flutter widgets and label optimization.
import 'dart:convert';
import 'dart:io';
import 'package:dgramz/diagram_layout.dart';
import 'package:dgramz/src/diagram/routing/route_quality.dart';
import 'experiments/channel_fixture.dart';

void main(List<String> args) {
  final results = <Object>[];
  for (final count in [100, 250]) {
    for (final cross in [false, true]) {
      final f = channelFixture(count, cross, 90);
      const router = OrthogonalEdgeRouter();
      router.routeAll(f.requests);
      final samples = <int>[];
      late Map<String, EdgeRoute> routes;
      for (var i = 0; i < 3; i++) {
        final clock = Stopwatch()..start();
        routes = router.routeAll(f.requests);
        samples.add(clock.elapsedMicroseconds);
      }
      final quality = RouteQuality.measure(routes.values.map((r) => r.points));
      results.add({
        'quality': {
          'cost': quality.cost(),
          'crossings': quality.crossings,
          'contacts': quality.contacts,
          'overlap': quality.overlap,
          'bends': quality.bends,
          'length': quality.length,
        },
        'nodes': count,
        'crossLinks': cross,
        'routingUs': samples,
        'positions': {
          for (final e in f.placed.positions.entries)
            e.key: [e.value.dx, e.value.dy],
        },
        'routes': {
          for (final e in routes.entries)
            e.key: {
              'avoided': e.value.avoidedObstacles,
              'points': [
                for (final p in e.value.points) [p.dx, p.dy],
              ],
            },
        },
      });
      stdout.writeln('$count cross=$cross: $samples');
    }
  }
  File(args.single).writeAsStringSync(jsonEncode(results));
}
