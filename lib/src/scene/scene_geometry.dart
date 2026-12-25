import 'dart:async';
import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../controller/graph_controller.dart';
import '../edges/edge_models.dart';
import '../edges/edge_stroke_plan.dart';
import '../labels/edge_label_layout.dart';
import '../labels/edge_label_state.dart';
import '../labels/label_routing_optimizer.dart';
import '../layout/layout.dart';
import '../layout/layout_coordination.dart';
import '../model/graph.dart';
import '../model/node.dart';
import '../relationships/relationship_layout.dart';
import '../relationships/relationships.dart';
import '../shapes/node_shape.dart';
import '../routing/route_quality.dart';
import '../routing/routing_program.dart';
import '../worker/background_job.dart';
import 'edge_scene.dart';
import '../layout/group_bounds.dart';
import 'route_cache.dart';
import 'scene_settings.dart';

/// Routes the edges and places the labels of a diagram, and keeps the result
/// until something it depends on changes.
///
/// While nodes move, only what the movement affects is solved again, on the UI
/// thread. Settled scenes with many edges are solved in the background; the
/// previous scene stays visible until [onChanged] reports a better one.
class SceneGeometry<E> {
  final GraphController<E> controller;

  /// Called when [resolve] would return a different scene, although neither the
  /// controller nor the settings changed.
  final VoidCallback onChanged;

  SceneGeometry(
    this.controller, {
    SceneSettings<E>? settings,
    required this.onChanged,
  }) : _settings = settings ?? SceneSettings<E>();

  bool _disposed = false;
  void dispose() {
    _disposed = true;
    cancel();
  }

  /// Stops work in progress, whose result would be out of date.
  void cancel() {
    _arranging?.cancel();
    _solving?.cancel();
  }

  // Settings

  SceneSettings<E> get settings => _settings;
  SceneSettings<E> _settings;

  /// Identifies the settings that routes and labels depend on. Results made with
  /// another one are stale.
  Object _revision = Object();

  /// Identifies how edges look. Restyling a scene does not move anything.
  Object _look = Object();

  /// What each edge of the current scene looks like, and what its geometry
  /// takes from the settings. Applications usually pass new closures on every
  /// build, which only matters when they return something else.
  Map<String, EdgeStyle> _styles = const {};
  Map<String, Object?> _constraints = const {};

  set settings(SceneSettings<E> value) {
    final previous = _settings;
    _settings = value;
    final styles = _styles, constraints = _constraints;
    _readCallbacks();
    if (!previous.sameValues(value) || !mapEquals(constraints, _constraints)) {
      _revision = Object();
      _look = Object();
      _scene = null;
      cancel();
    } else if (!mapEquals(styles, _styles)) {
      _look = Object();
      if (_scene case final scene?) _scene = _shown = _restyled(scene);
    } else if (_lastEdges.isEmpty) {
      _look = Object();
    }
  }

  void _readCallbacks() {
    final labelsOf = _settings.labels?.labelsOf;
    _styles = {
      for (final edge in _lastEdges) edge.id: _settings.styler.of(edge),
    };
    _constraints = {
      for (final edge in _lastEdges)
        edge.id: (
          _styles[edge.id]!.isVisible,
          _styles[edge.id]!.strokeWidth,
          labelsOf == null ? null : _Values(labelsOf(edge)),
        ),
    };
  }

  EdgeScene<E> _restyled(EdgeScene<E> scene) => identical(scene.look, _look)
      ? scene
      : EdgeScene(
          look: _look,
          edges: scene.edges,
          strokes: _strokes(scene.edges),
          labelEdges: scene.labelEdges,
          labels: scene.labels,
        );

  EdgeStrokePlan<E> _strokes(List<EdgeInfo<E>> edges) =>
      EdgeStrokePlan.build(geometry: edges, styler: _settings.styler);

  // Labels

  final Map<String, Size> _labelSizes = {};
  int _labelRevision = 0;

  /// Changes whenever a label was measured with a different size.
  int get labelRevision => _labelRevision;

  /// Natural, unrotated sizes of the labels measured so far.
  Map<String, Size> get labelSizes => Map.unmodifiable(_labelSizes);

  void measureLabel(String key, Size size) {
    if (_disposed || _labelSizes[key] == size) return;
    if (size.isEmpty) {
      if (_labelSizes.remove(key) == null) return;
    } else {
      _labelSizes[key] = size;
    }
    _labelRevision++;
    onChanged();
  }

