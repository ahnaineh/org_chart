import 'dart:collection';
import 'package:flutter/painting.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

class _Obstacles extends ListBase<Rect> {
  final List<Rect> values;
  int scans = 0;
  _Obstacles(this.values);
  @override
  int get length => values.length;
  @override
  set length(int value) => throw UnsupportedError('read only');
  @override
  Rect operator [](int index) => values[index];
  @override
  void operator []=(int index, Rect value) =>
      throw UnsupportedError('read only');
  @override
  Iterator<Rect> get iterator {
    scans++;
    return values.iterator;
  }

  @override
  Set<Rect> toSet() {
    scans++;
    return values.toSet();
  }
}

void main() {
  test(
    'shared obstacle snapshots are compared once and invalidate affected routes',
    () {
      final router = IncrementalRouter(const OrthogonalEdgeRouter());
      final obstacles = _Obstacles([
        for (var i = 0; i < 100; i++) Rect.fromLTWH(1000, i * 100, 20, 20),
      ]);
      Map<String, EdgeRouteRequest> requests(List<Rect> bounds) => {
        for (var i = 0; i < 20; i++)
          '$i': EdgeRouteRequest(
            source: Rect.fromLTWH(0, i * 100, 20, 20),
            target: Rect.fromLTWH(150, i * 100, 20, 20),
            orientation: GraphOrientation.leftToRight,
            obstacles: bounds,
          ),
      };
      final first = router.routeAll(requests(obstacles));
      obstacles.scans = 0;
      final unchanged = router.routeAll(requests(obstacles));
      expect(router.reused, 20);
      expect(obstacles.scans, lessThanOrEqualTo(2));
      expect(unchanged['1'], same(first['1']));
      final changed = _Obstacles([
        ...obstacles.values,
        const Rect.fromLTWH(70, 0, 20, 20),
      ]);
      final moved = router.routeAll(requests(changed));
      expect(router.recomputed, 1);
      expect(router.reused, 19);
      expect(moved['1'], same(first['1']));
      expect(moved['0']!.points, isNot(first['0']!.points));
    },
  );
}
