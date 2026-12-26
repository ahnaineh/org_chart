import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/charts/treemap.dart' show squarify;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('squarification packs the two largest weights along the short side', () {
    const weights = [0.0, 6.0, 4.0, 3.0, 6.0, 2.0, 2.0, 1.0];
    const bounds = Rect.fromLTWH(10, 20, 6, 4);
    final rects = squarify(weights, bounds);
    expect(rects.first.isEmpty, isTrue);
    expect(rects[1], const Rect.fromLTWH(10, 20, 3, 2));
    expect(rects[4], const Rect.fromLTWH(10, 22, 3, 2));
    for (final (i, rect) in rects.indexed) {
      if (i == 0) continue;
      expect(rect.width * rect.height, closeTo(weights[i], 1e-10));
      expect(rect.intersect(bounds), rect);
      expect(rects.take(i).any(rect.overlaps), isFalse);
    }
  });

  testWidgets(
    'parents sum their leaves and a tap carries the share of the chart',
    (tester) async {
      TreemapTile<String>? tapped;
      for (final direction in TextDirection.values) {
        await tester.pumpWidget(
          MaterialApp(
            home: Directionality(
              textDirection: direction,
              child: Treemap<String>(
                roots: const ['group', 'c'],
                childrenOf: (data) => data == 'group' ? ['a', 'b'] : [],
                valueOf: (data) => const {'a': 2, 'b': 1, 'c': 1}[data]!,
                tileBuilder: (_, tile) => Text(tile.data),
                onTap: (tile) => tapped = tile,
                gap: 0,
              ),
            ),
          ),
        );
        Rect rect(String label) => tester.getRect(find.text(label));
        expect(rect('group').height, 24);
        expect(rect('group').width, 600);
        expect(rect('a').top, rect('group').bottom);
        expect(
          rect('a').center.dx > rect('c').center.dx,
          direction == TextDirection.rtl,
        );
        final semantics = tester.getSemantics(find.text('a'));
        expect(semantics.label, 'a');
        expect(semantics.value, '50%');
        await tester.tap(find.text('a'));
        expect(tapped!.data, 'a');
        expect(tapped!.depth, 1);
        expect(tapped!.share, .5);
        expect(tapped!.size, rect('a').size);
      }
    },
  );

  testWidgets('resizing rebuilds the leaf but keeps a fixed-height header', (
    tester,
  ) async {
    final built = <String>[];
    final map = Treemap<String>(
      roots: const ['root'],
      childrenOf: (data) => data == 'root' ? ['leaf'] : [],
      valueOf: (_) => 1,
      tileBuilder: (_, tile) {
        built.add(tile.data);
        return Text(tile.data);
      },
    );
    for (final height in [200.0, 250.0]) {
      await tester.pumpWidget(
        MaterialApp(
          home: Center(
            child: SizedBox(width: 300, height: height, child: map),
          ),
        ),
      );
    }
    expect(built.where((id) => id == 'root'), hasLength(1));
    expect(built.where((id) => id == 'leaf'), hasLength(2));
  });

  testWidgets('small slices are painted without building, zero gets no area', (
    tester,
  ) async {
    final built = <int>[];
    final theme = ThemeData();
    await tester.pumpWidget(
      MaterialApp(
        theme: theme,
        home: Treemap<int>(
          roots: const [99, 1, 0],
          gap: 0,
          childrenOf: (_) => [],
          valueOf: (n) => n,
          tileBuilder: (_, tile) {
            built.add(tile.data);
            return const SizedBox.expand();
          },
        ),
      ),
    );
    expect(built, [99]);
    expect(
      find.byType(Treemap<int>),
      paints..rect(
        rect: const Rect.fromLTWH(792, 0, 8, 600),
        color: theme.colorScheme.primary,
      ),
    );
  });

  testWidgets('invalid leaves are rejected even below the depth limit', (
    tester,
  ) async {
    for (final weight in [-1.0, double.nan, double.infinity]) {
      await tester.pumpWidget(
        MaterialApp(
          home: Treemap<String>(
            roots: const ['root'],
            maxDepth: 0,
            childrenOf: (name) => name == 'root' ? ['bad'] : [],
            valueOf: (_) => weight,
            tileBuilder: (_, _) => const SizedBox(),
          ),
        ),
      );
      expect(
        tester.takeException(),
        isA<ArgumentError>().having(
          (e) => e.message,
          'message',
          contains('bad'),
        ),
      );
    }
  });

  testWidgets('tiles keep their state when the chart changes', (tester) async {
    Widget chart(List<String> roots) => MaterialApp(
      home: Treemap<String>(
        roots: roots,
        childrenOf: (name) => name.length == 1 ? ['other'] : const [],
        valueOf: (_) => 1,
        tileBuilder: (_, tile) => tile.depth == 0
            ? Text(tile.data)
            : const Material(child: TextField()),
      ),
    );
    await tester.pumpWidget(chart(['a', 'b']));
    final states = tester.stateList(find.byType(TextField)).toSet();
    expect(states, hasLength(2));
    await tester.pumpWidget(chart(['b', 'a']));
    expect(tester.stateList(find.byType(TextField)).toSet(), states);
  });
}
