import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';

void main() {
  const from = Offset(0, 50), to = Offset(100, 50);
  Future<Color Function(double x, double y)> draw(
    WidgetTester tester,
    EdgeStyle style,
  ) async {
    final key = GlobalKey();
    await tester.pumpWidget(
      Center(
        child: RepaintBoundary(
          key: key,
          child: CustomPaint(
            size: const Size(100, 100),
            painter: _Edge(style, const [from, to]),
          ),
        ),
      ),
    );
    final image = tester.binding.runAsync(() async {
      final boundary = tester.renderObject<RenderRepaintBoundary>(
        find.byKey(key),
      );
      final image = await boundary.toImage();
      final bytes = (await image.toByteData())!;
      image.dispose();
      return bytes;
    });
    final bytes = (await image)!;
    return (x, y) {
      final at = (y.floor() * 100 + x.floor()) * 4;
      return Color.fromARGB(
        bytes.getUint8(at + 3),
        bytes.getUint8(at),
        bytes.getUint8(at + 1),
        bytes.getUint8(at + 2),
      );
    };
  }

  const line = EdgeStyle(color: Color(0xff000000), width: 2, endingSize: 20);
  bool isInk(Color color) => color.a > .5;

  testWidgets('hollow symbols do not show the line behind them', (
    tester,
  ) async {
    for (final (ending, middle) in [
      (EdgeEnding.hollowTriangle, 88.0),
      (EdgeEnding.hollowDiamond, 84.0),
      (EdgeEnding.hollowCircle, 90.0),
    ]) {
      final atEnd = await draw(tester, line.merge(EdgeStyle(end: ending)));
      expect(isInk(atEnd(middle, 50)), isFalse, reason: '$ending');
      expect(isInk(atEnd(40, 50)), isTrue, reason: '$ending');
      final atStart = await draw(
        tester,
        line.merge(EdgeStyle(start: ending, end: EdgeEnding.none)),
      );
      expect(isInk(atStart(100 - middle, 50)), isFalse, reason: '$ending');
      expect(isInk(atStart(98, 50)), isTrue, reason: 'no arrow at the target');
    }
  });

  testWidgets('filled symbols are filled', (tester) async {
    for (final (ending, middle) in [
      (EdgeEnding.triangle, 88.0),
      (EdgeEnding.diamond, 84.0),
      (EdgeEnding.circle, 90.0),
    ]) {
      final at = await draw(tester, line.merge(EdgeStyle(end: ending)));
      expect(isInk(at(middle, 46)), isTrue, reason: '$ending');
    }
  });

  testWidgets('applications can draw their own', (tester) async {
    final at = await draw(tester, line.merge(const EdgeStyle(end: _Square())));
    expect(isInk(at(70, 45)), isTrue);
    expect(isInk(at(90, 45)), isTrue);
    expect(isInk(at(50, 45)), isFalse);
  });

  testWidgets('every symbol fits an edge shorter than itself', (tester) async {
    for (final ending in const [
      EdgeEnding.none,
      EdgeEnding.arrow,
      EdgeEnding.triangle,
      EdgeEnding.hollowDiamond,
      EdgeEnding.circle,
      EdgeEnding.zeroOrMany,
      _Square(),
    ]) {
      final recorder = _Edge(
        line.merge(EdgeStyle(start: ending, end: ending)),
        const [Offset.zero, Offset(3, 0)],
      );
      await tester.pumpWidget(CustomPaint(painter: recorder));
      expect(tester.takeException(), isNull, reason: '$ending');
    }
  });

  test('styles merge each end separately', () {
    const base = EdgeStyle(start: EdgeEnding.circle, endingSize: 14);
    final merged = base.merge(const EdgeStyle(end: EdgeEnding.many));
    expect(merged.start, EdgeEnding.circle);
    expect(merged.end, EdgeEnding.many);
    expect(merged.endingSize, 14);
  });
}

class _Edge extends CustomPainter {
  final EdgeStyle style;
  final List<Offset> points;
  const _Edge(this.style, this.points);
  @override
  void paint(Canvas canvas, Size size) =>
      EdgePathRenderer(style: style).draw(canvas, points);
  @override
  bool shouldRepaint(_Edge old) => true;
}

class _Square extends EdgeEnding {
  const _Square();
  @override
  double get length => 2;
  @override
  void paint(Canvas canvas, double size, Paint stroke) => canvas.drawRect(
    Rect.fromLTRB(-2 * size, -size, 0, size),
    Paint()..color = stroke.color,
  );
}
