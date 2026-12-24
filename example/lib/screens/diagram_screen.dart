import 'dart:convert';
import '../widgets/fixture_dialog.dart';
import '../models/chart_config.dart';
import '../widgets/chart_options_sidebar.dart';
import '../widgets/scene_controls.dart';
import 'package:flutter/material.dart';
import 'package:dgramz/dgramz.dart';

class _DemoNode {
  final String id, title, subtitle;
  final String? parent, mother;
  final List<String> spouses;
  final int gender;
  const _DemoNode(
    this.id,
    this.title,
    this.subtitle, {
    this.parent,
    this.mother,
    this.spouses = const [],
    this.gender = 0,
  });
}

/// One application and one surface, with interchangeable data and domain layouts.
class DiagramScreen extends StatefulWidget {
  const DiagramScreen({super.key, this.initialPreset = 'Process'});
  final String initialPreset;
  @override
  State<DiagramScreen> createState() => _DiagramScreenState();
}

class _DiagramScreenState extends State<DiagramScreen> {
  late final BaseGraphController<_DemoNode> controller;
  final viewer = CustomInteractiveViewerController();
  var config = ChartConfig(
    axis: GraphAxis.horizontal,
    nodeSpacing: 60,
    levelSpacing: 100,
    cornerRadius: 15,
  );
  int addedNode = 0;
  bool connectMode = false;
  bool arranging = false;
  String? arrangementStatus;
  Object get _arrangementSettings => (
    clearance,
    bendPenalty,
    distributePorts,
    labels,
    anchor,
    orthogonal,
    routeAroundLabels,
    avoidLabelOverlaps,
  );
  Future<void> _arrange() async {
    if (arranging) return;
    final target = controller;
    final watch = Stopwatch()..start();
    final settings = _arrangementSettings;
    setState(() => arranging = true);
    try {
      final accepted = await target.arrange(
        coordinator: LayoutRoutingCoordinator(
          maxPasses: 4,
          router: OrthogonalEdgeRouter(
            clearance: clearance,
            bendPenalty: bendPenalty,
            distributePorts: distributePorts,
          ),
        ),
      );
      arrangementStatus = accepted
          ? 'Dgramz: ${watch.elapsedMilliseconds} ms · '
                '${target.lastArrangement!.feedback.conflicts} conflicts'
          : 'Arrangement discarded after scene changed';
      if (accepted) {
        WidgetsBinding.instance.addPostFrameCallback((_) {
          if (mounted && settings == _arrangementSettings) target.centerGraph();
        });
      }
    } catch (error) {
      arrangementStatus = 'Arrangement failed: $error';
      if (mounted) {
        ScaffoldMessenger.of(
          context,
        ).showSnackBar(SnackBar(content: Text(error.toString())));
      }
    } finally {
      if (mounted) setState(() => arranging = false);
    }
  }

  String? editableEdge;
  late final String preset;
  String algorithm = 'Preset layout';
  bool orthogonal = true, labels = true, distributePorts = true;
  bool avoidLabelOverlaps = true, routeAroundLabels = true;
  double clearance = 20, bendPenalty = 32;
  EdgeCrossingStyle crossingStyle = EdgeCrossingStyle.none;
  EdgeLabelAnchor anchor = EdgeLabelAnchor.longestSegment;

  final codec = DiagramCodec<_DemoNode>(
    idProvider: (n) => n.id,
    encodeItem: (n) => {
      'id': n.id,
      'title': n.title,
      'subtitle': n.subtitle,
      'parent': n.parent,
      'mother': n.mother,
      'spouses': n.spouses,
      'gender': n.gender,
    },
    decodeItem: (value) {
      final n = value as Map<String, dynamic>;
      return _DemoNode(
        n['id'] as String,
        n['title'] as String,
        n['subtitle'] as String,
        parent: n['parent'] as String?,
        mother: n['mother'] as String?,
        spouses: (n['spouses'] as List).cast<String>(),
        gender: n['gender'] as int,
      );
    },
  );