  // Scene

  /// Solve as if nothing was moving, for an export.
  bool settled = false;

  /// Whether nodes follow a pointer or animate towards their position.
  bool get isMoving =>
      !settled &&
      (controller.draggedNodeId != null ||
          controller.visibleNodes.any((n) => n.position != n.renderPosition));

  /// The scene for [_sceneInputs], and the one shown while it is unknown.
  EdgeScene<E>? _scene, _shown;
  _Inputs<E>? _sceneInputs;
  bool _solvedMoving = false;
  List<EdgeInfo<E>> _lastEdges = const [];

  _Inputs<E> _currentInputs() {
    final nodes = controller.visibleNodes;
    return _Inputs(
      graph: controller.sceneGraph,
      relationships: controller.relationships,
      orientation: controller.orientation,
      settings: _revision,
      labels: _labelRevision,
      nodes: nodes,
      bounds: [for (final node in nodes) node.renderBounds],
      shapes: _shapesOf(nodes),
    );
  }

  static Map<String, NodeShape> _shapesOf(List<Node<Object?>> nodes) => {
    for (final node in nodes)
      if (node.shape case final shape?) node.id: shape,
  };

  /// The scene returned last by [resolve].
  EdgeScene<E>? get shown => _shown;

  /// Where nodes were drawn when the scene was solved.
  List<Rect> get nodeBounds => _sceneInputs?.bounds ?? const [];

  /// The scene for the current state of the controller.
  EdgeScene<E> resolve() {
    final inputs = _currentInputs(), moving = isMoving;
    final scene = _scene;
    if (scene != null &&
        !(_solvedMoving && !moving) &&
        _sceneInputs!.sameAs(inputs)) {
      return scene;
    }
    final solution = _solutions
        .where((s) => s.inputs.sameScene(inputs) && s.labelsMatch(_labelSizes))
        .firstOrNull;
    final EdgeScene<E> next;
    if (solution != null) {
      _solutions
        ..remove(solution)
        ..insert(0, solution)
        ..length = _solutions.length.clamp(0, 2);
      _settle(solution.routes);
      next = _restyled(_linked(solution.scene));
      _labels.commit(next.labelEdges, _labelSizes, _revision);
      _solvedMoving = false;
    } else if (!moving && _solveInBackground(inputs)) {
      next = _retained(inputs);
      _solvedMoving = false;
    } else {
      if (moving) _solving?.cancel();
      next = _solve(inputs, moving);
      _solvedMoving = moving;
    }
    _sceneInputs = inputs;
    _lastEdges = next.edges;
    _readCallbacks();
    return _scene = _shown = next;
  }

  /// Edges of the last scene that still connect the same places, shown until
  /// the background has solved the current one.
  EdgeScene<E> _retained(_Inputs<E> inputs) {
    final before = _sceneInputs, scene = _shown;
    if (before == null || scene == null) return _sceneOf(const [], const {});
    final old = before.boundsById, now = inputs.boundsById;
    bool stays(Node<E> node) =>
        now[node.id] != null && now[node.id] == old[node.id];
    final edges = [
      for (final edge in scene.edges)
        if (stays(edge.source) && stays(edge.target)) edge,
    ];
    if (edges.length == scene.edges.length) return _restyled(scene);
    return _sceneOf(edges, scene.labels);
  }

  EdgeScene<E> _sceneOf(
    List<EdgeInfo<E>> edges,
    Map<String, PlacedLabel> labels,
  ) {
    final labelEdges = expandLabels(edges, _settings.labels);
    return EdgeScene(
      look: _look,
      edges: edges,
      strokes: _strokes(edges),
      labelEdges: labelEdges,
      labels: {
        for (final edge in labelEdges)
          if (labels[edge.labelKey] case final label?) edge.labelKey: label,
      },
    );
  }

  /// Undo recreates nodes; make sure edges refer to the ones in use.
  EdgeScene<E> _linked(EdgeScene<E> scene) {
    bool isLive(Node<E> node) => identical(node, controller.nodeById(node.id));
    if (scene.edges.every((e) => isLive(e.source) && isLive(e.target))) {
      return scene;
    }
    return _sceneOf([
      for (final edge in scene.edges)
        edge.copyWith(
          source: controller.nodeById(edge.source.id),
          target: controller.nodeById(edge.target.id),
        ),
    ], scene.labels);
  }

