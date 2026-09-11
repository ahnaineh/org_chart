import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/common/edge_label_geometry.dart';

void main() {
  test('longest label segment excludes a shared approach before a fork', () {
    final a = [
      Offset.zero,
      const Offset(200, 0),
      const Offset(200, -50),
      const Offset(300, -50),
    ];
    final b = [
      Offset.zero,
      const Offset(200, 0),
      const Offset(200, 50),
      const Offset(300, 50),
    ];
    expect(exclusiveLabelPath(a, [b]), [
      const Offset(200, -50),
      const Offset(300, -50),
    ]);
    expect(exclusiveLabelPath(b, [a]), [
      const Offset(200, 50),
      const Offset(300, 50),
    ]);
  });
  test(
    'partial reversed overlap is subtracted and crossings remain eligible',
    () {
      final path = [Offset.zero, const Offset(100, 0)];
      expect(
        exclusiveLabelPath(path, [
          [const Offset(60, 0), Offset.zero],
        ]),
        [const Offset(60, 0), const Offset(100, 0)],
      );
      expect(
        exclusiveLabelPath(path, [
          [const Offset(50, -20), const Offset(50, 20)],
        ]),
        path,
      );
      expect(exclusiveLabelPath(path, [path]), path);
    },
  );
  test(
    'family and tree branches inherit routing clearance unless overridden',
    () {
      final layout = RelationshipLayout(
        router: const OrthogonalEdgeRouter(clearance: 64),
      );
      expect(layout.branchRouter.clearance, 64);
      final explicit = RelationshipLayout(
        router: const OrthogonalEdgeRouter(clearance: 64),
        branchRouter: const BranchRouter(clearance: 8),
      );
      expect(explicit.branchRouter.clearance, 8);
    },
  );
}
