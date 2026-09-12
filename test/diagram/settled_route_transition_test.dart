import 'dart:collection';
import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/src/common/edge_route_transition.dart';

class CountingObstacles extends ListBase<Rect> {
  final List<Rect> values;
  var reads = 0;
  CountingObstacles(this.values);
  @override
  int get length => values.length;
  @override
  set length(int value) => values.length = value;
  @override
  Rect operator [](int index) {
    reads++;
    return values[index];
  }

  @override
  void operator []=(int index, Rect value) => values[index] = value;
}

void main() {
  const duration = Duration(seconds: 1);
  const start = [Offset(0, 0), Offset(50, 0), Offset(100, 0)];
  const target = [Offset(0, 0), Offset(50, 100), Offset(100, 0)];

  test('settled routes skip obstacle scans; changed routes still check', () {
    final transitions = EdgeRouteTransitions();
    final obstacles = CountingObstacles([
      const Rect.fromLTWH(200, 200, 10, 10),
    ]);
    transitions.path('edge', start, 0, duration, obstacles);
    expect(transitions.path('edge', start, 2, duration, obstacles), start);
    expect(obstacles.reads, 0);
    transitions.path('edge', target, 3, duration, obstacles);
    transitions.path('edge', target, 3.5, duration, obstacles);
    expect(obstacles.reads, greaterThan(0));
    obstacles.reads = 0;
    expect(transitions.path('edge', target, 4, duration, obstacles), target);
    expect(obstacles.reads, 0);
    expect(transitions.isAnimating, isFalse);
    // New obstacles are the router's responsibility once interpolation ends.
    obstacles[0] = const Rect.fromLTWH(40, 80, 20, 30);
    expect(transitions.path('edge', target, 5, duration, obstacles), target);
    expect(obstacles.reads, 0);
  });

  test('an obstructed intermediate path still snaps to the target', () {
    final transitions = EdgeRouteTransitions();
    final obstacles = CountingObstacles([const Rect.fromLTWH(45, 40, 10, 20)]);
    transitions.path('edge', start, 0, duration, obstacles);
    transitions.path('edge', target, 1, duration, obstacles);
    expect(transitions.path('edge', target, 1.5, duration, obstacles), target);
    expect(obstacles.reads, greaterThan(0));
    expect(transitions.isAnimating, isFalse);
  });
}
