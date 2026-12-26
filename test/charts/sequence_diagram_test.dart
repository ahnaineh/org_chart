import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  const request = SequenceMessage('Browser', 'API', label: 'GET /orders');
  testWidgets('steps are spoken and tappable inside nested branches', (
    tester,
  ) async {
    SequenceStep? tapped;
    await tester.pumpWidget(
      MaterialApp(
        home: Center(
          child: SequenceDiagram(
            participants: const ['Browser', 'API'],
            repeatParticipants: true,
            onStepTap: (step) => tapped = step,
            steps: const [
              SequenceFragment('loop', [
                SequenceBranch('retry', [
                  SequenceFragment('opt', [
                    SequenceBranch('online', [request]),
                  ]),
                ]),
              ]),
              SequenceNote(['API', 'Browser'], 'sent'),
            ],
          ),
        ),
      ),
    );
    expect(
      tester.getSemantics(find.text('GET /orders')).label,
      'Browser to API: GET /orders',
    );
    await tester.tap(find.text('GET /orders'));
    expect(tapped, same(request));
    final first = tester.getCenter(find.text('API').first);
    final last = tester.getCenter(find.text('API').last);
    expect(first.dx, last.dx);
    expect(last.dy, greaterThan(tester.getBottomLeft(find.text('sent')).dy));
    expect(
      tester.getCenter(find.text('sent')).dx,
      tester.getCenter(find.text('GET /orders')).dx,
    );
  });

  testWidgets('long labels and self calls stay between adjacent lifelines', (
    tester,
  ) async {
    for (final direction in TextDirection.values) {
      await tester.pumpWidget(
        MaterialApp(
          home: Directionality(
            textDirection: direction,
            child: const UnconstrainedBox(
              child: SequenceDiagram(
                participants: ['Browser', 'API', 'DB'],
                steps: [
                  request,
                  SequenceMessage('API', 'API', label: 'Validate token'),
                ],
              ),
            ),
          ),
        ),
      );
      double x(String id) => tester.getCenter(find.text(id)).dx;
      final rtl = direction == TextDirection.rtl;
      expect(x('Browser') > x('API'), rtl);
      for (final (label, a, b) in [
        ('GET /orders', 'Browser', 'API'),
        ('Validate token', 'API', 'DB'),
      ]) {
        final box = tester.getRect(find.text(label));
        expect(box.left, greaterThan(x(rtl ? b : a)));
        expect(box.right, lessThan(x(rtl ? a : b)));
      }
    }
  });

  testWidgets('a call stays active until the reply in each alternative', (
    tester,
  ) async {
    const reply = SequenceMessage('API', 'Browser', label: 'OK', reply: true);
    final theme = ThemeData();
    for (final enabled in [true, false]) {
      await tester.pumpWidget(
        MaterialApp(
          theme: theme,
          home: Center(
            child: SequenceDiagram(
              participants: const ['Browser', 'API'],
              showActivations: enabled,
              steps: const [
                request,
                SequenceFragment('alt', [
                  SequenceBranch('cached', [reply]),
                  SequenceBranch('fresh', [reply]),
                ]),
              ],
            ),
          ),
        ),
      );
      final bar = theme.colorScheme.secondaryContainer;
      expect(
        find.byType(SequenceDiagram),
        enabled
            ? (paints
                ..rect(color: bar)
                ..rect(color: theme.colorScheme.secondary)
                ..rect(color: bar))
            : isNot(paints..rect(color: bar)),
      );
    }
  });

  testWidgets('invalid participants are identified', (tester) async {
    for (final ids in [
      ['Browser'],
      ['API', 'API'],
    ]) {
      await tester.pumpWidget(
        MaterialApp(
          home: SequenceDiagram(participants: ids, steps: const [request]),
        ),
      );
      expect(
        tester.takeException(),
        isA<ArgumentError>().having(
          (e) => e.message,
          'message',
          contains('API'),
        ),
      );
    }
  });

  testWidgets('only calls that get a reply have a bar', (tester) async {
    const reply = SequenceMessage('API', 'Browser', label: 'OK', reply: true);
    for (final (steps, labels, bars) in [
      (const [request, request], 2, 0),
      (const [request, reply, request], 3, 1),
      (
        const [
          request,
          SequenceFragment('alt', [
            SequenceBranch('ready', [reply]),
            SequenceBranch('busy', [reply]),
          ]),
        ],
        5,
        2,
      ),
    ]) {
      await tester.pumpWidget(
        MaterialApp(
          home: Center(
            child: SequenceDiagram(
              participants: const ['Browser', 'API'],
              steps: steps,
            ),
          ),
        ),
      );
      // Each bar is a filled and an outlined rectangle.
      expect(
        find.byType(SequenceDiagram),
        paintsExactlyCountTimes(#drawRect, labels + bars * 2),
      );
    }
  });
}
