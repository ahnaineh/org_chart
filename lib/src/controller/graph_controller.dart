import 'dart:async';
import 'dart:collection';
import 'package:flutter/foundation.dart';
import 'package:flutter/animation.dart';
import '../editing/diagram_revision.dart';
import '../editing/diagram_transactions.dart';
import '../layout/group_bounds.dart';
import '../layout/layout.dart';
import '../layout/layout_coordination.dart';
import '../layout/layout_scheduler.dart';
import '../layout/partial_layout.dart' as partial;
import '../layout/layouts/tree_layout.dart';
import '../model/diagram_archive.dart';
import '../model/diagram_document.dart';
import '../model/graph.dart';
import '../model/node.dart';
import '../relationships/relationships.dart';
import '../worker/background_job.dart';
import 'diagram_view.dart';
import 'size_change_policy.dart';

/// The state behind a [Diagram]: its items, their connections and positions,
/// the selection, and undo history.
///
/// Every edit is validated before anything changes, and listeners hear about
/// it once. Use a [DiagramController] for trees and graphs and a
/// [GenogramController] for families, or extend this class for another domain.
abstract class GraphController<E> extends ChangeNotifier {
  /// Returns an item's unique, nonempty ID.
  final String Function(E) idOf;

  /// Named connection points on an item's node.
  final List<DiagramPort> Function(E)? portsOf;

  /// What happens when a node's widget changes size after layout.
  final SizeChangePolicy sizeChange;

  /// The number of undo steps to keep.
  final int historyLimit;

  GraphController({
    required List<E> items,
    required this.idOf,
    this.portsOf,
    GraphOrientation orientation = GraphOrientation.topToBottom,
    LevelAlignment levelAlignment = LevelAlignment.center,
    double spacing = 20,
    double levelSpacing = 50,
    this.sizeChange = const SizeChangePolicy.avoidCollisions(),
    this.historyLimit = 100,
  }) : _spacing = spacing,
       _levelSpacing = levelSpacing,
       _levelAlignment = levelAlignment,
       _orientation = orientation {
    _validateSpacing(spacing);
    _validateSpacing(levelSpacing);
    sizeChange.validate();
    if (historyLimit < 0) {
      throw ArgumentError.value(historyLimit, 'historyLimit');
    }
    _document = DiagramDocument(
      items: items,
      idOf: idOf,
      graph: DiagramGraph(nodes: items.map(idOf)),
    );
  }

  // Document

  late DiagramDocument<E> _document;
  List<Node<E>> _nodes = [];
  Map<String, Node<E>> _byId = {};

  /// The items and connections, without positions or view state.
  DiagramDocument<E> get document => _document;
  DiagramGraph get graph => _document.graph;
  List<E> get items => _document.items;
  List<Node<E>> get nodes => List.unmodifiable(_nodes);
  Node<E>? nodeById(String id) => _byId[id];

  /// The connections of [graph] that decide which nodes are below which others.
  @protected
  DiagramGraph hierarchyOf(DiagramGraph graph) => graph;

  /// Nodes that are not below another one.
  List<Node<E>> get roots {
    final incoming = hierarchyOf(graph).incoming;
    return _nodes.where((n) => incoming[n.id]!.isEmpty).toList();
  }

  /// How many nodes collapsing [id] hides or shows directly.
  int childCountOf(String id) =>
      hierarchyOf(sceneGraph).outgoing[id]?.length ?? 0;

  /// The document as displayed; differs from [document] when parts of it are
  /// drawn as stand-ins, such as collapsed groups.
  DiagramDocument<E> get sceneDocument => document;
  DiagramGraph get sceneGraph => sceneDocument.graph;

  /// Every node that has a position, including stand-ins.
  @protected
  Iterable<Node<E>> get placedNodes => _nodes;

  /// Domain controllers call this at the end of their constructor.
  @protected
  void initializeGraph() => _install(items, buildGraph(items));

  /// Derives the connections between [items].
  @protected
  DiagramGraph buildGraph(List<E> items);

