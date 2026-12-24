import 'dart:async';
import 'arrangement.dart';
import 'layout_execution.dart';
import 'view/diagram_view.dart';
import '../common/edge_label_layout.dart';
import '../common/edge_stroke_plan.dart';
import 'worker/message_execution.dart';
import 'routing/routing_program.dart';
import 'view/scene_coordinates.dart';
import 'routing/relationship_branches.dart';
import '../common/diagram_drag_region.dart';
import 'layout.dart';
import 'layout_coordination.dart';
import 'layouts/routing_layout.dart';
import 'routing/route_quality.dart';
import '../common/edge_label_state.dart';
import '../common/label_routing_optimizer.dart';
import 'package:flutter/material.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/foundation.dart';
import '../base/base_graph.dart';
import '../common/edge_models.dart';
import '../common/node.dart';
import 'graph.dart';
import 'scene/scene_index.dart';
import 'editing/diagram_tools.dart';
import 'editing/diagram_editor.dart';
import 'package:flutter/services.dart';
import 'routing/branch_router.dart';
import 'routing/group_boundaries.dart';
import 'routing/incremental_router.dart';
import 'routing/edge_router.dart';
import 'routing/incremental_branch_router.dart';
import 'relationships/relationships.dart';
import 'relationships/relationship_layout.dart';

/// General diagram surface. Shares measurement, animation, selection, gestures,
/// labels, export, and camera lifecycle with all graph datasets and Genogram.
class Diagram<E> extends BaseGraph<E> {
  final List<DiagramPort> Function(E)? ports;
  final DiagramRelationships<E>? relationships;
  final BranchRouter? branchRouter;
  final GroupBoundaryRouting? boundaryRouting;
  final bool incrementalRouting;

  /// Optional engine that solves placement, routes and measured labels together.
  /// The initial scene and explicit controller.arrange calls use this backend.
  /// Local edits continue to use the incremental router.
  final ArrangementBackend? arrangementBackend;

  /// Route settled scenes of at least this many edges in the background.
  /// Null keeps synchronous incremental routing; zero enables every scene.
  /// Active drags and node animations retain incremental synchronous routing.
  final int? backgroundRoutingThreshold;
  final DiagramEditor<E>? editor;
  final bool marqueeSelection;
  final List<Rect> routingObstacles;

  /// Display draggable named connection points supplied by [ports].
  final bool showPorts;

  /// Show reconnect and waypoint handles for this canonical edge.
  final String? editableEdgeId;

  /// Optional viewport in logical scene coordinates. Unmeasured, selected and
  /// dragged nodes remain mounted. Leave null when exporting the full scene.
  final Rect? viewportBounds;
  final double viewportCacheExtent;

  /// Track the viewer's camera automatically and virtualize every scene layer.
  final bool virtualize;

  /// Exact node dimensions allow offscreen nodes to skip widget measurement.
  final Size Function(E)? nodeSizeProvider;
  final void Function(E dragged, E target)? onDrop;
  Diagram({
    super.key,
    required super.controller,
    required super.builder,
    super.router,
    super.edgeMotionProvider,
    super.edgeTransitionDuration,
    super.onConnectionRejected,
    super.labelRoutingOptions,
    this.ports,
    this.showPorts = false,
    this.editableEdgeId,
    this.viewportBounds,
    this.viewportCacheExtent = 200,
    this.virtualize = false,
    this.nodeSizeProvider,
    this.relationships,
    this.branchRouter,
    this.boundaryRouting,
    this.incrementalRouting = true,
    this.arrangementBackend,
    this.backgroundRoutingThreshold = 64,
    this.editor,
    this.marqueeSelection = false,
    this.routingObstacles = const [],
    this.onDrop,
    super.isDraggable,
    super.isResizable,
    super.tools,
    super.shortcuts,
    super.actions,
    super.curve,
    super.duration,
    super.touchDragAfterLongPress,
    super.linePaint,
    super.cornerRadius,
    super.crossings,
    super.arrowStyle,
    super.lineEndingType,
    super.edgeStyleProvider,
    super.edgeLabelBuilder,
    super.edgeLabels,
    super.edgeLabelConfig,
    super.edgeLabelVisibility,
    super.optionsBuilder,
    super.onOptionSelect,
    super.viewerController,
    super.interactionConfig,
    super.keyboardConfig,
    super.zoomConfig,
    super.focusNode,
  });
  @override
  State<Diagram<E>> createState() => _DiagramState<E>();
}

class _DiagramState<E> extends BaseGraphState<E, Diagram<E>> {
  Offset? _marqueeStart, _marqueeEnd;
  bool _panOverride = false;
  bool get _marqueeEnabled => widget.marqueeSelection && !_panOverride;
  bool _cameraShortcut(KeyEvent event) {
    if (event.logicalKey != LogicalKeyboardKey.space) return false;
    final pressed = HardwareKeyboard.instance.logicalKeysPressed.contains(
      LogicalKeyboardKey.space,
    );
    if (mounted && _panOverride != pressed) {
      setState(() {
        _panOverride = pressed;
        if (pressed) {
          _marqueeStart = null;
          _marqueeEnd = null;
        }
      });
    }
    return false;
  }

  void _attachEditor() {
    if (widget.editor != null &&
        !identical(widget.editor!.controller, controller)) {
      throw ArgumentError('Editor and diagram must share a controller');
    }
    widget.editor?.addListener(_editorChanged);
  }

  void _editorChanged() {
    if (mounted) setState(() {});
  }

  @override
  Widget buildEdgeSurface() {
    if (widget.editor == null || isExporting) return super.buildEdgeSurface();
    return Positioned.fill(
      child: LayoutBuilder(
        builder: (context, constraints) {
          final size = Size(constraints.maxWidth, constraints.maxHeight);
          return GestureDetector(
            supportedDevices: const {
              PointerDeviceKind.mouse,
              PointerDeviceKind.stylus,
            },
            dragStartBehavior: DragStartBehavior.down,
            behavior: HitTestBehavior.opaque,
            onTapDown: handleTapDown,
            onTapUp: (event) {
              final hits = widget.editor!.edgesAt(
                event.localPosition,
                resolveEdgeGeometry(size),
                renderedPaths: crossingResolver.hitPaths,
              );
              widget.editor!.selectEdge(
                hits.firstOrNull,
                additive: HardwareKeyboard.instance.isShiftPressed,
              );
            },
            child: CustomPaint(painter: createEdgePainter()),
          );
        },
      ),
    );
  }

  @override
  Widget buildViewport(Widget child) {
    if (widget.editor == null || isExporting) return child;
    Offset canvas(Offset global) =>
        (graphLayoutKey.currentContext!.findRenderObject() as RenderBox)
            .globalToLocal(global);
    return GestureDetector(
      behavior: HitTestBehavior.opaque,
      supportedDevices: const {
        PointerDeviceKind.mouse,
        PointerDeviceKind.stylus,
      },
      dragStartBehavior: DragStartBehavior.down,
      onPanStart: _marqueeEnabled
          ? (event) => setState(() {
              _marqueeStart = canvas(event.globalPosition);
              _marqueeEnd = _marqueeStart;
            })
          : null,
      onPanUpdate: _marqueeEnabled
          ? (event) => setState(() {
              _marqueeEnd = canvas(event.globalPosition);
            })
          : null,
      onPanEnd: _marqueeEnabled
          ? (_) {
              if (_marqueeStart != null && _marqueeEnd != null) {
                widget.editor!.marquee(
                  Rect.fromPoints(
                    sceneCoordinates.toDocument(_marqueeStart!),
                    sceneCoordinates.toDocument(_marqueeEnd!),
                  ),
                  additive: HardwareKeyboard.instance.isShiftPressed,
                );
              }
              setState(() {
                _marqueeStart = null;
                _marqueeEnd = null;
              });
            }
          : null,
      // Keep this null when disabled: even a cancel-only recognizer steals pan.
      onPanCancel: _marqueeEnabled
          ? () => setState(() {
              _marqueeStart = null;
              _marqueeEnd = null;
            })
          : null,
      child: child,
    );
  }

