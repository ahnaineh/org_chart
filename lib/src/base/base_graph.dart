import '../common/edge_label_visibility.dart';
import '../diagram/routing/relationship_branches.dart';
import '../diagram/view/scene_coordinates.dart';
import '../diagram/view/scene_viewport.dart';
import 'dart:math' as math;

import '../common/diagram_drag_region.dart';
import '../diagram/layout_coordination.dart';
import '../diagram/layout.dart';
import 'package:flutter/foundation.dart';
import '../diagram/view/flutter_diagram_view.dart';
import '../diagram/view/diagram_view.dart';
import '../diagram/view/diagram_actions.dart';
import '../diagram/routing/edge_router.dart';
import '../diagram/editing/diagram_tools.dart';
import '../diagram/connections/connection_policy.dart';
import '../common/edge_scene_painter.dart';
import '../common/edge_motion.dart';
import '../common/edge_crossings.dart';
import '../common/edge_route_transition.dart';
import 'package:flutter/scheduler.dart';
import '../common/edge_stroke_plan.dart';
import 'dart:async';

import 'package:custom_interactive_viewer/custom_interactive_viewer.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:dgramz/src/common/edge_path_renderer.dart';
import 'package:dgramz/src/common/node.dart';
import 'package:dgramz/src/base/base_controller.dart';
import 'package:dgramz/src/common/node_builder_details.dart';
import 'package:dgramz/src/common/edge_models.dart';
import 'graph_layout.dart';
import '../common/edge_label_layer.dart';
import '../common/measure_size.dart';
import '../diagram/worker/message_execution.dart';
import '../common/edge_label_layout.dart';
import '../common/edge_label_state.dart';
import '../common/label_routing_optimizer.dart';
import '../diagram/scene/scene_index.dart';

/// Base abstract graph widget that provides common functionality for all graph types
abstract class BaseGraph<E> extends StatefulWidget {
  /// The controller that manages the data and layout
  final BaseGraphController<E> controller;

  /// The builder function used to build the nodes
  final Widget Function(NodeBuilderDetails<E> details) builder;

  // Graph configurations
  final bool isDraggable;
  final bool isResizable;
  final List<DiagramTool> tools;
  final Map<LogicalKeySet, Intent> shortcuts;
  final Map<Type, Action<Intent>> actions;
  final Curve curve;
  final Duration duration;
  final bool touchDragAfterLongPress;
  final Paint linePaint;
  final double cornerRadius;
  final EdgeCrossings crossings;
  final GraphArrowStyle arrowStyle;
  final LineEndingType lineEndingType;
  final EdgeStyle Function(EdgeInfo<E> edge)? edgeStyleProvider;
  final Widget? Function(EdgeInfo<E> edge)? edgeLabelBuilder;
  final EdgeLabelConfig edgeLabelConfig;
  final EdgeLabelVisibility edgeLabelVisibility;
  final List<EdgeLabelSpec> Function(EdgeInfo<E>)? edgeLabels;
  final EdgeRouter router;
  final Duration edgeTransitionDuration;
  final void Function(ConnectionProblem)? onConnectionRejected;
  final EdgeMotion? Function(EdgeInfo<E>)? edgeMotionProvider;
  final LabelRoutingOptions labelRoutingOptions;

  // Callback functions
  final List<PopupMenuEntry<dynamic>> Function(E item)? optionsBuilder;
  final void Function(E item, dynamic value)? onOptionSelect;

  /// Callback to expose the interactive viewer controller
  final CustomInteractiveViewerController? viewerController;

  // Interactive viewer configurations
  final InteractionConfig? interactionConfig;
  final KeyboardConfig? keyboardConfig;
  final ZoomConfig? zoomConfig;
  final FocusNode? focusNode;

  BaseGraph({
    super.key,
    required this.controller,
    required this.builder,
    this.isDraggable = true,
    this.isResizable = false,
    this.shortcuts = const {},
    this.actions = const {},
    this.tools = const [
      ResizeNodeTool(),
      ReconnectEdgeTool(),
      EdgeWaypointTool(),
      ConnectNodesTool(),
      MoveNodeTool(),
      SelectNodeTool(),
    ],
    this.curve = Curves.elasticOut,
    this.touchDragAfterLongPress = false,
    this.duration = const Duration(milliseconds: 700),
    Paint? linePaint,
    this.optionsBuilder,
    this.onOptionSelect,
    this.arrowStyle = const SolidGraphArrow(),
    this.cornerRadius = 10.0,
    this.crossings = const EdgeCrossings(),
    this.lineEndingType = LineEndingType.arrow,
    this.edgeStyleProvider,
    this.edgeLabelBuilder,
    this.edgeLabels,
    this.edgeLabelConfig = const EdgeLabelConfig(),
    this.edgeLabelVisibility = const EdgeLabelVisibility(),
    this.router = const OrthogonalEdgeRouter(),
    this.edgeMotionProvider,
    this.edgeTransitionDuration = Duration.zero,
    this.onConnectionRejected,
    this.labelRoutingOptions = const LabelRoutingOptions(),
    this.viewerController,
    this.interactionConfig,
    this.keyboardConfig,
    this.zoomConfig,
    this.focusNode,
  }) : linePaint =
           linePaint ??
           (Paint()
             ..color = Colors.black
             ..strokeWidth = 0.5
             ..style = PaintingStyle.stroke
             ..strokeCap = StrokeCap.round);
}

