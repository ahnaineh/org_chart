import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:dgramz_example/main.dart';

void main() {
  testWidgets(
    'gallery opens the chosen family scene and returns on narrow screens',
    (tester) async {
      await tester.binding.setSurfaceSize(const Size(430, 900));
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await tester.pumpWidget(const App());
      await tester.pumpAndSettle();
      expect(find.text('Diagram Gallery'), findsOneWidget);
      await tester.ensureVisible(find.text('Family'));
      await tester.tap(find.text('Family'));
      await tester.pumpAndSettle();
      expect(find.text('Alex'), findsOneWidget);
      expect(find.byType(ChoiceChip), findsNothing);
      expect(find.text('Node editor'), findsNothing);
      expect(find.text('Family playground'), findsOneWidget);
      expect(find.text('Make it real'), findsNothing);
      expect(tester.takeException(), isNull);
      await tester.pageBack();
      await tester.pumpAndSettle();
      expect(find.text('Diagram Gallery'), findsOneWidget);
      expect(tester.takeException(), isNull);
    },
  );
}