  DiagramLayout? _layoutFor(String name, ChartConfig appearance) =>
      switch (name) {
        'Preset layout' => null,
        'Layered' => const LayeredLayout(),
        'Tree' => TreeLayout(leafColumns: appearance.leafColumnCount),
        'Circular' => const CircularLayout(),
        'Force-directed' => const ForceDirectedLayout(),
        'Radial tree' => const RadialTreeLayout(),
        _ => throw FormatException('Unknown layout $name'),
      };

  void _fixture() => showFixtureDialog(
    context: context,
    snapshot: {
      'version': 1,
      'scene': preset,
      'document': jsonDecode(codec.encode(controller.archive())),
      'appearance': config.toJson(),
      'layout': algorithm,
      'levelAlignment': controller.levelAlignment.name,
      'orthogonal': orthogonal,
      'labels': labels,
      'avoidLabelOverlaps': avoidLabelOverlaps,
      'routeAroundLabels': routeAroundLabels,
      'separatePorts': distributePorts,
      'clearance': clearance,
      'bendPenalty': bendPenalty,
      'crossings': crossingStyle.name,
      'labelAnchor': anchor.name,
      'sharedStem': bundleChildren,
    },
    restore: (json) {
      if (json['version'] != 1 || json['scene'] != preset) {
        throw FormatException(
          'Open the ${json['scene']} scene to restore this fixture',
        );
      }
      final next = ChartConfig.fromJson(
        json['appearance'] as Map<String, dynamic>,
      );
      final nextAlgorithm = json['layout'] as String;
      final layout = _layoutFor(nextAlgorithm, next);
      final alignment = LevelAlignment.values.byName(
        json['levelAlignment'] as String,
      );
      final crossings = EdgeCrossingStyle.values.byName(
        json['crossings'] as String,
      );
      final labelAnchor = EdgeLabelAnchor.values.byName(
        json['labelAnchor'] as String,
      );
      final nextClearance = (json['clearance'] as num).toDouble();
      final nextBend = (json['bendPenalty'] as num).toDouble();
      if (!nextClearance.isFinite ||
          nextClearance < 0 ||
          nextClearance > 64 ||
          !nextBend.isFinite ||
          nextBend < 0 ||
          nextBend > 100) {
        throw const FormatException('Invalid routing settings');
      }
      final nextOrthogonal = json['orthogonal'] as bool,
          nextLabels = json['labels'] as bool,
          nextPorts = json['separatePorts'] as bool,
          nextStem = json['sharedStem'] as bool,
          nextAvoid = json['avoidLabelOverlaps'] as bool? ?? true,
          nextRouting = json['routeAroundLabels'] as bool? ?? true;
      final archive = codec.decode(jsonEncode(json['document']));
      // Validate placement compatibility before touching any document or UI state.
      layout?.layout(
        LayoutRequest(
          graph: archive.document.graph,
          sizes: {
            for (final id in archive.document.graph.nodeIds)
              id: archive.sizes[id] ?? const Size(180, 120),
          },
          spacing: next.nodeSpacing,
          runSpacing: next.levelSpacing,
        ),
      );
      controller.transaction(() {
        controller.restoreArchive(archive);
        final needsLayout = controller.isLayoutRequested;
        controller.layoutOverride = layout;
        controller.axis = next.axis;
        controller.flow = next.flow;
        controller.levelAlignment = alignment;
        controller.spacing = next.nodeSpacing;
        controller.runSpacing = next.levelSpacing;
        if (!needsLayout) controller.consumeLayoutRequest();
      });
      setState(() {
        config = next;
        arrangementStatus = null;
        algorithm = nextAlgorithm;
        orthogonal = nextOrthogonal;
        labels = nextLabels;
        avoidLabelOverlaps = nextAvoid;
        routeAroundLabels = nextRouting;
        distributePorts = nextPorts;
        clearance = nextClearance;
        bendPenalty = nextBend;
        crossingStyle = crossings;
        anchor = labelAnchor;
        bundleChildren = nextStem;
        editableEdge = null;
        connectMode = false;
      });
    },
  );