  // Relationships

  List<DiagramRelationship> _description = const [];
  List<Object?> _describedFrom = const [];
  Set<String> _describedCollapsed = const {};

  /// Relationships depend on the document and visibility, never on positions.
  List<DiagramRelationship> _describe(Set<String> feedbackEdges) {
    final collapsed = controller.collapsedIds;
    final source = <Object?>[
      controller.relationships,
      controller.sceneDocument,
      controller.visibleIds,
      feedbackEdges,
    ];
    if (_describedFrom.isEmpty ||
        !setEquals(_describedCollapsed, collapsed) ||
        [
          for (var i = 0; i < source.length; i++)
            identical(source[i], _describedFrom[i]),
        ].contains(false)) {
      _describedFrom = source;
      _describedCollapsed = collapsed;
      _description = List.unmodifiable(
        controller.relationships.describe(
          RelationshipContext(
            document: controller.sceneDocument,
            visibleIds: controller.visibleIds,
            collapsedIds: collapsed,
            feedbackEdges: feedbackEdges,
          ),
        ),
      );
    }
    return _description;
  }

  Set<String> get _feedbackEdges =>
      controller.lastLayout?.feedbackEdges ?? const {};

  // Incremental solving on the UI thread

  RouteCache? _cache;
  Object? _cachedLayout;
  RouteSnapshot? _adopted;

  /// The routes of the last accepted scene, where the next one starts.
  ({RouteSnapshot routes, Object revision, LayoutResult? layout})? _settledFrom;
  void _settle(RouteSnapshot routes) => _settledFrom = (
    routes: routes,
    revision: _revision,
    layout: controller.lastLayout,
  );

  /// Accepted routes belong to one arrangement. After another layout, their
  /// detours may surround nodes that are gone.
  RouteSnapshot? get _reusableRoutes => switch (_settledFrom) {
    (:final routes, :final revision, :final layout)
        when revision == _revision &&
            identical(layout, controller.lastLayout) =>
      routes,
    _ => null,
  };

  final _labels = EdgeLabelState<E>();
  Map<String, EdgeInfo<E>> _knownEdges = {};

  RouteCache _prepareCache() {
    final layout = controller.lastLayout;
    var cache = _cache;
    if (cache == null ||
        cache.edges.delegate != _settings.routing.router ||
        cache.branches.delegate != _settings.routing.effectiveBranchRouter ||
        !identical(_cachedLayout, layout)) {
      cache = RouteCache(_settings.routing);
      if (_cache case final old?
          when old.branches.delegate == cache.branches.delegate) {
        cache.branches.restore(old.branches.snapshot());
      }
      _cache = cache;
      _cachedLayout = layout;
      _adopted = null;
    }
    if (_reusableRoutes case final routes? when !identical(routes, _adopted)) {
      cache.restore(routes);
      _adopted = routes;
    }
    return cache;
  }

