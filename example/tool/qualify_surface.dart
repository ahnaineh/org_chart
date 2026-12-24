// Local release qualification harness, not part of the gallery navigation.
import 'dart:async';
import 'dart:convert';
import 'dart:js_interop';
import 'package:dgramz/src/widgets/base_graph.dart';
import 'package:flutter/material.dart';
import 'package:flutter/scheduler.dart';
import 'package:dgramz/dgramz.dart';

@JS('document.visibilityState')
external JSString get documentVisibility;

void main() => runApp(const MaterialApp(home: Qualification()));

class Qualification extends StatefulWidget {
  const Qualification({super.key});
  @override
  State<Qualification> createState() => _QualificationState();
}

class _QualificationState extends State<Qualification> {
  DiagramController<String>? controller;
  var surfaceKey = GlobalKey<BaseGraphState<String, Diagram<String>>>();
  var viewer = CustomInteractiveViewerController();
  var count = 100, phase = 'Ready';
  var running = false;
  final results = <String, Object?>{};
  Future<void> frame() async {
    SchedulerBinding.instance.scheduleFrame();
    await SchedulerBinding.instance.endOfFrame;
  }

  Future<void> settle() async {
    for (var i = 0; i < 8; i++) {
      await frame();
      // Wait for pending measurement and routing, not just a fixed frame delay.
      await surfaceKey.currentState?.pendingEdgeGeometry;
    }
  }

  Future<void> measure(String name, Future<void> Function() action) async {
    setState(() => phase = name);
    await frame();
    final clock = Stopwatch()..start();
    var last = 0, maxGap = 0;
    final timer = Timer.periodic(const Duration(milliseconds: 5), (_) {
      final now = clock.elapsedMicroseconds;
      if (now - last > maxGap) maxGap = now - last;
      last = now;
    });
    try {
      await action();
    } finally {
      timer.cancel();
    }
    final tail = clock.elapsedMicroseconds - last;
    if (tail > maxGap) maxGap = tail;
    results[name] = clock.elapsedMicroseconds / 1000;
    results['${name}MaxHostGapMs'] = maxGap / 1000;
  }

  Future<void> run() async {
    setState(() {
      running = true;
      results.clear();
    });
    try {
      results.addAll({
        'nodes': count,
        'backend': 'dgramz',
        'visibilityAtStart': documentVisibility.toDart,
        'viewport': '${MediaQuery.sizeOf(context)}',
        'build': const bool.fromEnvironment('dart.vm.product')
            ? 'release'
            : 'debug',
        'fixture': 'variable-size-ternary-labelled-v1',
      });
      await measure('firstSceneMs', () async {
        final old = controller;
        final oldViewer = viewer;
        surfaceKey = GlobalKey<BaseGraphState<String, Diagram<String>>>();
        viewer = CustomInteractiveViewerController();
        controller = DiagramController<String>(
          items: [for (var i = 0; i < count; i++) 'n$i'],
          idProvider: (s) => s,
          layout: const LayeredLayout(),
          spacing: 35,
          runSpacing: 90,
          edges: [
            for (var i = 1; i < count; i++)
              DiagramEdge(id: 'e$i', source: 'n${(i - 1) ~/ 3}', target: 'n$i'),
          ],
        );
        setState(() {});
        await settle();
        results['coldSurfaceMeasuredLabels'] =
            surfaceKey.currentState!.measuredLabelSizes.length;
        old?.dispose();
        oldViewer.dispose();
      });
      await measure('arrangeMs', () async {
        results['measuredLabelsBeforeArrange'] =
            surfaceKey.currentState!.measuredLabelSizes.length;
        results['arranged'] = await controller!.arrange(
          coordinator: LayoutRoutingCoordinator(maxPasses: 2),
        );
        await settle();
      });
      final geometry = surfaceKey.currentState!.preparedEdgeGeometry(Size.zero);
      results['layoutArea'] =
          controller!.lastLayout!.bounds.width *
          controller!.lastLayout!.bounds.height;
      if (geometry != null) {
        final quality = RouteQuality.measure(
          geometry.edges.map((e) => e.points),
        );
        results['crossings'] = quality.crossings;
        results['contacts'] = quality.contacts;
      }
      results['remainingConflicts'] = geometry?.remainingConflicts;
      results['routeNodeConflicts'] = geometry?.routeConflicts;
      results['labelPlacementConflicts'] = geometry?.placementConflicts;
      results['mountedNodes'] = mountedWidgets<_QualificationNode>();
      results['mountedLabels'] = mountedWidgets<_QualificationLabel>();
      await measure('localEditMs', () async {
        final node = controller!.nodeById('n${count - 1}')!;
        controller!.moveNode(node.data, node.position + const Offset(-20, 15));
        await settle();
      });
      setState(() => phase = 'Panning');
      await frame();
      results.addAll(await measurePan('panFrame'));
      results['visibilityAtEnd'] = documentVisibility.toDart;
      results['scope'] =
          'Release Flutter scene, actual widget measurement and camera redraws; end-of-frame latency includes vsync. Mounted counts measure virtualization, not heap usage.';
      setState(() => phase = 'Complete');
    } catch (error, stack) {
      results['error'] = '$error';
      results['stack'] = '$stack';
      setState(() => phase = 'Failed');
    } finally {
      setState(() => running = false);
    }
  }