  static const process = [
    _DemoNode('idea', 'An idea worth building', 'Start with a possibility'),
    _DemoNode('research', 'Understand', 'Listen. Explore. Find the need.'),
    _DemoNode('design', 'Design', 'Give the idea a shape'),
    _DemoNode('build', 'Make it real', 'Small details. Thoughtful execution.'),
    _DemoNode('review', 'Review together', 'Two perspectives, one decision'),
    _DemoNode('ship', 'Out in the world', 'Ready for what comes next'),
  ];
  static const connections = [
    DiagramEdge(id: 'ir', source: 'idea', target: 'research', data: 'Explore'),
    DiagramEdge(id: 'id', source: 'idea', target: 'design'),
    DiagramEdge(id: 'rb', source: 'research', target: 'build'),
    DiagramEdge(id: 'db', source: 'design', target: 'build'),
    DiagramEdge(id: 'br', source: 'build', target: 'review'),
    DiagramEdge(
      id: 'feedback',
      source: 'review',
      target: 'design',
      data: 'Refine',
    ),
    DiagramEdge(id: 'rs', source: 'review', target: 'ship'),
    DiagramEdge(
      id: 'learn',
      source: 'ship',
      target: 'ship',
      data: 'Keep learning',
    ),
  ];

  @override
  void initState() {
    super.initState();
    final scenes = <String, BaseGraphController<_DemoNode> Function()>{
      'Process': () => DiagramController<_DemoNode>(
        items: process,
        idProvider: (n) => n.id,
        edges: connections,
        spacing: 60,
        runSpacing: 100,
        axis: GraphAxis.horizontal,
      ),
      'Crossings': () => DiagramController<_DemoNode>(
        items: const [
          _DemoNode('west', 'Horizontal input', 'An independent connection'),
          _DemoNode('east', 'Horizontal output', 'No junction at the crossing'),
          _DemoNode('north', 'Vertical input', 'Try gaps and bridges below'),
          _DemoNode(
            'south',
            'Vertical output',
            'Motion and picking share the path',
          ),
        ],
        idProvider: (n) => n.id,
        edges: const [
          DiagramEdge(
            id: 'horizontal',
            source: 'west',
            target: 'east',
            sourcePort: 'right',
            targetPort: 'left',
          ),
          DiagramEdge(
            id: 'vertical',
            source: 'north',
            target: 'south',
            sourcePort: 'bottom',
            targetPort: 'top',
          ),
        ],
        layout: ConstrainedLayout(
          base: const LayeredLayout(),
          constraints: LayoutConstraints(
            pinned: {
              'west': const Offset(0, 210),
              'east': const Offset(600, 210),
              'north': const Offset(300, 0),
              'south': const Offset(300, 420),
            },
          ),
        ),
        axis: GraphAxis.horizontal,
      ),
      'Compound': () => DiagramController<_DemoNode>(
        items: process,
        idProvider: (n) => n.id,
        edges: connections,
        groups: [
          DiagramGroup(id: 'planning', label: 'Planning', members: ['idea']),
          DiagramGroup(
            id: 'discovery',
            label: 'Discovery',
            members: ['research', 'design'],
            parentId: 'planning',
          ),
          DiagramGroup(
            id: 'delivery',
            label: 'Delivery',
            members: ['build', 'review'],
          ),
        ],
        groupDataBuilder: (g) => _DemoNode(g.id, g.label, 'Collapsed group'),
        spacing: 60,
        runSpacing: 100,
        axis: GraphAxis.horizontal,
      ),
      'Organization': () => DiagramController<_DemoNode>.fromParents(
        items: const [
          _DemoNode('lead', 'Maya Chen', 'Managing director'),
          _DemoNode('product', 'Product', 'Research & design', parent: 'lead'),
          _DemoNode(
            'engineering',
            'Engineering',
            'Build & operate',
            parent: 'lead',
          ),
          _DemoNode(
            'design',
            'Design team',
            'Make the complex clear',
            parent: 'product',
          ),
          _DemoNode(
            'research',
            'Research team',
            'Find the right problems',
            parent: 'product',
          ),
          _DemoNode(
            'platform',
            'Platform team',
            'Reliable foundations',
            parent: 'engineering',
          ),
        ],
        idProvider: (n) => n.id,
        parentIdProvider: (n) => n.parent,
        layout: const TreeLayout(),
        spacing: 48,
        runSpacing: 100,
        axis: GraphAxis.horizontal,
      ),
      'Family': () => GenogramController<_DemoNode>(
        items: const [
          _DemoNode(
            'alex',
            'Alex',
            'First generation',
            spouses: ['sam'],
            gender: 0,
          ),
          _DemoNode(
            'sam',
            'Sam',
            'First generation',
            spouses: ['alex'],
            gender: 1,
          ),
          _DemoNode(
            'jules',
            'Jules',
            'Second generation',
            parent: 'alex',
            mother: 'sam',
          ),
          _DemoNode(
            'lee',
            'Lee',
            'Second generation',
            parent: 'alex',
            mother: 'sam',
            spouses: ['robin'],
          ),
          _DemoNode(
            'robin',
            'Robin',
            'Second generation',
            spouses: ['lee'],
            gender: 1,
          ),
          _DemoNode(
            'casey',
            'Casey',
            'Third generation',
            parent: 'lee',
            mother: 'robin',
          ),
        ],
        idProvider: (n) => n.id,
        fatherProvider: (n) => n.parent,
        motherProvider: (n) => n.mother,
        spousesProvider: (n) => n.spouses,
        genderProvider: (n) => n.gender,
        spacing: 48,
        runSpacing: 100,
        axis: GraphAxis.horizontal,
      ),
    };
    preset = scenes.containsKey(widget.initialPreset)
        ? widget.initialPreset
        : 'Process';
    controller = scenes[preset]!();
    config.nodeSpacing = controller.spacing;
    config.levelSpacing = controller.runSpacing;
    controller.addListener(_refresh);
  }

