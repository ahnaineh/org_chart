import 'package:flutter/scheduler.dart';
import 'package:flutter/widgets.dart';
import '../edges/edge_motion.dart';
import '../edges/edge_route_transition.dart';
import '../edges/edge_stroke_plan.dart';

/// Runs the clock behind moving edges, only while something moves.
class EdgeAnimator {
  EdgeAnimator(TickerProvider vsync) {
    _ticker = vsync.createTicker(
      (elapsed) => _clock.value = _offset + elapsed.inMicroseconds / 1000000,
    );
  }

  late final Ticker _ticker;
  final _clock = ValueNotifier<double>(0);
  double _offset = 0;
  final motion = EdgeMotionRenderer();
  final _transitions = EdgeRouteTransitions();
  Duration _routeDuration = Duration.zero;
  bool _hasMotion = false;

  Listenable get clock => _clock;
  double get seconds => _clock.value;

  /// [hasMotion] tells whether edges are animated all the time, and
  /// [routeDuration] how long they take to follow a new route.
  void configure({required bool hasMotion, required Duration routeDuration}) {
    _hasMotion = hasMotion;
    if (routeDuration != _routeDuration) _transitions.clear();
    _routeDuration = routeDuration;
    _schedule();
  }

  void _schedule() {
    final active = _hasMotion || _transitions.isAnimating;
    if (active && !_ticker.isActive) {
      _offset = _clock.value;
      _ticker.start();
    } else if (!active && _ticker.isActive) {
      _ticker.stop();
    }
  }

  /// Forgets the strokes that are not part of [plan].
  void retain(EdgeStrokePlan<Object?> plan) {
    final ids = {
      for (final edge in plan.edges) 'terminal:${edge.id}',
      for (final (id, _) in plan.sharedOwners.values) 'shared:$id',
    };
    motion.retain(ids);
    _transitions.retain(ids);
  }

  /// Where to draw the stroke that leads along [path] now. It never crosses
  /// [obstacles] on the way there.
  List<Offset> route(String id, List<Offset> path, List<Rect> obstacles) =>
      _routeDuration == Duration.zero
      ? path
      : _transitions.path(id, path, seconds, _routeDuration, obstacles);

  /// Call after painting, which is what starts and advances transitions.
  void painted() {
    _transitions.expire(seconds, _routeDuration);
    _schedule();
  }

  void dispose() {
    _ticker.dispose();
    _clock.dispose();
  }
}
