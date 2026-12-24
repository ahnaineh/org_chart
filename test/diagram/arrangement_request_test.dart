import 'dart:ui';
import 'package:dgramz/dgramz.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  final layout = LayoutRequest(
    graph: DiagramGraph(
      nodes: ['a', 'b'],
      edges: const [DiagramEdge(id: 'edge', source: 'a', target: 'b')],
    ),
    sizes: const {'a': Size(30, 20), 'b': Size(30, 20)},
  );
  ArrangementRequest request({
    List<DiagramRelationship>? relationships,
    Map<String, Size> sizes = const {'title': Size(20, 10)},
    Map<String, String> owners = const {'title': 'edge'},
    Map<String, List<DiagramPort>> ports = const {},
  }) => ArrangementRequest(
    layout: layout,
    relationships:
        relationships ??
        const [DiagramRelationship(id: 'edge', source: 'a', target: 'b')],
    ports: ports,
    labelSizes: sizes,
    labelEdges: owners,
  );

  test('arrangement snapshots mutable routing inputs', () {
    final points = [const Offset(10, 20)];
    final ports = <DiagramPort>[const DiagramPort('out')];
    final sizes = {'title': const Size(20, 10)};
    final result = request(
      relationships: [
        DiagramRelationship(
          id: 'edge',
          source: 'a',
          target: 'b',
          waypoints: points,
        ),
      ],
      ports: {'a': ports},
      sizes: sizes,
    );
    points.clear();
    ports.clear();
    sizes.clear();
    expect(result.relationships.single.waypoints, [const Offset(10, 20)]);
    expect(result.ports['a'], hasLength(1));
    expect(result.labelSizes['title'], const Size(20, 10));
    expect(
      () => result.relationships.single.waypoints.clear(),
      throwsUnsupportedError,
    );
  });

  test('arrangement rejects mismatched ownership and invalid dimensions', () {
    expect(() => request(owners: {'title': 'missing'}), throwsArgumentError);
    expect(() => request(owners: {}), throwsArgumentError);
    expect(
      () => request(sizes: {'title': const Size(double.nan, 10)}),
      throwsArgumentError,
    );
    expect(
      () => request(
        relationships: const [
          DiagramRelationship(id: 'edge', source: 'a', target: 'missing'),
        ],
      ),
      throwsArgumentError,
    );
    expect(
      () => request(
        ports: {
          'a': const [DiagramPort('x'), DiagramPort('x')],
        },
      ),
      throwsArgumentError,
    );
  });
}