  void _refresh() {
    if (mounted) setState(() {});
  }

  bool bundleChildren = false;
  (bool, double, double, bool)? _routerSettings;
  EdgeRouter? _cachedRouter;
  (EdgeLabelAnchor, bool)? _labelSettings;
  EdgeLabelConfig? _cachedLabelConfig;
  bool? _bundleSetting;
  DiagramRelationships<_DemoNode>? _cachedRelationships;

  static List<DiagramPort> _ports(_DemoNode _) => const [
    DiagramPort('left', alignment: Offset(0, .5)),
    DiagramPort('right', alignment: Offset(1, .5)),
    DiagramPort('top', alignment: Offset(.5, 0)),
    DiagramPort('bottom', alignment: Offset(.5, 1)),
  ];
  static EdgeStyle _edgeStyle(EdgeInfo<_DemoNode> edge) =>
      EdgeStyle(color: edge.id == 'feedback' ? const Color(0xffa381c0) : null);

  @override
  void dispose() {
    controller.removeListener(_refresh);
    controller.dispose();
    viewer.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final selected = controller.selection.firstOrNull;
    final collapsed =
        selected != null && controller.collapsedIds.contains(selected);
    // Keep geometry dependencies stable across selection and toolbar rebuilds.
    final routerSettings = (
      orthogonal,
      clearance,
      bendPenalty,
      distributePorts,
    );
    if (_routerSettings != routerSettings) {
      _routerSettings = routerSettings;
      _cachedRouter = orthogonal
          ? OrthogonalEdgeRouter(
              clearance: clearance,
              bendPenalty: bendPenalty,
              distributePorts: distributePorts,
            )
          : StraightEdgeRouter(distributePorts: distributePorts);
    }
    final labelSettings = (anchor, avoidLabelOverlaps);
    if (_labelSettings != labelSettings) {
      _labelSettings = labelSettings;
      _cachedLabelConfig = EdgeLabelConfig(
        anchor: anchor,
        avoidOverlaps: avoidLabelOverlaps,
      );
    }
    if (preset == 'Organization' && _bundleSetting != bundleChildren) {
      _bundleSetting = bundleChildren;
      _cachedRelationships = TreeRelationships<_DemoNode>(
        bundleChildren: bundleChildren,
      );
    } else if (preset == 'Family' && _cachedRelationships == null) {
      final family = controller as GenogramController<_DemoNode>;
      _cachedRelationships = GenogramRelationships<_DemoNode>(
        fatherProvider: family.fatherProvider,
        motherProvider: family.motherProvider,
        spousesProvider: family.spousesProvider,
      );
    }
    return LayoutBuilder(
      builder: (context, screen) => Scaffold(
        endDrawer: Drawer(
          width: 360,
          child: SafeArea(
            child: ChartOptionsSidebar<_DemoNode>(
              config: config,
              controller: controller,
              interactiveViewerController: viewer,
              itemLabel: (node) => node.title,
              onConfigChanged: (_) => setState(() {}),
              onResetLayoutPressed: _arrange,
              onAddNodePressed: () {
                String id;
                do {
                  id = 'added-${addedNode++}';
                } while (controller.nodeById(id) != null);
                controller.upsertItem(
                  _DemoNode(
                    id,
                    'New node',
                    'Added in the playground',
                    parent: controller.selection.firstOrNull,
                  ),
                );
              },
            ),
          ),
        ),
        appBar: AppBar(
          title: Text('$preset playground'),
          actions: [
            if (screen.maxWidth >= 700)
              IconButton(
                tooltip: 'Scene fixture',
                onPressed: _fixture,
                icon: const Icon(Icons.data_object),
              ),
            if (screen.maxWidth < 700)
              PopupMenuButton<String>(
                tooltip: 'Editing actions',
                onSelected: (action) {
                  if (action == 'undo') controller.undo();
                  if (action == 'redo') controller.redo();
                  if (action == 'fixture') _fixture();
                },
                itemBuilder: (_) => [
                  const PopupMenuItem(
                    value: 'fixture',
                    child: Text('Scene fixture'),
                  ),
                  PopupMenuItem(
                    value: 'undo',
                    enabled: controller.canUndo,
                    child: const Text('Undo'),
                  ),
                  PopupMenuItem(
                    value: 'redo',
                    enabled: controller.canRedo,
                    child: const Text('Redo'),
                  ),
                ],
              ),
            Builder(
              builder: (context) => IconButton(
                tooltip: 'All customizations',
                onPressed: () => Scaffold.of(context).openEndDrawer(),
                icon: const Icon(Icons.tune),
              ),
            ),
            if (screen.maxWidth >= 700)
              IconButton(
                tooltip: 'Undo',
                onPressed: controller.canUndo ? controller.undo : null,
                icon: const Icon(Icons.undo),
              ),
            if (screen.maxWidth >= 700)
              IconButton(
                tooltip: 'Redo',
                onPressed: controller.canRedo ? controller.redo : null,
                icon: const Icon(Icons.redo),
              ),
            IconButton(
              tooltip: 'Fit diagram',
              onPressed: controller.centerGraph,
              icon: const Icon(Icons.fit_screen),
            ),
            const SizedBox(width: 16),
          ],
        ),
        body: LayoutBuilder(
          builder: (context, viewport) => Column(
            children: [
              SceneControls(
                child: ConstrainedBox(
                  constraints: BoxConstraints(
                    maxHeight: viewport.maxHeight * .48,
                  ),
                  child: SingleChildScrollView(
                    child: Padding(
                      padding: const EdgeInsets.fromLTRB(24, 12, 24, 16),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            '$preset diagram',
                            style: Theme.of(context).textTheme.headlineMedium,
                          ),
                          const SizedBox(height: 6),
                          const Text(
                            'Move and resize nodes, then explore layout and routing settings.',
                          ),
                          const SizedBox(height: 18),
                          Wrap(
                            spacing: 12,
                            runSpacing: 8,
                            crossAxisAlignment: WrapCrossAlignment.center,
                            children: [
                              if (preset == 'Compound')
                                for (final g in controller.graph.groups)
                                  FilterChip(
                                    label: Text(g.label),
                                    selected: g.collapsed,
                                    onSelected: (value) =>
                                        (controller
                                                as DiagramController<_DemoNode>)
                                            .setGroupCollapsed(g.id, value),
                                  ),
                              if (controller is DiagramController<_DemoNode>)
                                FilterChip(
                                  label: const Text('Connect nodes'),
                                  selected: connectMode,
                                  onSelected: (value) =>
                                      setState(() => connectMode = value),
                                ),
                              if (controller is DiagramController<_DemoNode>)
                                DropdownButton<String>(
                                  hint: const Text('Edit edge'),
                                  value:
                                      controller.graph.edges.any(
                                        (e) => e.id == editableEdge,
                                      )
                                      ? editableEdge
                                      : null,
                                  items: [
                                    for (final e in controller.graph.edges)
                                      DropdownMenuItem(
                                        value: e.id,
                                        child: Text(
                                          '${e.source} → ${e.target}',
                                        ),
                                      ),
                                  ],
                                  onChanged: (value) =>
                                      setState(() => editableEdge = value),
                                ),
                              if (editableEdge != null &&
                                  controller is DiagramController<_DemoNode>)
                                TextButton(
                                  onPressed: () {
                                    (controller as DiagramController<_DemoNode>)
                                        .setEdgeWaypoints(editableEdge!, []);
                                    setState(() => editableEdge = null);
                                  },
                                  child: const Text('Clear route handles'),
                                ),
                              DropdownButton<String>(
                                value: algorithm,
                                items: [
                                  for (final name in [
                                    'Preset layout',
                                    'Layered',
                                    'Tree',
                                    'Circular',
                                    'Force-directed',
                                    if (controller
                                        is DiagramController<_DemoNode>)
                                      'Radial tree',
                                  ])
                                    DropdownMenuItem(
                                      value: name,
                                      child: Text(name),
                                    ),
                                ],
                                onChanged: (value) => setState(() {
                                  final candidate = _layoutFor(value!, config);
                                  try {
                                    candidate?.layout(
                                      LayoutRequest(
                                        graph: controller.graph,
                                        sizes: {
                                          for (final node in controller.nodes)
                                            controller.idProvider(node.data):
                                                node.size,
                                        },
                                        orientation: controller.orientation,
                                        spacing: controller.spacing,
                                        runSpacing: controller.runSpacing,
                                      ),
                                    );
                                    algorithm = value;
                                    controller.layoutOverride = candidate;
                                  } on ArgumentError catch (error) {
                                    ScaffoldMessenger.of(context).showSnackBar(
                                      SnackBar(
                                        content: Text('${error.message}'),
                                      ),
                                    );
                                  }
                                }),
                              ),
                              FilterChip(
                                label: const Text('Orthogonal edges'),
                                selected: orthogonal,
                                onSelected: (value) =>
                                    setState(() => orthogonal = value),
                              ),
                              FilterChip(
                                label: const Text('Labels'),
                                selected: labels,
                                onSelected: (value) =>
                                    setState(() => labels = value),
                              ),
                              DropdownButton<LevelAlignment>(
                                value: controller.levelAlignment,
                                items: [
                                  for (final alignment in LevelAlignment.values)
                                    DropdownMenuItem(
                                      value: alignment,
                                      child: Text('Level: ${alignment.name}'),
                                    ),
                                ],
                                onChanged: (value) => setState(() {
                                  controller.levelAlignment = value!;
                                }),
                              ),
                              DropdownButton<GraphAxis>(
                                value: controller.axis,
                                items: [
                                  for (final axis in GraphAxis.values)
                                    DropdownMenuItem(
                                      value: axis,
                                      child: Text(axis.name),
                                    ),
                                ],
                                onChanged: (axis) => setState(() {
                                  controller.axis = config.axis = axis!;
                                }),
                              ),
                              DropdownButton<GraphFlow>(
                                value: controller.flow,
                                items: [
                                  for (final flow in GraphFlow.values)
                                    DropdownMenuItem(
                                      value: flow,
                                      child: Text(
                                        flow == GraphFlow.startToEnd
                                            ? 'Start → end'
                                            : 'End → start',
                                      ),
                                    ),
                                ],
                                onChanged: (flow) => setState(() {
                                  controller.flow = config.flow = flow!;
                                }),
                              ),
                            ],
                          ),
                          ExpansionTile(
                            title: const Text('Routing & label settings'),
                            tilePadding: EdgeInsets.zero,
                            children: [
                              Wrap(
                                spacing: 24,
                                runSpacing: 8,
                                crossAxisAlignment: WrapCrossAlignment.center,
                                children: [
                                  _slider(
                                    'Clearance',
                                    clearance,
                                    0,
                                    64,
                                    (v) => setState(() => clearance = v),
                                  ),
                                  _slider(
                                    'Bend penalty',
                                    bendPenalty,
                                    0,
                                    100,
                                    (v) => setState(() => bendPenalty = v),
                                  ),
                                  if (preset == 'Organization')
                                    DropdownButton<String>(
                                      key: const ValueKey('connection-mode'),
                                      value: bundleChildren
                                          ? 'stem'
                                          : distributePorts
                                          ? 'separate'
                                          : 'center',
                                      items: const [
                                        DropdownMenuItem(
                                          value: 'stem',
                                          child: Text('Shared parent stem'),
                                        ),
                                        DropdownMenuItem(
                                          value: 'center',
                                          child: Text(
                                            'Individual edges · centered ports',
                                          ),
                                        ),
                                        DropdownMenuItem(
                                          value: 'separate',
                                          child: Text(
                                            'Individual edges · separate ports',
                                          ),
                                        ),
                                      ],
                                      onChanged: (value) => setState(() {
                                        bundleChildren = value == 'stem';
                                        distributePorts = value == 'separate';
                                      }),
                                    )
                                  else if (preset != 'Family')
                                    FilterChip(
                                      label: const Text('Separate ports'),
                                      selected: distributePorts,
                                      onSelected: (v) =>
                                          setState(() => distributePorts = v),
                                    )
                                  else
                                    const Text(
                                      'Family connections share one union stem',
                                    ),
                                  FilterChip(
                                    label: const Text('Avoid label overlaps'),
                                    tooltip:
                                        'Move measured labels away from nodes, other labels and routes.',
                                    selected: avoidLabelOverlaps,
                                    onSelected: (v) =>
                                        setState(() => avoidLabelOverlaps = v),
                                  ),
                                  FilterChip(
                                    label: const Text('Route around labels'),
                                    tooltip:
                                        'Refine edge routes around measured labels. Node safety remains active when disabled.',
                                    selected: routeAroundLabels,
                                    onSelected: (v) =>
                                        setState(() => routeAroundLabels = v),
                                  ),
                                  DropdownButton<EdgeCrossingStyle>(
                                    value: crossingStyle,
                                    items: [
                                      for (final value
                                          in EdgeCrossingStyle.values)
                                        DropdownMenuItem(
                                          value: value,
                                          child: Text(
                                            'Crossings: ${value.name}',
                                          ),
                                        ),
                                    ],
                                    onChanged: (value) =>
                                        setState(() => crossingStyle = value!),
                                  ),
                                  DropdownButton<EdgeLabelAnchor>(
                                    value: anchor,
                                    items: [
                                      for (final value
                                          in EdgeLabelAnchor.values)
                                        DropdownMenuItem(
                                          value: value,
                                          child: Text('Label: ${value.name}'),
                                        ),
                                    ],
                                    onChanged: (v) =>
                                        setState(() => anchor = v!),
                                  ),
                                ],
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
              Expanded(
                child: Container(
                  margin: const EdgeInsets.symmetric(horizontal: 20),
                  clipBehavior: Clip.antiAlias,
                  decoration: BoxDecoration(
                    color: Colors.white,
                    border: Border.all(color: const Color(0xffe0e4dc)),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Diagram<_DemoNode>(
                    controller: controller,
                    virtualize: true,
                    showPorts: connectMode,
                    editableEdgeId: editableEdge,
                    ports: _ports,
                    isResizable: true,
                    viewerController: viewer,
                    edgeLabelVisibility: config.edgeLabelVisibility,
                    isDraggable: config.isDraggable || connectMode,
                    tools: connectMode
                        ? const [
                            ResizeNodeTool(),
                            ReconnectEdgeTool(),
                            EdgeWaypointTool(),
                            ConnectNodesTool(requireAlt: false),
                            SelectNodeTool(),
                          ]
                        : const [
                            ResizeNodeTool(),
                            ReconnectEdgeTool(),
                            EdgeWaypointTool(),
                            ConnectNodesTool(),
                            MoveNodeTool(),
                            SelectNodeTool(),
                          ],
                    cornerRadius: config.cornerRadius,
                    crossings: EdgeCrossings(style: crossingStyle),
                    arrowStyle: config.arrowStyle,
                    lineEndingType: config.lineEndingType,
                    curve: config.animationCurve,
                    interactionConfig: config.interactionConfig,
                    keyboardConfig: config.keyboardConfig,
                    zoomConfig: config.zoomConfig,
                    router: _cachedRouter!,
                    duration: config.animationDuration,
                    linePaint: Paint()
                      ..color = const Color(0xff80968c)
                      ..strokeWidth = config.dashThickness
                      ..style = PaintingStyle.stroke,
                    relationships: _cachedRelationships,
                    edgeStyleProvider: _edgeStyle,
                    edgeLabelConfig: _cachedLabelConfig!,
                    labelRoutingOptions: routeAroundLabels
                        ? const LabelRoutingOptions()
                        : const LabelRoutingOptions(routeAroundLabels: false),
                    edgeLabelBuilder: labels ? _label : null,
                    builder: _card,
                  ),
                ),
              ),
              Padding(
                padding: const EdgeInsets.all(20),
                child: Row(
                  children: [
                    Expanded(
                      child: Text(
                        selected == null
                            ? (arrangementStatus ??
                                  '${controller.nodes.length} nodes · $preset · Drag to explore')
                            : 'Selected: ${controller.nodeById(selected)!.data.title}',
                      ),
                    ),
                    if (selected != null)
                      TextButton(
                        onPressed: () =>
                            controller.setCollapsed(selected, !collapsed),
                        child: Text(
                          collapsed ? 'Expand branch' : 'Collapse branch',
                        ),
                      ),
                    if (selected != null && preset != 'Family')
                      TextButton(
                        onPressed: () {
                          try {
                            controller.arrangeSubtree(
                              selected,
                              layout: preset == 'Organization'
                                  ? const TreeLayout()
                                  : const LayeredLayout(),
                            );
                          } catch (error) {
                            ScaffoldMessenger.of(context).showSnackBar(
                              SnackBar(content: Text(error.toString())),
                            );
                          }
                        },
                        child: const Text('Arrange subtree'),
                      ),
                    TextButton.icon(
                      onPressed: arranging ? null : _arrange,
                      icon: const Icon(Icons.auto_awesome),
                      label: Text(arranging ? 'Arranging…' : 'Arrange again'),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _slider(
    String title,
    double value,
    double min,
    double max,
    ValueChanged<double> changed,
  ) => SizedBox(
    width: 210,
    child: Row(
      children: [
        Flexible(child: Text('$title ${value.round()}')),
        Expanded(
          child: Slider(value: value, min: min, max: max, onChanged: changed),
        ),
      ],
    ),
  );

  Widget? _label(EdgeInfo<_DemoNode> edge) {
    final relationship = edge.data['edge'];
    final text = relationship is DiagramEdge && edge.type == EdgeType.diagram
        ? relationship.data?.toString()
        : edge.type == EdgeType.genogramMarriage
        ? 'Partners'
        : 'Child';
    if (text == null) return null;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 3),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(5),
      ),
      child: Text(
        text,
        style: const TextStyle(fontSize: 11, color: Color(0xff52665d)),
      ),
    );
  }

  Widget _card(NodeBuilderDetails<_DemoNode> details) => Container(
    width: details.item.id == 'build' ? 205 : 180,
    padding: const EdgeInsets.all(18),
    decoration: BoxDecoration(
      color: Colors.white,
      borderRadius: BorderRadius.circular(14),
      border: Border.all(
        color: details.isSelected
            ? const Color(0xff52796f)
            : const Color(0xffdbe2dc),
        // Selection is paint-only: changing border insets changes measured
        // height and can legitimately trigger the automatic layout policy.
        width: 2,
      ),
      boxShadow: const [
        BoxShadow(
          color: Color(0x0a18382a),
          blurRadius: 8,
          offset: Offset(0, 4),
        ),
      ],
    ),
    child: Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Icon(
          Icons.bubble_chart_outlined,
          size: 22,
          color: Color(0xff6da38e),
        ),
        const SizedBox(height: 14),
        Text(
          details.item.title,
          style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 16),
        ),
        const SizedBox(height: 7),
        Text(
          details.item.subtitle,
          style: const TextStyle(fontSize: 12, color: Color(0xff7c8980)),
        ),
      ],
    ),
  );
}
