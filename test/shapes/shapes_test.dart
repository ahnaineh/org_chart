import 'package:flutter/rendering.dart';
import 'dart:ui' as ui;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import '../internals.dart';
import '../scene_testing.dart';

const _shapes = {
  'rectangle': NodeShape.rectangle(radius: 8),
  'terminator': NodeShape.terminator(),
  'decision': NodeShape.decision(),
  'data': NodeShape.data(),
  'document': NodeShape.document(),
  'database': NodeShape.database(),
  'manualInput': NodeShape.manualInput(),
  'preparation': NodeShape.preparation(),
  'predefinedProcess': NodeShape.predefinedProcess(),
  'delay': NodeShape.delay(),
  'offPage': NodeShape.offPage(),
  'ellipse': NodeShape.ellipse(),
  'circle': NodeShape.circle(),
  'triangle': NodeShape.triangle(),
  'trapezoid': NodeShape.trapezoid(),
  'cloud': NodeShape.cloud(),
  'note': NodeShape.note(),
  'package': NodeShape.package(),
};

void main() {
  for (final MapEntry(key: name, value: shape) in _shapes.entries) {
    testWidgets('$name encloses its contents at any size', (tester) async {
      for (final size in const [Size(10, 14), Size(180, 20), Size(60, 140)]) {
        await tester.pumpWidget(
          MaterialApp(
            home: Center(
              child: ShapeNode(
                shape: shape,
                child: SizedBox.fromSize(key: const Key('child'), size: size),
              ),
            ),
          ),
        );
        final box = tester.getRect(find.byType(ShapeNode));
        final child = tester
            .getRect(find.byKey(const Key('child')))
            .deflate(.01);
        expect((child.size - size as Offset).distance, lessThan(.1));
        final outline = shape.getOuterPath(box);
        for (final corner in [
          child.topLeft,
          child.topRight,
          child.bottomLeft,
          child.bottomRight,
        ]) {
          expect(outline.contains(corner), isTrue, reason: '$name at $size');
        }
        final line = outline.computeMetrics().single;
        for (var at = 0.0; at < line.length; at += 2) {
          final point = line.getTangentForOffset(at)!.position;
          expect(box.inflate(.1).contains(point), isTrue);
        }
        expect(child.expandToInclude(box), box);
        // No larger than it has to be.
        expect(box.width, lessThan((size.longestSide + 32) * 2.1));
      }
    });
  }

  test('edges meet the outline where they head', () {
    const rect = Rect.fromLTWH(0, 0, 100, 60);
    const down = Offset(0, 1), left = Offset(-1, 0);
    void expectHit(NodeShape shape, Offset from, Offset way, Offset hit) {
      final point = shape.outlinePoint(rect, from, way)!;
      expect((point - hit).distance, lessThan(.1), reason: '$point, not $hit');
    }

    const diamond = NodeShape.decision();
    expectHit(diamond, const Offset(25, 0), down, const Offset(25, 15));
    expectHit(diamond, const Offset(100, 30), left, const Offset(100, 30));
    expectHit(
      const NodeShape.circle(),
      const Offset(100, 30),
      left,
      const Offset(80, 30),
    );
    expect(
      const NodeShape.circle().outlinePoint(rect, Offset.zero, down),
      isNull,
    );
  });

  testWidgets('applications can add shapes', (tester) async {
    Path half(Rect rect) =>
        Path()
          ..addPolygon([rect.topLeft, rect.topRight, rect.bottomLeft], true);
    final shape = NodeShape(
      outline: half,
      contentPadding: (size) =>
          EdgeInsets.only(right: size.width / 2, bottom: size.height / 2),
    );
    var taps = 0;
    await tester.pumpWidget(
      MaterialApp(
        home: Center(
          child: GestureDetector(
            onTap: () => taps++,
            child: ShapeNode(
              shape: shape,
              padding: EdgeInsets.zero,
              child: const SizedBox(width: 50, height: 40),
            ),
          ),
        ),
      ),
    );
    final box = tester.getRect(find.byType(ShapeNode));
    expect(box.width, closeTo(100, .1));
    expect(box.height, closeTo(80, .1));
    await tester.tapAt(box.topLeft + const Offset(10, 10));
    await tester.tapAt(box.bottomRight - const Offset(10, 10));
    expect(taps, 1);
  });

  testWidgets('a border stays inside, and shows that a node is selected', (
    tester,
  ) async {
    Future<Color> edgeColor({required bool isSelected}) async {
      final key = GlobalKey();
      await tester.pumpWidget(
        MaterialApp(
          home: Center(
            child: RepaintBoundary(
              key: key,
              child: ShapeNode(
                shape: const NodeShape.rectangle(),
                border: const BorderSide(color: Color(0xffff0000), width: 6),
                isSelected: isSelected,
                child: const SizedBox(width: 50, height: 40),
              ),
            ),
          ),
        ),
      );
      return (await tester.runAsync(() async {
        final boundary = tester.renderObject<RenderRepaintBoundary>(
          find.byKey(key),
        );
        final image = await boundary.toImage();
        final bytes = await image.toByteData(
          format: ui.ImageByteFormat.rawRgba,
        );
        final at = (image.width * (image.height ~/ 2) + 3) * 4;
        return Color.fromARGB(
          255,
          bytes!.getUint8(at),
          bytes.getUint8(at + 1),
          bytes.getUint8(at + 2),
        );
      }))!;
    }

    expect(await edgeColor(isSelected: false), const Color(0xffff0000));
    expect(await edgeColor(isSelected: true), isNot(const Color(0xffff0000)));
  });

  for (final bundled in [true, false]) {
    testWidgets('edges reach shapes in a diagram, bundled: $bundled', (
      tester,
    ) async {
      final controller = DiagramController<String>.tree(
        items: ['a', 'b', 'c', 'd'],
        idOf: (id) => id,
        parentIdOf: (id) => id == 'a' ? null : 'a',
      );
      addTearDown(controller.dispose);
      controller.relationships = TreeRelationships(bundleChildren: bundled);
      Widget diagram(NodeShape shape) => MaterialApp(
        home: Diagram(
          controller: controller,
          nodeBuilder: (_, node) => SizedBox(
            width: node.id == 'b' ? 160 : null,
            height: node.id == 'b' ? 90 : null,
            child: ShapeNode(
              shape: shape,
              child: const SizedBox(width: 60, height: 20),
            ),
          ),
        ),
      );
      for (final shape in const [NodeShape.decision(), NodeShape.ellipse()]) {
        await tester.pumpWidget(diagram(shape));
        await tester.pumpAndSettle();
        final ends = [
          for (final path in paintedStrokes(tester).physicalPaths) ...[
            path.points.first,
            path.points.last,
          ],
        ];
        for (final node in controller.nodes) {
          final outline = shape.getOuterPath(node.bounds);
          bool isOnOutline(Offset end) =>
              {
                for (final step in const [
                  Offset(-.4, 0),
                  Offset(.4, 0),
                  Offset(0, -.4),
                  Offset(0, .4),
                ])
                  outline.contains(end + step),
              }.length ==
              2;
          expect(ends.where(isOnOutline), isNotEmpty, reason: node.id);
        }
      }
    });
  }
}