  EdgeScene<E> _solve(_Inputs<E> inputs, bool moving) {
    final cache = _prepareCache(), relationships = _describe(_feedbackEdges);
    final nodes = {for (final n in inputs.nodes) n.id: n};
    final groups = boundsOfGroups(
      controller.sceneGraph.groups,
      inputs.boundsById,
      orientation: controller.orientation,
      placed: controller.lastLayout?.groupBounds ?? const {},
    );
    final routing = _settings.routing;
    var owners = const <String, String>{};
    RouteSnapshot? accepted;
    final snapshots = <(List<EdgeInfo<E>>, RouteSnapshot)>[];
    List<EdgeInfo<E>> route(Map<String, Rect> labelObstacles) {
      cache.branches.beginScene();
      cache.edges
        ..provisional = moving
        ..retain({for (final r in relationships) r.id});
      final edges = [
        for (final edge
            in RelationshipLayout(
              router: cache.edges,
              branchRouter: cache.branches,
            ).build(
              RelationshipScene(
                relationships: relationships,
                nodes: nodes,
                orientation: controller.orientation,
                ports: controller.portsOf,
                routingObstacles: routing.obstacles,
                labelOwners: owners,
                labelObstacles: labelObstacles,
                groupBounds: groups,
                groups: controller.sceneGraph.groups,
                boundaryRouting: routing.groupBoundaries,
              ),
            ))
          _interned(edge),
      ];
      if (labelObstacles.isEmpty) {
        _knownEdges = {for (final edge in edges) edge.id: edge};
      }
      cache.branches.endScene();
      snapshots.add((edges, cache.snapshot()));
      return edges;
    }

    final initial = route(const {});
    final labelEdges = expandLabels(initial, _settings.labels);
    owners = {for (final e in labelEdges) e.labelKey: e.id};
    _labelSizes.removeWhere((key, _) => !owners.containsKey(key));
    final strokes = EdgeStrokePlan<E>.build(
      geometry: initial,
      styler: _settings.styler,
      previous: _shown?.strokes,
    );
    final result = LabelRoutingOptimizer<E>(
      initial: initial,
      initialStrokes: strokes,
      labelEdges: (edges) => expandLabels(edges, _settings.labels),
      fixedLabels: _labels.preserve(
        labels: labelEdges,
        settings: _revision,
        sizes: _labelSizes,
        placed: _shown?.labels ?? const {},
        nodeBounds: inputs.bounds,
        placement: _settings.labelPlacement,
        paths: strokes.physicalPaths,
        interactive: moving,
      ),
      labelSizes: _settings.labels == null ? const {} : _labelSizes,
      nodeBounds: inputs.bounds,
      placement: _settings.labelPlacement,
      styler: _settings.styler,
      options: _settings.labelRouting,
      // Labels and edges negotiate again, once, when the movement ends.
      repair: !moving,
    ).solve(route);
    for (final (edges, routes) in snapshots) {
      if (identical(edges, result.edges)) accepted = routes;
    }
    cache.restore(accepted!);
    _adopted = accepted;
    _settle(accepted);
    final solved = EdgeScene<E>(
      look: _look,
      edges: result.edges,
      strokes: result.strokes,
      labelEdges: identical(result.edges, initial)
          ? labelEdges
          : expandLabels(result.edges, _settings.labels),
      labels: result.labels,
    );
    _labels.commit(solved.labelEdges, _labelSizes, _revision);
    return solved;
  }

  /// Returns the previous object for an edge that did not change, so that later
  /// stages can skip it.
  EdgeInfo<E> _interned(EdgeInfo<E> edge) {
    final known = _knownEdges[edge.id];
    if (known != null && known.sameGeometry(edge)) return known;
    return _knownEdges[edge.id] = edge;
  }

  // Solving in the background

  final List<_Solution<E>> _solutions = [];
  RoutingSession? _arranging, _solving;
  _Inputs<E>? _solvingInputs;
  Future<void>? _solvingTask;
  Object? _solvingError;

  /// Completes when the scene has been solved for the current state.
  Future<void> get pending async {
    await _solvingTask;
    if (_solvingError case final error?) throw error;
  }

  bool _solveInBackground(_Inputs<E> inputs) {
    final threshold = _settings.routing.backgroundThreshold;
    if (threshold == null || controller.sceneGraph.edges.length < threshold) {
      _solving?.cancel();
      return false;
    }
    if (_solvingInputs?.sameAs(inputs) ?? false) return true;
    _solving?.cancel();
    _solvingInputs = inputs;
    _solvingError = null;
    final session = _solving = RoutingSession();
    _solvingTask = _runInBackground(
      inputs,
      _solveCandidate(
        session,
        LayoutResult(
          positions: {for (final n in inputs.nodes) n.id: n.renderPosition},
          sizes: {for (final n in inputs.nodes) n.id: n.size},
          groupBounds: controller.lastLayout?.groupBounds ?? const {},
        ),
        feedbackEdges: _feedbackEdges,
        settled: true,
      ),
    );
    return true;
  }

  Future<void> _runInBackground(
    _Inputs<E> inputs,
    Future<_Solution<E>> solution,
  ) async {
    try {
      _remember(await solution);
    } on GeometryCancelled {
      // Try again with the state that made this one stale.
      if (identical(_solvingInputs, inputs)) _solvingInputs = null;
      if (_solvingInputs != null) return;
    } catch (error, stack) {
      if (!identical(_solvingInputs, inputs)) return;
      _solvingError = error;
      FlutterError.reportError(
        FlutterErrorDetails(
          exception: error,
          stack: stack,
          library: 'dgramz',
          context: ErrorDescription('while routing edges'),
        ),
      );
    }
    if (_disposed) return;
    _scene = null;
    onChanged();
  }

