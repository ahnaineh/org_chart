import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:dgramz/dgramz.dart';
import '../node_editor/workflow.dart';
import '../widgets/fixture_dialog.dart';
import '../widgets/chart_options_sidebar.dart';
import '../widgets/scene_controls.dart';
import '../models/chart_config.dart';
import 'dart:convert';

class NodeEditorScreen extends StatefulWidget {
  const NodeEditorScreen({super.key});
  @override
  State<NodeEditorScreen> createState() => _NodeEditorScreenState();
}

class _NodeEditorScreenState extends State<NodeEditorScreen> {
  late final DiagramController<WorkflowNode> controller;
  late final DiagramEditor<WorkflowNode> editor;
  late final tools = <DiagramTool>[
    const ReconnectEdgeTool(),
    const EdgeWaypointTool(),
    const ConnectNodesTool(),
    AlignmentMoveTool(),
    const SelectNodeTool(),
  ];
  final viewer = CustomInteractiveViewerController();
  final codec = DiagramCodec<WorkflowNode>(
    idProvider: (n) => n.id,
    encodeItem: (n) => n.toJson(),
    decodeItem: WorkflowNode.fromJson,
  );
  var config = ChartConfig(
    axis: GraphAxis.horizontal,
    nodeSpacing: 40,
    levelSpacing: 100,
    cornerRadius: 16,
    animationDuration: const Duration(milliseconds: 250),
  );
  bool arranging = false;
  Future<void> _arrange() async {
    if (arranging) return;
    setState(() => arranging = true);
    try {
      await controller.arrange();
    } catch (error) {
      if (mounted) report(error);
    } finally {
      if (mounted) setState(() => arranging = false);
    }
  }

  Map<String, double> values = {};
  bool marquee = false,
      motion = false,
      animate = true,
      inputDiagnostics = false;
  final _inputTrace = ValueNotifier<String>('Click or drag inside the graph.');
  final _inputEvents = <String>[];
  void _recordInput(PointerEvent event) {
    if (!inputDiagnostics) return;
    final detail = event is PointerScaleEvent
        ? ' scale=${event.scale.toStringAsFixed(3)}'
        : event is PointerScrollEvent
        ? ' scroll=${event.scrollDelta}'
        : '';
    _inputEvents.add(
      '${event.runtimeType} ${event.kind.name} buttons=${event.buttons}$detail',
    );
    if (_inputEvents.length > 5) _inputEvents.removeAt(0);
    _inputTrace.value = _inputEvents.join('\n');
  }

  Object? _documentVersion;
  int serial = 0;
  String allocate(String base) {
    String id;
    do {
      id = '$base-copy-${serial++}';
    } while (controller.graph.nodeIds.contains(id) ||
        controller.connectionIds.contains(id) ||
        controller.graph.groups.any((g) => g.id == id));
    return id;
  }

  static List<DiagramPort> sockets(WorkflowNode node) => [
    if (node.operation == Operation.add) ...[
      const DiagramPort(
        'a',
        direction: PortDirection.input,
        dataType: 'number',
        capacity: 1,
        offset: Offset(0, 78),
      ),
      const DiagramPort(
        'b',
        direction: PortDirection.input,
        dataType: 'number',
        capacity: 1,
        offset: Offset(0, 122),
      ),
    ],
    if (node.operation == Operation.output)
      const DiagramPort(
        'in',
        direction: PortDirection.input,
        dataType: 'number',
        capacity: 1,
        offset: Offset(0, 100),
      ),
    if (node.operation != Operation.output)
      const DiagramPort(
        'out',
        direction: PortDirection.output,
        dataType: 'number',
        offset: Offset(240, 100),
      ),
  ];
  @override
  void initState() {
    super.initState();
    controller = DiagramController(
      items: const [
        WorkflowNode('one', Operation.number, value: 2),
        WorkflowNode('two', Operation.number, value: 3),
        WorkflowNode('sum', Operation.add),
        WorkflowNode('result', Operation.output),
      ],
      idProvider: (n) => n.id,
      portsProvider: sockets,
      connectionPolicy: const ConnectionPolicy(
        requirePorts: true,
        allowCycles: false,
        allowSelfLoops: false,
      ),
      axis: GraphAxis.horizontal,
      runSpacing: 100,
      spacing: 40,
      edges: const [
        DiagramEdge(
          id: 'first',
          source: 'one',
          target: 'sum',
          sourcePort: 'out',
          targetPort: 'a',
        ),
        DiagramEdge(
          id: 'second',
          source: 'two',
          target: 'sum',
          sourcePort: 'out',
          targetPort: 'b',
        ),
        DiagramEdge(
          id: 'result-edge',
          source: 'sum',
          target: 'result',
          sourcePort: 'out',
          targetPort: 'in',
        ),
      ],
    );
    _documentVersion = controller.document;
    editor = DiagramEditor(controller)..addListener(_refresh);
  }