  final _routeCandidates = Expando<IncrementalRouteSnapshot>();
  final _branchCandidates = Expando<IncrementalBranchSnapshot>();
  IncrementalBranchRouter? _incrementalBranches;
  IncrementalBranchSnapshot? _adoptedBranches;
  BranchRouter? _previousBranchRouter;
  double? _previousBranchClearance;
  @override
  void acceptEdgeGeometry(List<EdgeInfo<E>> edges) {
    final snapshot = _routeCandidates[edges];
    if (snapshot != null) {
      _incrementalRouter!.restore(snapshot);
      _synchronousSnapshot = snapshot;
      _settle(snapshot, List.of(geometryConfiguration));
    }
    final branches = _branchCandidates[edges];
    if (branches != null) {
      _incrementalBranches!.restore(branches);
      _settledBranchSnapshot = _adoptedBranches = branches;
    }
  }

  IncrementalRouter? _incrementalRouter;
  IncrementalRouteSnapshot? _synchronousSnapshot;
  Object? _lastRoutedLayout;
  Rect? _cameraViewport;
  SceneIndex<Node<E>>? _nodeIndex;
  Object? _nodeIndexSource;
  List<(String, Offset, Offset, Size)> _nodeIndexGeometry = [];
  bool _nodeRefreshPending = false;
  bool _cameraUpdatePending = false;
  @override
  void initState() {
    super.initState();
    _attachEditor();
    HardwareKeyboard.instance.addHandler(_cameraShortcut);
    _applyKnownSizes();
    if (widget.nodeSizeProvider != null && controller.isLayoutRequested) {
      controller.performLayout();
      for (final node in controller.visibleNodes) {
        node.renderPosition = node.position;
      }
    }
    viewerController.addListener(_cameraChanged);
    layoutAnimationController.addListener(_sceneAnimated);
    _cameraChanged();
    _scheduleInitialArrangement();
  }

  void _sceneAnimated() {
    if (mounted && (widget.virtualize || widget.viewportBounds != null)) {
      setState(() {});
    }
  }

  void _applyKnownSizes() {
    if (widget.nodeSizeProvider == null) return;
    for (final node in controller.nodes) {
      final size = node.requestedSize ?? widget.nodeSizeProvider!(node.data);
      if (!size.width.isFinite || !size.height.isFinite || size.isEmpty) {
        throw ArgumentError('Invalid node size');
      }
      node.size = size;
    }
  }