  int mountedWidgets<T extends Widget>() {
    var total = 0;
    void visit(Element element) {
      if (element.widget is T) total++;
      element.visitChildElements(visit);
    }

    surfaceKey.currentContext?.visitChildElements(visit);
    return total;
  }

  Future<Map<String, Object?>> measurePan(String prefix) async {
    final frameTimes = <double>[];
    for (var i = 0; i < 60; i++) {
      final clock = Stopwatch()..start();
      await viewer.pan(Offset(i < 30 ? 8 : -8, 0), animate: false);
      await frame();
      frameTimes.add(clock.elapsedMicroseconds / 1000);
    }
    frameTimes.sort();
    return {
      '${prefix}MedianMs': frameTimes[30],
      '${prefix}P95Ms': frameTimes[56],
      '${prefix}MaxMs': frameTimes.last,
    };
  }

  Future<void> repeatPan() async {
    setState(() {
      running = true;
      phase = 'Settling before repeat pan';
    });
    try {
      await settle();
      results.addAll(await measurePan('repeatPanFrame'));
      setState(() => phase = 'Complete');
    } finally {
      setState(() => running = false);
    }
  }

  @override
  void dispose() {
    controller?.dispose();
    viewer.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: Text('Surface qualification · $phase')),
    body: Column(
      children: [
        Wrap(
          spacing: 12,
          children: [
            DropdownButton<int>(
              value: count,
              items: [
                for (final n in [100, 250, 500])
                  DropdownMenuItem(value: n, child: Text('$n nodes')),
              ],
              onChanged: running ? null : (n) => setState(() => count = n!),
            ),
            ElevatedButton(
              onPressed: running ? null : run,
              child: const Text('Run qualification'),
            ),
            TextButton(
              onPressed: running || controller == null ? null : repeatPan,
              child: const Text('Repeat pan'),
            ),
          ],
        ),
        SizedBox(
          height: 180,
          child: SingleChildScrollView(
            child: Text(const JsonEncoder.withIndent('  ').convert(results)),
          ),
        ),
        if (controller != null)
          Expanded(
            child: Diagram<String>(
              key: surfaceKey,
              controller: controller!,
              viewerController: viewer,
              virtualize: true,
              nodeSizeProvider: (id) {
                final i = int.parse(id.substring(1));
                return Size(80 + i % 4 * 20, 50 + i % 3 * 15);
              },
              duration: Duration.zero,
              edgeTransitionDuration: Duration.zero,
              edgeLabelBuilder: (edge) =>
                  _QualificationLabel(key: ValueKey(edge.id), id: edge.id),
              builder: (node) =>
                  _QualificationNode(key: ValueKey(node.item), id: node.item),
            ),
          ),
      ],
    ),
  );
}

class _QualificationLabel extends StatelessWidget {
  final String id;
  const _QualificationLabel({super.key, required this.id});
  @override
  Widget build(BuildContext context) => Text('Relation $id');
}

class _QualificationNode extends StatelessWidget {
  final String id;
  const _QualificationNode({super.key, required this.id});
  @override
  Widget build(BuildContext context) {
    final i = int.parse(id.substring(1));
    return SizedBox(
      width: 80 + i % 4 * 20,
      height: 50 + i % 3 * 15,
      child: Card(child: Center(child: Text(id))),
    );
  }
}