  void _refresh() {
    if (mounted) {
      setState(() {
        if (!identical(_documentVersion, controller.document)) values = {};
        _documentVersion = controller.document;
      });
    }
  }

  @override
  void dispose() {
    _inputTrace.dispose();
    editor.removeListener(_refresh);
    editor.dispose();
    controller.dispose();
    viewer.dispose();
    super.dispose();
  }

  void report(Object error) => ScaffoldMessenger.of(
    context,
  ).showSnackBar(SnackBar(content: Text(error.toString())));
  void add(Operation operation) {
    final id = allocate(operation.name);
    controller.transaction(() {
      controller.upsertItem(
        WorkflowNode(id, operation),
        recalculatePosition: false,
      );
      controller.moveNode(id, const Offset(80, 80));
      controller.select(id);
    });
  }

  void _fixture() => showFixtureDialog(
    context: context,
    snapshot: {
      'version': 1,
      'scene': 'Node editor',
      'document': jsonDecode(codec.encode(controller.archive())),
      'marquee': marquee,
      'flowAnimation': motion,
      'layoutAnimation': animate,
      'appearance': config.toJson(),
    },
    restore: (json) {
      if (json['version'] != 1 || json['scene'] != 'Node editor') {
        throw const FormatException('Not a node-editor fixture');
      }
      final nextMarquee = json['marquee'] as bool,
          nextMotion = json['flowAnimation'] as bool,
          nextAnimate = json['layoutAnimation'] as bool;
      final appearance = json['appearance'] == null
          ? config
          : ChartConfig.fromJson(json['appearance'] as Map<String, dynamic>);
      final archive = codec.decode(jsonEncode(json['document']));
      controller.restoreArchive(archive);
      setState(() {
        config = appearance;
        config.axis = controller.axis;
        config.flow = controller.flow;
        config.nodeSpacing = controller.spacing;
        config.levelSpacing = controller.runSpacing;
        marquee = nextMarquee;
        motion = nextMotion;
        animate = nextAnimate;
        values = {};
      });
    },
  );