  /// Called after the document has been replaced, before listeners.
  @protected
  void onGraphChanged() {}

  /// Depth of a node in the diagram, starting at 1.
  int levelOf(String id) => 1;

  /// How connections are drawn: which edges exist and where they attach.
  DiagramRelationships<E> get relationships =>
      _relationships ?? defaultRelationships;
  set relationships(DiagramRelationships<E>? value) {
    if (_relationships == value) return;
    _relationships = value;
    notifyListeners();
  }

  DiagramRelationships<E>? _relationships;
  @protected
  DiagramRelationships<E> get defaultRelationships => GraphRelationships<E>();

  void _install(List<E> data, DiagramGraph next) {
    final document = DiagramDocument(items: data, idOf: idOf, graph: next);
    final previous = _byId;
    _nodes = [
      for (final item in data)
        switch (previous[idOf(item)]) {
          null => Node(id: idOf(item), data: item),
          final old => old.withData(item),
        },
    ];
    _byId = {for (final n in _nodes) n.id: n};
    _document = document;
    _invalidateVisibility();
    onGraphChanged();
    _invalidateVisibility();
    _selection.removeWhere(
      (id) => nodeById(id) == null || !visibleIds.contains(id),
    );
    _pinned.removeWhere((id) => nodeById(id) == null);
  }

  /// Replaces the document as one undoable edit.
  @protected
  void commitGraph(
    List<E> data,
    DiagramGraph next, {
    bool relayout = true,
    bool center = false,
  }) {
    if (data.length != next.nodeIds.length ||
        !data.map(idOf).toSet().containsAll(next.nodeIds)) {
      throw ArgumentError('Graph and data IDs differ.');
    }
    _record();
    _install(data, next);
    if (relayout) {
      requestLayout(center: center);
    } else {
      notifyListeners();
    }
  }

  /// Replaces all items. Nodes keep their position and state by ID.
  void setItems(List<E> items, {bool relayout = true, bool center = false}) =>
      commitGraph(items, buildGraph(items), relayout: relayout, center: center);

  /// Adds [item], or replaces the item with the same ID.
  void upsertItem(E item, {bool relayout = true, bool center = false}) =>
      upsertItems([item], relayout: relayout, center: center);

  void upsertItems(
    Iterable<E> additions, {
    bool relayout = true,
    bool center = false,
  }) => setItems(
    {
      for (final item in items) idOf(item): item,
      for (final item in additions) idOf(item): item,
    }.values.toList(),
    relayout: relayout,
    center: center,
  );

  void removeNodes(Set<String> ids) =>
      setItems(items.where((e) => !ids.contains(idOf(e))).toList());

  /// Moves an item to [index], which orders it among its siblings.
  void reorderItem(String id, int index) {
    final data = items.toList();
    final old = data.indexWhere((e) => idOf(e) == id);
    if (old < 0) throw ArgumentError('Unknown node $id');
    RangeError.checkValidIndex(index, data);
    data.insert(index, data.removeAt(old));
    setItems(data);
  }

  // Visibility

  Set<String> get collapsedIds => {
    for (final n in _nodes)
      if (n.isCollapsed) n.id,
  };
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
    final ids = Set<String>.unmodifiable(
      hierarchyOf(graph).visibleNodes(collapsed),
    );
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

  /// Hides or shows everything that is reachable only through a node.
  void setCollapsed(String id, bool collapsed, {bool center = false}) {
    final node = _require(id);
    if (node.isCollapsed == collapsed) return;
    _record();
    node.isCollapsed = collapsed;
    requestLayout(center: center);
  }

  // Selection

  final Set<String> _selection = {};
  late final Set<String> selection = UnmodifiableSetView(_selection);

  /// Selects [ids], keeping the current selection when [add] is true.
  void select(Iterable<String> ids, {bool add = false}) {
    final next = {if (add) ..._selection, ...ids};
    next.forEach(_require);
    if (setEquals(next, _selection)) return;
    _selection
      ..clear()
      ..addAll(next);
    notifyListeners();
  }

