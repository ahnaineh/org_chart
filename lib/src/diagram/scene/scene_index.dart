import '../geometry/geometry.dart';

/// Immutable bounding-volume hierarchy. Query cost follows intersecting branches,
/// including routes crossing a viewport whose endpoints are both outside it.
class SceneIndex<T> {
  final _Branch<T>? _root;
  SceneIndex(Map<T, Rect> bounds)
    : _root = _Branch.build(bounds.entries.toList(), 0);
  Iterable<T> query(Rect viewport) sync* {
    final pending = <_Branch<T>>[if (_root != null) _root];
    while (pending.isNotEmpty) {
      final node = pending.removeLast();
      if (!node.bounds.overlaps(viewport)) continue;
      if (node.entries != null) {
        for (final entry in node.entries!) {
          if (entry.value.overlaps(viewport)) yield entry.key;
        }
      } else {
        pending.add(node.right!);
        pending.add(node.left!);
      }
    }
  }

  static Rect pathBounds(List<Offset> points, {double padding = 1}) {
    if (points.isEmpty) return Rect.zero;
    var result = Rect.fromPoints(points.first, points.first);
    for (final p in points.skip(1)) {
      result = result.expandToInclude(Rect.fromPoints(p, p));
    }
    return result.inflate(padding);
  }
}

class _Branch<T> {
  final Rect bounds;
  final List<MapEntry<T, Rect>>? entries;
  final _Branch<T>? left, right;
  _Branch(this.bounds, this.entries, this.left, this.right);
  static _Branch<T>? build<T>(List<MapEntry<T, Rect>> entries, int depth) {
    if (entries.isEmpty) return null;
    final bounds = entries
        .map((e) => e.value)
        .reduce((a, b) => a.expandToInclude(b));
    if (entries.length <= 8) return _Branch(bounds, entries, null, null);
    final vertical = bounds.height > bounds.width;
    entries.sort(
      (a, b) => (vertical ? a.value.center.dy : a.value.center.dx).compareTo(
        vertical ? b.value.center.dy : b.value.center.dx,
      ),
    );
    final mid = entries.length ~/ 2;
    return _Branch(
      bounds,
      null,
      build(entries.sublist(0, mid), depth + 1),
      build(entries.sublist(mid), depth + 1),
    );
  }
}
