import 'family_geometry_fixture.dart';
import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/routing/relationship_branches.dart';
import 'genogram_test.dart' show Person, family;

void main() {
  for (final orientation in GraphOrientation.values) {
    test('one union stem and sibling bus in ${orientation.name}', () {
      final controller = family([
        (id: 'a', father: null, mother: null, spouses: ['b'], gender: 0),
        (id: 'b', father: null, mother: null, spouses: ['a'], gender: 1),
        for (final id in ['c', 'd', 'e'])
          (id: id, father: 'a', mother: 'b', spouses: <String>[], gender: 0),
      ]);
      controller.axis = orientation.isVertical
          ? GraphAxis.vertical
          : GraphAxis.horizontal;
      controller.flow = orientation.isReversed
          ? GraphFlow.endToStart
          : GraphFlow.startToEnd;
      for (final node in controller.nodes) {
        node.size = const Size(100, 60);
      }
      controller.performLayout();
      for (final node in controller.nodes) {
        node.renderPosition = node.position;
      }
      final geometry = FamilyGeometryFixture<Person>(controller: controller);
      final edges = geometry.buildEdges(const Size(2000, 2000));
      final children = edges
          .where((e) => e.type == EdgeType.genogramParentChild)
          .toList();
      expect(children.length, 3);
      expect(children.map((e) => e.sharedPaths.first.id).toSet().length, 1);
      expect(children.map((e) => e.sharedPaths.last.id).toSet().length, 1);
      final stem = children.first.sharedPaths.first.points;
      for (final edge in children) {
        expect(edge.sharedPaths.first.points, stem);
        expect(edge.points.first, edge.sourceJunction!.position);
        expect(edge.branchPoints!.first, isNot(edge.sourceJunction!.position));
        expect(edge.data['avoidedObstacles'], true);
        final mirror = mirrorRelationship(edge, 2000);
        expect(mirror.sharedPaths.first.points.first.dx, 2000 - stem.first.dx);
        expect(
          mirror.branchPoints!.first.dx,
          2000 - edge.branchPoints!.first.dx,
        );
      }
      controller.setCollapsed('a', true);
      controller.setCollapsed('b', true);
      expect(
        geometry
            .buildEdges(const Size(2000, 2000))
            .where((e) => e.type == EdgeType.genogramParentChild),
        isEmpty,
      );
      controller.dispose();
    });
  }

  test('bus selects a clear lane around an intervening obstacle', () {
    final route = const BranchRouter().route(
      origin: const Offset(100, 50),
      parentBounds: const Rect.fromLTWH(50, 0, 100, 50),
      targets: {
        'a': const Rect.fromLTWH(0, 200, 50, 40),
        'b': const Rect.fromLTWH(200, 200, 50, 40),
      },
      obstacles: [const Rect.fromLTWH(140, 110, 40, 30)],
      orientation: GraphOrientation.topToBottom,
      router: const OrthogonalEdgeRouter(),
    );
    expect(route.avoidedObstacles, true);
    expect(route.bus.first.dy, isNot(inInclusiveRange(110, 140)));
    expect(route.branches.keys.toSet(), {'a', 'b'});
  });

  test(
    'blocked parent stem reports collision rather than claiming a safe route',
    () {
      final route = const BranchRouter().route(
        origin: const Offset(100, 50),
        parentBounds: const Rect.fromLTWH(50, 0, 100, 50),
        targets: {'a': const Rect.fromLTWH(75, 200, 50, 40)},
        obstacles: [const Rect.fromLTWH(0, 55, 200, 140)],
        orientation: GraphOrientation.topToBottom,
        router: const OrthogonalEdgeRouter(),
      );
      expect(route.avoidedObstacles, false);
    },
  );
}
