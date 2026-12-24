import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/src/diagram/worker/idle_worker_cache.dart';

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
      cache.release('a', first);
      expect(cache.take('b'), isNull);
      expect(cache.take('a'), same(first));
      expect(cache.take('a'), isNull);
      await tester.pump(const Duration(seconds: 2));
      expect(destroyed, isEmpty);
      cache.release('a', first);
      cache.release('b', second);
      cache.release('c', third);
      expect(destroyed, [first]);
      expect(cache.take('a'), isNull);
      expect(cache.take('c'), same(third));
      await tester.pump(const Duration(seconds: 2));
      expect(destroyed, [first, second]);
      cache.release('c', third);
      cache.clear();
      await tester.pump(const Duration(seconds: 2));
      expect(destroyed, [first, second, third]);
    },
  );
}
