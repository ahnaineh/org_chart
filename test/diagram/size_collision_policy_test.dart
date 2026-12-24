import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz/dgramz.dart';

void main() {
  test('size collision resolution leaves unrelated overlaps untouched', () {
    Node<String> node(String id, double x) => Node(
      id: id,
      data: id,
      position: Offset(x, 0),
      size: const Size(100, 100),
    );
    final a = node('a', 0),
        b = node('b', 90),
        c = node('c', 1000),
        d = node('d', 1090);
    final untouched = [c.position, d.position];
    CollisionAvoidance.resolveGlobal(
      nodes: [a, b, c, d],
      affectedIds: {'a'},
      pinnedIds: {'a'},
    );
    expect(a.position, Offset.zero);
    expect((a.position & a.size).overlaps(b.position & b.size), false);
    expect([c.position, d.position], untouched);
  });
}
