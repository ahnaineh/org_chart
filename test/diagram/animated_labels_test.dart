import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

class _BentRoute extends EdgeRouter {
  final double y;
  const _BentRoute(this.y);
  @override
  EdgeRoute route(EdgeRouteRequest r) => EdgeRoute([
    r.source.centerRight,
    Offset(r.source.right + 60, r.source.center.dy),
    Offset(r.source.right + 60, y),
    Offset(r.target.left - 60, y),
    Offset(r.target.left - 60, r.target.center.dy),
    r.target.centerLeft,
  ]);
}

void main() {
  test(
    'label keeps its route anchor and avoidance offset during interpolation',
    () {
      const placement = PlacedLabel(
        Offset(75, 110),
        0,
        Rect.fromLTWH(65, 105, 20, 10),
      );
      const target = [Offset(0, 100), Offset(100, 100)];
      final moved = placement.following(target, const [
        Offset(0, 20),
        Offset(100, 20),
      ]);
      expect(moved.position, const Offset(75, 30));
      expect(placement.following(target, target), same(placement));
      expect(placement.following(const [], const []), same(placement));
    },
  );

  testWidgets(
    'labels move during route-only animation and settle with the edge',
    (tester) async {
      final controller = DiagramController<String>(
        items: ['a', 'b'],
        idOf: (n) => n,
        orientation: GraphOrientation.leftToRight,
        levelSpacing: 600,
        edges: const [DiagramEdge(id: 'ab', source: 'a', target: 'b')],
      );
      addTearDown(controller.dispose);
      var y = 100.0;
      late StateSetter rebuild;
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: StatefulBuilder(
              builder: (context, setState) {
                rebuild = setState;
                return Diagram<String>(
                  controller: controller,
                  nodeBuilder: (context, _) =>
                      const SizedBox(width: 40, height: 400),
                  animation: DiagramAnimation(
                    duration: Duration.zero,
                    routeDuration: const Duration(seconds: 1),
                  ),
                  edgeLabelBuilder: (context, _) => const SizedBox(
                    width: 40,
                    height: 20,
                    child: Text('route label'),
                  ),
                  labels: LabelOptions(
                    routing: const LabelRouting(maxPasses: 0),
                  ),
                  routing: RoutingOptions(router: _BentRoute(y)),
                );
              },
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      Offset labelPosition() {
        final positioned = tester.widget<Positioned>(
          find.byKey(const ValueKey('edge-label:ab')),
        );
        return Offset(positioned.left!, positioned.top!);
      }

      final before = labelPosition();
      rebuild(() => y = 300);
      await tester.pump();
      final start = labelPosition();
      await tester.pump(const Duration(milliseconds: 400));
      final middle = labelPosition();
      await tester.pumpAndSettle();
      final end = labelPosition();
      expect((end - before).distance, greaterThan(50));
      expect((start - end).distance, greaterThan(20));
      expect((middle - start).distance, greaterThan(5));
      expect((middle - end).distance, greaterThan(5));
      expect(tester.takeException(), isNull);
    },
  );
}
