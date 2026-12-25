import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import '../controller/graph_controller.dart';
import '../edges/edge_models.dart';
import '../model/node.dart';
import '../scene/scene_coordinates.dart';
import 'node_details.dart';

/// Lets nodes grow out of the node that revealed them, and shrink back into
/// the one that hid them.
class VisibilityTransition<E> {
  final GraphController<E> controller;
  final AnimationController _animation;
  Set<String> _visible;
  final Map<String, _Departure<Node<E>>> _nodes = {};
  final Map<String, _Departure<EdgeInfo<E>>> _edges = {};

  VisibilityTransition({
    required this.controller,
    required TickerProvider vsync,
    required Duration duration,
    required VoidCallback onFinished,
  }) : _visible = controller.visibleIds,
       _animation = AnimationController(
         vsync: vsync,
         duration: duration,
         value: 1,
       ) {
    _animation.addStatusListener((status) {
      if (status != AnimationStatus.completed || _nodes.isEmpty) return;
      _clear();
      onFinished();
    });
  }

  set duration(Duration value) => _animation.duration = value;
  Animation<double> get animation => _animation;
  double get _progress => _curve.transform(_animation.value);
  static const _curve = Curves.easeInOut;

  /// Opacity of everything that is disappearing.
  late final Animation<double> opacity = Tween<double>(
    begin: 1,
    end: 0,
  ).chain(CurveTween(curve: _curve)).animate(_animation);
  bool get hasDepartures => _nodes.isNotEmpty || _edges.isNotEmpty;

  void dispose() => _animation.dispose();
  void _clear() {
    _nodes.clear();
    _edges.clear();
  }

  /// The nearest of [candidates] above a node.
  String? _ancestor(String id, Set<String> candidates) {
    final incoming = controller.sceneGraph.incoming;
    final seen = {id}, queue = [id];
    for (var i = 0; i < queue.length; i++) {
      for (final edge in incoming[queue[i]] ?? const []) {
        if (candidates.contains(edge.source)) return edge.source;
        if (seen.add(edge.source)) queue.add(edge.source);
      }
    }
    return null;
  }

  Offset _towards(Offset start, String? ancestor) => Offset.lerp(
    start,
    controller.nodeById(ancestor ?? '')?.renderPosition ?? start,
    _progress,
  )!;

  /// Call when the controller has changed. [edges] are the ones shown so far.
  void update(List<EdgeInfo<E>> edges) {
    final next = controller.visibleIds, previous = _visible;
    if (setEquals(next, previous)) return;
    _visible = next;
    final staying = previous.intersection(next);
    for (final id in next.difference(previous)) {
      final node = controller.nodeById(id)!;
      if (_nodes.remove(id) case final departure?) {
        node.renderPosition = _towards(departure.start, departure.ancestor);
      } else if (_ancestor(id, staying) case final ancestor?) {
        node.renderPosition = controller.nodeById(ancestor)!.renderPosition;
      }
    }
    _edges.removeWhere(
      (_, edge) =>
          next.contains(edge.value.source.id) &&
          next.contains(edge.value.target.id),
    );
    if (_animation.duration == Duration.zero) return _clear();

    // Whatever is still on its way continues from where it is now.
    _nodes.updateAll(
      (_, departure) => _Departure(
        departure.value,
        _towards(departure.start, departure.ancestor),
        departure.ancestor,
      ),
    );
    final leaving = previous.difference(next);
    for (final id in leaving) {
      if (controller.nodeById(id) case final node?) {
        _nodes[id] = _Departure(
          node.withData(node.data),
          node.renderPosition,
          _ancestor(id, next),
        );
      }
    }
    for (final edge in edges) {
      final hidden = leaving.contains(edge.target.id)
          ? edge.target.id
          : edge.source.id;
      if (!leaving.contains(hidden)) continue;
      _edges[edge.id] = _Departure(edge, Offset.zero, _ancestor(hidden, next));
    }
    _animation.forward(from: 0);
  }

  /// The disappearing edges, as they are drawn now.
  List<EdgeInfo<E>> get edges => [
    for (final departure in _edges.values) _shrunk(departure),
  ];

  EdgeInfo<E> _shrunk(_Departure<EdgeInfo<E>> departure) {
    final edge = departure.value;
    final anchor = controller
        .nodeById(departure.ancestor ?? '')
        ?.renderBounds
        .center;
    final points = [
      for (final point in edge.points)
        Offset.lerp(point, anchor ?? point, _progress)!,
    ];
    return edge.copyWith(
      points: points,
      branchPoints: points,
      sharedPaths: const [],
    );
  }

  /// The disappearing nodes.
  Widget buildNodes({
    required Widget Function(BuildContext, NodeDetails<E>) builder,
    required SceneCoordinates Function() coordinates,
  }) => AnimatedBuilder(
    animation: _animation,
    builder: (context, _) => LayoutBuilder(
      builder: (context, _) => Stack(
        clipBehavior: Clip.none,
        children: [
          for (final MapEntry(key: id, value: departure) in _nodes.entries)
            Positioned.fromRect(
              key: ValueKey(id),
              rect: coordinates().rectToCanvas(
                _towards(departure.start, departure.ancestor) &
                    departure.value.size,
              ),
              child: builder(
                context,
                NodeDetails(
                  id: id,
                  data: departure.value.data,
                  isCollapsed: departure.value.isCollapsed,
                ),
              ),
            ),
        ],
      ),
    ),
  );
}

class _Departure<T> {
  final T value;
  final Offset start;

  /// The node it disappears into.
  final String? ancestor;
  const _Departure(this.value, this.start, this.ancestor);
}
