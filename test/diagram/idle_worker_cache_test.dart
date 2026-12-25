import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  testWidgets(
    'idle workers reuse exclusively and expire without killing leases',
    (tester) async {
      final destroyed = <Object>[];
      final cache = IdleWorkerCache<Object>(
        destroy: destroyed.add,
        timeout: const Duration(seconds: 1),
      );
      final first = Object(), second = Object(), third = Object();
      expect(cache.take(), isNull);
      cache.release(first);
      expect(cache.take(), same(first));
      expect(cache.take(), isNull);
      await tester.pump(const Duration(seconds: 2));
      expect(destroyed, isEmpty);
      cache.release(first);
      cache.release(second);
      cache.release(third);
      expect(destroyed, [first]);
      expect(cache.take(), same(third));
      await tester.pump(const Duration(seconds: 2));
      expect(destroyed, [first, second]);
      cache.release(third);
      await tester.pump(const Duration(seconds: 2));
      expect(destroyed, [first, second, third]);
    },
  );
}