  void toggleSelected(String id) {
    _require(id);
    if (!_selection.remove(id)) _selection.add(id);
    notifyListeners();
  }

  void clearSelection() => select(const []);

  /// Selects the visible nodes that [area] touches, or only those it encloses.
  void selectWithin(Rect area, {bool add = false, bool enclosed = false}) =>
      select([
        for (final node in visibleNodes)
          if (enclosed
              ? area.contains(node.bounds.topLeft) &&
                    area.contains(node.bounds.bottomRight)
              : area.overlaps(node.bounds))
            node.id,
      ], add: add);

  // Node geometry

  /// The borders of all groups and lanes around their nodes, by ID.
  Map<String, Rect> get groupBounds => sceneGraph.groups.isEmpty
      ? const {}
      : boundsOfGroups(
          sceneGraph.groups,
          {for (final node in visibleNodes) node.id: node.renderBounds},
          orientation: orientation,
          placed: lastLayout?.groupBounds ?? const {},
        );

  final Set<String> _pinned = {};

  /// Nodes that keep their position when others are pushed aside. Moving a
  /// node pins it.
  Set<String> get pinnedIds => Set.unmodifiable(_pinned);
  void pin(String id) => _pinned.add(_require(id).id);
  void unpin(String id) => _pinned.remove(id);
  void unpinAll() => _pinned.clear();

  void moveNode(String id, Offset position) {
    if (!position.isFinite) throw ArgumentError.value(position, 'position');
    final node = _require(id);
    if (node.position == position) return;
    _record();
    node
      ..position = position
      ..renderPosition = position;
    _pinned.add(id);
    notifyListeners();
  }

  /// Fixes a node's size, or lets its widget choose when [size] is null.
  void resizeNode(String id, Size? size) {
    if (size != null && (!size.isFinite || size.isEmpty)) {
      throw ArgumentError.value(size, 'size', 'Must be finite and positive');
    }
    final node = _require(id);
    if (node.requestedSize == size) return;
    _record();
    node.requestedSize = size;
    notifyListeners();
  }

  /// Visible nodes covering this one, nearest first.
  List<Node<E>> nodesUnder(String id) {
    final node = _require(id), rect = node.bounds;
    double distance(Node<E> n) => (n.position - node.position).distanceSquared;
    return visibleNodes
        .where((n) => n.id != id && rect.overlaps(n.bounds))
        .toList()
      ..sort((a, b) => distance(a).compareTo(distance(b)));
  }

  /// Pushes overlapping nodes apart and reports whether any moved.
  bool resolveCollisions({
    CollisionSettings settings = const CollisionSettings(),
    Set<String>? pinned,
  }) {
    final moved = separateNodes(
      visibleNodes,
      pinned: pinned ?? _pinned,
      settings: settings,
    );
    if (moved) notifyListeners();
    return moved;
  }

  Node<E> _require(String id) =>
      nodeById(id) ?? (throw ArgumentError('Unknown node $id'));

  // Layout settings

  double _spacing, _levelSpacing;
  LevelAlignment _levelAlignment;
  GraphOrientation _orientation;
  DiagramLayout? _layout;

  /// Gap between neighboring nodes.
  double get spacing => _spacing;
  set spacing(double value) {
    _validateSpacing(value);
    if (value == _spacing) return;
    _spacing = value;
    requestLayout();
  }

  /// Gap between levels.
  double get levelSpacing => _levelSpacing;
  set levelSpacing(double value) {
    _validateSpacing(value);
    if (value == _levelSpacing) return;
    _levelSpacing = value;
    requestLayout();
  }

  /// How nodes of different heights line up within a level.
  LevelAlignment get levelAlignment => _levelAlignment;
  set levelAlignment(LevelAlignment value) {
    if (value == _levelAlignment) return;
    _levelAlignment = value;
    requestLayout();
  }

  GraphOrientation get orientation => _orientation;
  set orientation(GraphOrientation value) {
    if (value == _orientation) return;
    _orientation = value;
    requestLayout();
  }