  void _remember(_Solution<E> solution) {
    _solutions.insert(0, solution);
    if (_solutions.length > 16) _solutions.removeLast();
  }

  /// Scores [candidate] by routing its edges and placing its labels. The
  /// result is kept, so that accepting the candidate shows it immediately.
  Future<RoutingFeedback> evaluate(LayoutResult candidate) async {
    _arranging?.cancel();
    final session = _arranging = RoutingSession();
    try {
      final solution = await _solveCandidate(
        session,
        candidate,
        feedbackEdges: candidate.feedbackEdges,
      );
      _remember(solution);
      final strokes = solution.scene.strokes;
      final quality = RouteQuality.measure([
        ...strokes.terminalPoints.values,
        for (final (path, _) in strokes.sharedStrokes) path,
      ]);
      return RoutingFeedback(
        conflicts: solution.conflicts,
        cost:
            quality.cost() +
            candidate.bounds.width * candidate.bounds.height * .0001,
        isCrowded:
            solution.conflicts > 0 ||
            quality.crossings + quality.contacts > 0 ||
            quality.proximity > 0,
      );
    } finally {
      if (identical(_arranging, session)) _arranging = null;
    }
  }

  /// Solves the scene for the positions in [candidate] and throws
  /// [GeometryCancelled] as soon as the controller changes. A [settled] scene
  /// is what the diagram shows already, so it starts from the current routes.
  Future<_Solution<E>> _solveCandidate(
    RoutingSession session,
    LayoutResult candidate, {
    required Set<String> feedbackEdges,
    bool settled = false,
  }) async {
    final revision = _revision, look = _look, settings = _settings;
    final graph = controller.sceneGraph, visible = controller.visibleNodes;
    final sizes = Map.of(_labelSizes);
    final bounds = {
      for (final n in visible) n.id: candidate.positions[n.id]! & n.size,
    };
    final inputs = _Inputs<E>(
      graph: graph,
      relationships: controller.relationships,
      orientation: controller.orientation,
      settings: revision,
      labels: _labelRevision,
      nodes: visible,
      bounds: bounds.values.toList(),
      shapes: _shapesOf(visible),
    );
    final before = [for (final n in visible) n.bounds];
    void cancelWhenStale() {
      if (!identical(controller.sceneGraph, graph) ||
          !listEquals([
            for (final n in controller.visibleNodes) n.bounds,
          ], before)) {
        session.cancel();
      }
    }

    controller.addListener(cancelWhenStale);
    try {
      final relationships = _describe(feedbackEdges);
      final cache = RouteCache(settings.routing);
      final snapshots = <(List<EdgeInfo<E>>, RouteSnapshot)>[];
      final nodes = {for (final n in visible) n.id: n};
      final groups = boundsOfGroups(
        graph.groups,
        bounds,
        orientation: inputs.orientation,
        placed: candidate.groupBounds,
      );
      var owners = const <String, String>{};
      Future<List<EdgeInfo<E>>> route(Map<String, Rect> labelObstacles) async {
        cache.branches.beginScene();
        final edges =
            await RelationshipLayout(
              router: cache.edges,
              branchRouter: cache.branches,
            ).buildAsync(
              RelationshipScene(
                relationships: relationships,
                nodes: nodes,
                bounds: bounds,
                orientation: inputs.orientation,
                ports: controller.portsOf,
                routingObstacles: settings.routing.obstacles,
                labelObstacles: labelObstacles,
                labelOwners: owners,
                groupBounds: groups,
                groups: graph.groups,
                boundaryRouting: settings.routing.groupBoundaries,
              ),
              session,
            );
        cache.branches.endScene();
        snapshots.add((edges, cache.snapshot()));
        return edges;
      }

      // Measuring labels does not change what routes depend on.
      final prior = _solutions
          .where(
            (s) =>
                s.inputs.sameScene(inputs) &&
                setEquals(s.feedbackEdges, feedbackEdges),
          )
          .firstOrNull;
      final List<EdgeInfo<E>> initial;
      if (prior != null) {
        initial = _linked(prior.scene).edges;
        cache.restore(prior.routes);
        snapshots.add((initial, prior.routes));
      } else {
        if (settled) {
          if (_reusableRoutes case final routes?) {
            cache.restore(routes);
            cache.edges.retain({for (final r in relationships) r.id});
          }
        }
        initial = await route(const {});
      }
      final labelEdges = expandLabels(initial, settings.labels);
      owners = {for (final e in labelEdges) e.labelKey: e.id};
      final strokes = EdgeStrokePlan<E>.build(
        geometry: initial,
        styler: settings.styler,
      );
      final nodeBounds = inputs.bounds;
      final reference = prior ?? (settled ? _solutions.firstOrNull : null);
      final result =
          await LabelRoutingOptimizer<E>(
            initial: initial,
            initialStrokes: strokes,
            fixedLabels: reference == null
                ? const {}
                : reference.labels.preserve(
                    labels: labelEdges,
                    settings: revision,
                    sizes: sizes,
                    placed: reference.scene.labels,
                    nodeBounds: nodeBounds,
                    placement: settings.labelPlacement,
                    paths: strokes.physicalPaths,
                  ),
            labelEdges: (edges) => expandLabels(edges, settings.labels),
            labelSizes: settings.labels == null ? const {} : sizes,
            nodeBounds: nodeBounds,
            placement: settings.labelPlacement,
            styler: settings.styler,
            options: settings.labelRouting,
          ).solveAsync(
            route,
            checkCancelled: () {
              if (session.isCancelled) throw const GeometryCancelled();
            },
          );
      if (session.isCancelled || !mapEquals(sizes, _labelSizes)) {
        throw const GeometryCancelled();
      }
      final scene = EdgeScene<E>(
        look: look,
        edges: result.edges,
        strokes: result.strokes,
        labelEdges: expandLabels(result.edges, settings.labels),
        labels: result.labels,
      );
      return _Solution(
        inputs: inputs,
        scene: scene,
        feedbackEdges: feedbackEdges,
        labelSizes: sizes,
        labels: EdgeLabelState<E>()..commit(scene.labelEdges, sizes, revision),
        routes: snapshots.lastWhere((s) => identical(s.$1, result.edges)).$2,
        conflicts: result.conflicts,
      );
    } finally {
      controller.removeListener(cancelWhenStale);
    }
  }
}