  @override
  Widget build(BuildContext context) => Scaffold(
    endDrawer: Drawer(
      width: 360,
      child: SafeArea(
        child: ChartOptionsSidebar<WorkflowNode>(
          config: config,
          controller: controller,
          itemLabel: (node) => node.id,
          interactiveViewerController: viewer,
          onConfigChanged: (_) => setState(() {}),
          onAddNodePressed: () => add(Operation.number),
          onResetLayoutPressed: _arrange,
        ),
      ),
    ),
    appBar: AppBar(
      title: const Text('Dgramz · Node editor'),
      actions: [
        Builder(
          builder: (context) => IconButton(
            tooltip: 'All customizations',
            icon: const Icon(Icons.tune),
            onPressed: () => Scaffold.of(context).openEndDrawer(),
          ),
        ),
        IconButton(
          tooltip: 'Fit diagram',
          onPressed: controller.centerGraph,
          icon: const Icon(Icons.fit_screen),
        ),
        IconButton(
          tooltip: 'Undo',
          onPressed: controller.commands.undo,
          icon: const Icon(Icons.undo),
        ),
        IconButton(
          tooltip: 'Redo',
          onPressed: controller.commands.redo,
          icon: const Icon(Icons.redo),
        ),
        IconButton(
          tooltip: 'Scene fixture',
          onPressed: _fixture,
          icon: const Icon(Icons.data_object),
        ),
      ],
    ),
    body: Column(
      children: [
        SceneControls(
          child: Column(
            children: [
              Padding(
                padding: const EdgeInsets.all(12),
                child: Wrap(
                  spacing: 12,
                  runSpacing: 8,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    for (final operation in Operation.values)
                      OutlinedButton.icon(
                        onPressed: () => add(operation),
                        icon: const Icon(Icons.add),
                        label: Text(operation.name),
                      ),
                    FilterChip(
                      label: const Text('Input diagnostics'),
                      selected: inputDiagnostics,
                      onSelected: (value) =>
                          setState(() => inputDiagnostics = value),
                    ),
                    FilterChip(
                      label: const Text('Marquee'),
                      selected: marquee,
                      onSelected: (v) => setState(() => marquee = v),
                    ),
                    FilterChip(
                      label: const Text('Flow animation'),
                      selected: motion,
                      onSelected: (v) => setState(() => motion = v),
                    ),
                    FilterChip(
                      label: const Text('Layout animation'),
                      selected: animate,
                      onSelected: (v) => setState(() => animate = v),
                    ),
                    OutlinedButton(
                      onPressed: arranging ? null : _arrange,
                      child: Text(arranging ? 'Arranging…' : 'Arrange'),
                    ),
                    OutlinedButton(
                      onPressed: editor.deleteSelection,
                      child: const Text('Delete selection'),
                    ),
                    FilledButton.icon(
                      onPressed: () {
                        try {
                          final result = WorkflowEvaluator().evaluate(
                            controller.items,
                            controller.graph,
                          );
                          setState(() => values = result);
                        } catch (e) {
                          report(e);
                        }
                      },
                      icon: const Icon(Icons.play_arrow),
                      label: const Text('Evaluate'),
                    ),
                  ],
                ),
              ),
              const Padding(
                padding: EdgeInsets.symmetric(horizontal: 16),
                child: Text(
                  'Drag output sockets to inputs. Edit a number and press Enter. Select edges to reconnect them. Ctrl/Cmd+C/V duplicates selected nodes; Drag nodes with mouse or finger. Drag empty space to pan (Marquee off, or hold Space); pinch to zoom. Marquee: drag a rectangle from empty space around the nodes you want to select.',
                ),
              ),
            ],
          ),
        ),
        if (inputDiagnostics)
          SizedBox(
            height: 90,
            child: ValueListenableBuilder<String>(
              valueListenable: _inputTrace,
              builder: (_, value, _) => Text(
                value,
                style: const TextStyle(fontFamily: 'monospace', fontSize: 11),
              ),
            ),
          ),
        Expanded(
          child: Listener(
            onPointerDown: _recordInput,
            onPointerMove: _recordInput,
            onPointerUp: _recordInput,
            onPointerSignal: _recordInput,
            onPointerPanZoomStart: _recordInput,
            onPointerPanZoomUpdate: _recordInput,
            onPointerPanZoomEnd: _recordInput,
            child: DiagramEditorShortcuts(
              editor: editor,
              clone: (n, id) => n.withId(id),
              newId: allocate,
              child: Diagram<WorkflowNode>(
                controller: controller,
                editor: editor,
                marqueeSelection: marquee,
                viewerController: viewer,
                edgeLabelVisibility: config.edgeLabelVisibility,
                showPorts: true,
                virtualize: true,
                nodeSizeProvider: (_) => const Size(240, 160),
                tools: tools,
                edgeTransitionDuration: animate
                    ? config.animationDuration
                    : Duration.zero,
                duration: animate ? config.animationDuration : Duration.zero,
                curve: config.animationCurve,
                cornerRadius: config.cornerRadius,
                arrowStyle: config.arrowStyle,
                lineEndingType: config.lineEndingType,
                isDraggable: config.isDraggable,
                interactionConfig: config.interactionConfig,
                keyboardConfig: config.keyboardConfig,
                zoomConfig: config.zoomConfig,
                linePaint: Paint()
                  ..color = const Color(0xff80968c)
                  ..strokeWidth = config.dashThickness
                  ..style = PaintingStyle.stroke,
                editableEdgeId: editor.selectedEdges.firstOrNull,
                onConnectionRejected: report,
                edgeMotionProvider: motion ? (_) => const EdgeMotion() : null,
                builder: (details) {
                  final node = details.item;
                  return Container(
                    width: 240,
                    height: 160,
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(
                        color: details.isSelected
                            ? Colors.teal
                            : Colors.blueGrey.shade200,
                        width: 2,
                      ),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          '${node.operation.name.toUpperCase()} · ${node.id}',
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(fontWeight: FontWeight.bold),
                        ),
                        if (node.operation == Operation.number)
                          TextFormField(
                            key: ValueKey('${node.id}-${node.value}'),
                            initialValue: node.value.toString(),
                            decoration: const InputDecoration(
                              labelText: 'Number',
                            ),
                            keyboardType: TextInputType.number,
                            onFieldSubmitted: (text) {
                              final value = double.tryParse(text);
                              if (value == null || !value.isFinite) {
                                report('Enter a finite number');
                                return;
                              }
                              controller.upsertItem(
                                WorkflowNode(
                                  node.id,
                                  node.operation,
                                  value: value,
                                ),
                                recalculatePosition: false,
                              );
                            },
                          )
                        else ...[
                          const SizedBox(height: 20),
                          Text(
                            node.operation == Operation.add
                                ? 'a + b'
                                : 'Input → output',
                          ),
                        ],
                        if (values[node.id] != null)
                          Text('Result: ${values[node.id]}'),
                      ],
                    ),
                  );
                },
              ),
            ),
          ),
        ),
      ],
    ),
  );
}
