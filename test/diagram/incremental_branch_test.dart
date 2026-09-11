import 'dart:ui';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  test('branch cache preserves whole units and invalidates new blockers', () {
    final cache = IncrementalBranchRouter(const BranchRouter());
    const router = OrthogonalEdgeRouter();
    const parent = Rect.fromLTWH(100, 0, 80, 40);
    const targets = {
      'a': Rect.fromLTWH(0, 200, 80, 40),
      'b': Rect.fromLTWH(200, 200, 80, 40),
    };
    BranchRoute route(List<Rect> extra) {
      cache.beginScene();
      final result = cache.route(
        origin: parent.bottomCenter,
        parentBounds: parent,
        targets: targets,
        obstacles: [parent, ...targets.values, ...extra],
        orientation: GraphOrientation.topToBottom,
        router: router,
      );
      cache.endScene();
      return result;
    }

    final first = route([]);
    expect(first.avoidedObstacles, isTrue);
    final checkpoint = cache.snapshot();
    expect(identical(route([]), first), isTrue);
    expect(cache.reused, 1);
    final mid = (first.stem.first + first.stem.last) / 2;
    route([Rect.fromCenter(center: mid, width: 8, height: 8)]);
    expect(cache.recomputed, 1);
    cache.restore(checkpoint);
    expect(identical(route([]), first), isTrue);
    expect(() => first.stem.add(Offset.zero), throwsUnsupportedError);
    expect(() => first.branches.values.first.clear(), throwsUnsupportedError);
  });
}
