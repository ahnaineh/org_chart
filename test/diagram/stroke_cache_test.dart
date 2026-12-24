import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/common/edge_crossings.dart';
import 'package:dgramz/src/common/edge_path_renderer.dart';
import 'package:dgramz/src/diagram/routing/route_geometry.dart';

class CountingPathRenderer extends EdgePathRenderer {
  int builds = 0;
  CountingPathRenderer(List<Rect> obstacles, {super.arrowHeadLength = 10})
    : super(
        linePaint: Paint(),
        cornerRadius: 10,
        arrowStyle: const SolidGraphArrow(),
        obstacles: obstacles,
      );
  @override
  Path buildPath(List<Offset> points) {
    builds++;
    return super.buildPath(points);
  }
}

void main() {
  test('viewport membership reuses unchanged rounded paths and metrics', () {
    final obstacles = <Rect>[];
    final renderer = CountingPathRenderer(obstacles);
    final resolver = EdgeCrossingResolver();
    final first = [Offset.zero, const Offset(50, 0), const Offset(50, 100)];
    final strokes = {
      'a': CrossingStroke(first, {'a'}),
    };
    resolver.resolve(strokes, renderer, const EdgeCrossings());
    expect(renderer.builds, 1);
    strokes['b'] = const CrossingStroke(
      [Offset(0, 40), Offset(100, 40)],
      {'b'},
    );
    resolver.resolve(strokes, renderer, const EdgeCrossings());
    expect(renderer.builds, 2);
    resolver.resolve(
      strokes,
      renderer,
      const EdgeCrossings(style: EdgeCrossingStyle.gap),
    );
    expect(
      renderer.builds,
      2,
      reason: 'Decoration changes reuse base rounding',
    );
    expect(resolver.crossings, 1);
    first[1] = const Offset(60, 0);
    resolver.resolve(strokes, renderer, const EdgeCrossings());
    expect(renderer.builds, 3);
    obstacles.add(const Rect.fromLTWH(40, 0, 20, 20));
    resolver.resolve(strokes, renderer, const EdgeCrossings());
    expect(
      renderer.builds,
      4,
      reason: 'New obstacles invalidate rounded safety only where they touch',
    );
    obstacles.add(const Rect.fromLTWH(45, 35, 20, 20));
    resolver.resolve(strokes, renderer, const EdgeCrossings());
    expect(renderer.builds, 6, reason: 'Both paths pass this obstacle');
    obstacles.clear();
    resolver.resolve(strokes, renderer, const EdgeCrossings());
    expect(renderer.builds, 8, reason: 'Removed obstacles restore rounding');
  });

  test('arrow size invalidates crossing clearance without rerounding', () {
    final resolver = EdgeCrossingResolver();
    const strokes = {
      'a': CrossingStroke([Offset.zero, Offset(100, 0)], {'a'}),
      'b': CrossingStroke([Offset(20, -50), Offset(20, 50)], {'b'}),
    };
    const settings = EdgeCrossings(style: EdgeCrossingStyle.gap);
    final initial = CountingPathRenderer([]);
    resolver.resolve(strokes, initial, settings);
    expect(resolver.crossings, 1);
    final larger = CountingPathRenderer([], arrowHeadLength: 20);
    resolver.resolve(strokes, larger, settings);
    expect(
      resolver.crossings,
      0,
      reason: 'Crossing decorations must stay outside endpoint clearance',
    );
    expect(
      larger.builds,
      0,
      reason: 'Arrow size changes decorations, not base path rounding',
    );
  });

  test('corner broad phase preserves contained and degenerate collisions', () {
    expect(
      cornerAvoidsRectangles(
        const Offset(0, 10),
        Offset.zero,
        const Offset(10, 0),
        [const Rect.fromLTWH(1, 1, 1, 1)],
      ),
      isFalse,
    );
    expect(
      cornerAvoidsRectangles(
        Offset.zero,
        const Offset(0, 5),
        const Offset(0, 10),
        [const Rect.fromLTWH(-1, 4, 2, 2)],
      ),
      isFalse,
    );
    expect(
      cornerAvoidsRectangles(
        const Offset(0, 10),
        Offset.zero,
        const Offset(10, 0),
        [const Rect.fromLTWH(100, 100, 20, 20)],
      ),
      isTrue,
    );
  });
}
