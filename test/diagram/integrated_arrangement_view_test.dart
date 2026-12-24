import 'dart:async';

import 'package:dgramz/dgramz.dart';
import 'package:dgramz/src/diagram/view/flutter_diagram_view.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

class _View extends Fake implements DiagramView, IntegratedArrangementView {
  @override
  final Object owner = Object();
  @override
  IntegratedArrangement? arrangeWithBackend;
  @override
  FutureOr<RoutingFeedback> Function(LayoutResult)? layoutFeedback;
  int cancellations = 0;
  @override
  void cancelGeometry() => cancellations++;
}

CoordinatedLayoutResult result(LayoutRequest request, {double x = 400}) =>
    CoordinatedLayoutResult(
      LayoutResult(
        positions: {for (final id in request.graph.nodeIds) id: Offset(x, 100)},
        sizes: request.sizes,
      ),
      const RoutingFeedback(conflicts: 0, cost: 1),
      1,
    );

void main() {
  late DiagramController<String> controller;
  late _View view;
  setUp(() {
    controller = DiagramController(items: ['node'], idProvider: (s) => s);
    view = _View();
    controller.attachView(view);
  });
  tearDown(() => controller.dispose());

  test(
    'integrated view provides accepted arrangement without feedback loop',
    () async {
      var calls = 0;
      view.layoutFeedback = (_) => throw StateError('Should not route again');
      view.arrangeWithBackend = (request, cancelled) async {
        calls++;
        expect(cancelled(), isFalse);
        return result(request);
      };
      expect(await controller.arrange(), isTrue);
      expect(calls, 1);
      expect(controller.nodeById('node')!.position, const Offset(400, 100));
      expect(controller.lastArrangement!.feedback.cost, 1);
      expect(view.cancellations, 1);
    },
  );

  test(
    'explicit scheduler selects coordinator instead of integrated backend',
    () async {
      view.arrangeWithBackend = (_, _) => throw StateError('Override ignored');
      var calls = 0;
      final scheduler = LayoutScheduler(
        executor: (_, request) async {
          calls++;
          return result(request, x: 75).layout;
        },
      );
      addTearDown(scheduler.dispose);
      expect(await controller.arrange(scheduler: scheduler), isTrue);
      expect(calls, 1);
      expect(controller.nodeById('node')!.position, const Offset(75, 100));
    },
  );

  test(
    'explicit feedback selects coordinator instead of integrated backend',
    () async {
      view.arrangeWithBackend = (_, _) => throw StateError('Override ignored');
      var feedbackCalls = 0;
      expect(
        await controller.arrange(
          evaluate: (_) {
            feedbackCalls++;
            return const RoutingFeedback(conflicts: 0, cost: 0);
          },
        ),
        isTrue,
      );
      expect(feedbackCalls, 1);
    },
  );

  test('cancelled and null backend results do not trigger fallback', () async {
    view.layoutFeedback = (_) => throw StateError('Unexpected fallback');
    view.arrangeWithBackend = (_, _) async => throw const GeometryCancelled();
    expect(await controller.arrange(), isFalse);
    view.arrangeWithBackend = (_, _) async => null;
    expect(await controller.arrange(), isFalse);
    expect(controller.lastArrangement, isNull);
  });

  for (final mutation in ['move', 'settings', 'detach', 'replace']) {
    test('rejects integrated result after $mutation', () async {
      final pending = Completer<CoordinatedLayoutResult?>();
      late LayoutRequest request;
      late bool Function() cancelled;
      view.arrangeWithBackend = (r, c) {
        request = r;
        cancelled = c;
        return pending.future;
      };
      final work = controller.arrange();
      switch (mutation) {
        case 'move':
          controller.moveNode('node', const Offset(20, 30));
        case 'settings':
          controller.spacing += 10;
        case 'detach':
          controller.detachView(view.owner);
        case 'replace':
          controller.replaceAll(['other']);
      }
      expect(cancelled(), isTrue);
      pending.complete(result(request));
      expect(await work, isFalse);
      expect(controller.lastArrangement, isNull);
    });
  }

  test('superseded backend cannot overwrite newer arrangement', () async {
    final first = Completer<CoordinatedLayoutResult?>();
    late LayoutRequest oldRequest;
    view.arrangeWithBackend = (request, _) {
      oldRequest = request;
      return first.future;
    };
    final old = controller.arrange();
    view.arrangeWithBackend = (request, _) async => result(request, x: 250);
    expect(await controller.arrange(), isTrue);
    first.complete(result(oldRequest));
    expect(await old, isFalse);
    expect(controller.nodeById('node')!.position.dx, 250);
  });

  test('Flutter view resolves the current optional capability on demand', () {
    IntegratedArrangement? callback;
    final viewer = CustomInteractiveViewerController();
    addTearDown(viewer.dispose);
    final surface = FlutterDiagramView(
      owner: Object(),
      boundary: GlobalKey(),
      viewer: viewer,
      fit: () {},
      mapRect: (r) => r,
      arrangeWithBackendProvider: () => callback,
    );
    expect(surface.arrangeWithBackend, isNull);
    callback = (r, _) async => result(r);
    expect(surface.arrangeWithBackend, same(callback));
    callback = null;
    expect(surface.arrangeWithBackend, isNull);
  });
}
