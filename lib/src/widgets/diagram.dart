import 'dart:async';
import 'dart:math' as math;
import 'package:custom_interactive_viewer/custom_interactive_viewer.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import '../controller/diagram_controller.dart';
import '../controller/diagram_view.dart';
import '../controller/graph_controller.dart';
import '../edges/edge_crossings.dart';
import '../edges/edge_models.dart';
import '../edges/edge_motion.dart';
import '../edges/edge_scene_painter.dart';
import '../edges/edge_stroke_plan.dart';
import '../editing/diagram_actions.dart';
import '../editing/diagram_editor.dart';
import '../editing/diagram_tools.dart';
import '../geometry/scene_index.dart';
import '../labels/edge_labels.dart';
import '../layout/layout.dart';
import '../layout/layout_coordination.dart';
import '../model/node.dart';
import '../scene/edge_scene.dart';
import '../scene/scene_coordinates.dart';
import '../scene/scene_geometry.dart';
import '../scene/scene_settings.dart';
import 'diagram_options.dart';
import 'diagram_pointers.dart';
import 'edge_animator.dart';
import 'edge_handles.dart';
import 'edge_label_layer.dart';
import 'export.dart';
import 'marquee_selector.dart';
import 'node_culling.dart';
import 'node_details.dart';
import 'node_host.dart';
import 'node_layer.dart';
import 'scene_background.dart';
import 'scene_viewport.dart';
import 'visibility_transition.dart';

/// An interactive diagram of the items in a [GraphController].
///
/// ```dart
/// Diagram(
///   controller: DiagramController.tree(
///     items: employees,
///     idOf: (e) => e.id,
///     parentIdOf: (e) => e.managerId,
///   ),
///   nodeBuilder: (context, node) => EmployeeCard(node.data),
/// )
/// ```
///
/// Nodes are ordinary widgets and determine their own size. Edges are routed
/// around them, and routed again whenever something moves.
class Diagram<E> extends StatefulWidget {
  final GraphController<E> controller;
  final Widget Function(BuildContext context, NodeDetails<E> node) nodeBuilder;

  /// The size of an item's widget, when it is known without building it. Lets
  /// [virtualization] skip nodes that were never on screen.
  final Size Function(E item)? nodeSizeOf;

  /// What screen readers say about a node before they read its widget, given
  /// the items that it is connected from and to.
  final String Function(E item, {required List<E> from, required List<E> to})?
  semanticLabelOf;

  /// How edges look. Unset values come from the ambient theme.
  final EdgeStyle edgeStyle;

  /// Overrides the look of single edges.
  final EdgeStyle? Function(EdgeInfo<E> edge)? edgeStyleOf;

  /// Builds the label of an edge, or returns null for an edge without one.
  /// With [edgeLabelsOf], [EdgeInfo.label] tells which of the edge's labels to
  /// build.
  final Widget? Function(BuildContext context, EdgeInfo<E> edge)?
  edgeLabelBuilder;

  /// Gives edges any number of labels instead of one.
  final List<EdgeLabel> Function(EdgeInfo<E> edge)? edgeLabelsOf;
  final LabelOptions labels;

  /// Animates single edges, for example to show activity.
  final EdgeMotion? Function(EdgeInfo<E> edge)? edgeMotionOf;

  /// Radius of the corners of edges.
  final double cornerRadius;

  /// How edges are drawn where they cross.
  final EdgeCrossings crossings;
  final RoutingOptions routing;
  final DiagramInteraction interaction;

  /// Adds selection and editing of edges.
  final DiagramEditor<E>? editor;
  final DiagramCamera camera;
  final DiagramAnimation animation;

  /// Keeps large diagrams fast by building only what is near the visible area.
  final Virtualization? virtualization;

  /// Called when a node is dropped on top of another one.
  final void Function(E dragged, E target)? onDrop;
  final FocusNode? focusNode;

