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
  BranchRouter? _previousBranchRouter;
  double? _previousBranchClearance;
  @override
  void acceptEdgeGeometry(List<EdgeInfo<E>> edges) {
    final snapshot = _routeCandidates[edges];
    if (snapshot != null) _incrementalRouter!.restore(snapshot);
    final branches = _branchCandidates[edges];
    if (branches != null) _incrementalBranches!.restore(branches);
  }

  IncrementalRouter? _incrementalRouter;
  Object? _lastRoutedLayout;
  Rect? _cameraViewport;
  SceneIndex<String>? _nodeIndex;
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
    if (!widget.virtualize || _cameraUpdatePending) return;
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
      if (rect.isFinite && rect != _cameraViewport) {
        setState(() => _cameraViewport = rect);
      }
    });
    WidgetsBinding.instance.ensureVisualUpdate();
  }

  @override
  void didUpdateWidget(covariant Diagram<E> oldWidget) {
    final oldViewer = viewerController;
    oldViewer.removeListener(_cameraChanged);
    super.didUpdateWidget(oldWidget);
    if (oldWidget.editor != widget.editor) {
      oldWidget.editor?.removeListener(_editorChanged);
      _attachEditor();
    }
    viewerController.addListener(_cameraChanged);
    _applyKnownSizes();
    _cameraChanged();
  }

  @override
  void dispose() {
    HardwareKeyboard.instance.removeHandler(_cameraShortcut);
    viewerController.removeListener(_cameraChanged);
    layoutAnimationController.removeListener(_sceneAnimated);
    widget.editor?.removeListener(_editorChanged);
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
    widget.relationships,
    widget.branchRouter,
    widget.incrementalRouting,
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
      final geometry = [
        for (final n in controller.visibleNodes)
          (controller.idProvider(n.data), n.renderPosition, n.position, n.size),
      ];
      if (!listEquals(geometry, _nodeIndexGeometry)) setState(() {});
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
    final nodes = {
      for (final n in controller.visibleNodes) controller.idProvider(n.data): n,
    };
    final geometry = [
      for (final e in nodes.entries)
        (e.key, e.value.renderPosition, e.value.position, e.value.size),
    ];
    if (!listEquals(geometry, _nodeIndexGeometry) || _nodeIndex == null) {
      _nodeIndexGeometry = geometry;
      _nodeIndex = SceneIndex<String>({
        for (final e in nodes.entries)
          e.key: (e.value.renderPosition & e.value.size).expandToInclude(
            e.value.position & e.value.size,
          ),
      });
    }
    final ids = _nodeIndex!.query(bounds).toSet();
    for (final e in nodes.entries) {
      if (e.value.size.isEmpty ||
          controller.selection.contains(e.key) ||
          focusedNodeIds.contains(e.key) ||
          e.key == draggedID) {
        ids.add(e.key);
      }
    }
    return ids.map((id) => nodes[id]!);
  }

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
  RoutingFeedback Function(LayoutResult) get evaluateLayout => (candidate) {
    final nodes = {
      for (final n in controller.visibleNodes)
        controller.idProvider(n.data): Node<E>(
          data: n.data,
          size: n.size,
          renderPosition: candidate.positions[controller.idProvider(n.data)]!,
          position: candidate.positions[controller.idProvider(n.data)]!,
        ),
    };
    final description = (widget.relationships ?? GraphRelationships<E>())
        .describe(
          RelationshipContext(
            document: controller.sceneDocument,
            visibleIds: controller.visibleIds,
            collapsedIds: controller.collapsedIds,
            feedbackEdges: candidate.feedbackEdges,
          ),
        );
    final labels = EdgeLabelState<E>();
    final coordinates = SceneCoordinates(candidate.bounds, TextDirection.ltr);
    final size = candidate.bounds.size;
    List<EdgeInfo<E>> route(Map<String, Rect> obstacles) =>
        RelationshipLayout(
              router: widget.router,
              branchRouter: widget.branchRouter,
            )
            .build(
              relationships: description,
              nodes: nodes,
              orientation: controller.orientation,
              idProvider: controller.idProvider,
              canvasSize: size,
              ports: widget.ports ?? controller.portsFor,
              routingObstacles: widget.routingObstacles,
              labelObstacles: {
                for (final entry in obstacles.entries)
                  entry.key: coordinates.rectToDocument(entry.value),
              },
              labelOwners: labels.owners,
              groupBounds: _groupBounds(nodes),
              groups: controller.sceneGraph.groups,
              boundaryRouting: widget.boundaryRouting,
            )
            .map((edge) => transformRelationship(edge, coordinates.toCanvas))
            .toList();
    final result = LabelRoutingOptimizer.solve<E>(
      initial: route(const {}),
      reroute: route,
      labelEdges: (edges) => labels.expand(edges, widget.edgeLabels),
      labelSizes: widget.edgeLabelBuilder == null ? {} : measuredLabelSizes,
      nodeBounds: nodes.values
          .map((n) => coordinates.rectToCanvas(n.renderPosition & n.size))
          .toList(),
      graphSize: size,
      config: widget.edgeLabelConfig,
      linePaint: widget.linePaint,
      style: widget.edgeStyleProvider,
      options: widget.labelRoutingOptions,
    );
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
            id: const RoutingReservation(left: 8, top: 8, right: 8, bottom: 8),
      },
    );
  };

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
  List<EdgeInfo<E>> buildEdgeGeometry(
    Size size, {
    Map<String, Rect> labelObstacles = const {},
  }) {
    final description = (widget.relationships ?? GraphRelationships<E>())
        .describe(
          RelationshipContext(
            document: controller.sceneDocument,
            visibleIds: controller.visibleIds,
            collapsedIds: controller.collapsedIds,
            feedbackEdges: controller.lastLayout?.feedbackEdges ?? {},
          ),
        );
    if (_incrementalRouter == null ||
        !identical(_incrementalRouter!.delegate, widget.router) ||
        !identical(_lastRoutedLayout, controller.lastLayout)) {
      _incrementalRouter = IncrementalRouter(widget.router);
      _lastRoutedLayout = controller.lastLayout;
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
    _incrementalBranches!.beginScene();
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
            )
            .map(
              (edge) => transformRelationship(edge, sceneCoordinates.toCanvas),
            )
            .toList();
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
