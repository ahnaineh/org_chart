import 'package:flutter/painting.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

class _Requests extends StraightEdgeRouter {
  Map<String, EdgeRouteRequest> captured = {};
  @override
  Map<String, EdgeRoute> routeAll(Map<String, EdgeRouteRequest> requests) {
    captured = requests;
    return super.routeAll(requests);
  }
}

void main() {
  for (final orientation in GraphOrientation.values) {
    test('port ordering and obstacle sharing: $orientation', () {
      final nodes = {
        'a': Node(id: 'a', data: 'a', size: const Size(80, 50)),
        for (final id in ['b', 'c', 'd'])
          id: Node(
            id: id,
            data: id,
            size: const Size(80, 50),
            renderPosition: id == 'b'
                ? const Offset(200, 200)
                : const Offset(100, 100),
          ),
      };
      const edges = [
        DiagramRelationship(id: 'z', source: 'a', target: 'b'),
        DiagramRelationship(id: 'y', source: 'a', target: 'c'),
        DiagramRelationship(id: 'x', source: 'a', target: 'd'),
        DiagramRelationship(
          id: 'back',
          source: 'b',
          target: 'a',
          feedback: true,
        ),
      ];
      final router = _Requests();
      final layout = RelationshipLayout(router: router);
      void build({Map<String, Rect> labels = const {}}) => layout.build(
        RelationshipScene(
          relationships: edges,
          nodes: nodes,
          orientation: orientation,
          labelObstacles: labels,
        ),
      );
      build();
      expect(router.captured['x']!.sourceIndex, 0);
      expect(router.captured['y']!.sourceIndex, 1);
      expect(router.captured['z']!.sourceIndex, 2);
      expect(router.captured['z']!.sourceCount, 3);
      expect(router.captured['back']!.sourceCount, 1);
      expect(
        identical(
          router.captured['x']!.obstacles,
          router.captured['z']!.obstacles,
        ),
        isTrue,
      );
      final label = const Rect.fromLTWH(600, 600, 20, 20);
      build(labels: {'x': label});
      expect(router.captured['x']!.obstacles, isNot(contains(label)));
      expect(router.captured['z']!.obstacles, contains(label));
    });
  }
}