  /// The algorithm that places nodes. Set null to return to the default.
  DiagramLayout get layout => _layout ?? defaultLayout;
  set layout(DiagramLayout? value) {
    _layout = value;
    requestLayout();
  }

  @protected
  DiagramLayout get defaultLayout;

  /// The layout to run now; controllers can adapt [layout] to the document.
  @protected
  DiagramLayout get effectiveLayout => layout;

  static void _validateSpacing(double value) {
    if (!value.isFinite || value < 0) {
      throw ArgumentError.value(value, 'spacing');
    }
  }

  // Layout

  LayoutScheduler _scheduler = LayoutScheduler();

  @visibleForTesting
  set layoutScheduler(LayoutScheduler value) => _scheduler = value;
  int _layoutGeneration = 0;
  bool _layoutRequested = true, _centerAfterLayout = true;
  Rect _contentBounds = Rect.zero;

  /// The most recently applied placement.
  LayoutResult? get lastLayout => _lastLayout;
  LayoutResult? _lastLayout;

  /// Measured extent of the diagram in document coordinates, including edges
  /// and labels. Its origin can be negative.
  Rect get contentBounds => _contentBounds;

  /// Lays the diagram out again on the next frame.
  void requestLayout({bool center = true}) {
    _cancelPendingLayout();
    _layoutRequested = true;
    _centerAfterLayout = center;
    notifyListeners();
  }

  bool get isLayoutRequested => _layoutRequested;

  void _cancelPendingLayout() {
    _layoutGeneration++;
    _scheduler.cancel();
    _view?.cancelGeometry();
  }

  LayoutRequest _request() => LayoutRequest(
    graph: sceneGraph.induced(visibleIds, collapsed: collapsedIds),
    sizes: {for (final n in placedNodes) n.id: n.size},
    orientation: orientation,
    levelAlignment: levelAlignment,
    spacing: spacing,
    levelSpacing: levelSpacing,
  );

  /// Lays the diagram out immediately, with the sizes measured so far. The
  /// widget calls this as it measures; use [arrange] for a new layout.
  @internal
  void performLayout({bool keepPinned = false}) {
    _cancelPendingLayout();
    final request = _request();
    _applyLayout(
      effectiveLayout.layout(request),
      request.sizes,
      keepPinned: keepPinned,
    );
  }

  /// Rearranges the descendants of [root] without moving [root] or any other
  /// branch. Throws when a descendant also has a parent outside the subtree.
  void arrangeSubtree(
    String root, {
    DiagramLayout layout = const TreeLayout(),
    bool avoidOutsideNodes = true,
  }) {
    final request = _request();
    _commitLayout(
      partial.arrangeSubtree(
        layout: layout,
        request: request.copyWith(graph: hierarchyOf(request.graph)),
        current: _currentLayout(request),
        root: root,
        avoidOutsideNodes: avoidOutsideNodes,
      ),
      request.sizes,
    );
  }

  /// Rearranges [region] as a block while every other node stays in place.
  /// With an [anchor], that node keeps its position too.
  void arrangeRegion(
    Set<String> region, {
    DiagramLayout? layout,
    String? anchor,
  }) {
    final request = _request();
    _commitLayout(
      partial.arrangeRegion(
        layout: layout ?? effectiveLayout,
        request: request,
        current: _currentLayout(request),
        region: region,
        anchor: anchor,
      ),
      request.sizes,
    );
  }

  LayoutResult _currentLayout(LayoutRequest request) => LayoutResult(
    positions: {for (final node in visibleNodes) node.id: node.position},
    sizes: request.sizes,
    groupBounds: lastLayout?.groupBounds ?? const {},
    feedbackEdges: lastLayout?.feedbackEdges ?? const {},
  );