  void _cameraChanged() {
    if (!widget.virtualize ||
        widget.viewportBounds != null ||
        _cameraUpdatePending) {
      return;
    }
    _cameraUpdatePending = true;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _cameraUpdatePending = false;
      if (!mounted) return;
      final viewport = context.findRenderObject(),
          scene = graphLayoutKey.currentContext?.findRenderObject();
      if (viewport is! RenderBox ||
          scene is! RenderBox ||
          !scene.hasSize ||
          !viewport.hasSize) {
        return;
      }
      final points = [
        Offset.zero,
        Offset(viewport.size.width, 0),
        Offset(0, viewport.size.height),
        Offset(viewport.size.width, viewport.size.height),
      ].map((p) => scene.globalToLocal(viewport.localToGlobal(p))).toList();
      final rect = sceneCoordinates.rectToDocument(
        SceneIndex.pathBounds(points, padding: 0),
      );
      if (!rect.isFinite || rect == _cameraViewport) return;
      final previous = _cameraViewport;
      // Keep half the overscan buffer in reserve. Every visible point remains
      // inside the retained scene while small pans only change its transform.
      // A size change (zoom/resize) refreshes immediately to bound mounted work.
      final reserve = widget.viewportCacheExtent / 2;
      if (previous != null &&
          (previous.width - rect.width).abs() <= precisionErrorTolerance &&
          (previous.height - rect.height).abs() <= precisionErrorTolerance &&
          reserve.isFinite &&
          reserve > 0) {
        final retained = previous.inflate(reserve);
        if (retained.left <= rect.left &&
            retained.top <= rect.top &&
            retained.right >= rect.right &&
            retained.bottom >= rect.bottom) {
          return;
        }
      }
      setState(() => _cameraViewport = rect);
    });
    WidgetsBinding.instance.ensureVisualUpdate();
  }

  @override
  void didUpdateWidget(covariant Diagram<E> oldWidget) {
    if (!listEquals(_routingConfiguration, geometryConfiguration)) {
      _routingSession?.cancel();
    }
    if (!listEquals(_paintingConfiguration, geometryConfiguration)) {
      _paintingSession?.cancel();
    }
    if (!listEquals(_arrangementConfiguration, geometryConfiguration)) {
      _cancelArrangement();
    }
    final backendChanged =
        oldWidget.arrangementBackend != widget.arrangementBackend ||
        oldWidget.controller != widget.controller;
    final oldViewer = viewerController;
    oldViewer.removeListener(_cameraChanged);
    super.didUpdateWidget(oldWidget);
    if (oldWidget.editor != widget.editor) {
      oldWidget.editor?.removeListener(_editorChanged);
      _attachEditor();
    }
    if (oldWidget.controller != widget.controller) {
      _settle(null, const []);
      _incrementalRouter = null;
      _incrementalBranches = null;
      _adoptedBranches = null;
      _synchronousSnapshot = null;
      _paintedCandidate = null;
      _paintingKey = null;
      _projected = {};
      _descriptionKey = null;
    }
    viewerController.addListener(_cameraChanged);
    _applyKnownSizes();
    _cameraChanged();
    if (backendChanged) {
      _initialArrangementPending = widget.arrangementBackend != null;
      _initialArrangementError = null;
      _scheduleInitialArrangement();
    }
  }

  @override
  void dispose() {
    _cancelArrangement();
    HardwareKeyboard.instance.removeHandler(_cameraShortcut);
    viewerController.removeListener(_cameraChanged);
    layoutAnimationController.removeListener(_sceneAnimated);
    widget.editor?.removeListener(_editorChanged);
    _routingSession?.cancel();
    _paintingSession?.cancel();
    super.dispose();
  }

  @override
  Rect? get sceneViewport {
    final rect =
        widget.viewportBounds ?? (widget.virtualize ? _cameraViewport : null);
    if (rect == null || isExporting) return null;
    if (!rect.isFinite ||
        !widget.viewportCacheExtent.isFinite ||
        widget.viewportCacheExtent < 0) {
      throw ArgumentError('Invalid viewport bounds');
    }
    return rect.inflate(widget.viewportCacheExtent);
  }

  @override
  List<Object?> get geometryConfiguration => [
    ...super.geometryConfiguration,
    widget.arrangementBackend,
    widget.relationships,
    widget.branchRouter,
    widget.incrementalRouting,
    widget.backgroundRoutingThreshold,
    widget.boundaryRouting,
    widget.ports,
    ...widget.routingObstacles,
  ];

  void _refreshNodesAfterLayout() {
    if (_nodeRefreshPending) return;
    _nodeRefreshPending = true;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _nodeRefreshPending = false;
      if (!mounted) return;
      if (!listEquals(_nodeGeometry(), _nodeIndexGeometry)) setState(() {});
    });
  }

  @override
  Iterable<Node<E>> get renderedNodes {
    _cameraChanged();
    final bounds = sceneViewport;
    if (bounds == null ||
        (controller.isLayoutRequested && widget.nodeSizeProvider == null)) {
      return controller.visibleNodes;
    }
    _refreshNodesAfterLayout();
    final nodes = controller.visibleNodes;
    Rect extent(Node<E> n) =>
        (n.renderPosition & n.size).expandToInclude(n.position & n.size);
    // While nodes move, their bounds change before an index would be reused.
    Set<Node<E>>? indexed;
    final geometry = _nodeGeometry();
    if (!identical(nodes, _nodeIndexSource) ||
        !listEquals(geometry, _nodeIndexGeometry)) {
      _nodeIndexSource = nodes;
      _nodeIndexGeometry = geometry;
      _nodeIndex = null;
    }
    if (!isGeometryInteractive) {
      final index = _nodeIndex ??= SceneIndex<Node<E>>({
        for (final n in nodes) n: extent(n),
      });
      indexed = index.query(bounds).toSet();
    }
    return [
      for (final n in nodes)
        if ((indexed == null
                ? extent(n).overlaps(bounds)
                : indexed.contains(n)) ||
            n.size.isEmpty ||
            _retained(controller.idProvider(n.data)))
          n,
    ];
  }

  bool _retained(String id) =>
      controller.selection.contains(id) ||
      focusedNodeIds.contains(id) ||
      id == draggedID;

  List<(String, Offset, Offset, Size)> _nodeGeometry() => [
    for (final n in controller.visibleNodes)
      (controller.idProvider(n.data), n.renderPosition, n.position, n.size),
  ];

  @override
  Offset? portPosition(String nodeId, String portId) {
    final node = controller.nodeById(nodeId);
    if (node == null) return null;
    for (final port in (widget.ports ?? controller.portsFor)(node.data)) {
      if (port.id == portId) {
        return node.renderPosition + port.position(node.size);
      }
    }
    return null;
  }

  @override
  (String, String)? portAt(Offset position) {
    (String, String)? closest;
    var distance = 14.0;
    for (final node in controller.visibleNodes) {
      final id = controller.idProvider(node.data);
      for (final port in (widget.ports ?? controller.portsFor)(node.data)) {
        final d = (portPosition(id, port.id)! - position).distance;
        if (d < distance) {
          distance = d;
          closest = (id, port.id);
        }
      }
    }
    return closest;
  }

  @override
  List<Widget> buildGraphElements(BuildContext context) => [
    ...super.buildGraphElements(context),
    if (!isExporting && (widget.showPorts || widget.editableEdgeId != null))
      Positioned.fill(
        child: AnimatedBuilder(
          animation: edgeRepaintListenable,
          builder: (context, _) => LayoutBuilder(
            builder: (context, constraints) {
              final size = constraints.biggest;
              Offset visual(Offset p) => sceneCoordinates.toCanvas(p);
              Widget handle(
                Offset position,
                String nodeId,
                DiagramPointerTarget target,
                String label, {
                String? portId,
                String? edgeId,
                int? waypointIndex,
              }) {
                void dispatch(DiagramPointerPhase phase, [Offset? global]) =>
                    dispatchPointer(
                      nodeId,
                      phase,
                      target: target,
                      globalPosition: global,
                      portId: portId,
                      edgeId: edgeId,
                      waypointIndex: waypointIndex,
                    );
                return Positioned(
                  left: position.dx - 10,
                  top: position.dy - 10,
                  child: Semantics(
                    label: label,
                    child: MouseRegion(
                      cursor: SystemMouseCursors.grab,
                      child: DiagramDragRegion(
                        touchDragAfterLongPress: widget.touchDragAfterLongPress,
                        behavior: HitTestBehavior.opaque,
                        onPanStart: (d) => dispatch(
                          DiagramPointerPhase.start,
                          d.globalPosition,
                        ),
                        onPanUpdate: (d) => dispatch(
                          DiagramPointerPhase.update,
                          d.globalPosition,
                        ),
                        onPanEnd: (d) =>
                            dispatch(DiagramPointerPhase.end, d.globalPosition),
                        onPanCancel: () => dispatch(DiagramPointerPhase.cancel),
                        child: SizedBox(
                          width: 20,
                          height: 20,
                          child: Center(
                            child: Container(
                              width: 10,
                              height: 10,
                              decoration: BoxDecoration(
                                color: Colors.white,
                                shape: BoxShape.circle,
                                border: Border.all(
                                  color: const Color(0xff00796b),
                                  width: 2,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                );
              }

              final handles = <Widget>[];
              if (widget.showPorts) {
                for (final node in renderedNodes) {
                  final id = controller.idProvider(node.data);
                  for (final port in (widget.ports ?? controller.portsFor)(
                    node.data,
                  )) {
                    handles.add(
                      handle(
                        visual(portPosition(id, port.id)!),
                        id,
                        DiagramPointerTarget.port,
                        'Connect from $id port ${port.id}',
                        portId: port.id,
                      ),
                    );
                  }
                }
              }
              for (final edge in resolveEdgeGeometry(size)) {
                if (edge.id != widget.editableEdgeId || edge.points.isEmpty) {
                  continue;
                }
                final source = controller.idProvider(edge.source.data);
                handles.add(
                  handle(
                    edge.points.first,
                    source,
                    DiagramPointerTarget.edgeSourceHandle,
                    'Reconnect source of ${edge.id}',
                    edgeId: edge.id,
                  ),
                );
                handles.add(
                  handle(
                    edge.points.last,
                    source,
                    DiagramPointerTarget.edgeTargetHandle,
                    'Reconnect target of ${edge.id}',
                    edgeId: edge.id,
                  ),
                );
                final authored = controller.graph.edges.where(
                  (e) => e.id == edge.id,
                );
                if (authored.isEmpty) continue;
                final points = authored.first.waypoints;
                if (points.isEmpty && edge.points.length > 1) {
                  final i = (edge.points.length - 1) ~/ 2;
                  handles.add(
                    handle(
                      (edge.points[i] + edge.points[i + 1]) / 2,
                      source,
                      DiagramPointerTarget.waypoint,
                      'Add waypoint to ${edge.id}',
                      edgeId: edge.id,
                      waypointIndex: 0,
                    ),
                  );
                } else {
                  for (var i = 0; i < points.length; i++) {
                    handles.add(
                      handle(
                        visual(points[i]),
                        source,
                        DiagramPointerTarget.waypoint,
                        'Move waypoint $i of ${edge.id}',
                        edgeId: edge.id,
                        waypointIndex: i,
                      ),
                    );
                  }
                }
              }
              return Stack(clipBehavior: Clip.none, children: handles);
            },
          ),
        ),
      ),
    if (!isExporting && _marqueeStart != null && _marqueeEnd != null)
      Positioned.fromRect(
        rect: Rect.fromPoints(_marqueeStart!, _marqueeEnd!),
        child: IgnorePointer(
          child: DecoratedBox(
            key: const ValueKey('diagram-marquee'),
            decoration: BoxDecoration(
              color: const Color(0x225277bb),
              border: Border.all(color: const Color(0xff5277bb)),
            ),
          ),
        ),
      ),
  ];

  @override
  void cancelGeometry() {
    _cancelArrangement();
    _routingSession?.cancel();
    _paintingSession?.cancel();
  }

  LayoutExecution? _arrangementJob;
  Completer<void>? _arrangementCancellation;
  List<Object?>? _arrangementConfiguration;
  late bool _initialArrangementPending = widget.arrangementBackend != null;
  bool _initialArrangementScheduled = false;
  int _initialArrangementRetries = 0;
  Future<void>? _initialArrangementTask;
  Object? _initialArrangementError;

  List<Object?> get _initialArrangementKey => [
    controller.sceneGraph,
    ...geometryConfiguration,
    for (final n in controller.visibleNodes)
      (controller.idProvider(n.data), n.position, n.size),
  ];

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_arrangementCancellation != null) {
      _cancelArrangement();
      _scheduleInitialArrangement();
    }
  }

  bool _observedMeasurementsMatch(Map<String, Size> expected) =>
      measuredLabelSizes.entries.every((e) => expected[e.key] == e.value);

  void _cancelArrangement() {
    cancelArrangementLabelMeasurement();
    _arrangementJob?.cancel();
    _arrangementJob = null;
    final cancellation = _arrangementCancellation;
    if (cancellation != null && !cancellation.isCompleted) {
      cancellation.complete();
    }
  }

  void _scheduleInitialArrangement() {
    if (!_initialArrangementPending ||
        _initialArrangementScheduled ||
        widget.arrangementBackend == null) {
      return;
    }
    _initialArrangementScheduled = true;
    // GraphLayout measures node widgets in this frame before this callback.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _initialArrangementScheduled = false;
      if (!mounted ||
          !_initialArrangementPending ||
          widget.arrangementBackend == null) {
        return;
      }
      final attempt = _initialArrangementKey;
      _initialArrangementTask = () async {
        try {
          final accepted = await controller.arrange(undoable: false);
          if (!mounted) return;
          if (!accepted) {
            // A relayout or remeasurement can cancel this job without moving
            // anything. Edges stay hidden until an arrangement succeeds, so try
            // again unless a newer one is running or the engine keeps declining.
            final changed = !listEquals(attempt, _initialArrangementKey);
            _initialArrangementRetries = changed
                ? 0
                : _initialArrangementRetries + 1;
            if (_arrangementCancellation == null &&
                _initialArrangementRetries <= 3) {
              _scheduleInitialArrangement();
            }
            return;
          }
          // There is no previous arranged scene on first display. Avoid routing
          // intermediate animation positions before the backend geometry appears.
          layoutAnimationController.stop();
          for (final node in controller.visibleNodes) {
            node.renderPosition = node.position;
          }
          _initialArrangementPending = false;
          invalidateEdgeGeometry();
        } catch (error, stack) {
          if (!mounted) return;
          _initialArrangementError = error;
          FlutterError.reportError(
            FlutterErrorDetails(
              exception: error,
              stack: stack,
              library: 'dgramz',
              context: ErrorDescription('while arranging the initial diagram'),
            ),
          );
          invalidateEdgeGeometry();
        }
      }();
    });
    WidgetsBinding.instance.ensureVisualUpdate();
  }

  @override
  IntegratedArrangement? get arrangeWithBackend =>
      widget.arrangementBackend == null ? null : _arrangeWithBackend;

  Future<CoordinatedLayoutResult?> _arrangeWithBackend(
    LayoutRequest request,
    bool Function() cancelled,
  ) async {
    _cancelArrangement();
    _initialArrangementError = null;
    final cancellation = Completer<void>();
    _arrangementCancellation = cancellation;
    final owner = controller;
    final graph = owner.sceneGraph;
    final backend = widget.arrangementBackend!;
    final configuration = List<Object?>.of(geometryConfiguration);
    _arrangementConfiguration = configuration;
    int? measurementRevision;
    bool stale() =>
        !mounted ||
        cancelled() ||
        cancellation.isCompleted ||
        !identical(owner.sceneGraph, graph) ||
        (measurementRevision != null &&
            measurementRevision != labelMeasurementRevision) ||
        !listEquals(configuration, geometryConfiguration);
    void invalidate() {
      if (stale()) _cancelArrangement();
    }

    owner.addListener(invalidate);
    try {
      final description = (widget.relationships ?? GraphRelationships<E>())
          .describe(
            RelationshipContext(
              document: owner.sceneDocument,
              visibleIds: owner.visibleIds,
              collapsedIds: owner.collapsedIds,
            ),
          );
      final logical = [
        for (final r in description)
          EdgeInfo<E>(
            id: r.id,
            type: r.type,
            source: owner.nodeById(r.source)!,
            target: owner.nodeById(r.target)!,
            orientation: request.orientation,
            points: const [],
            baseStyle: r.style,
            drawArrow: r.drawArrow,
            decoration: r.decoration,
            data: r.data,
          ),
      ];
      final sizes = await measureArrangementLabels(logical);
      if (stale()) return null;
      measurementRevision = labelMeasurementRevision;
      final labels = EdgeLabelState<E>().expand(logical, widget.edgeLabels);
      if (labels.any(
        (label) =>
            sizes.containsKey(label.id) &&
            (label.label?.config ?? widget.edgeLabelConfig).rotation !=
                EdgeLabelRotation.none,
      )) {
        throw UnsupportedError(
          'Integrated arrangement currently requires horizontal edge labels.',
        );
      }
      final job = backend.start(
        ArrangementRequest(
          layout: request,
          relationships: description,
          ports: {
            for (final id in request.graph.nodeIds)
              id: List<DiagramPort>.of(
                (widget.ports ?? owner.portsFor)(owner.nodeById(id)!.data),
              ),
          },
          labelSizes: sizes,
          labelEdges: {
            for (final label in labels)
              if (sizes.containsKey(label.id)) label.id: label.relationshipId,
          },
          labelConfigs: {
            for (final label in labels)
              if (sizes.containsKey(label.id))
                label.id: label.label?.config ?? widget.edgeLabelConfig,
          },
          obstacles: widget.routingObstacles,
        ),
      );
      _arrangementJob = job;
      final candidate = await Future.any<LayoutResult?>([
        job.result,
        cancellation.future.then((_) => null),
      ]);
      if (candidate == null || stale()) return null;
      if (candidate.geometry == null) {
        throw StateError(
          'An arrangement backend must return routes and labels.',
        );
      }
      if (candidate.positions.length != request.graph.nodeIds.length ||
          !request.graph.nodeIds.every(candidate.positions.containsKey)) {
        throw StateError(
          'An arrangement backend must position every visible node exactly once.',
        );
      }
      if (!mapEquals(candidate.geometry!.labelSizes, sizes)) {
        throw StateError(
          'An arrangement backend must preserve every measured label and its dimensions.',
        );
      }
      final feedback = await _evaluateCandidate(
        candidate,
        measuredOverride: sizes,
      );
      if (stale()) return null;
      acceptArrangementLabelMeasurements(sizes);
      if (_initialArrangementPending) {
        WidgetsBinding.instance.addPostFrameCallback((_) {
          if (!mounted ||
              !identical(controller.lastArrangement?.layout, candidate)) {
            return;
          }
          layoutAnimationController.stop();
          for (final node in controller.visibleNodes) {
            node.renderPosition = node.position;
          }
          _initialArrangementPending = false;
          invalidateEdgeGeometry();
        });
      }
      return CoordinatedLayoutResult(candidate, feedback, 1);
    } on LayoutCancelled {
      return null;
    } on GeometryCancelled {
      return null;
    } finally {
      owner.removeListener(invalidate);
      if (identical(_arrangementCancellation, cancellation)) {
        _arrangementCancellation = null;
        _arrangementJob = null;
        _arrangementConfiguration = null;
      }
    }
  }

  RoutingSession? _routingSession, _paintingSession;
  List<Object?>? _paintingConfiguration, _paintingKey;
  Future<void>? _paintingTask;
  LayoutResult? _paintedCandidate;
  Object? _paintingError;
  IncrementalRouteSnapshot? _settledRouteSnapshot;
  IncrementalBranchSnapshot? _settledBranchSnapshot;
  List<Object?>? _settledRouteConfiguration;
  Object? _settledLayout;

  /// Records accepted geometry as the starting point for the next local edit.
  void _settle(
    IncrementalRouteSnapshot? routes,
    List<Object?> configuration, [
    IncrementalBranchSnapshot? branches,
  ]) {
    _settledRouteSnapshot = routes;
    _settledBranchSnapshot = branches;
    _settledRouteConfiguration = configuration;
    _settledLayout = controller.lastLayout;
  }

  /// Accepted routes describe one arrangement. After another layout, undo or a
  /// controller change, their detours may surround nodes that are gone.
  bool get _settledIsCurrent =>
      _settledRouteSnapshot != null &&
      identical(_settledLayout, controller.lastLayout);

  Map<String, EdgeRoute>? _integratedSeeds() {
    final arranged = controller.lastArrangement?.layout;
    final prepared = arranged == null ? null : _preparedGeometry[arranged];
    if (arranged?.geometry == null ||
        prepared == null ||
        !identical(prepared.graph, controller.sceneGraph) ||
        !listEquals(prepared.configuration, geometryConfiguration)) {
      return null;
    }
    return {
      for (final entry in arranged!.geometry!.routes.entries)
        entry.key: EdgeRoute(entry.value),
    };
  }

  @override
  Future<void> get pendingEdgeGeometry async {
    final initial = _initialArrangementTask;
    if (initial != null) await initial;
    if (_initialArrangementError != null) throw _initialArrangementError!;
    await _paintingTask;
    if (_paintingError != null) throw _paintingError!;
  }

  @override
  bool deferEdgeGeometry(Size size) {
    if (_initialArrangementPending && widget.arrangementBackend != null) {
      return true;
    }
    final threshold = widget.backgroundRoutingThreshold;
    if (threshold != null && threshold < 0) {
      throw ArgumentError.value(
        threshold,
        'backgroundRoutingThreshold',
        'Must be nonnegative or null',
      );
    }
    if (threshold == null ||
        controller.sceneGraph.edges.length < threshold ||
        controller.draggedNodeId != null ||
        controller.visibleNodes.any((n) => n.position != n.renderPosition)) {
      _paintingSession?.cancel();
      return false;
    }
    final key = <Object?>[
      controller.sceneGraph,
      ...geometryConfiguration,
      for (final n in controller.visibleNodes)
        (controller.idProvider(n.data), n.renderPosition, n.size),
      for (final e in measuredLabelSizes.entries) (e.key, e.value),
    ];
    if (listEquals(key, _paintingKey)) return true;
    _paintingSession?.cancel();
    _paintingKey = key;
    _paintingError = null;
    final candidate = LayoutResult(
      positions: {
        for (final n in controller.visibleNodes)
          controller.idProvider(n.data): n.renderPosition,
      },
      sizes: {
        for (final n in controller.visibleNodes)
          controller.idProvider(n.data): n.size,
      },
      feedbackEdges: controller.lastLayout?.feedbackEdges ?? {},
    );
    _paintingTask = _evaluateCandidate(candidate, background: true)
        .then<void>((_) {
          if (!mounted || !identical(_paintingKey, key)) return;
          _paintedCandidate = candidate;
          invalidateEdgeGeometry();
        })
        .catchError((Object error, StackTrace stack) {
          if (!mounted || !identical(_paintingKey, key)) return;
          if (error is GeometryCancelled) {
            _paintingKey = null;
          } else {
            _paintingError = error;
            FlutterError.reportError(
              FlutterErrorDetails(
                exception: error,
                stack: stack,
                library: 'dgramz',
                context: ErrorDescription(
                  'while routing a scene in the background',
                ),
              ),
            );
          }
          invalidateEdgeGeometry();
        });
    return true;
  }

  List<Object?>? _routingConfiguration;
  final _preparedGeometry =
      Expando<
        ({
          List<Object?> configuration,
          Object graph,
          LabelRoutingResult<E> result,
          SceneCoordinates coordinates,
          Map<String, Size> labelSizes,
          Map<String, Size> nodeSizes,
          IncrementalRouteSnapshot? routes,
          IncrementalBranchSnapshot? branches,
          EdgeLabelState<E> labelState,
        })
      >();

  @override
  Future<RoutingFeedback> Function(LayoutResult) get evaluateLayout =>
      _evaluateCandidate;

  Future<RoutingFeedback> _evaluateCandidate(
    LayoutResult candidate, {
    bool background = false,
    Map<String, Size>? measuredOverride,
  }) async {
    final owner = controller;
    final diagram = widget;
    final configuration = List<Object?>.of(geometryConfiguration);
    final measured = measuredOverride ?? measuredLabelSizes;
    final session = RoutingSession();
    if (background) {
      _paintingConfiguration = configuration;
      _paintingSession?.cancel();
      _paintingSession = session;
    } else {
      _routingConfiguration = configuration;
      _routingSession?.cancel();
      _routingSession = session;
    }
    final graph = owner.sceneGraph;
    final before = {
      for (final n in owner.visibleNodes)
        owner.idProvider(n.data): (n.position, n.size),
    };
    void invalidate() {
      if (!identical(owner.sceneGraph, graph) ||
          owner.visibleNodes.length != before.length ||
          !listEquals(configuration, geometryConfiguration) ||
          owner.visibleNodes.any(
            (n) => before[owner.idProvider(n.data)] != (n.position, n.size),
          )) {
        session.cancel();
      }
    }

    owner.addListener(invalidate);
    try {
      final nodes = {
        for (final n in owner.visibleNodes)
          owner.idProvider(n.data): Node<E>(
            data: n.data,
            size: n.size,
            renderPosition: candidate.positions[owner.idProvider(n.data)]!,
            position: candidate.positions[owner.idProvider(n.data)]!,
          ),
      };
      final orientation = owner.orientation;
      final groups = owner.sceneGraph.groups;
      final groupBounds = _groupBounds(nodes);
      final ports = {
        for (final e in nodes.entries)
          e.key: List<DiagramPort>.of(
            (diagram.ports ?? owner.portsFor)(e.value.data),
          ),
      };
      final description = (diagram.relationships ?? GraphRelationships<E>())
          .describe(
            RelationshipContext(
              document: owner.sceneDocument,
              visibleIds: owner.visibleIds,
              collapsedIds: owner.collapsedIds,
              feedbackEdges: candidate.feedbackEdges,
            ),
          );
      final labels = EdgeLabelState<E>();
      final coordinates = SceneCoordinates(candidate.bounds, TextDirection.ltr);
      final size = candidate.bounds.size;
      // Each candidate owns its cache. Label retries keep unaffected routes,
      // while discarded candidates cannot contaminate another solve.
      final candidateRouter = diagram.incrementalRouting
          ? IncrementalRouter(diagram.router)
          : null;
      if (background &&
          candidateRouter != null &&
          _settledIsCurrent &&
          listEquals(configuration, _settledRouteConfiguration)) {
        candidateRouter.restore(_settledRouteSnapshot!);
        candidateRouter.retain(description.map((e) => e.id).toSet());
      }
      // Whole bundles are cached like routes, and handed to the surface so that
      // the first drag does not have to rebuild every branch at once.
      final candidateBranches = diagram.incrementalRouting
          ? IncrementalBranchRouter(
              diagram.branchRouter ??
                  BranchRouter(clearance: diagram.router.preferredClearance),
            )
          : null;
      if (background &&
          candidateBranches != null &&
          _settledBranchSnapshot != null &&
          _settledIsCurrent &&
          listEquals(configuration, _settledRouteConfiguration)) {
        candidateBranches.restore(_settledBranchSnapshot!);
      }
      final branchSnapshots = Expando<IncrementalBranchSnapshot>();
      final routeSnapshots = Expando<IncrementalRouteSnapshot>();
      var seeds = candidateRouter != null && !_settledIsCurrent
          ? _integratedSeeds()
          : null;
      Future<List<EdgeInfo<E>>> route(Map<String, Rect> obstacles) async {
        final initialSeeds = seeds;
        candidateBranches?.beginScene();
        seeds = null;
        final routed =
            (await RelationshipLayout(
                  router: candidateRouter ?? diagram.router,
                  branchRouter: candidateBranches ?? diagram.branchRouter,
                ).buildAsync(
                  session: session,
                  relationships: description,
                  nodes: nodes,
                  orientation: orientation,
                  idProvider: owner.idProvider,
                  canvasSize: size,
                  ports: (value) => ports[owner.idProvider(value)]!,
                  routingObstacles: diagram.routingObstacles,
                  labelObstacles: {
                    for (final entry in obstacles.entries)
                      entry.key: coordinates.rectToDocument(entry.value),
                  },
                  labelOwners: labels.owners,
                  groupBounds: groupBounds,
                  groups: groups,
                  boundaryRouting: diagram.boundaryRouting,
                  seededRoutes: initialSeeds,
                ))
                .map(
                  (edge) => transformRelationship(edge, coordinates.toCanvas),
                )
                .toList();
        if (candidateRouter != null) {
          routeSnapshots[routed] = candidateRouter.snapshot();
        }
        if (candidateBranches != null) {
          candidateBranches.endScene();
          branchSnapshots[routed] = candidateBranches.snapshot();
        }
        return routed;
      }

      // A measured-label update does not change routing inputs. Prefer the
      // accepted arrangement over an older painted scene, and reuse geometry
      // only when every layout/routing dependency matches exactly.
      final previousCandidate = _paintedCandidate ?? owner.lastLayout;
      var previous = previousCandidate == null
          ? null
          : _preparedGeometry[previousCandidate];
      var reuseRoutes = false;
      for (final prior in [
        owner.lastArrangement?.layout,
        _paintedCandidate,
        owner.lastLayout,
      ]) {
        final prepared = prior == null ? null : _preparedGeometry[prior];
        if (prepared == null ||
            !identical(prepared.graph, graph) ||
            (!background && !mapEquals(prepared.labelSizes, measured)) ||
            !listEquals(prepared.configuration, configuration) ||
            prepared.coordinates.bounds != coordinates.bounds ||
            !mapEquals(prior!.positions, candidate.positions) ||
            !setEquals(prior.feedbackEdges, candidate.feedbackEdges) ||
            !mapEquals(prepared.nodeSizes, {
              for (final e in nodes.entries) e.key: e.value.size,
            })) {
          continue;
        }
        previous = prepared;
        reuseRoutes = true;
        break;
      }
      final integrated = candidate.geometry;
      if (integrated != null) {
        if (integrated.routes.length != description.length ||
            !description.every((r) => integrated.routes.containsKey(r.id)) ||
            description.any(
              (r) =>
                  r.bundleId != null ||
                  r.sourceJunction != null ||
                  r.sourceAnchor is RouteAttachment ||
                  r.targetAnchor is RouteAttachment ||
                  r.sourceAnchor is GroupAttachment ||
                  r.targetAnchor is GroupAttachment,
            ) ||
            groups.isNotEmpty) {
          throw UnsupportedError(
            'Integrated geometry must match independent relationships; '
            'shared branches, route attachments and groups need backend support.',
          );
        }
        if (!mapEquals(
          integrated.labelSizes,
          diagram.edgeLabelBuilder == null ? <String, Size>{} : measured,
        )) {
          throw const GeometryCancelled();
        }
      }
      final initial = integrated != null
          ? [
              for (final r in description)
                EdgeInfo<E>(
                  id: r.id,
                  type: r.type,
                  source: nodes[r.source]!,
                  target: nodes[r.target]!,
                  orientation: orientation,
                  points: integrated.routes[r.id]!
                      .map(coordinates.toCanvas)
                      .toList(),
                  baseStyle: r.style,
                  drawArrow: r.drawArrow,
                  decoration: r.decoration,
                  data: r.data,
                ),
            ]
          : reuseRoutes
          ? previous!.result.edges
          : await route(const {});
      if (reuseRoutes && previous!.routes != null) {
        routeSnapshots[initial] = previous.routes!;
        candidateRouter?.restore(previous.routes!);
      }
      if (reuseRoutes && previous!.branches != null) {
        branchSnapshots[initial] = previous.branches!;
        candidateBranches?.restore(previous.branches!);
      }
      final nodeBounds = nodes.values
          .map((n) => coordinates.rectToCanvas(n.renderPosition & n.size))
          .toList();
      final initialStrokes = EdgeStrokePlan<E>.build(
        geometry: initial,
        linePaint: diagram.linePaint,
        style: diagram.edgeStyleProvider,
      );
      final fixed =
          (background || reuseRoutes) &&
              previous != null &&
              identical(previous.graph, graph) &&
              listEquals(previous.configuration, configuration)
          ? previous.labelState.preserve(
              labels: labels.expand(initial, diagram.edgeLabels),
              routes: initial,
              settings: configuration,
              sizes: measured,
              placements: previous.result.labels,
              // Extent changes do not move the document's unchanged labels.
              // Translate their canvas projection before dependency/safety checks.
              translation:
                  previous.coordinates.bounds.topLeft -
                  coordinates.bounds.topLeft,
              graphSize: size,
              nodeBounds: nodeBounds,
              config: diagram.edgeLabelConfig,
              physicalPaths: initialStrokes.physicalPaths,
            )
          : const <String, EdgeLabelPlacement>{};
      final result = await LabelRoutingOptimizer.solveAsync<E>(
        checkCancelled: () {
          if (session.isCancelled) throw const GeometryCancelled();
        },
        initial: initial,
        initialStrokes: initialStrokes,
        fixedLabels: integrated == null
            ? fixed
            : {
                for (final e in integrated.labels.entries)
                  e.key: EdgeLabelPlacement(
                    coordinates.toCanvas(e.value.center),
                    0,
                    coordinates.rectToCanvas(e.value),
                  ),
              },
        reroute: route,
        labelEdges: (edges) => labels.expand(edges, diagram.edgeLabels),
        labelSizes: diagram.edgeLabelBuilder == null ? {} : measured,
        nodeBounds: nodeBounds,
        graphSize: size,
        config: diagram.edgeLabelConfig,
        linePaint: diagram.linePaint,
        style: diagram.edgeStyleProvider,
        // Integrated engines already solve these together. Evaluate conflicts
        // without silently replacing their routes with a second engine.
        options: integrated == null
            ? diagram.labelRoutingOptions
            : const LabelRoutingOptions(maxPasses: 0),
      );
      if (measuredOverride == null &&
          !mapEquals(measured, measuredLabelSizes)) {
        throw const GeometryCancelled();
      }
      if (session.isCancelled) throw const GeometryCancelled();
      labels.commit(
        labels.expand(result.edges, diagram.edgeLabels),
        measured,
        configuration,
      );
      if (background) {
        // Save only the accepted label/routing pass, never a rejected retry.
        _settle(
          routeSnapshots[result.edges],
          configuration,
          branchSnapshots[result.edges],
        );
      }
      _preparedGeometry[candidate] = (
        configuration: configuration,
        graph: graph,
        result: result,
        coordinates: coordinates,
        labelSizes: measured,
        nodeSizes: {for (final e in nodes.entries) e.key: e.value.size},
        routes: routeSnapshots[result.edges],
        branches: branchSnapshots[result.edges],
        labelState: labels,
      );
      // A settled-scene refresh does not negotiate another placement. Avoid
      // computing a global placement objective whose feedback is discarded.
      if (background) {
        return RoutingFeedback(conflicts: result.remainingConflicts, cost: 0);
      }
      final quality = RouteQuality.measure([
        ...result.strokes.terminalPoints.values,
        ...result.strokes.sharedStrokes.map((stroke) => stroke.$1),
      ]);
      final needsRoom =
          result.remainingConflicts > 0 ||
          quality.crossings + quality.contacts > 0 ||
          quality.proximity > 0;
      return RoutingFeedback(
        conflicts: result.remainingConflicts,
        cost:
            quality.cost() +
            candidate.bounds.width * candidate.bounds.height * .0001,
        reservations: {
          if (needsRoom)
            for (final id in nodes.keys)
              id: const RoutingReservation(
                left: 8,
                top: 8,
                right: 8,
                bottom: 8,
              ),
        },
      );
    } finally {
      owner.removeListener(invalidate);
      if (identical(_routingSession, session)) _routingSession = null;
      if (identical(_paintingSession, session)) _paintingSession = null;
    }
  }

  Map<String, Rect> get sceneGroupBounds => _groupBounds({
    for (final node in controller.visibleNodes)
      controller.idProvider(node.data): node,
  });

  Map<String, Rect> _groupBounds(Map<String, Node<E>> nodes) {
    final result = <String, Rect>{};
    final groups = {for (final g in controller.sceneGraph.groups) g.id: g};
    var pending = groups.values.toList();
    while (pending.isNotEmpty) {
      final ready = pending
          .where(
            (g) => groups.values
                .where((child) => child.parentId == g.id)
                .every((child) => result.containsKey(child.id)),
          )
          .toList();
      if (ready.isEmpty) throw StateError('Invalid compound scene');
      for (final group in ready) {
        Rect? rect;
        for (final id in group.members.where(controller.visibleIds.contains)) {
          final node = nodes[id]!;
          final next = node.renderPosition & node.size;
          rect = rect?.expandToInclude(next) ?? next;
        }
        for (final child in groups.values.where(
          (child) => child.parentId == group.id,
        )) {
          final next = result[child.id]!;
          rect = rect?.expandToInclude(next) ?? next;
        }
        // Empty visible containers have no geometry.
        result[group.id] = rect?.inflate(32) ?? Rect.zero;
      }
      pending.removeWhere((g) => result.containsKey(g.id));
    }
    return result;
  }

  @override
  LabelRoutingResult<E>? preparedEdgeGeometry(Size size) {
    for (final arranged in [
      controller.lastArrangement?.layout,
      _paintedCandidate,
    ]) {
      final prepared = arranged == null ? null : _preparedGeometry[arranged];
      if (prepared != null &&
          identical(prepared.graph, controller.sceneGraph) &&
          listEquals(prepared.configuration, geometryConfiguration) &&
          (arranged!.geometry == null
              ? mapEquals(prepared.labelSizes, measuredLabelSizes)
              : _observedMeasurementsMatch(prepared.labelSizes)) &&
          prepared.nodeSizes.length == controller.visibleNodes.length &&
          controller.visibleNodes.every(
            (n) =>
                n.renderPosition ==
                    arranged.positions[controller.idProvider(n.data)] &&
                n.size == prepared.nodeSizes[controller.idProvider(n.data)],
          )) {
        _settle(prepared.routes, prepared.configuration, prepared.branches);
        Offset project(Offset point) =>
            sceneCoordinates.toCanvas(prepared.coordinates.toDocument(point));
        final result = prepared.result;
        final edges = result.edges
            .map(
              (edge) => transformRelationship(
                edge.copyWith(
                  source: controller.nodeById(
                    controller.idProvider(edge.source.data),
                  ),
                  target: controller.nodeById(
                    controller.idProvider(edge.target.data),
                  ),
                ),
                project,
              ),
            )
            .toList();
        final labels = {
          for (final e in result.labels.entries)
            e.key: EdgeLabelPlacement(
              project(e.value.position),
              Directionality.of(context) == TextDirection.rtl
                  ? -e.value.angle
                  : e.value.angle,
              sceneCoordinates.rectToCanvas(
                prepared.coordinates.rectToDocument(e.value.bounds),
              ),
            ),
        };
        return LabelRoutingResult(
          edges,
          EdgeStrokePlan<E>.build(
            geometry: edges,
            linePaint: widget.linePaint,
            style: widget.edgeStyleProvider,
          ),
          labels,
          result.remainingConflicts,
          result.passes,
          result.routeConflicts,
          result.placementConflicts,
        );
      }
    }
    return null;
  }

  List<Object?>? _descriptionKey;
  List<DiagramRelationship> _description = const [];

  /// Relationships depend on the document and visibility, never on positions.
  List<DiagramRelationship> _describeScene() {
    final feedback = controller.lastLayout?.feedbackEdges ?? const <String>{};
    final collapsed = controller.collapsedIds;
    final key = <Object?>[
      widget.relationships,
      controller.sceneDocument,
      controller.visibleIds,
      feedback,
    ];
    if (_descriptionKey == null ||
        !setEquals(_descriptionCollapsed, collapsed) ||
        !_identicalElements(_descriptionKey!, key)) {
      _descriptionKey = key;
      _descriptionCollapsed = collapsed;
      _description = List.unmodifiable(
        (widget.relationships ?? GraphRelationships<E>()).describe(
          RelationshipContext(
            document: controller.sceneDocument,
            visibleIds: controller.visibleIds,
            collapsedIds: collapsed,
            feedbackEdges: feedback,
          ),
        ),
      );
    }
    return _description;
  }

  Set<String> _descriptionCollapsed = const {};
  static bool _identicalElements(List<Object?> a, List<Object?> b) {
    for (var i = 0; i < a.length; i++) {
      if (!identical(a[i], b[i])) return false;
    }
    return true;
  }

  Map<String, (EdgeInfo<E>, EdgeInfo<E>)> _projected = {};
  SceneCoordinates? _projection;

  /// Projects a document edge onto the canvas. An edge whose route and content
  /// did not change keeps its identity, so later stages can skip it.
  EdgeInfo<E> _projectEdge(EdgeInfo<E> edge) {
    final coordinates = sceneCoordinates, projection = _projection;
    if (projection == null || !projection.projectsLike(coordinates)) {
      _projection = coordinates;
      _projected = {};
    }
    final old = _projected[edge.id];
    if (old != null && _sameEdge(old.$1, edge)) return old.$2;
    final result = transformRelationship(edge, coordinates.toCanvas);
    _projected[edge.id] = (edge, result);
    return result;
  }

  static bool _sameEdge<E>(EdgeInfo<E> a, EdgeInfo<E> b) {
    if (!identical(a.source, b.source) ||
        !identical(a.target, b.target) ||
        a.type != b.type ||
        a.orientation != b.orientation ||
        a.drawArrow != b.drawArrow ||
        !identical(a.baseStyle, b.baseStyle) ||
        !identical(a.decoration, b.decoration) ||
        a.sourceJunction != null ||
        b.sourceJunction != null ||
        a.sharedPaths.length != b.sharedPaths.length ||
        !listEquals(a.points, b.points) ||
        !listEquals(a.branchPoints, b.branchPoints) ||
        !mapEquals(a.data, b.data)) {
      return false;
    }
    for (var i = 0; i < a.sharedPaths.length; i++) {
      final p = a.sharedPaths[i], q = b.sharedPaths[i];
      if (p.id != q.id ||
          !identical(p.style, q.style) ||
          !listEquals(p.points, q.points)) {
        return false;
      }
    }
    return true;
  }

  @override
  List<EdgeInfo<E>> buildEdgeGeometry(
    Size size, {
    Map<String, Rect> labelObstacles = const {},
  }) {
    final description = _describeScene();
    Map<String, EdgeRoute>? seeds;
    if (_incrementalRouter == null ||
        !identical(_incrementalRouter!.delegate, widget.router) ||
        !identical(_lastRoutedLayout, controller.lastLayout)) {
      _incrementalRouter = IncrementalRouter(widget.router);
      _synchronousSnapshot = null;
      _lastRoutedLayout = controller.lastLayout;
      if (widget.incrementalRouting) seeds = _integratedSeeds();
    }
    // Continue from the accepted worker/arrangement routes on the first local
    // edit. Request signatures and obstacle checks still invalidate dirty edges.
    if (widget.incrementalRouting &&
        _settledIsCurrent &&
        !identical(_synchronousSnapshot, _settledRouteSnapshot) &&
        listEquals(_settledRouteConfiguration, geometryConfiguration)) {
      _incrementalRouter!.restore(_settledRouteSnapshot!);
      _synchronousSnapshot = _settledRouteSnapshot;
    }
    if (_incrementalBranches == null ||
        !identical(_previousBranchRouter, widget.branchRouter) ||
        _previousBranchClearance != widget.router.preferredClearance) {
      _incrementalBranches = IncrementalBranchRouter(
        widget.branchRouter ??
            BranchRouter(clearance: widget.router.preferredClearance),
      );
      _previousBranchRouter = widget.branchRouter;
      _previousBranchClearance = widget.router.preferredClearance;
    }
    if (widget.incrementalRouting &&
        _settledBranchSnapshot != null &&
        _settledIsCurrent &&
        !identical(_adoptedBranches, _settledBranchSnapshot) &&
        listEquals(_settledRouteConfiguration, geometryConfiguration)) {
      _incrementalBranches!.restore(_settledBranchSnapshot!);
      _adoptedBranches = _settledBranchSnapshot;
    }
    _incrementalBranches!.beginScene();
    _incrementalRouter!.provisional = isGeometryInteractive;
    _incrementalRouter!.retain(description.map((e) => e.id).toSet());
    final geometry =
        RelationshipLayout(
              router: widget.incrementalRouting
                  ? _incrementalRouter!
                  : widget.router,
              branchRouter: widget.incrementalRouting
                  ? _incrementalBranches!
                  : widget.branchRouter,
            )
            .build(
              relationships: description,
              nodes: {
                for (final n in controller.visibleNodes)
                  controller.idProvider(n.data): n,
              },
              orientation: controller.orientation,
              idProvider: controller.idProvider,
              canvasSize: size,
              textDirection: TextDirection.ltr,
              ports: widget.ports ?? controller.portsFor,
              routingObstacles: widget.routingObstacles,
              labelOwners: labelOwners,
              labelObstacles: {
                for (final e in labelObstacles.entries)
                  e.key: sceneCoordinates.rectToDocument(e.value),
              },
              groupBounds: sceneGroupBounds,
              groups: controller.sceneGraph.groups,
              boundaryRouting: widget.boundaryRouting,
              seededRoutes: seeds,
            )
            .map(_projectEdge)
            .toList();
    if (labelObstacles.isEmpty) {
      _projected = {for (final e in geometry) e.id: _projected[e.id]!};
    }
    _routeCandidates[geometry] = _incrementalRouter!.snapshot();
    _incrementalBranches!.endScene();
    _branchCandidates[geometry] = _incrementalBranches!.snapshot();
    return geometry;
  }

  @override
  void paintBackground(Canvas canvas, Size size) {
    if (!isExporting && widget.editor != null) {
      for (final edge in resolveEdgeGeometry(size)) {
        if (!widget.editor!.selectedEdges.contains(edge.id)) continue;
        final path = Path();
        for (final points in [
          edge.points,
          ...edge.sharedPaths.map((s) => s.points),
        ]) {
          if (points.isEmpty) continue;
          path.moveTo(points.first.dx, points.first.dy);
          for (final p in points.skip(1)) {
            path.lineTo(p.dx, p.dy);
          }
        }
        canvas.drawPath(
          path,
          Paint()
            ..color = const Color(0x775277bb)
            ..strokeWidth = 7
            ..style = PaintingStyle.stroke,
        );
      }
    }
    final bounds = sceneGroupBounds;
    for (final group in controller.sceneGraph.groups) {
      var rect = bounds[group.id];
      if (rect == null ||
          rect.isEmpty ||
          (sceneViewport != null && !sceneViewport!.overlaps(rect))) {
        continue;
      }
      rect = sceneCoordinates.rectToCanvas(rect);
      canvas.drawRRect(
        RRect.fromRectAndRadius(rect, const Radius.circular(16)),
        Paint()..color = const Color(0x0c52796f),
      );
      canvas.drawRRect(
        RRect.fromRectAndRadius(rect, const Radius.circular(16)),
        Paint()
          ..color = const Color(0x4452796f)
          ..style = PaintingStyle.stroke,
      );
      final label = TextPainter(
        text: TextSpan(
          text: group.label,
          style: const TextStyle(fontSize: 11, color: Color(0xff52796f)),
        ),
        textDirection: Directionality.of(context),
      )..layout(maxWidth: rect.width);
      label.paint(canvas, rect.topLeft + const Offset(12, 8));
      label.dispose();
    }
  }

  @override
  void onNodeDrop(Node<E> node, Node<E> target) =>
      widget.onDrop?.call(node.data, target.data);
}