/// Base state class for graph widgets
abstract class BaseGraphState<E, T extends BaseGraph<E>> extends State<T>
    with TickerProviderStateMixin {
  @protected
  List<Node<E>> overlapping = [];
  @protected
  String? draggedID;
  @protected
  Offset? panDownPosition;
  @protected
  late CustomInteractiveViewerController viewerController;

  // Drag operations state
  @protected
  Node<E>? lastDraggedNode;

  // Protected getters for subclasses
  @protected
  List<Node<E>> get overlappingNodes => overlapping;

  late final AnimationController _layoutAnimationController;
  late final AnimationController _visibilityAnimation;
  Set<String> _knownVisible = {};
  final Map<String, (Node<E>, Offset, String?)> _departingNodes = {};
  final Map<String, (EdgeInfo<E>, String?)> _departingEdges = {};

  late final ValueNotifier<int> _edgeRepaintNotifier;
  late final Listenable _edgeRepaintListenable;
  final GlobalKey _graphLayoutKey = GlobalKey();
  final GlobalKey _repaintBoundaryKey = GlobalKey();
  bool _hasCenteredGraph = false;
  SceneCoordinates get sceneCoordinates =>
      SceneCoordinates(controller.contentBounds, Directionality.of(context));
  late FocusNode _diagramFocus;
  late DiagramToolManager _tools;

  @protected
  AnimationController get layoutAnimationController =>
      _layoutAnimationController;

  @protected
  Listenable get edgeRepaintListenable => _edgeRepaintListenable;

  @protected
  GlobalKey get graphLayoutKey => _graphLayoutKey;

  @protected
  GlobalKey get repaintBoundaryKey => _repaintBoundaryKey;

  @protected
  void notifyEdgeRepaint() {
    _geometryCache = null;
    _edgeRepaintNotifier.value++;
  }

  @override
  void initState() {
    super.initState();
    _diagramFocus = widget.focusNode ?? FocusNode(debugLabel: 'Diagram');
    _layoutAnimationController = AnimationController(
      vsync: this,
      duration: widget.duration,
    );
    _visibilityAnimation =
        AnimationController(vsync: this, duration: widget.duration, value: 1)
          ..addListener(() {
            if (mounted) notifyEdgeRepaint();
          })
          ..addStatusListener((status) {
            if (status == AnimationStatus.completed &&
                mounted &&
                _departingNodes.isNotEmpty) {
              setState(() {
                _departingNodes.clear();
                _departingEdges.clear();
              });
              notifyEdgeRepaint();
            }
          });
    _knownVisible = controller.visibleIds;
    _edgeRepaintNotifier = ValueNotifier<int>(0);
    _edgeRepaintListenable = Listenable.merge([
      _layoutAnimationController,
      _visibilityAnimation,
      _edgeRepaintNotifier,
    ]);
    viewerController =
        widget.viewerController ?? CustomInteractiveViewerController();
    _labelsVisible.value = widget.edgeLabelVisibility.visibleAt(
      viewerController.scale,
      wasVisible: true,
    );
    viewerController.addListener(_labelZoomChanged);
    _initializeController();
    _initializeTools();
    _motionTicker = createTicker(
      (elapsed) =>
          _motionClock.value = _motionOffset + elapsed.inMicroseconds / 1000000,
    );
    _syncMotion();
  }

  final _labelsVisible = ValueNotifier<bool>(true);
  bool _labelZoomPending = false;

  void _labelZoomChanged() {
    final visible = widget.edgeLabelVisibility.visibleAt(
      viewerController.scale,
      wasVisible: _labelsVisible.value,
    );
    if (visible == _labelsVisible.value || _labelZoomPending) return;
    _labelZoomPending = true;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _labelZoomPending = false;
      if (!mounted) return;
      _labelsVisible.value = widget.edgeLabelVisibility.visibleAt(
        viewerController.scale,
        wasVisible: _labelsVisible.value,
      );
    });
    WidgetsBinding.instance.ensureVisualUpdate();
  }

  bool _reduceMotion = false;
  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    cancelArrangementLabelMeasurement();
    _labelMeasurementRevision++;
    _reduceMotion = MediaQuery.maybeOf(context)?.disableAnimations ?? false;
    if (_reduceMotion) _routeTransitions.finish();
    _syncMotion();
  }

  late final Ticker _motionTicker;
  final _motionClock = ValueNotifier<double>(0);
  final _motionRenderer = EdgeMotionRenderer();
  final _routeTransitions = EdgeRouteTransitions();
  double _motionOffset = 0;
  void _syncMotion() {
    final enabled =
        (widget.edgeMotionProvider != null || _routeTransitions.isAnimating) &&
        !_reduceMotion;
    if (enabled && !_motionTicker.isActive) {
      _motionOffset = _motionClock.value;
      _motionTicker.start();
    }
    if (!enabled && _motionTicker.isActive) _motionTicker.stop();
  }

  bool _exporting = false;
  bool get isExporting => _exporting;
  Future<void> _prepareExport() async {
    if (_exporting) throw StateError('An export is already in progress');
    if (!mounted) throw StateError('The diagram is detached');
    _exporting = true;
    try {
      setState(() {});
      // Measurement, routing and canvas bounds settle in separate frame phases.
      // Capture only after all three agree, including exports immediately after
      // a document edit and labels newly mounted by virtualization.
      var stable = 0;
      var revision = (_labelMeasurementRevision, controller.contentBounds);
      for (var frame = 0; frame < 12 && stable < 2; frame++) {
        await WidgetsBinding.instance.endOfFrame;
        await pendingEdgeGeometry;
        if (!mounted) {
          throw StateError('The diagram was detached during export');
        }
        final current = (_labelMeasurementRevision, controller.contentBounds);
        if (revision == current && !_paintBoundsScheduled) {
          stable++;
        } else {
          stable = 0;
          revision = current;
        }
      }
      if (stable < 2) {
        throw StateError('Scene geometry did not stabilize for export');
      }
    } catch (_) {
      _finishExport();
      rethrow;
    }
  }

  void _finishExport() {
    if (mounted) setState(() => _exporting = false);
  }

  void _initializeController() {
    widget.controller.addListener(_onControllerChanged);
    widget.controller.attachView(
      FlutterDiagramView(
        owner: this,
        layoutFeedback: evaluateLayout,
        arrangeWithBackendProvider: () => arrangeWithBackend,
        onCancelGeometry: cancelGeometry,
        boundary: _repaintBoundaryKey,
        beforeExport: _prepareExport,
        afterExport: _finishExport,
        viewer: viewerController,
        mapRect: (rect) {
          final canvas = sceneCoordinates.rectToCanvas(rect);
          return canvas.shift(
            sceneCoordinates.canvasOrigin + const Offset(8, 8),
          );
        },
        fit: () {
          if (!mounted || widget.controller.contentSize.isEmpty) return;
          final animate = _hasCenteredGraph;
          final viewport = context.size;
          if (viewport == null || viewport.width <= 0 || viewport.height <= 0) {
            return;
          }
          _hasCenteredGraph = true;
          final content = widget.controller.contentSize;
          viewerController.zoomToRegion(
            sceneCoordinates.canvasOrigin &
                Size(content.width + 16, content.height + 16),
            viewport,
            padding: math.min(
              20,
              math.min(viewport.width, viewport.height) / 4,
            ),
            animate: animate,
          );
        },
      ),
    );
  }

  void _initializeTools() {
    final editingController = widget.controller;
    _tools = DiagramToolManager(
      tools: widget.tools,
      context: DiagramToolContext(
        commands: editingController.commands,
        hitTestPort: portAt,
        portPosition: portPosition,
        onConnectionRejected: (problem) =>
            widget.onConnectionRejected?.call(problem),
        hitTestNode: (point) {
          for (final node in editingController.visibleNodes.reversed) {
            if ((node.renderPosition & node.size).contains(point)) {
              return editingController.idProvider(node.data);
            }
          }
          return null;
        },
        nodeIds: () => editingController.visibleIds,
        nodeBounds: (id) {
          final node = editingController.nodeById(id)!;
          return node.renderPosition & node.size;
        },
        onDrop: (id) {
          final node = editingController.nodeById(id)!;
          final targets = editingController.getOverlapping(node);
          if (targets.isNotEmpty) onNodeDrop(node, targets.first);
        },
      ),
      onChanged: () {
        draggedID = _tools.activeNodeId;
        editingController.draggedNodeId = draggedID;
        final node = draggedID == null
            ? null
            : editingController.nodeById(draggedID!);
        overlapping = node == null
            ? []
            : editingController.getOverlapping(node);
        lastDraggedNode = node;
        notifyEdgeRepaint();
        if (mounted) setState(() {});
      },
    );
  }

  (String, String)? portAt(Offset position) => null;
  Offset? portPosition(String nodeId, String portId) => null;
  void dispatchPointer(
    String id,
    DiagramPointerPhase phase, {
    DiagramPointerTarget target = DiagramPointerTarget.node,
    Offset delta = Offset.zero,
    Offset? globalPosition,
    String? portId,
    String? edgeId,
    int? waypointIndex,
  }) {
    final mapped = Directionality.of(context) == TextDirection.rtl
        ? Offset(-delta.dx, delta.dy)
        : delta;
    final box = _graphLayoutKey.currentContext?.findRenderObject();
    var position = globalPosition != null && box is RenderBox
        ? box.globalToLocal(globalPosition)
        : Offset.zero;
    if (box is RenderBox) position = sceneCoordinates.toDocument(position);
    _tools.dispatch(
      DiagramPointerEvent(
        nodeId: id,
        phase: phase,
        target: target,
        delta: mapped,
        position: position,
        altPressed: HardwareKeyboard.instance.isAltPressed,
        shiftPressed: HardwareKeyboard.instance.isShiftPressed,
        portId: portId,
        edgeId: edgeId,
        waypointIndex: waypointIndex,
      ),
    );
  }

  void _detachController(BaseGraphController<E> controller) {
    controller.removeListener(_onControllerChanged);
    controller.detachView(this);
  }

  void _onControllerChanged() {
    if (!mounted) return;
    _updateVisibilityTransition();
    notifyEdgeRepaint();
    _markGraphLayout();
    setState(() {});
  }

  String? _visibleAncestor(String id, Set<String> candidates) {
    final seen = <String>{id}, queue = <String>[id];
    for (var i = 0; i < queue.length; i++) {
      for (final edge in controller.sceneGraph.incoming[queue[i]] ?? []) {
        if (candidates.contains(edge.source)) return edge.source;
        if (seen.add(edge.source)) queue.add(edge.source);
      }
    }
    return null;
  }

  void _updateVisibilityTransition() {
    final next = controller.visibleIds;
    if (setEquals(next, _knownVisible)) return;
    final leaving = _knownVisible.difference(next),
        entering = next.difference(_knownVisible);
    final oldEdges = _geometryCache ?? <EdgeInfo<E>>[];
    for (final id in entering) {
      final node = controller.nodeById(id)!;
      final returning = _departingNodes.remove(id);
      final ancestor = _visibleAncestor(id, _knownVisible.intersection(next));
      if (returning != null) {
        final t = Curves.easeInOut.transform(_visibilityAnimation.value);
        final anchor =
            controller.nodeById(returning.$3 ?? '')?.renderPosition ??
            returning.$2;
        node.renderPosition = Offset.lerp(returning.$2, anchor, t)!;
      } else if (ancestor != null) {
        node.renderPosition = controller.nodeById(ancestor)!.renderPosition;
      }
    }
    _departingEdges.removeWhere(
      (id, entry) =>
          next.contains(controller.idProvider(entry.$1.source.data)) &&
          next.contains(controller.idProvider(entry.$1.target.data)),
    );
    if (widget.duration != Duration.zero) {
      final progress = Curves.easeInOut.transform(_visibilityAnimation.value);
      for (final entry in _departingNodes.entries.toList()) {
        final (node, start, ancestor) = entry.value;
        final anchor =
            controller.nodeById(ancestor ?? '')?.renderPosition ?? start;
        _departingNodes[entry.key] = (
          node,
          Offset.lerp(start, anchor, progress)!,
          ancestor,
        );
      }
      for (final id in leaving) {
        final node = controller.nodeById(id);
        if (node == null) continue;
        final ancestor = _visibleAncestor(id, next);
        final copy = Node<E>(
          data: node.data,
          size: node.size,
          position: node.position,
          renderPosition: node.renderPosition,
          requestedSize: node.requestedSize,
          hideNodes: node.hideNodes,
        );
        _departingNodes[id] = (copy, node.renderPosition, ancestor);
      }
      for (final edge in oldEdges) {
        final source = controller.idProvider(edge.source.data),
            target = controller.idProvider(edge.target.data);
        if (leaving.contains(source) || leaving.contains(target)) {
          _departingEdges[edge.id] = (
            edge,
            _visibleAncestor(leaving.contains(target) ? target : source, next),
          );
        }
      }
      _visibilityAnimation.forward(from: 0);
    } else {
      _departingNodes.clear();
      _departingEdges.clear();
    }
    _knownVisible = next;
  }

  List<EdgeInfo<E>> _exitGeometry(Size size) {
    if (isExporting) return [];
    final t = Curves.easeInOut.transform(_visibilityAnimation.value);
    return [
      for (final entry in _departingEdges.values)
        if (!controller.visibleIds.contains(
              controller.idProvider(entry.$1.target.data),
            ) ||
            !controller.visibleIds.contains(
              controller.idProvider(entry.$1.source.data),
            ))
          entry.$1.copyWith(
            points: entry.$1.points.map((point) {
              final node = controller.nodeById(entry.$2 ?? '');
              var anchor = node == null
                  ? point
                  : node.renderPosition +
                        Offset(node.size.width / 2, node.size.height / 2);
              if (node != null) anchor = sceneCoordinates.toCanvas(anchor);
              return Offset.lerp(point, anchor, t)!;
            }).toList(),
            branchPoints: entry.$1.points.map((point) {
              final node = controller.nodeById(entry.$2 ?? '');
              var anchor = node == null
                  ? point
                  : node.renderPosition +
                        Offset(node.size.width / 2, node.size.height / 2);
              if (node != null) anchor = sceneCoordinates.toCanvas(anchor);
              return Offset.lerp(point, anchor, t)!;
            }).toList(),
            sharedPaths: const [],
            baseStyle: entry.$1.baseStyle.merge(
              EdgeStyle(opacity: (entry.$1.baseStyle.opacity ?? 1) * (1 - t)),
            ),
            data: {...entry.$1.data, 'departing': true},
          ),
    ];
  }

  Widget _exitingNodeLayer() => Positioned.fill(
    child: IgnorePointer(
      child: ExcludeSemantics(
        child: AnimatedBuilder(
          animation: _visibilityAnimation,
          builder: (context, _) => LayoutBuilder(
            builder: (context, constraints) {
              final t = Curves.easeInOut.transform(_visibilityAnimation.value);
              return Stack(
                clipBehavior: Clip.none,
                children: [
                  for (final entry in _departingNodes.entries)
                    Builder(
                      builder: (context) {
                        final (node, start, ancestor) = entry.value;
                        final anchor =
                            controller
                                .nodeById(ancestor ?? '')
                                ?.renderPosition ??
                            start;
                        final position = Offset.lerp(start, anchor, t)!;
                        final painted = sceneCoordinates.rectToCanvas(
                          position & node.size,
                        );
                        return Positioned(
                          key: ValueKey('departing:${entry.key}'),
                          left: painted.left,
                          top: painted.top,
                          child: Opacity(
                            opacity: 1 - t,
                            child: SizedBox(
                              width: node.size.width,
                              height: node.size.height,
                              child: widget.builder(
                                NodeBuilderDetails(
                                  item: node.data,
                                  level: 0,
                                  hideNodes: ({hide, center = true}) {},
                                  nodesHidden: node.hideNodes,
                                  isBeingDragged: false,
                                  isOverlapped: false,
                                ),
                              ),
                            ),
                          ),
                        );
                      },
                    ),
                ],
              );
            },
          ),
        ),
      ),
    ),
  );

  void _markGraphLayout() {
    final RenderObject? renderObject = _graphLayoutKey.currentContext
        ?.findRenderObject();
    renderObject?.markNeedsLayout();
  }

  @override
  void dispose() {
    cancelArrangementLabelMeasurement();
    _arrangementMeasurement.dispose();
    _detachController(widget.controller);
    viewerController.removeListener(_labelZoomChanged);
    _labelsVisible.dispose();
    _tools.dispose();
    _motionTicker.dispose();
    _motionClock.dispose();
    widget.controller.draggedNodeId = null;
    if (widget.focusNode == null) _diagramFocus.dispose();
    if (widget.viewerController == null) {
      viewerController.dispose();
    }
    _visibilityAnimation.dispose();
    _layoutAnimationController.dispose();
    _edgeRepaintNotifier.dispose();
    super.dispose();
  }

  @override
  void didUpdateWidget(covariant T oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.controller != widget.controller ||
        oldWidget.edgeLabelBuilder != widget.edgeLabelBuilder ||
        oldWidget.edgeLabels != widget.edgeLabels ||
        oldWidget.edgeStyleProvider != widget.edgeStyleProvider ||
        oldWidget.edgeLabelConfig != widget.edgeLabelConfig) {
      _labelMeasurementRevision++;
      cancelArrangementLabelMeasurement();
    }
    if (oldWidget.controller != widget.controller) _lastEdgeGeometry = [];
    if (oldWidget.edgeTransitionDuration != widget.edgeTransitionDuration) {
      _routeTransitions.clear();
    }
    _syncMotion();
    if ((oldWidget.edgeLabelBuilder == null) !=
        (widget.edgeLabelBuilder == null)) {
      _geometryCache = null;
    }
    if (oldWidget.focusNode != widget.focusNode) {
      if (oldWidget.focusNode == null) _diagramFocus.dispose();
      _diagramFocus = widget.focusNode ?? FocusNode(debugLabel: 'Diagram');
    }
    if (oldWidget.duration != widget.duration) {
      _layoutAnimationController.duration = widget.duration;
      _visibilityAnimation.duration = widget.duration;
    }
    final toolsChanged =
        oldWidget.controller != widget.controller ||
        !listEquals(oldWidget.tools, widget.tools);
    if (toolsChanged) {
      _tools.dispose();
      oldWidget.controller.draggedNodeId = null;
      draggedID = null;
      overlapping = [];
      lastDraggedNode = null;
    }
    if (oldWidget.controller != widget.controller ||
        oldWidget.viewerController != widget.viewerController) {
      _detachController(oldWidget.controller);
      if (oldWidget.viewerController != widget.viewerController) {
        viewerController.removeListener(_labelZoomChanged);
        if (oldWidget.viewerController == null) viewerController.dispose();
        viewerController =
            widget.viewerController ?? CustomInteractiveViewerController();
        viewerController.addListener(_labelZoomChanged);
      }
      draggedID = null;
      overlapping = [];
      _hasCenteredGraph = false;
      _knownVisible = controller.visibleIds;
      _departingNodes.clear();
      _departingEdges.clear();
      _initializeController();
    }
    if (toolsChanged) _initializeTools();
    _labelZoomChanged();
  }

  @override
  Widget build(BuildContext context) {
    // Camera notifications update the transform, not the scene widget tree.
    // Document changes and virtualization refreshes rebuild this child through
    // the graph state; the viewer can reuse it between those changes.
    final scene = RepaintBoundary(
      key: repaintBoundaryKey,
      child: Padding(
        padding: const EdgeInsets.all(8.0),
        child: Stack(
          clipBehavior: Clip.none,
          children: buildGraphElements(context),
        ),
      ),
    );
    return Shortcuts(
      shortcuts: {
        LogicalKeySet(LogicalKeyboardKey.escape):
            const CancelDiagramToolIntent(),
        LogicalKeySet(LogicalKeyboardKey.control, LogicalKeyboardKey.keyZ):
            const UndoDiagramIntent(),
        LogicalKeySet(LogicalKeyboardKey.meta, LogicalKeyboardKey.keyZ):
            const UndoDiagramIntent(),
        LogicalKeySet(
          LogicalKeyboardKey.control,
          LogicalKeyboardKey.shift,
          LogicalKeyboardKey.keyZ,
        ): const RedoDiagramIntent(),
        LogicalKeySet(
          LogicalKeyboardKey.meta,
          LogicalKeyboardKey.shift,
          LogicalKeyboardKey.keyZ,
        ): const RedoDiagramIntent(),
        ...widget.shortcuts,
      },
      child: Actions(
        actions: {
          CancelDiagramToolIntent: CallbackAction<CancelDiagramToolIntent>(
            onInvoke: (_) {
              _tools.cancel();
              return null;
            },
          ),
          ExecuteDiagramCommandIntent:
              CallbackAction<ExecuteDiagramCommandIntent>(
                onInvoke: (intent) {
                  controller.commands.execute(intent.command);
                  return null;
                },
              ),
          UndoDiagramIntent: CallbackAction<UndoDiagramIntent>(
            onInvoke: (_) {
              if (_tools.isActive) {
                _tools.cancel();
              } else {
                controller.commands.undo();
              }
              return null;
            },
          ),
          RedoDiagramIntent: CallbackAction<RedoDiagramIntent>(
            onInvoke: (_) {
              if (!_tools.isActive) controller.commands.redo();
              return null;
            },
          ),
          ...widget.actions,
        },
        child: Stack(
          fit: StackFit.passthrough,
          children: [
            CustomInteractiveViewer.builder(
              controller: viewerController,
              interactionConfig:
                  widget.interactionConfig ?? const InteractionConfig(),
              keyboardConfig: widget.keyboardConfig ?? const KeyboardConfig(),
              zoomConfig: widget.zoomConfig ?? const ZoomConfig(),
              focusNode: _diagramFocus,
              viewportBuilder: (context, viewport) => buildViewport(
                SceneViewport(
                  viewport: viewport,
                  sceneOrigin: () => sceneCoordinates.canvasOrigin,
                  child: scene,
                ),
              ),
            ),
            Positioned.fill(
              child: ValueListenableBuilder<_ArrangementLabelMeasurement?>(
                valueListenable: _arrangementMeasurement,
                builder: (context, measurement, _) => Offstage(
                  child: ExcludeFocus(
                    child: TickerMode(
                      enabled: false,
                      child: Stack(
                        children: [
                          if (measurement != null)
                            for (final entry in measurement.widgets.entries)
                              Positioned(
                                key: ValueKey((measurement, entry.key)),
                                left: 0,
                                top: 0,
                                child: MeasureSize(
                                  onChange: (size) => _recordArrangementLabel(
                                    measurement,
                                    entry.key,
                                    size,
                                  ),
                                  child: entry.value,
                                ),
                              ),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget buildViewport(Widget child) => child;

  void cancelGeometry() {}

  FutureOr<RoutingFeedback> Function(LayoutResult)? get evaluateLayout => null;

  /// Optional surface backend arranging placement, routes, and labels together.
  IntegratedArrangement? get arrangeWithBackend => null;
  Map<String, Size> get measuredLabelSizes => Map.unmodifiable(_labelSizes);

  @protected
  int get labelMeasurementRevision => _labelMeasurementRevision;

  /// Adopts dimensions belonging to accepted arrangement geometry atomically.
  @protected
  void acceptArrangementLabelMeasurements(Map<String, Size> sizes) {
    _labelSizes
      ..clear()
      ..addAll(sizes);
  }

  final _edgeLabelLayerKey = GlobalKey<EdgeLabelLayerState<E>>();

  final _arrangementMeasurement = ValueNotifier<_ArrangementLabelMeasurement?>(
    null,
  );
  _ArrangementLabelMeasurement? _pendingArrangementMeasurement;

  /// Measures the actual label widgets before routing or placement exists.
  ///
  /// [edges] contains logical relationships; multi-label specifications are
  /// expanded using the same identities as visible labels. Measurement ignores
  /// viewport and zoom visibility, but respects hidden styles and null builders.
  /// Widgets receive the same unconstrained, unrotated layout as painted labels.
  /// No route computation, node layout, or visible-label cache is changed.
  /// The result describes the first completed layout; asynchronous label content
  /// (for example a network image) should reserve its dimensions in advance.
  ///
  /// Only one measurement is active. Replacement, cancellation, detachment, or
  /// changed builders/inherited layout dependencies throw [GeometryCancelled].
  Future<Map<String, Size>> measureArrangementLabels(
    List<EdgeInfo<E>> edges,
  ) async {
    if (!mounted) throw const GeometryCancelled();
    cancelArrangementLabelMeasurement();
    // Track the inherited values that determine ordinary text/widget sizing so
    // a change before measurement completes rejects the pending snapshot.
    DefaultTextStyle.of(context);
    Theme.of(context);
    MediaQuery.maybeOf(context);
    Directionality.of(context);
    final builder = widget.edgeLabelBuilder;
    if (builder == null) return const {};
    final labels = EdgeLabelState<E>().expand(edges, widget.edgeLabels);
    final widgets = <String, Widget>{};
    final ids = <String>{};
    for (final edge in labels) {
      if (!ids.add(edge.id)) {
        throw ArgumentError('Label IDs must be unique');
      }
      final style = edge.baseStyle.merge(widget.edgeStyleProvider?.call(edge));
      if (style.isHidden) continue;
      final label = builder(edge);
      if (label != null) widgets[edge.id] = label;
    }
    if (widgets.isEmpty) return const {};
    final measurement = _ArrangementLabelMeasurement(widgets);
    _pendingArrangementMeasurement = measurement;
    // Wait for any pending widget changes to finish layout before reading the
    // mounted labels. Cached callbacks may still describe the preceding frame.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted || _pendingArrangementMeasurement != measurement) return;
      final visibleSizes = _edgeLabelLayerKey.currentState?.mountedLabelSizes;
      for (final id in measurement.widgets.keys.toList()) {
        final size = visibleSizes?[id];
        if (size == null) continue;
        measurement.sizes[id] = size;
        measurement.widgets.remove(id);
      }
      if (measurement.widgets.isEmpty) {
        _finishArrangementMeasurement(measurement);
      } else {
        _arrangementMeasurement.value = measurement;
      }
      WidgetsBinding.instance.ensureVisualUpdate();
    });
    WidgetsBinding.instance.ensureVisualUpdate();
    return measurement.result.future;
  }

  /// Cancels an outstanding offstage measurement without changing scene state.
  void cancelArrangementLabelMeasurement() {
    final measurement = _pendingArrangementMeasurement;
    if (measurement == null) return;
    _pendingArrangementMeasurement = null;
    measurement.result.completeError(const GeometryCancelled());
    _clearArrangementMeasurement(measurement);
  }

  void _clearArrangementMeasurement(_ArrangementLabelMeasurement measurement) {
    void clear() {
      if (mounted && _arrangementMeasurement.value == measurement) {
        _arrangementMeasurement.value = null;
      }
    }

    if (SchedulerBinding.instance.schedulerPhase ==
        SchedulerPhase.persistentCallbacks) {
      WidgetsBinding.instance.addPostFrameCallback((_) => clear());
    } else {
      clear();
    }
  }

  void _recordArrangementLabel(
    _ArrangementLabelMeasurement measurement,
    String id,
    Size size,
  ) {
    if (!mounted || _pendingArrangementMeasurement != measurement) return;
    if (!size.width.isFinite || !size.height.isFinite) {
      _pendingArrangementMeasurement = null;
      measurement.result.completeError(
        StateError('Label "$id" did not produce a finite size'),
      );
      _clearArrangementMeasurement(measurement);
      return;
    }
    measurement.sizes[id] = size;
    if (measurement.sizes.length != measurement.count) return;
    _finishArrangementMeasurement(measurement);
  }

  void _finishArrangementMeasurement(_ArrangementLabelMeasurement measurement) {
    _clearArrangementMeasurement(measurement);
    // Offstage widgets must be detached before the caller can apply a layout
    // that mounts the same keyed widget in the visible layer.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted || _pendingArrangementMeasurement != measurement) return;
      _pendingArrangementMeasurement = null;
      measurement.result.complete(
        Map.unmodifiable({
          for (final entry in measurement.sizes.entries)
            if (!entry.value.isEmpty) entry.key: entry.value,
        }),
      );
    });
    WidgetsBinding.instance.ensureVisualUpdate();
  }

  void paintBackground(Canvas canvas, Size size) {}

  SceneCoordinates? _previousCoordinates;
  List<EdgeInfo<E>>? _geometryCache;
  EdgeStrokePlan<E>? _strokePlan;
  final Map<String, Size> _labelSizes = {};
  int _labelMeasurementRevision = 0;
  Map<String, EdgeLabelPlacement> _labelPlacements = {};
  List<Rect> _paintNodeBounds = [];
  List<Rect> _nodeBounds(Size size) => controller.visibleNodes
      .map((n) => sceneCoordinates.rectToCanvas(n.renderPosition & n.size))
      .toList();
  void _onLabelMeasured(String id, Size size) {
    if (!mounted || _labelSizes[id] == size) return;
    setState(() {
      if (size.isEmpty) {
        _labelSizes.remove(id);
      } else {
        _labelSizes[id] = size;
      }
      _labelMeasurementRevision++;
      _geometryCache = null;
    });
    notifyEdgeRepaint();
  }

  Size? _geometrySize;
  Object? _geometryGraph;
  List<Object?>? _geometryConfiguration;
  TextDirection? _geometryDirection;
  List<(Offset, Size)> _geometryNodes = [];

  SceneIndex<String>? _labelIndex;
  Rect? get sceneViewport => null;
  List<Object?> get geometryConfiguration => [
    widget.router,
    widget.edgeStyleProvider,
    widget.edgeLabelConfig,
    widget.edgeLabels,
    widget.edgeLabelBuilder != null,
    widget.labelRoutingOptions,
    widget.linePaint.color,
    widget.linePaint.strokeWidth,
    widget.linePaint.style,
    controller.orientation,
  ];
  Rect? visualViewport(Size size) {
    final rect = isExporting ? null : sceneViewport;
    return rect == null ? null : sceneCoordinates.rectToCanvas(rect);
  }

  final _labels = EdgeLabelState<E>();
  Map<String, String> get labelOwners => _labels.owners;
  List<EdgeInfo<E>> labelGeometry(List<EdgeInfo<E>> geometry) =>
      _labels.expand(geometry, widget.edgeLabels);

  List<EdgeInfo<E>> visibleLabelEdges(Size size) {
    final geometry = labelGeometry(resolveEdgeGeometry(size));
    final viewport = visualViewport(size);
    if (viewport == null) {
      return geometry.where((e) => e.data['departing'] != true).toList();
    }
    final ids = _labelIndex?.query(viewport).toSet() ?? <String>{};
    // Unmeasured labels are mounted lazily when their route enters the viewport.
    final edgeIds = _strokePlan!
        .inViewport(viewport)
        .edges
        .map((edge) => edge.id)
        .toSet();
    return [
      for (final edge in geometry)
        if (edge.data['departing'] != true &&
            (ids.contains(edge.id) ||
                (!_labelSizes.containsKey(edge.id) &&
                    edgeIds.contains(edge.relationshipId))))
          edge,
    ];
  }

  Rect? _scenePaintBounds;
  Rect? _pendingPaintBounds;
  bool _paintBoundsScheduled = false;

  void _updatePaintBounds(EdgeStrokePlan<E> strokes) {
    Rect? bounds;
    void include(Rect rect) {
      final document = sceneCoordinates.rectToDocument(rect);
      bounds = bounds?.expandToInclude(document) ?? document;
    }

    void path(List<Offset> points, double padding) {
      if (points.isEmpty) return;
      var rect = Rect.fromPoints(points.first, points.first);
      for (final point in points.skip(1)) {
        rect = rect.expandToInclude(Rect.fromPoints(point, point));
      }
      include(rect.inflate(padding));
    }

    final bridge = widget.crossings.style == EdgeCrossingStyle.bridge
        ? widget.crossings.radius
        : 0.0;
    for (final edge in strokes.edges) {
      final style = edge.baseStyle.merge(widget.edgeStyleProvider?.call(edge));
      final width = style.strokeWidth ?? widget.linePaint.strokeWidth;
      final motion = widget.edgeMotionProvider?.call(edge);
      final motionExtent = motion == null
          ? 0.0
          : math.max(motion.particleRadius, motion.width / 2);
      final ending =
          edge.drawArrow && widget.lineEndingType != LineEndingType.none
          ? defaultArrowHeadLength
          : 0.0;
      path(
        strokes.terminalPoints[edge.id] ?? edge.points,
        math.max(ending, math.max(bridge, motionExtent)) + width / 2,
      );
    }
    for (final stroke in strokes.sharedStrokes) {
      path(stroke.$1, bridge + stroke.$2.strokeWidth / 2);
    }
    for (final placement in _labelPlacements.values) {
      include(placement.bounds);
    }
    // Projection round trips can differ by a few ULPs. Keep the existing
    // canonical bounds for sub-precision changes instead of scheduling a new
    // frame that recomputes the same geometry indefinitely.
    final previous = _scenePaintBounds, next = bounds;
    if (previous != null &&
        next != null &&
        (previous.left - next.left).abs() <= precisionErrorTolerance &&
        (previous.top - next.top).abs() <= precisionErrorTolerance &&
        (previous.right - next.right).abs() <= precisionErrorTolerance &&
        (previous.bottom - next.bottom).abs() <= precisionErrorTolerance) {
      return;
    }
    _pendingPaintBounds = bounds;
    if (_scenePaintBounds == bounds || _paintBoundsScheduled) return;
    _paintBoundsScheduled = true;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _paintBoundsScheduled = false;
      if (!mounted || _scenePaintBounds == _pendingPaintBounds) return;
      setState(() => _scenePaintBounds = _pendingPaintBounds);
    });
  }

  Future<void> get pendingEdgeGeometry => Future.value();
  bool deferEdgeGeometry(Size size) => false;

  /// Nodes are following a pointer or animating towards their positions.
  bool get isGeometryInteractive =>
      !isExporting &&
      (controller.draggedNodeId != null ||
          controller.visibleNodes.any((n) => n.position != n.renderPosition));
  bool _geometryInteractive = false;
  void invalidateEdgeGeometry() {
    if (!mounted) return;
    setState(() => _geometryCache = null);
  }

  List<EdgeInfo<E>> _lastEdgeGeometry = [];
  LabelRoutingResult<E>? preparedEdgeGeometry(Size size) => null;

  List<EdgeInfo<E>> resolveEdgeGeometry(Size size) {
    final coordinates = sceneCoordinates;
    final previous = _previousCoordinates;
    if (previous != null &&
        (previous.bounds != coordinates.bounds ||
            previous.direction != coordinates.direction)) {
      final delta =
          coordinates.toCanvas(Offset.zero) - previous.toCanvas(Offset.zero);
      if (previous.direction == coordinates.direction && delta != Offset.zero) {
        _routeTransitions.translate(delta);
        _labels.translatePaths(delta);
        for (final id in _departingEdges.keys.toList()) {
          final entry = _departingEdges[id]!;
          _departingEdges[id] = (
            transformRelationship(entry.$1, (p) => p + delta),
            entry.$2,
          );
        }
      }
      Offset project(Offset p) => coordinates.toCanvas(previous.toDocument(p));
      _lastEdgeGeometry = _lastEdgeGeometry
          .map((e) => transformRelationship(e, project))
          .toList();
      _labelPlacements = {
        for (final e in _labelPlacements.entries)
          e.key: EdgeLabelPlacement(
            project(e.value.position),
            previous.direction == coordinates.direction
                ? e.value.angle
                : -e.value.angle,
            coordinates.rectToCanvas(previous.rectToDocument(e.value.bounds)),
          ),
      };
      _strokePlan = EdgeStrokePlan<E>.build(
        geometry: _lastEdgeGeometry,
        linePaint: widget.linePaint,
        style: widget.edgeStyleProvider,
      );
      _geometryCache = null;
    }
    _previousCoordinates = coordinates;

    final nodes = controller.visibleNodes
        .map((n) => (n.renderPosition, n.size))
        .toList();
    final direction = Directionality.of(context);
    final interactive = isGeometryInteractive;
    if (_geometryCache == null ||
        (_geometryInteractive && !interactive) ||
        _geometrySize != size ||
        !identical(_geometryGraph, controller.graph) ||
        !listEquals(_geometryConfiguration, geometryConfiguration) ||
        _geometryDirection != direction ||
        !listEquals(_geometryNodes, nodes)) {
      _paintNodeBounds = _nodeBounds(size);
      final prepared = preparedEdgeGeometry(size);
      if (prepared == null && deferEdgeGeometry(size)) {
        if (!identical(_geometryGraph, controller.graph)) {
          _lastEdgeGeometry = [];
          _labelPlacements = {};
        }
        final visible = controller.visibleIds;
        final retained = _lastEdgeGeometry
            .where(
              (edge) =>
                  visible.contains(controller.idProvider(edge.source.data)) &&
                  visible.contains(controller.idProvider(edge.target.data)),
            )
            .toList();
        _strokePlan = EdgeStrokePlan<E>.build(
          geometry: retained,
          linePaint: widget.linePaint,
          style: widget.edgeStyleProvider,
        );
        // Keep painting the accepted scene while its replacement is pending.
        // Completion explicitly invalidates this cache; camera-only redraws
        // must not rebuild all retained strokes or restart geometry work.
        _geometryCache = retained;
        _geometryInteractive = false;
        _geometryNodes = nodes;
        _geometrySize = size;
        _geometryGraph = controller.graph;
        _geometryConfiguration = geometryConfiguration;
        _geometryDirection = direction;
        _labelIndex = SceneIndex({
          for (final e in _labelPlacements.entries)
            e.key: e.value.bounds.inflate(4),
        });
        return _geometryCache!;
      }
      final initial = prepared?.edges ?? buildEdgeGeometry(size);
      _paintNodeBounds = _nodeBounds(size);
      final currentIds = initial.map((e) => e.id).toSet();

      labelOwners.clear();
      final labeling = labelGeometry(initial);
      final labelIds = labeling.map((e) => e.id).toSet();
      final settings = <Object?>[
        widget.edgeLabelConfig,
        widget.edgeLabels,
        widget.edgeLabelBuilder != null,
        widget.edgeStyleProvider,
        direction,
      ];
      final initialStrokes =
          prepared?.strokes ??
          EdgeStrokePlan<E>.build(
            geometry: initial,
            linePaint: widget.linePaint,
            style: widget.edgeStyleProvider,
            previous: _strokePlan,
          );
      final fixedLabels = _labels.preserve(
        labels: labeling,
        routes: initial,
        settings: settings,
        sizes: _labelSizes,
        placements: _labelPlacements,
        graphSize: size,
        nodeBounds: _paintNodeBounds,
        config: widget.edgeLabelConfig,
        interactive: interactive,
        physicalPaths: initialStrokes.physicalPaths,
      );
      _labelSizes.removeWhere((id, _) => !labelIds.contains(id));
      final optimized =
          prepared ??
          LabelRoutingOptimizer.solve<E>(
            initial: initial,
            initialStrokes: initialStrokes,
            labelEdges: labelGeometry,
            fixedLabels: fixedLabels,
            reroute: (obstacles) =>
                buildEdgeGeometry(size, labelObstacles: obstacles),
            labelSizes: widget.edgeLabelBuilder == null ? {} : _labelSizes,
            nodeBounds: _nodeBounds(size),
            graphSize: size,
            config: widget.edgeLabelConfig,
            linePaint: widget.linePaint,
            style: widget.edgeStyleProvider,
            // Follow the pointer with local routes and labels. Whole-scene label
            // negotiation resumes once, when the interaction settles.
            options: interactive
                ? LabelRoutingOptions(
                    maxPasses: 0,
                    measureConflicts: false,
                    padding: widget.labelRoutingOptions.padding,
                    routeAroundLabels:
                        widget.labelRoutingOptions.routeAroundLabels,
                  )
                : widget.labelRoutingOptions,
          );
      _geometryInteractive = interactive && prepared == null;
      acceptEdgeGeometry(optimized.edges);
      _geometryCache = [...optimized.edges, ..._exitGeometry(size)];
      _lastEdgeGeometry = _geometryCache!;
      _labelPlacements = optimized.labels;
      final solvedLabels = labelGeometry(optimized.edges);
      _labels.commit(solvedLabels, _labelSizes, settings);
      _strokePlan = _departingEdges.isEmpty
          ? optimized.strokes
          : EdgeStrokePlan<E>.build(
              geometry: _geometryCache!,
              linePaint: widget.linePaint,
              style: widget.edgeStyleProvider,
            );
      final motionIds = {
        for (final id in currentIds) 'terminal:$id',
        for (final owner in _strokePlan!.sharedOwners.values)
          'shared:${owner.$1}',
      };
      _motionRenderer.retain(motionIds);
      _routeTransitions.retain(motionIds);
      _geometryNodes = nodes;
      _geometrySize = size;
      _geometryGraph = controller.graph;
      _geometryConfiguration = geometryConfiguration;
      _labelIndex = SceneIndex({
        for (final e in _labelPlacements.entries)
          e.key: e.value.bounds.inflate(4),
      });
      _geometryDirection = direction;
      _updatePaintBounds(_strokePlan!);
    }
    return _geometryCache!;
  }

  EdgeStrokePlan<E> _resolveStrokePlan(Size size) {
    resolveEdgeGeometry(size);
    final viewport = visualViewport(size);
    return viewport == null ? _strokePlan! : _strokePlan!.inViewport(viewport);
  }

  final crossingResolver = EdgeCrossingResolver();

  List<Offset> _animatedEdgePath(String id, List<Offset> target) {
    if (_reduceMotion ||
        isExporting ||
        widget.edgeTransitionDuration == Duration.zero) {
      return target;
    }
    return _routeTransitions.path(
      id,
      target,
      _motionClock.value,
      widget.edgeTransitionDuration,
      _paintNodeBounds,
    );
  }

  Map<String, EdgeLabelPlacement> _animatedLabelPlacements(
    Size size,
    List<EdgeInfo<E>> edges,
    Map<String, List<Offset>> paths,
  ) {
    final missing = {
      for (final edge in edges)
        if (!_labelPlacements.containsKey(edge.id)) edge.id,
    };
    final solved = {
      // Settled labels already have canonical placements. Compute fallback
      // anchors only for newly mounted labels, never for the whole scene on
      // every animation or viewport refresh.
      if (missing.isNotEmpty)
        ...EdgeLabelLayout.place(
          edges: edges,
          labelIds: missing,
          sizes: const {},
          config: widget.edgeLabelConfig,
          graphSize: size,
          paths: paths,
        ),
      for (final edge in edges)
        if (_labelPlacements[edge.id] case final placement?) edge.id: placement,
    };
    return {
      for (final edge in edges)
        if (solved.containsKey(edge.id))
          edge.id: EdgeLabelLayout.followPath(
            solved[edge.id]!,
            paths[edge.relationshipId] ?? edge.branchPoints ?? edge.points,
            _animatedEdgePath(
              'terminal:${edge.relationshipId}',
              paths[edge.relationshipId] ?? edge.branchPoints ?? edge.points,
            ),
            rotate:
                (edge.label?.config ?? widget.edgeLabelConfig).rotation ==
                EdgeLabelRotation.followEdge,
          ),
    };
  }

  CustomPainter createEdgePainter() => EdgeScenePainter<E>(
    crossings: widget.crossings,
    crossingResolver: crossingResolver,
    geometry: resolveEdgeGeometry,
    scene: _resolveStrokePlan,
    utils: EdgePathRenderer(
      linePaint: widget.linePaint,
      arrowStyle: widget.arrowStyle,
      cornerRadius: widget.cornerRadius,
      lineEndingType: widget.lineEndingType,
    ),
    style: widget.edgeStyleProvider,
    background: (canvas, size) {
      paintBackground(canvas, size);
      for (final points in _tools.previewPaths) {
        final transformed = points.map(sceneCoordinates.toCanvas).toList();
        EdgePathRenderer(
          linePaint: widget.linePaint,
          cornerRadius: 0,
          arrowStyle: const DashedGraphArrow(pattern: [4, 4]),
          lineEndingType: LineEndingType.arrow,
        ).drawConnectionWithPoints(canvas, transformed);
      }
    },
    motion: widget.edgeMotionProvider,
    seconds: () => _motionClock.value,
    motionRenderer: _motionRenderer,
    animatedPath: _animatedEdgePath,
    transitions:
        _reduceMotion ||
            isExporting ||
            widget.edgeTransitionDuration == Duration.zero
        ? null
        : _routeTransitions,
    transitionDuration: widget.edgeTransitionDuration,
    nodeBounds: (_) => _paintNodeBounds,
    onPainted: () {
      _routeTransitions.expire(
        _motionClock.value,
        widget.edgeTransitionDuration,
      );
      _syncMotion();
    },
    repaint: Listenable.merge([edgeRepaintListenable, _motionClock]),
  );
  void acceptEdgeGeometry(List<EdgeInfo<E>> edges) {}
  List<EdgeInfo<E>> buildEdgeGeometry(
    Size size, {
    Map<String, Rect> labelObstacles = const {},
  });
  void onNodeDrop(Node<E> node, Node<E> target) {}

  Widget buildEdgeSurface() =>
      Positioned.fill(child: CustomPaint(painter: createEdgePainter()));

  List<Widget> buildGraphElements(BuildContext context) => [
    if (!isExporting && _departingNodes.isNotEmpty) _exitingNodeLayer(),
    buildEdgeSurface(),
    if (widget.edgeLabelBuilder != null)
      Positioned.fill(
        child: AnimatedBuilder(
          animation: Listenable.merge([
            edgeRepaintListenable,
            _motionClock,
            _labelsVisible,
            _arrangementMeasurement,
          ]),
          builder: (context, _) => LayoutBuilder(
            builder: (context, constraints) {
              if (!isExporting && !_labelsVisible.value) {
                return const SizedBox.shrink();
              }
              final size = Size(constraints.maxWidth, constraints.maxHeight);
              final edges = visibleLabelEdges(size);
              final paths = _resolveStrokePlan(size).terminalPoints;
              return EdgeLabelLayer<E>(
                key: _edgeLabelLayerKey,
                excludedIds:
                    _arrangementMeasurement.value?.widgets.keys.toSet() ??
                    const {},
                edges: edges,
                paths: paths,
                placements: _animatedLabelPlacements(size, edges, paths),
                measuredSizes: _labelSizes,
                onMeasured: _onLabelMeasured,
                labelBuilder: widget.edgeLabelBuilder!,
                config: widget.edgeLabelConfig,
                graphSize: size,
                nodeBounds: _nodeBounds(size),
                edgeStyleProvider: widget.edgeStyleProvider,
              );
            },
          ),
        ),
      ),
    GraphLayout<E>(
      key: graphLayoutKey,
      controller: controller,
      animationController: layoutAnimationController,
      curve: widget.curve,
      textDirection: Directionality.of(context),
      paintBounds: _scenePaintBounds,
      children: buildNodes(context),
    ),
  ];

  final Set<String> focusedNodeIds = {};
  Widget _retainFocus(String id, Widget child) => Focus(
    skipTraversal: true,
    canRequestFocus: false,
    onFocusChange: (focused) {
      if (!mounted) return;
      setState(() {
        if (focused) {
          focusedNodeIds.add(id);
        } else {
          focusedNodeIds.remove(id);
        }
      });
    },
    child: child,
  );

  Iterable<Node<E>> get renderedNodes => controller.visibleNodes;

  List<Widget> buildNodes(BuildContext context) {
    final nodes = renderedNodes;
    // Preserve stable order except for the dragged node, which paints last.
    final ordered = [
      ...nodes.where((n) => controller.idProvider(n.data) != draggedID),
      ...nodes.where((n) => controller.idProvider(n.data) == draggedID),
    ];
    return ordered.map((node) {
      final id = controller.idProvider(node.data);
      return GraphNode<E>(
        key: ValueKey(id),
        node: node,
        isBeingDragged: id == draggedID,
        child: _retainFocus(
          id,
          RepaintBoundary(
            child: Semantics(
              selected: controller.selection.contains(id),
              child: DiagramDragRegion(
                touchDragAfterLongPress: widget.touchDragAfterLongPress,
                onTapDown: handleTapDown,
                onTap: () => dispatchPointer(id, DiagramPointerPhase.tap),
                onSecondaryTap: () => showNodeMenu(context, node),
                onLongPress: () => showNodeMenu(context, node),
                onPanStart: widget.isDraggable
                    ? (details) => dispatchPointer(
                        id,
                        DiagramPointerPhase.start,
                        globalPosition: details.globalPosition,
                      )
                    : null,
                onPanUpdate: widget.isDraggable
                    ? (details) => dispatchPointer(
                        id,
                        DiagramPointerPhase.update,
                        delta: details.delta,
                        globalPosition: details.globalPosition,
                      )
                    : null,
                onPanEnd: widget.isDraggable
                    ? (details) => dispatchPointer(
                        id,
                        DiagramPointerPhase.end,
                        globalPosition: details.globalPosition,
                      )
                    : null,
                onPanCancel: widget.isDraggable
                    ? () => dispatchPointer(id, DiagramPointerPhase.cancel)
                    : null,
                child: SizedBox(
                  width: node.requestedSize?.width,
                  height: node.requestedSize?.height,
                  child: Stack(
                    fit: StackFit.passthrough,
                    children: [
                      widget.builder(
                        NodeBuilderDetails<E>(
                          item: node.data,
                          level: controller.getLevel(node),
                          nodesHidden: node.hideNodes,
                          isSelected: controller.selection.contains(id),
                          hideNodes: ({hide, center = true}) =>
                              toggleHideNodes(node, hide, center),
                          isBeingDragged: id == draggedID,
                          isOverlapped:
                              overlapping.isNotEmpty &&
                              controller.idProvider(overlapping.first.data) ==
                                  id,
                        ),
                      ),
                      if (widget.isResizable &&
                          controller.selection.contains(id))
                        Positioned(
                          right: 0,
                          bottom: 0,
                          child: DiagramDragRegion(
                            touchDragAfterLongPress:
                                widget.touchDragAfterLongPress,
                            behavior: HitTestBehavior.opaque,
                            onPanStart: (_) => dispatchPointer(
                              id,
                              DiagramPointerPhase.start,
                              target: DiagramPointerTarget.resizeHandle,
                            ),
                            onPanUpdate: (details) => dispatchPointer(
                              id,
                              DiagramPointerPhase.update,
                              target: DiagramPointerTarget.resizeHandle,
                              delta: details.delta,
                              globalPosition: details.globalPosition,
                            ),
                            onPanEnd: (_) => dispatchPointer(
                              id,
                              DiagramPointerPhase.end,
                              target: DiagramPointerTarget.resizeHandle,
                            ),
                            onPanCancel: () => dispatchPointer(
                              id,
                              DiagramPointerPhase.cancel,
                              target: DiagramPointerTarget.resizeHandle,
                            ),
                            child: const SizedBox(
                              width: 20,
                              height: 20,
                              child: Icon(Icons.drag_handle, size: 16),
                            ),
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      );
    }).toList();
  }

  // Common node interaction methods
  void handleTapDown(TapDownDetails details) {
    panDownPosition = details.globalPosition;
    _diagramFocus.requestFocus();
  }

  void toggleHideNodes(Node<E> node, bool? hide, bool center) {
    final newValue = hide ?? !node.hideNodes;
    if (newValue == node.hideNodes) return;

    widget.controller.setCollapsed(
      widget.controller.idProvider(node.data),
      newValue,
      center: center,
    );
  }

  Future<void> showNodeMenu(BuildContext context, Node<E> node) async {
    final options = widget.optionsBuilder?.call(node.data) ?? [];
    if (options.isEmpty) return;

    final RenderObject? overlay = Overlay.of(
      context,
    ).context.findRenderObject();
    if (panDownPosition == null || overlay == null) return;

    final result = await showMenu(
      context: context,
      position: RelativeRect.fromRect(
        Rect.fromLTWH(panDownPosition!.dx, panDownPosition!.dy, 0, 0),
        Rect.fromLTWH(
          0,
          0,
          overlay.paintBounds.size.width,
          overlay.paintBounds.size.height,
        ),
      ),
      items: options,
    );

    widget.onOptionSelect?.call(node.data, result);
  }

  // Getter for accessing the controller with the correct type
  BaseGraphController<E> get controller => widget.controller;
}

class _ArrangementLabelMeasurement {
  final Map<String, Widget> widgets;
  final sizes = <String, Size>{};
  final result = Completer<Map<String, Size>>();
  final int count;
  _ArrangementLabelMeasurement(this.widgets) : count = widgets.length;
}