  /// Lays out in the background, then improves placement and routing together.
  ///
  /// Returns false when a document, geometry, visibility or settings change made
  /// the result stale. The accepted arrangement is one undo step.
  ///
  /// Up to [maxPasses] placements are tried, each with more room where the
  /// routes of the last one were crowded. The best one wins.
  Future<bool> arrange({int maxPasses = 4}) async {
    final generation = ++_layoutGeneration;
    _view?.cancelGeometry();
    final graph = sceneGraph, visible = visibleIds, request = _request();
    final positions = {for (final n in placedNodes) n.id: n.position};
    bool cancelled() =>
        generation != _layoutGeneration ||
        !identical(sceneGraph, graph) ||
        orientation != request.orientation ||
        levelAlignment != request.levelAlignment ||
        spacing != request.spacing ||
        levelSpacing != request.levelSpacing ||
        !setEquals(visibleIds, visible) ||
        placedNodes.any(
          (n) => request.sizes[n.id] != n.size || positions[n.id] != n.position,
        );
    final LayoutResult? result;
    try {
      result = await arrangeForRouting(
        layout: effectiveLayout,
        request: request,
        maxPasses: maxPasses,
        place: _scheduler.schedule,
        evaluate: _view?.evaluateLayout,
        isCancelled: cancelled,
      );
    } on GeometryCancelled {
      return false;
    }
    if (result == null) return false;
    _commitLayout(result, request.sizes);
    return true;
  }

  void _commitLayout(LayoutResult result, Map<String, Size> sizes) =>
      transaction(() {
        _cancelPendingLayout();
        _applyLayout(result, sizes);
        _layoutRequested = false;
        notifyListeners();
      });

  void _applyLayout(
    LayoutResult result,
    Map<String, Size> sizes, {
    bool keepPinned = false,
  }) {
    if (!setEquals(result.positions.keys.toSet(), visibleIds)) {
      throw StateError(
        'A layout must position every visible node exactly once.',
      );
    }
    final positions = {
      for (final MapEntry(key: id, value: position) in result.positions.entries)
        id: keepPinned && _pinned.contains(id)
            ? nodeById(id)!.position
            : position,
    };
    for (final MapEntry(key: id, value: position) in positions.entries) {
      nodeById(id)!.position = position;
    }
    _lastLayout = LayoutResult(
      positions: positions,
      sizes: sizes,
      feedbackEdges: result.feedbackEdges,
      diagnostics: result.diagnostics,
      groupBounds: result.groupBounds,
    );
    updateContentBounds(_lastLayout!.bounds.expandToInclude(Rect.zero));
  }

  // Editing

  late final DiagramTransactions<DiagramRevision<E>> _transactions =
      DiagramTransactions(
        capture: _snapshot,
        restore: _restore,
        equivalent: (a, b) => a.equivalentTo(b),
        historyLimit: historyLimit,
      );
  int _notificationDepth = 0;
  bool _notificationPending = false;

  bool get canUndo => _transactions.canUndo;
  bool get canRedo => _transactions.canRedo;
  void undo() => _transactions.undo();
  void redo() => _transactions.redo();

  /// Starts an edit that spans several frames, such as a drag. Everything until
  /// [endInteraction] becomes one undo step.
  void beginInteraction() => _transactions.begin();
  void endInteraction() {
    _transactions.commit();
    notifyListeners();
  }

  /// Reverts everything since [beginInteraction].
  void cancelInteraction() => _transactions.cancel();
  bool get isInteracting => _transactions.isActive;

  /// Executes a synchronous compound edit as one undo step. Observers see only
  /// the committed state, or the restored state if validation throws.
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

  void _record() => _transactions.record();
  DiagramRevision<E> _snapshot() => DiagramRevision(
    document,
    {for (final n in placedNodes) n.id: n.position},
    collapsedIds,
    Set.of(_pinned),
    {for (final n in placedNodes) n.id: n.requestedSize},
    {for (final n in placedNodes) n.id: n.size},
    Set.of(_selection),
    _layoutRequested,
    _centerAfterLayout,
    lastLayout,
  );
  void _restore(DiagramRevision<E> revision) {
    _install(revision.items, revision.graph);
    for (final n in placedNodes) {
      n
        ..requestedSize = revision.requestedSizes[n.id]
        ..size = revision.sizes[n.id]!
        ..position = revision.positions[n.id]!
        ..renderPosition = n.position
        ..isCollapsed = revision.collapsed.contains(n.id);
    }
    _selection
      ..clear()
      ..addAll(revision.selection);
    _pinned
      ..clear()
      ..addAll(revision.pinned);
    _layoutRequested = revision.layoutRequested;
    _centerAfterLayout = revision.centerAfterLayout;
    _lastLayout = revision.lastLayout;
    notifyListeners();
  }

