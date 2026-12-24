import 'dart:convert';
import 'package:flutter_test/flutter_test.dart';
import '../../tool/check_elk_reference.dart' as check;

void main() {
  final fixture = {
    'nodes': [
      {'id': 'a', 'width': 50, 'height': 50},
      {'id': 'b', 'width': 50, 'height': 50},
    ],
    'edges': [
      {
        'id': 'e',
        'source': 'a',
        'target': 'b',
        'sourcePortX': 25,
        'targetPortX': 25,
        'labelWidth': 14,
        'labelHeight': 10,
      },
    ],
  };
  final original = {
    'nodes': [
      {'id': 'a', 'x': 0, 'y': 0, 'width': 50, 'height': 50},
      {'id': 'b', 'x': 0, 'y': 150, 'width': 50, 'height': 50},
    ],
    'edges': [
      {
        'id': 'e',
        'points': [
          {'x': 25, 'y': 50},
          {'x': 25, 'y': 150},
        ],
        'label': {'x': 18, 'y': 95, 'width': 14, 'height': 10},
      },
    ],
  };
  Map scene() => jsonDecode(jsonEncode(original)) as Map;
  test(
    'reference checker accepts valid geometry and ignores label owner edge',
    () {
      final q = check.quality(fixture, scene());
      for (final key in [
        'nodeOverlaps',
        'nodeRouteConflicts',
        'labelNodeConflicts',
        'labelLabelConflicts',
        'edgeLabelConflicts',
        'portErrors',
        'diagonalSegments',
      ]) {
        expect(q[key], 0, reason: key);
      }
    },
  );
  test('reference checker detects unplaced labels', () {
    final s = scene();
    s['edges'][0]['label']['x'] = 0;
    s['edges'][0]['label']['y'] = 0;
    expect(check.quality(fixture, s)['labelNodeConflicts'], 1);
  });
  test('reference checker detects fractional port movement and diagonals', () {
    final s = scene();
    s['edges'][0]['points'][1]['x'] = 25.3333333333;
    final q = check.quality(fixture, s);
    expect(q['portErrors'], 1);
    expect(q['maxPortError'], closeTo(1 / 3, 1e-6));
    expect(q['diagonalSegments'], 1);
  });
  test('reference checker counts other edges crossing labels', () {
    final f = jsonDecode(jsonEncode(fixture));
    f['edges'].add({...f['edges'][0], 'id': 'other'});
    final s = scene();
    s['edges'].add({
      ...s['edges'][0],
      'id': 'other',
      'label': {'x': 18, 'y': 115, 'width': 14, 'height': 10},
    });
    expect(check.quality(f, s)['edgeLabelConflicts'], 2);
  });
}
