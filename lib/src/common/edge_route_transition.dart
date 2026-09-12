import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../diagram/routing/route_geometry.dart';

/// Presentation-only route interpolation shared by strokes and labels, with exact endpoints. Intermediate geometry
/// is accepted only if every segment avoids node interiors; otherwise the new
/// safe route is shown immediately. No geometry solver runs on animation ticks.
class EdgeRouteTransitions {
  final Map<String, _Transition> _states = {};
  bool get isAnimating => _states.values.any((s) => s.active);
  void retain(Set<String> ids) =>
      _states.removeWhere((id, _) => !ids.contains(id));
  void expire(double seconds, Duration duration) {
    for (final s in _states.values) {
      if (seconds - s.started >= duration.inMicroseconds / 1000000) {
        s.active = false;
      }
    }
  }

  void clear() => _states.clear();

  /// A paint-canvas origin change does not represent a route animation.
  void translate(Offset delta) {
    for (final state in _states.values) {
      state.from = [for (final p in state.from) p + delta];
      state.to = [for (final p in state.to) p + delta];
    }
  }

  void finish() {
    for (final s in _states.values) {
      s.active = false;
      s.from = s.to;
    }
  }

  List<Offset> path(
    String id,
    List<Offset> target,
    double seconds,
    Duration duration,
    List<Rect> obstacles,
  ) {
    if (!seconds.isFinite || duration.isNegative) {
      throw ArgumentError('Invalid transition time');
    }
    final old = _states[id];
    if (old == null || duration == Duration.zero || target.length < 2) {
      _states[id] = _Transition(
        List.of(target),
        List.of(target),
        seconds,
        false,
      );
      return target;
    }
    if (!listEquals(old.to, target)) {
      old.from = _interpolate(old, seconds, duration);
      old.to = List.of(target);
      old.started = seconds;
      old.active = true;
    }
    final result = _interpolate(old, seconds, duration);
    // Only interpolated geometry needs animation safety checks. Once settled,
    // result is the final route; even a failed check would return that same
    // route. Routing owns final-path safety, including changed obstacles.
    if (!old.active) return result;
    // Safety includes the endpoint segments after snapping the contacts to the
    // current node positions, so moving nodes cannot leave detached edge tips.
    if (!pathAvoidsRectangles(result, obstacles)) {
      old.active = false;
      return target;
    }
    return result;
  }

  List<Offset> _interpolate(
    _Transition state,
    double seconds,
    Duration duration,
  ) {
    final t = ((seconds - state.started) / (duration.inMicroseconds / 1000000))
        .clamp(0.0, 1.0);
    if (!state.active ||
        t >= 1 ||
        state.from.length < 2 ||
        state.to.length < 2) {
      state.active = false;
      return state.to;
    }
    List<double> lengths(List<Offset> points) {
      final values = <double>[0];
      for (var i = 1; i < points.length; i++) {
        values.add(values.last + (points[i] - points[i - 1]).distance);
      }
      return values;
    }

    final a = lengths(state.from), b = lengths(state.to);
    if (a.last == 0 || b.last == 0) {
      state.active = false;
      return state.to;
    }
    final fractions = <double>{
      0,
      1,
      ...a.map((v) => v / a.last),
      ...b.map((v) => v / b.last),
    }.toList()..sort();
    if (fractions.length > 256) {
      state.active = false;
      return state.to;
    }
    Offset sample(List<Offset> points, List<double> lengths, double f) {
      final distance = f * lengths.last;
      for (var i = 1; i < lengths.length; i++) {
        if (lengths[i] >= distance && lengths[i] > lengths[i - 1]) {
          return Offset.lerp(
            points[i - 1],
            points[i],
            (distance - lengths[i - 1]) / (lengths[i] - lengths[i - 1]),
          )!;
        }
      }
      return points.last;
    }

    return [
      state.to.first,
      for (final f in fractions.skip(1).take(fractions.length - 2))
        Offset.lerp(sample(state.from, a, f), sample(state.to, b, f), t)!,
      state.to.last,
    ];
  }
}

class _Transition {
  List<Offset> from, to;
  double started;
  bool active;
  _Transition(this.from, this.to, this.started, this.active);
}
