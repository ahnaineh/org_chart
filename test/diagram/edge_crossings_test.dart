import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  const bridges = EdgeCrossings(style: EdgeCrossingStyle.bridge);
  CrossingStroke line(
    String owner,
    List<Offset> points, {
    bool hasEnding = true,
  }) => CrossingStroke(points, {owner}, hasEnding: hasEnding);
  CrossingStroke vertical(String owner, double x) =>
      line(owner, [Offset(x, 0), Offset(x, 100)]);
  final horizontal = line('h', const [Offset(0, 50), Offset(100, 50)]);
  double length(Path path) =>
      path.computeMetrics().fold(0, (sum, metric) => sum + metric.length);
  final flat = EdgePathRenderer();

  test('a bridge does not interrupt its edge', () {
    final paths = EdgeCrossingResolver().resolve(
      {'h': horizontal, 'v': vertical('v', 50)},
      flat,
      bridges,
    );
    final metric = paths['h']!.computeMetrics().single;
    expect(metric.length, closeTo(90 + 5 * math.pi, .5));
    expect(metric.getTangentForOffset(0)!.position, const Offset(0, 50));
    expect(
      (metric.getTangentForOffset(metric.length)!.position -
              const Offset(100, 50))
          .distance,
      lessThan(.01),
    );
  });

  test('edges that lie close together are crossed with one hop', () {
    final resolver = EdgeCrossingResolver();
    final paths = resolver.resolve(
      {
        'h': horizontal,
        for (var i = 0; i < 3; i++) 'v$i': vertical('v$i', 50.0 + i * 3),
      },
      flat,
      bridges,
    );
    expect(resolver.crossings, 3);
    // Up, along six units, and down again.
    expect(length(paths['h']!), closeTo(84 + 6 + 5 * math.pi, .5));
    expect(paths['h']!.computeMetrics(), hasLength(1));
  });

  test('the steeper edge jumps when nodes leave the other no room', () {
    final paths = EdgeCrossingResolver().resolve(
      {'h': horizontal, 'v': vertical('v', 50)},
      EdgePathRenderer(
        obstacles: const [
          Rect.fromLTWH(43, 40, 5, 8),
          Rect.fromLTWH(43, 52, 5, 8),
        ],
      ),
      bridges,
    );
    expect(length(paths['h']!), closeTo(100, .01));
    expect(length(paths['v']!), greaterThan(105));
    expect(paths['v']!.getBounds().right, closeTo(55, .1));
  });

  test('only edges with an ending keep its place free', () {
    Map<String, Path> cross({required bool hasEnding}) =>
        EdgeCrossingResolver().resolve(
          {
            'h': line('h', horizontal.points, hasEnding: hasEnding),
            'v': vertical('v', 92),
          },
          flat,
          bridges,
        );
    expect(length(cross(hasEnding: true)['h']!), closeTo(100, .01));
    expect(length(cross(hasEnding: false)['h']!), greaterThan(105));
  });

  test('short bent edges do not cross what they go around', () {
    final resolver = EdgeCrossingResolver()
      ..resolve(
        {
          'bent': line('bent', const [Offset.zero, Offset(4, 0), Offset(4, 4)]),
          'near': line('near', const [Offset(0, 3), Offset(3, .5)]),
        },
        flat,
        bridges,
      );
    expect(resolver.crossings, 0);
  });
}
