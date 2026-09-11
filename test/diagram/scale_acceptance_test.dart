import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';

void main() {
  test(
    '500-node layered fixture preserves identities and finite nonoverlapping geometry',
    () {
      final ids = [for (var i = 0; i < 500; i++) '$i'];
      final request = LayoutRequest(
        graph: DiagramGraph(
          nodes: ids,
          edges: [
            for (var i = 0; i < 499; i++)
              DiagramEdge(id: 'chain:$i', source: '$i', target: '${i + 1}'),
            for (var i = 0; i < 460; i += 4)
              DiagramEdge(id: 'long:$i', source: '$i', target: '${i + 40}'),
          ],
        ),
        sizes: {
          for (var i = 0; i < 500; i++)
            '$i': Size(60 + i % 7 * 8, 40 + i % 5 * 6),
        },
      );
      final watch = Stopwatch()..start();
      final result = const LayeredLayout(maxDummyNodes: 5000).layout(request);
      watch.stop();
      // A benchmark observation, deliberately not a machine-dependent timeout.
      debugPrint(
        'Layered 500 nodes / 614 edges: ${watch.elapsedMilliseconds} ms',
      );
      expect(result.positions.keys.toSet(), ids.toSet());
      final rects = [
        for (final id in ids) result.positions[id]! & request.sizes[id]!,
      ];
      for (var i = 0; i < rects.length; i++) {
        expect(rects[i].isFinite, isTrue);
        for (var j = i + 1; j < rects.length; j++) {
          expect(rects[i].overlaps(rects[j]), isFalse);
        }
      }
    },
  );
  test(
    'clearance and bend extremes preserve safety in physically open narrow scenes',
    () {
      for (final clearance in [0.0, 20.0, 64.0, 150.0]) {
        for (final penalty in [0.0, 32.0, 100.0]) {
          for (final gap in [8.0, 25.0, 70.0]) {
            final source = const Rect.fromLTWH(0, 0, 90, 60);
            final target = Rect.fromLTWH(90 + gap, 100, 90, 60);
            final obstacle = Rect.fromLTWH(90 + gap, 0, 90, 60);
            final boxes = [source, target, obstacle];
            final route =
                OrthogonalEdgeRouter(
                  clearance: clearance,
                  bendPenalty: penalty,
                ).route(
                  EdgeRouteRequest(
                    source: source,
                    target: target,
                    orientation: GraphOrientation.leftToRight,
                    obstacles: boxes,
                  ),
                );
            expect(
              route.avoidedObstacles,
              isTrue,
              reason: '$clearance / $penalty / $gap',
            );
            expect(pathAvoidsRectangles(route.points, boxes), isTrue);
          }
        }
      }
    },
  );
}
