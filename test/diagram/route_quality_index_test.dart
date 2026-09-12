import 'dart:math';

import 'package:dgramz/src/diagram/routing/route_quality.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('indexed quality equals exhaustive route-pair scoring', () {
    final random = Random(7041);
    for (var fixture = 0; fixture < 30; fixture++) {
      final routes = List.generate(24, (i) {
        final start = Offset(
          random.nextInt(30) * 10.0 - 150,
          random.nextInt(30) * 10.0 - 150,
        );
        final end =
            start +
            Offset(
              random.nextInt(15) * 10.0 - 70,
              random.nextInt(15) * 10.0 - 70,
            );
        return [start, if (i.isEven) Offset(start.dx, end.dy), end];
      });
      var length = 0.0, overlap = 0.0, proximity = 0.0;
      var bends = 0, crossings = 0, contacts = 0;
      for (var i = 0; i < routes.length; i++) {
        final single = RouteQuality.measure([routes[i]]);
        length += single.length;
        bends += single.bends;
        for (var j = i + 1; j < routes.length; j++) {
          final pair = RouteQuality.measure([routes[i], routes[j]]);
          overlap += pair.overlap;
          proximity += pair.proximity;
          crossings += pair.crossings;
          contacts += pair.contacts;
        }
      }
      final actual = RouteQuality.measure(routes);
      expect(actual.length, closeTo(length, 1e-7));
      expect(actual.bends, bends);
      expect(actual.crossings, crossings);
      expect(actual.contacts, contacts);
      expect(actual.overlap, closeTo(overlap, 1e-7));
      expect(actual.proximity, closeTo(proximity, 1e-7));
    }
  });
}