  const Diagram({
    super.key,
    required this.controller,
    required this.nodeBuilder,
    this.nodeSizeOf,
    this.semanticLabelOf,
    this.edgeStyle = const EdgeStyle(),
    this.edgeStyleOf,
    this.edgeLabelBuilder,
    this.edgeLabelsOf,
    this.labels = const LabelOptions(),
    this.edgeMotionOf,
    this.cornerRadius = 10,
    this.crossings = const EdgeCrossings(),
    this.routing = const RoutingOptions(),
    this.interaction = const DiagramInteraction(),
    this.editor,
    this.camera = const DiagramCamera(),
    this.animation = const DiagramAnimation(),
    this.virtualization,
    this.onDrop,
    this.focusNode,
  });

  @override
  State<Diagram<E>> createState() => _DiagramState<E>();
}

/// Space around the diagram, in exports and when it is fitted to the view.
const _margin = 8.0;

class _DiagramState<E> extends State<Diagram<E>>
    with TickerProviderStateMixin
    implements DiagramView {
  GraphController<E> get _controller => widget.controller;

  final _nodeLayer = GlobalKey(), _canvas = GlobalKey();
  final _geometryChanges = ValueNotifier<int>(0);
  final _crossings = EdgeCrossingResolver();
  final _culling = NodeCulling<E>();
  final _hosts = NodeHostCache<E>();
  final _focusedNodes = <String>{};

  late final AnimationController _layoutAnimation;
  late final EdgeAnimator _edgeAnimator;
  late final DiagramPointers _pointers;
  late SceneGeometry<E> _geometry;
  late VisibilityTransition<E> _transition;
  late DiagramToolManager _tools;
  late CustomInteractiveViewerController _camera;
  late FocusNode _focus;

  /// Everything that changes the geometry without rebuilding this widget.
  late Listenable _repaint;

  DiagramAnimation _animation = const DiagramAnimation();
  EdgeStyler<E> _styler = EdgeStyler();
  EdgeLabels<E>? _labels;
  Object? _hostedDocument;
  bool _exporting = false, _hasFitted = false;

  @override
  void initState() {
    super.initState();
    _layoutAnimation = AnimationController(
      vsync: this,
      duration: _animation.duration,
    )..addListener(_layoutAnimated);
    _edgeAnimator = EdgeAnimator(this);
    _pointers = DiagramPointers(
      tools: () => _tools,
      toDocument: _toDocument,
      requestFocus: () => _focus.requestFocus(),
    );
    _focus = widget.focusNode ?? FocusNode(debugLabel: 'Diagram');
    _attachCamera();
    _attachController();
    _attachEditor();
    _attachTools();
    _applyKnownSizes();
    if (widget.nodeSizeOf != null && _controller.isLayoutRequested) {
      _controller.performLayout();
      for (final node in _controller.visibleNodes) {
        node.renderPosition = node.position;
      }
    }
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _configure();
  }

  @override
  void didUpdateWidget(Diagram<E> old) {
    super.didUpdateWidget(old);
    _hosts.clear();
    final controllerChanged = old.controller != widget.controller;
    if (controllerChanged ||
        !listEquals(old.interaction.tools, widget.interaction.tools)) {
      _tools.dispose();
      old.controller.draggedNodeId = null;
      if (!controllerChanged) _attachTools();
    }
    if (controllerChanged) {
      _detachController(old.controller);
      _attachController();
      _attachTools();
      _hasFitted = false;
    }
    if (controllerChanged || old.editor != widget.editor) {
      old.editor?.removeListener(_editorChanged);
      _attachEditor();
    }
    if (old.camera.controller != widget.camera.controller) {
      _detachCamera(old);
      _attachCamera();
    }
    if (old.focusNode != widget.focusNode) {
      if (old.focusNode == null) _focus.dispose();
      _focus = widget.focusNode ?? FocusNode(debugLabel: 'Diagram');
    }
    _applyKnownSizes();
    _configure();
  }

  @override
  void dispose() {
    widget.editor?.removeListener(_editorChanged);
    _tools.dispose();
    _controller.draggedNodeId = null;
    _detachController(_controller);
    _detachCamera(widget);
    if (widget.focusNode == null) _focus.dispose();
    _edgeAnimator.dispose();
    _layoutAnimation.dispose();
    _geometryChanges.dispose();
    _labelsVisible.dispose();
    super.dispose();
  }

  /// Applies the current options and theme.
  void _configure() {
    final reduceMotion = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    _animation = reduceMotion
        ? const DiagramAnimation.none()
        : widget.animation;
    _layoutAnimation.duration = _animation.duration;
    _transition.duration = _animation.duration;
    _edgeAnimator.configure(
      hasMotion: widget.edgeMotionOf != null && !reduceMotion,
      routeDuration: _animation.routeDuration,
    );
    _styler = EdgeStyler(
      EdgeStyle(
        color: Theme.of(context).colorScheme.onSurface,
        width: 1,
      ).merge(widget.edgeStyle),
      widget.edgeStyleOf,
    );
    _labels = switch (widget.edgeLabelBuilder) {
      null => null,
      final builder => EdgeLabels(
        builder: builder,
        labelsOf: widget.edgeLabelsOf,
        options: widget.labels,
      ),
    };
    _geometry.settings = SceneSettings(
      routing: widget.routing,
      styler: _styler,
      labels: _labels,
    );
    _cameraMoved();
  }

  void _applyKnownSizes() {
    final sizeOf = widget.nodeSizeOf;
    if (sizeOf == null) return;
    for (final node in _controller.nodes) {
      final size = node.requestedSize ?? sizeOf(node.data);
      if (!size.isFinite || size.isEmpty) {
        throw ArgumentError.value(size, 'nodeSizeOf', 'Invalid node size');
      }
      node.size = size;
    }
  }

  // Controller

  void _attachController() {
    _geometry = SceneGeometry(_controller, onChanged: _geometryChanged);
    _transition = VisibilityTransition(
      controller: _controller,
      vsync: this,
      duration: _animation.duration,
      onFinished: () => setState(() {}),
    );
    _repaint = Listenable.merge([
      _layoutAnimation,
      _transition.animation,
      _geometryChanges,
    ]);
    _controller
      ..attachView(this)
      ..addListener(_controllerChanged);
  }

  void _detachController(GraphController<E> controller) {
    controller
      ..removeListener(_controllerChanged)
      ..detachView(this);
    _geometry.dispose();
    _transition.dispose();
    _focusedNodes.clear();
    _measuredScene = null;
    _paintBounds = null;
  }

  void _controllerChanged() {
    _transition.update(_geometry.shown?.edges ?? const []);
    _nodeLayer.currentContext?.findRenderObject()?.markNeedsLayout();
    setState(() {});
  }

  void _geometryChanged() {
    if (mounted) _geometryChanges.value++;
  }

  void _attachEditor() {
    final editor = widget.editor;
    if (editor != null && !identical(editor.controller, _controller)) {
      throw ArgumentError('The editor belongs to another controller.');
    }
    editor?.addListener(_editorChanged);
  }

  void _editorChanged() => setState(() {});

  // Coordinates

  SceneCoordinates get _coordinates =>
      SceneCoordinates(_controller.contentBounds, Directionality.of(context));

  /// Where the canvas lies in the coordinates of the camera.
  Offset get _canvasOrigin =>
      _coordinates.canvasOrigin - const Offset(_margin, _margin);

  Rect _toCamera(Rect document) => _coordinates
      .rectToCanvas(document)
      .shift(_canvasOrigin + const Offset(_margin, _margin));

  Offset _toDocument(Offset global) {
    final layer = _nodeLayer.currentContext?.findRenderObject() as RenderBox?;
    return layer == null
        ? Offset.zero
        : _coordinates.toDocument(layer.globalToLocal(global));
  }

  // Tools

  List<Node<E>> _dropTargets = const [];

  void _attachTools() {
    _dropTargets = const [];
    _tools = DiagramToolManager(
      tools: widget.interaction.tools,
      context: DiagramToolContext(
        controller: _controller,
        hitTestNode: (point) => _controller.visibleNodes.reversed
            .where((node) => node.renderBounds.contains(point))
            .firstOrNull
            ?.id,
        hitTestPort: _portAt,
        portPosition: _portPosition,
        onConnectionRejected: (problem) =>
            widget.interaction.onConnectionRejected?.call(problem),
        onDrop: (id) {
          final target = _controller.nodesUnder(id).firstOrNull;
          if (target == null) return;
          widget.onDrop?.call(_controller.nodeById(id)!.data, target.data);
        },
      ),
      onChanged: () {
        final dragged = _controller.draggedNodeId = _tools.activeNodeId;
        _dropTargets = dragged == null || widget.onDrop == null
            ? const []
            : _controller.nodesUnder(dragged);
        if (mounted) setState(() {});
      },
    );
  }

  Offset? _portPosition(String nodeId, String portId) {
    final node = _controller.nodeById(nodeId);
    if (node == null) return null;
    for (final port in _controller.portsOf?.call(node.data) ?? const []) {
      if (port.id == portId) {
        return node.renderPosition + port.position(node.size);
      }
    }
    return null;
  }

  (String, String)? _portAt(Offset position) {
    final portsOf = _controller.portsOf;
    if (portsOf == null) return null;
    (String, String)? closest;
    var distance = 14.0;
    for (final node in _controller.visibleNodes) {
      if (!node.renderBounds.inflate(distance).contains(position)) continue;
      for (final port in portsOf(node.data)) {
        final point = node.renderPosition + port.position(node.size);
        if ((point - position).distance < distance) {
          distance = (point - position).distance;
          closest = (node.id, port.id);
        }
      }
    }
    return closest;
  }

  // Camera

  final _labelsVisible = ValueNotifier<bool>(true);
  bool _cameraUpdatePending = false;

  void _attachCamera() {
    _camera = widget.camera.controller ?? CustomInteractiveViewerController();
    _camera.addListener(_cameraMoved);
    _labelsVisible.value = _labelsShouldBeVisible;
  }

  void _detachCamera(Diagram<E> widget) {
    _camera.removeListener(_cameraMoved);
    if (widget.camera.controller == null) _camera.dispose();
  }

  bool get _followsCamera =>
      widget.virtualization != null && widget.virtualization!.viewport == null;

  bool get _labelsShouldBeVisible => widget.labels.visibility.visibleAt(
    _camera.scale,
    wasVisible: _labelsVisible.value,
  );

  /// Waits for the frame to end, because the camera can move during layout.
  void _cameraMoved() {
    if (_cameraUpdatePending ||
        !_followsCamera && _labelsShouldBeVisible == _labelsVisible.value) {
      return;
    }
    _cameraUpdatePending = true;
    WidgetsBinding.instance
      ..addPostFrameCallback((_) {
        _cameraUpdatePending = false;
        if (!mounted) return;
        _labelsVisible.value = _labelsShouldBeVisible;
        if (_followsCamera) {
          final area = _cameraArea();
          if (area != null &&
              _culling.moveCamera(area, widget.virtualization!.cacheExtent)) {
            setState(() {});
          }
        }
      })
      ..ensureVisualUpdate();
  }

  /// The part of the document that the camera shows.
  Rect? _cameraArea() {
    final view = context.findRenderObject() as RenderBox?;
    final layer = _nodeLayer.currentContext?.findRenderObject() as RenderBox?;
    if (view == null || !view.hasSize || layer == null || !layer.hasSize) {
      return null;
    }
    final size = view.size;
    return SceneIndex.pathBounds([
      for (final corner in [
        Offset.zero,
        size.topRight(Offset.zero),
        size.bottomLeft(Offset.zero),
        size.bottomRight(Offset.zero),
      ])
        _toDocument(view.localToGlobal(corner)),
    ], padding: 0);
  }

  /// The part of the document to build, or null for all of it.
  Rect? get _viewport {
    final virtualization = widget.virtualization;
    if (virtualization == null || _exporting) return null;
    // Until the first frame places the camera, only nodes that still have to be
    // measured are built.
    final area = virtualization.viewport ?? _culling.camera;
    return area?.inflate(virtualization.cacheExtent) ?? Rect.zero;
  }

  /// Where everything is once it has arrived there. The bounds of edges are
  /// left out until they belong to the current layout.
  Rect get _arrangedBounds {
    final layout = _controller.lastLayout;
    return [
      for (final node in _controller.visibleNodes) node.bounds,
      ...?layout?.groupBounds.values,
      if (!_layoutAnimation.isAnimating &&
          identical(layout, _paintBoundsLayout))
        ?_paintBounds,
    ].fold(Rect.zero, (a, b) => a.isEmpty ? b : a.expandToInclude(b));
  }

  @override
  void fit() {
    final view = context.size, content = _arrangedBounds;
    if (content.isEmpty || view == null || view.isEmpty) return;
    final padding = math.min(20.0, view.shortestSide / 4);
    final region = _toCamera(content).inflate(_margin);
    _camera.zoomToRegion(
      // A small diagram is centered at its own size rather than blown up.
      Rect.fromCenter(
        center: region.center,
        width: math.max(region.width, view.width - 2 * padding),
        height: math.max(region.height, view.height - 2 * padding),
      ),
      view,
      padding: padding,
      animate: _hasFitted && _animation.duration > Duration.zero,
    );
    _hasFitted = true;
  }

  @override
  Future<void> centerOn(
    Rect rect, {
    double? scale,
    required Duration duration,
    required Curve curve,
  }) => _camera.centerOnRect(
    _toCamera(rect),
    scale: scale,
    animate: duration > Duration.zero,
    duration: duration,
    curve: curve,
  );

  // Geometry

  EdgeScene<E>? _measuredScene, _labelledScene;
  Rect? _paintBounds;
  LayoutResult? _paintBoundsLayout;
  bool _sceneUpdatePending = false;

  EdgeScene<E> _resolveScene() {
    final scene = _geometry.resolve();
    if (!identical(scene, _measuredScene)) {
      _measuredScene = scene;
      _edgeAnimator.retain(scene.strokes);
      _updateAfterFrame();
    }
    return scene;
  }

  EdgeStrokePlan<E> _visibleStrokes() {
    final strokes = _resolveScene().strokes, viewport = _viewport;
    return viewport == null ? strokes : strokes.inViewport(viewport);
  }

  /// The canvas grows with edges and labels, which are only known after it has
  /// been laid out.
  void _updateAfterFrame() {
    if (_sceneUpdatePending) return;
    _sceneUpdatePending = true;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _sceneUpdatePending = false;
      final scene = _measuredScene;
      if (!mounted || scene == null) return;
      final bounds = scene.extent(
        styler: _styler,
        crossings: widget.crossings,
        motionOf: widget.edgeMotionOf,
      );
      final layout = _controller.lastLayout;
      if (bounds != _paintBounds || !identical(layout, _paintBoundsLayout)) {
        setState(() {
          _paintBounds = bounds;
          _paintBoundsLayout = layout;
        });
      } else if (_labels != null && !identical(scene, _labelledScene)) {
        _geometryChanged();
      }
    });
  }

  @override
  Future<RoutingFeedback> evaluateLayout(LayoutResult layout) =>
      _geometry.evaluate(layout);

  @override
  void cancelGeometry() => _geometry.cancel();

  // Export

  @override
  Future<Uint8List> exportImage(double pixelRatio) =>
      _export((boundary) => captureImage(boundary, pixelRatio));

  @override
  Future<Uint8List> exportPdf(double pixelRatio) =>
      _export((boundary) => capturePdf(boundary, pixelRatio));

  Future<Uint8List> _export(
    Future<Uint8List> Function(RenderRepaintBoundary) capture,
  ) async {
    if (_exporting) throw StateError('An export is already in progress.');
    setState(() => _exporting = _geometry.settled = true);
    try {
      await _settle();
      return await capture(
        _canvas.currentContext!.findRenderObject()! as RenderRepaintBoundary,
      );
    } finally {
      _geometry.settled = false;
      _exporting = false;
      if (mounted) setState(() {});
    }
  }

  /// Waits until measuring, routing and the size of the canvas agree, also for
  /// edits made just before and labels that virtualization had left out.
  Future<void> _settle() async {
    (int, Rect)? previous;
    for (var frame = 0, stable = 0; stable < 2; frame++) {
      if (frame == 12) throw StateError('The diagram keeps changing its size.');
      await WidgetsBinding.instance.endOfFrame;
      await _geometry.pending;
      if (!mounted) throw StateError('The diagram was removed meanwhile.');
      final state = (_geometry.labelRevision, _controller.contentBounds);
      stable = state == previous && !_sceneUpdatePending ? stable + 1 : 0;
      previous = state;
    }
  }

  // Building

  @override
  Widget build(BuildContext context) {
    // The camera only moves this subtree; it is not rebuilt with every step.
    final canvas = RepaintBoundary(
      key: _canvas,
      child: Padding(
        padding: const EdgeInsets.all(_margin),
        child: Stack(clipBehavior: Clip.none, children: _buildLayers()),
      ),
    );
    return Shortcuts(
      shortcuts: {
        const SingleActivator(LogicalKeyboardKey.escape):
            const CancelDiagramToolIntent(),
        for (final (control, meta) in const [(true, false), (false, true)]) ...{
          SingleActivator(
            LogicalKeyboardKey.keyZ,
            control: control,
            meta: meta,
          ): const UndoDiagramIntent(),
          SingleActivator(
            LogicalKeyboardKey.keyZ,
            control: control,
            meta: meta,
            shift: true,
          ): const RedoDiagramIntent(),
        },
        ...widget.interaction.shortcuts,
      },
      child: Actions(
        actions: {
          CancelDiagramToolIntent: CallbackAction<CancelDiagramToolIntent>(
            onInvoke: (_) => _tools.cancel(),
          ),
          UndoDiagramIntent: CallbackAction<UndoDiagramIntent>(
            onInvoke: (_) =>
                _tools.isActive ? _tools.cancel() : _controller.undo(),
          ),
          RedoDiagramIntent: CallbackAction<RedoDiagramIntent>(
            onInvoke: (_) => _tools.isActive ? null : _controller.redo(),
          ),
          ...widget.interaction.actions,
        },
        child: CustomInteractiveViewer.builder(
          controller: _camera,
          interactionConfig: widget.camera.interaction,
          keyboardConfig: widget.camera.keyboard,
          zoomConfig: widget.camera.zoom,
          focusNode: _focus,
          viewportBuilder: (context, viewport) {
            final scene = SceneViewport(
              viewport: viewport,
              sceneOrigin: () => _canvasOrigin,
              child: canvas,
            );
            return widget.interaction.marqueeSelection
                ? MarqueeSelector(onSelected: _selectArea, child: scene)
                : scene;
          },
        ),
      ),
    );
  }

  void _selectArea(Offset start, Offset end) {
    final area = Rect.fromPoints(_toDocument(start), _toDocument(end));
    final add = HardwareKeyboard.instance.isShiftPressed;
    if (widget.editor case final editor?) {
      editor.selectWithin(area, add: add);
    } else {
      _controller.selectWithin(area, add: add);
    }
  }

  List<Widget> _buildLayers() => [
    Positioned.fill(child: CustomPaint(painter: _backgroundPainter())),
    if (_transition.hasDepartures && !_exporting)
      Positioned.fill(child: _buildDepartures()),
    Positioned.fill(child: _buildEdges()),
    if (_labels case final labels?)
      Positioned.fill(
        child: EdgeLabelLayer<E>(
          labels: labels,
          styler: _styler,
          scene: () => _labelledScene = _resolveScene(),
          viewport: () => _viewport,
          coordinates: () => _coordinates,
          animate: (id, path) => _drawnPath('terminal:$id', path),
          onMeasured: _geometry.measureLabel,
          isVisible: () => _exporting || _labelsVisible.value,
          repaint: Listenable.merge([
            _repaint,
            _labelsVisible,
            if (_animation.routeDuration > Duration.zero) _edgeAnimator.clock,
          ]),
        ),
      ),
    GraphLayout<E>(
      key: _nodeLayer,
      controller: _controller,
      animationController: _layoutAnimation,
      curve: _animation.curve,
      textDirection: Directionality.of(context),
      paintBounds: _paintBounds,
      children: _buildNodes(),
    ),
    if ((widget.interaction.showPorts ||
            widget.interaction.editableEdgeId != null) &&
        !_exporting)
      Positioned.fill(child: _buildHandles()),
  ];

  SceneBackgroundPainter _backgroundPainter() {
    final theme = Theme.of(context), selected = widget.editor?.selectedEdges;
    return SceneBackgroundPainter(
      repaint: _repaint,
      coordinates: () => _coordinates,
      groups: _controller.sceneGraph.groups,
      groupBounds: () => _controller.groupBounds,
      orientation: _controller.orientation,
      highlightedEdges: () => selected == null || selected.isEmpty || _exporting
          ? const []
          : _resolveScene().edges.where((e) => selected.contains(e.id)),
      previews: () => _tools.previewPaths,
      previewStyle: _styler.base.merge(
        const EdgeStyle(dash: [4, 4], end: EdgeEnding.arrow),
      ),
      color: theme.colorScheme.primary,
      labelStyle: (theme.textTheme.labelSmall ?? const TextStyle()).copyWith(
        color: theme.colorScheme.primary,
      ),
    );
  }

  Widget _buildDepartures() => IgnorePointer(
    child: ExcludeSemantics(
      child: FadeTransition(
        opacity: _transition.opacity,
        child: CustomPaint(
          painter: EdgeScenePainter<E>(
            plan: () => EdgeStrokePlan.build(
              geometry: _transition.edges,
              styler: _styler,
            ),
            prepare: (canvas) => _coordinates.applyTo(canvas),
            styler: _styler,
            cornerRadius: widget.cornerRadius,
            repaint: _transition.animation,
          ),
          child: _transition.buildNodes(
            builder: widget.nodeBuilder,
            coordinates: () => _coordinates,
          ),
        ),
      ),
    ),
  );

  List<Offset> _drawnPath(String id, List<Offset> path) =>
      _exporting ? path : _edgeAnimator.route(id, path, _geometry.nodeBounds);

  Widget _buildEdges() {
    final edges = CustomPaint(
      painter: EdgeScenePainter<E>(
        plan: _visibleStrokes,
        prepare: (canvas) => _coordinates.applyTo(canvas),
        styler: _styler,
        cornerRadius: widget.cornerRadius,
        crossings: widget.crossings,
        crossingResolver: _crossings,
        nodeBounds: () => _geometry.nodeBounds,
        animate: _animation.routeDuration > Duration.zero ? _drawnPath : null,
        motion: widget.edgeMotionOf,
        motionRenderer: _edgeAnimator.motion,
        seconds: () => _edgeAnimator.seconds,
        onPainted: _edgeAnimator.painted,
        repaint: Listenable.merge([_repaint, _edgeAnimator.clock]),
      ),
    );
    final editor = widget.editor;
    if (editor == null || _exporting) return edges;
    return GestureDetector(
      supportedDevices: const {
        PointerDeviceKind.mouse,
        PointerDeviceKind.stylus,
      },
      behavior: HitTestBehavior.opaque,
      onTapDown: (_) => _focus.requestFocus(),
      onTapUp: (event) => editor.selectEdge(
        editor
            .edgesAt(
              _toDocument(event.globalPosition),
              _resolveScene().edges,
              renderedPaths: _crossings.hitPaths,
            )
            .firstOrNull,
        add: HardwareKeyboard.instance.isShiftPressed,
      ),
      child: edges,
    );
  }

  // Nodes

  void _layoutAnimated() {
    if (widget.virtualization != null) setState(() {});
  }

  bool _nodeCheckPending = false;

  /// The nodes to build. What the viewport contains is only known after layout,
  /// so it is checked again once the frame has ended.
  List<Node<E>> _mountedNodes() {
    final nodes = _controller.visibleNodes, viewport = _viewport;
    if (widget.virtualization != null) _cameraMoved();
    if (viewport == null ||
        _controller.isLayoutRequested && widget.nodeSizeOf == null) {
      return nodes;
    }
    if (!_nodeCheckPending) {
      _nodeCheckPending = true;
      WidgetsBinding.instance.addPostFrameCallback((_) {
        _nodeCheckPending = false;
        if (mounted && _culling.isOutdated(_controller.visibleNodes)) {
          setState(() {});
        }
      });
    }
    return _culling.nodesIn(
      viewport,
      nodes,
      moving: _geometry.isMoving,
      keep: (id) =>
          id == _controller.draggedNodeId ||
          _controller.selection.contains(id) ||
          _focusedNodes.contains(id),
    );
  }

  List<Widget> _buildNodes() {
    final document = _controller.sceneDocument;
    if (!identical(document, _hostedDocument)) {
      _hosts.clear();
      _hostedDocument = document;
    }
    final nodes = _mountedNodes(), dragged = _controller.draggedNodeId;
    _hosts.retain({for (final node in nodes) node.id});
    return [
      for (final node in nodes)
        if (node.id != dragged) _buildNode(node),
      // Last, and therefore on top.
      for (final node in nodes)
        if (node.id == dragged) _buildNode(node),
    ];
  }

  Widget _buildNode(Node<E> node) {
    final id = node.id;
    final details = NodeDetails<E>(
      id: id,
      data: node.data,
      level: _controller.levelOf(id),
      childCount: _controller.childCountOf(id),
      isSelected: _controller.selection.contains(id),
      isCollapsed: node.isCollapsed,
      isDragged: id == _controller.draggedNodeId,
      isDropTarget: _dropTargets.firstOrNull?.id == id,
      toggleCollapsed: () {
        if (_controller.nodeById(id) case final node?) {
          _controller.setCollapsed(id, !node.isCollapsed);
        }
      },
    );
    return GraphNode<E>(
      key: ValueKey(id),
      node: node,
      isBeingDragged: details.isDragged,
      child: _hosts.host(
        node,
        details,
        () => NodeHost(
          details: details,
          size: node.requestedSize,
          builder: widget.nodeBuilder,
          interaction: widget.interaction,
          pointers: _pointers,
          onFocusChange: (id, focused) =>
              focused ? _focusedNodes.add(id) : _focusedNodes.remove(id),
          semanticLabel: _semanticLabel(node),
          readingOrder: _controller.sceneGraph.readingOrder[id]!,
        ),
      ),
    );
  }

  String? _semanticLabel(Node<E> node) {
    final graph = _controller.sceneGraph;
    List<E> items(Iterable<String> ids) => [
      for (final id in ids.toSet()) _controller.nodeById(id)!.data,
    ];
    return widget.semanticLabelOf?.call(
      node.data,
      from: items(graph.incoming[node.id]!.map((edge) => edge.source)),
      to: items(graph.outgoing[node.id]!.map((edge) => edge.target)),
    );
  }

  Widget _buildHandles() {
    final interaction = widget.interaction, controller = _controller;
    return ListenableBuilder(
      listenable: _repaint,
      builder: (_, _) => LayoutBuilder(
        builder: (_, _) => EdgeHandles<E>(
          coordinates: _coordinates,
          pointers: _pointers,
          longPressToDrag: interaction.longPressToDrag,
          nodes: interaction.showPorts ? _mountedNodes() : const [],
          portsOf: controller.portsOf,
          edge: interaction.editableEdgeId == null
              ? null
              : _resolveScene().edges
                    .where((edge) => edge.id == interaction.editableEdgeId)
                    .firstOrNull,
          connection: controller is DiagramController<E>
              ? controller.graph.edgeById(interaction.editableEdgeId ?? '')
              : null,
        ),
      ),
    );
  }

  @override
  Object get owner => this;
}