  // Saving

  /// Everything needed to reopen the diagram as it is now. Encode it with a
  /// [DiagramCodec].
  DiagramArchive<E> archive() => DiagramArchive(
    document: document,
    positions: {for (final n in placedNodes) n.id: n.position},
    sizes: {
      for (final n in placedNodes)
        if (n.requestedSize case final size?) n.id: size,
    },
    pinned: _pinned,
    collapsed: collapsedIds,
    selection: _selection,
  );

  void restoreArchive(DiagramArchive<E> archive) {
    archive.validate();
    transaction(() {
      commitGraph(
        archive.document.items,
        archive.document.graph,
        relayout: false,
      );
      for (final n in placedNodes) {
        n
          ..requestedSize = archive.sizes[n.id]
          ..position = archive.positions[n.id] ?? n.position
          ..renderPosition = n.position
          ..isCollapsed = archive.collapsed.contains(n.id);
      }
      _pinned
        ..clear()
        ..addAll(archive.pinned);
      _selection
        ..clear()
        ..addAll(archive.selection);
      _layoutRequested = !visibleIds.every(archive.positions.containsKey);
      _centerAfterLayout = true;
      _lastLayout = LayoutResult(
        positions: {for (final n in visibleNodes) n.id: n.position},
        sizes: {for (final n in visibleNodes) n.id: n.requestedSize ?? n.size},
      );
      updateContentBounds(_lastLayout!.bounds.expandToInclude(Rect.zero));
      notifyListeners();
    });
  }

  // View

  DiagramView? _view;

  /// Zooms and pans to show the whole diagram.
  void fitView() => _view?.fit();

  Future<void> centerNode(
    String id, {
    double? scale,
    bool animate = true,
    Duration duration = const Duration(milliseconds: 300),
    Curve curve = Curves.easeInOut,
  }) async {
    final node = nodeById(id);
    if (node == null || !visibleIds.contains(id)) return;
    await _view?.centerOn(
      node.renderBounds,
      scale: scale,
      duration: animate ? duration : Duration.zero,
      curve: curve,
    );
  }

  /// The whole diagram as a PNG, at [pixelRatio] pixels per logical pixel.
  Future<Uint8List> exportImage({double pixelRatio = 3}) =>
      _attachedView.exportImage(pixelRatio);

  /// The whole diagram on a single PDF page of its own size.
  Future<Uint8List> exportPdf({double pixelRatio = 3}) =>
      _attachedView.exportPdf(pixelRatio);

  DiagramView get _attachedView =>
      _view ?? (throw StateError('The controller is not shown in a Diagram.'));

  @override
  void dispose() {
    _layoutGeneration++;
    _scheduler.cancel();
    _view = null;
    _transactions.clear();
    super.dispose();
  }

  // Used by the Diagram widget.

  @internal
  String? draggedNodeId;

  @internal
  bool consumeLayoutRequest() {
    final value = _layoutRequested;
    _layoutRequested = false;
    return value;
  }

  @internal
  bool consumeCenterAfterLayout() {
    final value = _centerAfterLayout;
    _centerAfterLayout = false;
    return value;
  }

  @internal
  void updateContentBounds(Rect value) {
    if (!value.isFinite || value.width < 0 || value.height < 0) {
      throw ArgumentError.value(value, 'contentBounds');
    }
    _contentBounds = value;
  }

  @internal
  void attachView(DiagramView view) {
    if (_view != null && !identical(_view!.owner, view.owner)) {
      throw StateError('A controller can be attached to only one diagram.');
    }
    _view = view;
  }

  @internal
  void detachView(Object owner) {
    if (identical(_view?.owner, owner)) _view = null;
  }
}
