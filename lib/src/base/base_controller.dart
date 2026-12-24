import '../diagram/worker/message_execution.dart';
import 'dart:async';
import 'dart:collection';
import '../diagram/layouts/subtree_layout.dart';
import '../diagram/layout_coordination.dart';
import '../diagram/layouts/regional_layout.dart';
import '../diagram/layouts/tree_layout.dart';
import '../diagram/layout_scheduler.dart';
import '../diagram/model/diagram_archive.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:pdf/widgets.dart' as pw;
import '../common/node.dart';
import '../diagram/view/diagram_view.dart';
import '../diagram/editing/diagram_transactions.dart';
import '../diagram/editing/diagram_revision.dart';
import '../diagram/editing/diagram_commands.dart';
import '../diagram/model/diagram_document.dart';
import '../common/quadtree.dart';
import '../diagram/graph.dart';
import '../diagram/layout.dart';
import 'collision_avoidance.dart';
export '../diagram/layout.dart' show GraphOrientation;

enum SizeChangeAction { ignore, relayout, collisionAvoidance }

/// Observable diagram state. All topology edits validate before being committed.
/// Layout is delegated to a stateless strategy over an immutable graph revision.
abstract class BaseGraphController<E> extends ChangeNotifier
    implements DiagramEditTarget {
  final String Function(E) idProvider;
  final LayoutScheduler _layoutScheduler = LayoutScheduler();
  int _layoutGeneration = 0;
  late final DiagramCommands commands = DiagramCommands(this);
  final SizeChangeAction sizeChangeAction;
  final double sizeChangeThreshold;
  final bool preserveManualPositionsOnSizeChange;
  final CollisionAvoidanceSettings collisionSettings;
  double _spacing;
  double _runSpacing;
  LevelAlignment _levelAlignment;
  GraphAxis _axis;
  GraphFlow _flow;
  List<Node<E>> _nodes;
  Map<String, Node<E>> _byId = {};
  late DiagramDocument<E> _document;
  DiagramDocument<E> get document => _document;

  /// View projection may substitute collapsed groups without changing the document.
  DiagramDocument<E> get sceneDocument => document;
  DiagramGraph get sceneGraph => sceneDocument.graph;
  Iterable<Node<E>> get stateNodes => _nodes;
  DiagramView? _view;
  CoordinatedLayoutResult? lastArrangement;
  final Set<String> _selection = {};
  final Set<String> _pinned = {};
  late final DiagramTransactions<DiagramRevision<E>> _transactions =
      DiagramTransactions(
        capture: _snapshot,
        restore: _restore,
        equivalent: (a, b) => a.equivalentTo(b),
        historyLimit: historyLimit,
      );
  int _notificationDepth = 0;
  bool _notificationPending = false;
  final int historyLimit;
  QuadTree<E>? _spatialIndex;
  bool _layoutRequested = true;
  bool _centerAfterLayout = true;
  Rect _contentBounds = Rect.zero;
  Size get _contentSize => _contentBounds.size;
  LayoutResult? lastLayout;
  String? draggedNodeId;

  BaseGraphController({
    required List<E> items,
    required this.idProvider,
    double spacing = 20,
    double runSpacing = 50,
    LevelAlignment levelAlignment = LevelAlignment.center,
    GraphAxis axis = GraphAxis.vertical,
    GraphFlow flow = GraphFlow.startToEnd,
    this.sizeChangeAction = SizeChangeAction.collisionAvoidance,
    this.sizeChangeThreshold = 0,
    this.preserveManualPositionsOnSizeChange = true,
    this.collisionSettings = const CollisionAvoidanceSettings(),
    this.historyLimit = 100,
  }) : _nodes = items.map((e) => Node(data: e)).toList(),
       _spacing = spacing,
       _runSpacing = runSpacing,
       _levelAlignment = levelAlignment,
       _axis = axis,
       _flow = flow {
    _document = DiagramDocument(
      items: items,
      idProvider: idProvider,
      graph: DiagramGraph(nodes: items.map(idProvider)),
    );
    _validateSpacing(spacing);
    _validateSpacing(runSpacing);
    if (historyLimit < 0 ||
        !sizeChangeThreshold.isFinite ||
        sizeChangeThreshold < 0) {
      throw ArgumentError('Invalid history limit or size threshold.');
    }
  }
  @protected
  void initializeGraph() {
    _install(items, buildGraph(items));
  }

  @protected
  DiagramGraph buildGraph(List<E> items);
  DiagramLayout get layoutAlgorithm;
  DiagramLayout? _layoutOverride;

  /// Override a preset's placement strategy; null restores its domain layout.
  DiagramLayout? get layoutOverride => _layoutOverride;
  set layoutOverride(DiagramLayout? value) {
    _layoutOverride = value;
    requestLayout();
  }

  DiagramGraph get graph => _document.graph;
  List<Node<E>> get nodes => List.unmodifiable(_nodes);
  List<E> get items => _document.items;
  Node<E>? nodeById(String id) => _byId[id];
  List<Node<E>> get roots =>
      _nodes.where((n) => graph.incoming[idProvider(n.data)]!.isEmpty).toList();
  Set<String> get collapsedIds =>
      _nodes.where((n) => n.hideNodes).map((n) => idProvider(n.data)).toSet();
  ({DiagramGraph graph, Set<String> collapsed, Set<String> ids})? _visibility;
  List<Node<E>>? _visibleNodes;

  /// Reachable node IDs. Traversal runs only after topology or collapse state
  /// changes; measurement, routing and painting read this many times per frame.
  Set<String> get visibleIds {
    final graph = sceneGraph, collapsed = collapsedIds, cached = _visibility;
    if (cached != null &&
        identical(cached.graph, graph) &&
        setEquals(cached.collapsed, collapsed)) {
      return cached.ids;
    }
    final ids = Set<String>.unmodifiable(graph.visibleNodes(collapsed));
    _visibility = (graph: graph, collapsed: collapsed, ids: ids);
    _visibleNodes = null;
    return ids;
  }

  List<Node<E>> get visibleNodes {
    final ids = visibleIds;
    return _visibleNodes ??= List.unmodifiable([
      for (final id in sceneGraph.nodeIds)
        if (ids.contains(id)) nodeById(id)!,
    ]);
  }

  void _invalidateVisibility() {
    _visibility = null;
    _visibleNodes = null;
  }

  @override
  Set<String> get selection => _selectionView;
  late final Set<String> _selectionView = UnmodifiableSetView(_selection);
  Set<String> get manualPositionIds => Set.unmodifiable(_pinned);
  bool get canUndo => _transactions.canUndo;
  bool get canRedo => _transactions.canRedo;
  int getLevel(Node<E> node) => 1;
  double get spacing => _spacing;
  set spacing(double value) {
    _validateSpacing(value);
    if (value == _spacing) return;
    _spacing = value;
    requestLayout();
  }

  double get runSpacing => _runSpacing;
  set runSpacing(double value) {
    _validateSpacing(value);
    if (value == _runSpacing) return;
    _runSpacing = value;
    requestLayout();
  }

  LevelAlignment get levelAlignment => _levelAlignment;
  set levelAlignment(LevelAlignment value) {
    if (value == _levelAlignment) return;
    _levelAlignment = value;
    requestLayout();
  }

  GraphAxis get axis => _axis;
  set axis(GraphAxis value) {
    if (_axis == value) return;
    _axis = value;
    requestLayout();
  }

  GraphFlow get flow => _flow;
  set flow(GraphFlow value) {
    if (_flow == value) return;
    _flow = value;
    requestLayout();
  }

  /// Direction in the logical scene. The Flutter surface mirrors this scene
  /// with ambient RTL; resolving RTL here as well would reverse it twice.
  GraphOrientation get orientation => resolveGraphOrientation(axis, flow);

  static void _validateSpacing(double value) {
    if (!value.isFinite || value < 0) {
      throw ArgumentError.value(value, 'spacing');
    }
  }

  void _install(List<E> data, DiagramGraph next) {
    final nextDocument = DiagramDocument(
      items: data,
      idProvider: idProvider,
      graph: next,
    );
    final previous = _byId;
    _nodes = data.map((item) {
      final old = previous[idProvider(item)];
      return Node(
        data: item,
        position: old?.position ?? Offset.zero,
        size: old?.size ?? Size.zero,
        renderPosition: old?.renderPosition ?? Offset.zero,
        requestedSize: old?.requestedSize,
        hideNodes: old?.hideNodes ?? false,
      );
    }).toList();
    _byId = {for (final n in _nodes) idProvider(n.data): n};
    _document = nextDocument;
    _invalidateVisibility();
    onGraphChanged();
    _invalidateVisibility();
    _selection.removeWhere(
      (id) => nodeById(id) == null || !visibleIds.contains(id),
    );
    _pinned.removeWhere((id) => nodeById(id) == null);
    rebuildQuadTree();
  }

  @protected
  void onGraphChanged() {}
  @protected
  void commitGraph(
    List<E> data,
    DiagramGraph next, {
    bool relayout = true,
    bool center = false,
  }) {
    if (data.length != next.nodeIds.length ||
        !data.map(idProvider).toSet().containsAll(next.nodeIds)) {
      throw ArgumentError('Graph and data IDs differ.');
    }
    _remember();
    _install(data, next);
    if (relayout) {
      requestLayout(center: center);
    } else {
      notifyListeners();
    }
  }

  void replaceAll(
    List<E> items, {
    bool recalculatePosition = true,
    bool centerGraph = false,
  }) {
    final next = buildGraph(items);
    commitGraph(
      items,
      next,
      relayout: recalculatePosition,
      center: centerGraph,
    );
  }

  void upsertItem(
    E item, {
    bool recalculatePosition = true,
    bool centerGraph = false,
  }) => upsertItems(
    [item],
    recalculatePosition: recalculatePosition,
    centerGraph: centerGraph,
  );
  void upsertItems(
    List<E> additions, {
    bool recalculatePosition = true,
    bool centerGraph = false,
  }) {
    final data = {for (final item in items) idProvider(item): item};
    for (final item in additions) {
      data[idProvider(item)] = item;
    }
    replaceAll(
      data.values.toList(),
      recalculatePosition: recalculatePosition,
      centerGraph: centerGraph,
    );
  }

  void clearItems({
    bool recalculatePosition = true,
    bool centerGraph = false,
  }) => replaceAll(
    [],
    recalculatePosition: recalculatePosition,
    centerGraph: centerGraph,
  );
  void changeNodeIndex(Node<E> node, int index) {
    final data = items.toList();
    final old = data.indexWhere((e) => idProvider(e) == idProvider(node.data));
    if (old < 0) throw ArgumentError('Unknown node');
    if (index < -1 || index >= data.length) throw RangeError.index(index, data);
    final item = data.removeAt(old);
    data.insert(index == -1 ? data.length : index, item);
    replaceAll(data);
  }

  String get uniqueNodeId {
    var id = 0;
    while (_byId.containsKey('$id')) {
      id++;
    }
    return '$id';
  }

  @override
  void setCollapsed(String id, bool collapsed, {bool center = false}) {
    final n = nodeById(id);
    if (n == null) throw ArgumentError('Unknown node $id');
    if (n.hideNodes == collapsed) return;
    _remember();
    n.hideNodes = collapsed;
    requestLayout(center: center);
  }

  @override
  void select(String? id, {bool additive = false}) {
    if (id != null && nodeById(id) == null) {
      throw ArgumentError('Unknown node $id');
    }
    if (!additive) _selection.clear();
    if (id != null && !_selection.add(id) && additive) _selection.remove(id);
    notifyListeners();
  }

  @override
  void beginInteraction() => _transactions.begin();
  @override
  void endInteraction() {
    _transactions.commit();
    notifyListeners();
  }

  @override
  void cancelInteraction() => _transactions.cancel();
  @override
  bool get isInteracting => _transactions.isActive;

  /// Executes a synchronous compound edit as one undo step. Observers see only
  /// the committed state, or the restored state if validation throws.
  @override
  void transaction(void Function() edit) {
    _notificationDepth++;
    _transactions.begin();
    try {
      edit();
      _transactions.commit();
    } catch (_) {
      _transactions.cancel();
      rethrow;
    } finally {
      _notificationDepth--;
      if (_notificationDepth == 0 && _notificationPending) {
        _notificationPending = false;
        super.notifyListeners();
      }
    }
  }

  @override
  void notifyListeners() {
    if (_notificationDepth > 0) {
      _notificationPending = true;
    } else {
      super.notifyListeners();
    }
  }

  @override
  Offset nodePosition(String id) => _requireNode(id).position;
  @override
  Size nodeSize(String id) => _requireNode(id).size;
  @override
  Size? requestedNodeSize(String id) => _requireNode(id).requestedSize;
  Node<E> _requireNode(String id) =>
      nodeById(id) ?? (throw ArgumentError('Unknown node $id'));
  @override
  void removeNodes(Set<String> ids) =>
      replaceAll(items.where((e) => !ids.contains(idProvider(e))).toList());

  @override
  void moveNode(String id, Offset position, {bool recordHistory = true}) {
    if (!position.isFinite) {
      throw ArgumentError('Position must be finite.');
    }
    final n = nodeById(id);
    if (n == null) throw ArgumentError('Unknown node $id');
    if (n.position == position) return;
    if (recordHistory) _remember();
    final old = n.position;
    n.position = position;
    n.renderPosition = position;
    _pinned.add(id);
    updateNodePosition(n, old);
    notifyListeners();
  }

  @override
  void resizeNode(String id, Size? size) {
    if (size != null &&
        (!size.width.isFinite ||
            !size.height.isFinite ||
            size.width <= 0 ||
            size.height <= 0)) {
      throw ArgumentError('Node sizes must be finite and positive.');
    }
    final node = nodeById(id);
    if (node == null) throw ArgumentError('Unknown node $id');
    if (node.requestedSize == size) return;
    _remember();
    node.requestedSize = size;
    notifyListeners();
  }

  void markNodeManuallyPositioned(Node<E> node) =>
      _pinned.add(idProvider(node.data));
  void clearManualPosition(Node<E> node) =>
      _pinned.remove(idProvider(node.data));
  void clearManualPositions() => _pinned.clear();
  Offset? getManualPosition(Node<E> node) =>
      _pinned.contains(idProvider(node.data)) ? node.position : null;
  void requestLayout({bool center = true}) {
    _layoutGeneration++;
    _layoutScheduler.cancel();
    _view?.cancelGeometry();
    _layoutRequested = true;
    _centerAfterLayout = center;
    notifyListeners();
  }

  bool get isLayoutRequested => _layoutRequested;
  bool consumeLayoutRequest() {
    final value = _layoutRequested;
    _layoutRequested = false;
    return value;
  }

  bool consumeCenterAfterLayout() {
    final value = _centerAfterLayout;
    _centerAfterLayout = false;
    return value;
  }

  double get layoutPadding => 0;
  List<DiagramPort> portsFor(E item) => const [];

  void performLayout({bool preservePinned = false}) {
    _layoutGeneration++;
    _layoutScheduler.cancel();
    _view?.cancelGeometry();
    final visible = visibleIds;
    final sizes = {for (final n in stateNodes) idProvider(n.data): n.size};
    final result = (_layoutOverride ?? layoutAlgorithm).layout(
      LayoutRequest(
        graph: sceneGraph.induced(visible, collapsed: collapsedIds),
        sizes: sizes,
        orientation: orientation,
        levelAlignment: levelAlignment,
        spacing: spacing,
        runSpacing: runSpacing,
      ),
    );
    _applyLayout(result, visible, sizes, preservePinned: preservePinned);
  }

  /// Rearrange one subtree without moving its root or unrelated branches.
  /// The operation is atomic and undoable; shared descendants are ambiguous
  /// ownership and require an explicit application-level region instead.
  void arrangeSubtree(
    String root, {
    DiagramLayout layout = const TreeLayout(),
    bool avoidOutsideNodes = true,
  }) {
    final visible = visibleIds;
    if (!visible.contains(root)) {
      throw ArgumentError('Subtree root is not visible');
    }
    final sizes = {for (final n in visibleNodes) idProvider(n.data): n.size};
    final result = SubtreeLayout.arrange(
      request: LayoutRequest(
        graph: sceneGraph.induced(visible, collapsed: collapsedIds),
        sizes: sizes,
        orientation: orientation,
        levelAlignment: levelAlignment,
        spacing: spacing,
        runSpacing: runSpacing,
      ),
      positions: {for (final n in visibleNodes) idProvider(n.data): n.position},
      root: root,
      algorithm: layout,
      avoidOutsideNodes: avoidOutsideNodes,
      previous: lastLayout,
    );
    transaction(() {
      _layoutGeneration++;
      _layoutScheduler.cancel();
      _view?.cancelGeometry();
      _applyLayout(result, visible, sizes, applyPadding: false);
      _layoutRequested = false;
      notifyListeners();
    });
  }

  void arrangeRegion(
    Set<String> region, {
    DiagramLayout? algorithm,
    String? anchor,
  }) {
    final visible = visibleIds;
    if (!visible.containsAll(region)) {
      throw ArgumentError('Region must be visible');
    }
    final sizes = {for (final n in stateNodes) idProvider(n.data): n.size};
    final result =
        RegionalLayout(
          base: algorithm ?? layoutAlgorithm,
          region: region,
          anchor: anchor,
          groupBounds: lastLayout?.groupBounds ?? {},
          feedbackEdges: lastLayout?.feedbackEdges ?? {},
          positions: {
            for (final n in stateNodes)
              if (visible.contains(idProvider(n.data)))
                idProvider(n.data): n.position,
          },
        ).layout(
          LayoutRequest(
            graph: sceneGraph.induced(visible, collapsed: collapsedIds),
            sizes: sizes,
            orientation: orientation,
            levelAlignment: levelAlignment,
            spacing: spacing,
            runSpacing: runSpacing,
          ),
        );
    transaction(() {
      _layoutGeneration++;
      _layoutScheduler.cancel();
      _view?.cancelGeometry();
      _applyLayout(result, visible, sizes, applyPadding: false);
      _layoutRequested = false;
      notifyListeners();
    });
  }

  /// Arrange through an attached integrated backend when available, otherwise
  /// through the placement/routing coordinator. Explicit [scheduler] or [evaluate]
  /// overrides select the coordinator path. A document, geometry, visibility,
  /// or settings change while the worker runs makes its result stale.
  /// Pass [undoable] false for automatic arrangements the user did not request.
  Future<bool> arrange({
    LayoutScheduler? scheduler,
    LayoutRoutingCoordinator coordinator = const LayoutRoutingCoordinator(),
    FutureOr<RoutingFeedback> Function(LayoutResult)? evaluate,
    bool undoable = true,
  }) async {
    final generation = ++_layoutGeneration;
    _view?.cancelGeometry();
    final graph = sceneGraph, visible = visibleIds;
    final sizes = {for (final n in stateNodes) idProvider(n.data): n.size};
    final positions = {
      for (final n in stateNodes) idProvider(n.data): n.position,
    };
    final selectedLayout = _layoutOverride ?? layoutAlgorithm;
    final request = LayoutRequest(
      graph: graph.induced(visible, collapsed: collapsedIds),
      sizes: sizes,
      orientation: orientation,
      levelAlignment: levelAlignment,
      spacing: spacing,
      runSpacing: runSpacing,
    );
    final view = _view;
    final integrated =
        scheduler == null &&
            evaluate == null &&
            view is IntegratedArrangementView
        ? (view as IntegratedArrangementView).arrangeWithBackend
        : null;
    bool cancelled() =>
        generation != _layoutGeneration ||
        !identical(sceneGraph, graph) ||
        (integrated != null && !identical(_view, view)) ||
        orientation != request.orientation ||
        levelAlignment != request.levelAlignment ||
        spacing != request.spacing ||
        runSpacing != request.runSpacing ||
        visibleIds.length != visible.length ||
        !visibleIds.containsAll(visible) ||
        stateNodes.any(
          (n) =>
              sizes[idProvider(n.data)] != n.size ||
              positions[idProvider(n.data)] != n.position,
        );
    CoordinatedLayoutResult? coordinated;
    try {
      if (integrated != null) {
        _layoutScheduler.cancel();
        coordinated = await integrated(request, cancelled);
      } else {
        coordinated = await coordinator.solveAsync(
          base: selectedLayout,
          request: request,
          place: (scheduler ?? _layoutScheduler).schedule,
          evaluate: evaluate ?? view?.layoutFeedback,
          cancelled: cancelled,
        );
      }
    } on GeometryCancelled {
      return false;
    }
    final result = coordinated?.layout;
    if (result == null || cancelled()) return false;
    void apply() {
      lastArrangement = coordinated;
      _applyLayout(result, visible, sizes, applyPadding: false);
      _layoutRequested = false;
      notifyListeners();
    }

    undoable ? transaction(apply) : apply();
    return true;
  }

  void _applyLayout(
    LayoutResult result,
    Set<String> visible,
    Map<String, Size> sizes, {
    bool preservePinned = false,
    bool applyPadding = true,
  }) {
    final padding = applyPadding ? layoutPadding : 0.0;
    if (result.positions.length != visible.length ||
        !visible.containsAll(result.positions.keys)) {
      throw StateError(
        'A layout must position every visible node exactly once.',
      );
    }
    final positions = {
      for (final entry in result.positions.entries)
        entry.key: preservePinned && _pinned.contains(entry.key)
            ? nodeById(entry.key)!.position
            : entry.value + Offset(padding, padding),
    };
    for (final entry in positions.entries) {
      nodeById(entry.key)!.position = entry.value;
    }
    lastLayout = LayoutResult(
      positions: positions,
      sizes: sizes,
      geometry: result.geometry?.transform((p) => p + Offset(padding, padding)),
      feedbackEdges: result.feedbackEdges,
      diagnostics: result.diagnostics,
      groupBounds: result.groupBounds.map(
        (id, rect) => MapEntry(id, rect.shift(Offset(padding, padding))),
      ),
    );
    updateContentBounds(lastLayout!.bounds.expandToInclude(Rect.zero));
    rebuildQuadTree();
  }

  void onLayoutComplete() => rebuildQuadTree();
  void rebuildQuadTree() {
    final visible = visibleNodes;
    if (visible.isEmpty) {
      _spatialIndex = null;
      return;
    }
    final bounds = LayoutResult.measureBounds(
      {for (final n in visible) idProvider(n.data): n.position},
      {for (final n in visible) idProvider(n.data): n.size},
    ).inflate(50);
    _spatialIndex = QuadTree(level: 0, bounds: bounds);
    for (final n in visible) {
      if (!n.size.isEmpty) _spatialIndex!.insert(n);
    }
  }

  bool get isUsingQuadTree => _spatialIndex != null && _nodes.length > 50;
  void updateNodePosition(Node<E> node, Offset oldPosition) {
    if (_spatialIndex?.updateNode(node, oldPosition) == false) {
      rebuildQuadTree();
    }
  }

  List<Node<E>> getOverlapping(Node<E> node) {
    final candidates = isUsingQuadTree
        ? _spatialIndex!.getOverlappingNodes(node)
        : visibleNodes;
    final rect = node.position & node.size;
    final result = candidates
        .where(
          (n) =>
              idProvider(n.data) != idProvider(node.data) &&
              rect.overlaps(n.position & n.size),
        )
        .toList();
    result.sort(
      (a, b) => a
          .distance(node)
          .distanceSquared
          .compareTo(b.distance(node).distanceSquared),
    );
    return result;
  }

  bool applyCollisionAvoidance({
    CollisionAvoidanceSettings? settings,
    Set<String>? pinnedIds,
  }) {
    final moved = CollisionAvoidance.resolveGlobal(
      nodes: visibleNodes,
      idProvider: idProvider,
      pinnedIds:
          pinnedIds ??
          (preserveManualPositionsOnSizeChange ? _pinned : <String>{}),
      settings: settings ?? collisionSettings,
    );
    if (moved) {
      rebuildQuadTree();
      notifyListeners();
    }
    return moved;
  }

  Size getSize() => _contentSize;
  Size get contentSize => _contentSize;

  /// Measured document extent. Its origin can be negative; the attached surface
  /// includes routed edges and measured labels after geometry settles.
  Rect get contentBounds => _contentBounds;
  void updateContentBounds(Rect value) {
    if (!value.isFinite || value.width < 0 || value.height < 0) {
      throw ArgumentError('Invalid scene bounds');
    }
    _contentBounds = value;
  }

  void updateContentSize(Size value) =>
      updateContentBounds(Offset.zero & value);

  void attachView(DiagramView view) {
    if (_view != null && !identical(_view!.owner, view.owner)) {
      throw StateError('A controller can be attached to only one diagram.');
    }
    _view = view;
  }

  void detachView(Object owner) {
    if (identical(_view?.owner, owner)) _view = null;
  }

  void centerGraph() => _view?.center();
  Future<void> centerNode(
    String id, {
    double? scale,
    bool animate = true,
    Duration duration = const Duration(milliseconds: 300),
    Curve curve = Curves.easeInOut,
  }) async {
    final n = nodeById(id);
    if (n == null || !visibleIds.contains(id)) return;
    await _view?.centerOnRect(
      n.renderPosition & n.size,
      scale: scale,
      animate: animate,
      duration: duration,
      curve: curve,
    );
  }

  Future<Uint8List?> exportAsImage() async => _view?.exportImage();
  Future<pw.Document?> exportAsPdf() async => _view?.exportPdf();
  DiagramArchive<E> archive() => DiagramArchive(
    document: document,
    positions: {for (final n in stateNodes) idProvider(n.data): n.position},
    sizes: {
      for (final n in stateNodes)
        if (n.requestedSize case final Size size) idProvider(n.data): size,
    },
    pinned: _pinned,
    collapsed: collapsedIds,
    selection: _selection,
  );
  void restoreArchive(DiagramArchive<E> archive) {
    // Validate before touching the document. Programmatic archives receive the
    // same geometry checks as decoded archives.
    final known = {
      ...archive.document.graph.nodeIds,
      ...archive.document.graph.groups.map((g) => g.id),
    };
    if (![
          ...archive.positions.keys,
          ...archive.sizes.keys,
          ...archive.pinned,
          ...archive.collapsed,
          ...archive.selection,
        ].every(known.contains) ||
        archive.positions.values.any((p) => !p.isFinite) ||
        archive.sizes.values.any(
          (s) =>
              !s.width.isFinite ||
              !s.height.isFinite ||
              s.width <= 0 ||
              s.height <= 0,
        )) {
      throw ArgumentError('Invalid archive geometry');
    }
    transaction(() {
      commitGraph(
        archive.document.items,
        archive.document.graph,
        relayout: false,
      );
      for (final n in stateNodes) {
        final id = idProvider(n.data);
        n.requestedSize = archive.sizes[id];
        n.position = archive.positions[id] ?? n.position;
        n.renderPosition = n.position;
        n.hideNodes = archive.collapsed.contains(id);
      }
      _pinned
        ..clear()
        ..addAll(archive.pinned);
      _selection
        ..clear()
        ..addAll(archive.selection);
      _layoutRequested = !visibleIds.every(archive.positions.containsKey);
      _centerAfterLayout = true;
      lastLayout = LayoutResult(
        positions: {
          for (final n in visibleNodes) idProvider(n.data): n.position,
        },
        sizes: {
          for (final n in visibleNodes)
            idProvider(n.data): n.requestedSize ?? n.size,
        },
      );
      updateContentBounds(lastLayout!.bounds.expandToInclude(Rect.zero));
      rebuildQuadTree();
      notifyListeners();
    });
  }

  DiagramRevision<E> _snapshot() => DiagramRevision(
    document,
    {for (final n in stateNodes) idProvider(n.data): n.position},
    collapsedIds,
    Set.of(_pinned),
    {for (final n in stateNodes) idProvider(n.data): n.requestedSize},
    {for (final n in stateNodes) idProvider(n.data): n.size},
    Set.of(_selection),
    _layoutRequested,
    _centerAfterLayout,
    lastLayout,
  );
  void _remember() => _transactions.record();
  void _restore(DiagramRevision<E> revision) {
    _install(revision.items, revision.graph);
    for (final n in stateNodes) {
      n.requestedSize = revision.requestedSizes[idProvider(n.data)];
      n.size = revision.sizes[idProvider(n.data)]!;
      n.position = revision.positions[idProvider(n.data)]!;
      n.renderPosition = n.position;
      n.hideNodes = revision.collapsed.contains(idProvider(n.data));
    }
    _selection
      ..clear()
      ..addAll(revision.selection);
    _pinned
      ..clear()
      ..addAll(revision.pinned);
    _layoutRequested = revision.layoutRequested;
    _centerAfterLayout = revision.centerAfterLayout;
    lastLayout = revision.lastLayout;
    rebuildQuadTree();
    notifyListeners();
  }

  @override
  void undo() => _transactions.undo();
  @override
  void redo() => _transactions.redo();

  @override
  void dispose() {
    _layoutGeneration++;
    _layoutScheduler.dispose();
    _view = null;
    _transactions.clear();
    super.dispose();
  }
}