/// Everything a scene was computed from.
class _Inputs<E> {
  final DiagramGraph graph;
  final DiagramRelationships<E> relationships;
  final GraphOrientation orientation;
  final Object settings;
  final int labels;
  final List<Node<E>> nodes;
  final List<Rect> bounds;
  final Map<String, NodeShape> shapes;
  _Inputs({
    required this.graph,
    required this.relationships,
    required this.orientation,
    required this.settings,
    required this.labels,
    required this.nodes,
    required this.bounds,
    required this.shapes,
  });

  late final Map<String, Rect> boundsById = {
    for (var i = 0; i < nodes.length; i++) nodes[i].id: bounds[i],
  };

  /// Whether edges would be routed the same way.
  bool sameScene(_Inputs<E> other) =>
      identical(graph, other.graph) &&
      identical(settings, other.settings) &&
      relationships == other.relationships &&
      orientation == other.orientation &&
      mapEquals(shapes, other.shapes) &&
      (identical(nodes, other.nodes)
          ? listEquals(bounds, other.bounds)
          : mapEquals(boundsById, other.boundsById));

  /// Whether the scene would be exactly the same, including its labels.
  bool sameAs(_Inputs<E> other) =>
      identical(nodes, other.nodes) &&
      labels == other.labels &&
      sameScene(other);
}

class _Solution<E> {
  final _Inputs<E> inputs;
  final EdgeScene<E> scene;
  final Set<String> feedbackEdges;
  final Map<String, Size> labelSizes;
  final EdgeLabelState<E> labels;
  final RouteSnapshot routes;
  final int conflicts;
  _Solution({
    required this.inputs,
    required this.scene,
    required this.feedbackEdges,
    required this.labelSizes,
    required this.labels,
    required this.routes,
    required this.conflicts,
  });
  bool labelsMatch(Map<String, Size> sizes) => mapEquals(labelSizes, sizes);
}

/// A list that compares by its elements.
class _Values {
  final List<Object?> values;
  _Values(this.values);
  @override
  bool operator ==(Object other) =>
      other is _Values && listEquals(other.values, values);
  @override
  int get hashCode => Object.hashAll(values);
}
