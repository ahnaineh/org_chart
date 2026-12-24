import 'dart:math' as math;
import 'dart:typed_data';

/// Orders and aligns the vertices of a proper layered graph.
///
/// Vertices are dense integers. Real nodes come first; the remainder are virtual
/// points on edges that span several layers. Every link joins adjacent layers.
class LayerSolver {
  final int realCount;
  final Int32List layerOf;
  final Float64List extent;
  final double spacing;
  final List<List<int>> above, below;
  List<Int32List> layers;
  final Int32List _index;
  int crossings = 0;
  bool budgetReached = false;

  LayerSolver({
    required this.realCount,
    required this.layerOf,
    required this.extent,
    required this.spacing,
    required List<(int, int)> links,
    required int layerCount,
  }) : above = List.generate(layerOf.length, (_) => []),
       below = List.generate(layerOf.length, (_) => []),
       layers = const [],
       _index = Int32List(layerOf.length) {
    for (final (a, b) in links) {
      below[a].add(b);
      above[b].add(a);
    }
    layers = _group(layerCount, Iterable<int>.generate(layerOf.length));
    _reindex();
  }

  List<Int32List> _group(int count, Iterable<int> order) {
    final result = List.generate(count, (_) => <int>[]);
    for (final v in order) {
      result[layerOf[v]].add(v);
    }
    return [for (final layer in result) Int32List.fromList(layer)];
  }

  void _reindex() {
    for (final layer in layers) {
      for (var i = 0; i < layer.length; i++) {
        _index[layer[i]] = i;
      }
    }
  }

  List<Int32List> _copy() => [for (final l in layers) Int32List.fromList(l)];

  // --- Crossing reduction --------------------------------------------------

  /// Improves layer order from the input order, then from a traversal order that
  /// keeps every subtree and component contiguous. Ties retain the input order.
  void order({required int sweeps, required int refinementBudget}) {
    crossings = _countCrossings();
    if (sweeps == 0) {
      _refine(refinementBudget);
      return;
    }
    final input = _copy();
    _sweep(sweeps);
    _refine(refinementBudget);
    if (crossings == 0) return;
    final best = _copy(), bestCrossings = crossings;
    final reached = budgetReached;
    budgetReached = false;
    layers = _traversal(input);
    _reindex();
    crossings = _countCrossings();
    _sweep(sweeps);
    _refine(refinementBudget);
    if (crossings >= bestCrossings) {
      layers = best;
      crossings = bestCrossings;
      budgetReached = reached;
      _reindex();
    }
  }

  List<Int32List> _traversal(List<Int32List> input) {
    final seen = Uint8List(layerOf.length), order = <int>[];
    for (final layer in input) {
      for (final root in layer) {
        if (seen[root] != 0) continue;
        final stack = [root];
        while (stack.isNotEmpty) {
          final v = stack.removeLast();
          if (seen[v] != 0) continue;
          seen[v] = 1;
          order.add(v);
          for (final w in above[v].reversed) {
            if (seen[w] == 0) stack.add(w);
          }
          for (final w in below[v].reversed) {
            if (seen[w] == 0) stack.add(w);
          }
        }
      }
    }
    return _group(input.length, order);
  }

  void _sweep(int sweeps) {
    var best = _copy(), bestCrossings = crossings;
    final weights = Float64List(layerOf.length);
    for (var pass = 0; pass < sweeps && bestCrossings > 0; pass++) {
      final down = pass.isEven;
      for (var step = 0; step < layers.length; step++) {
        final layer = layers[down ? step : layers.length - 1 - step];
        for (final v in layer) {
          final neighbors = down ? above[v] : below[v];
          if (neighbors.isEmpty) {
            weights[v] = _index[v].toDouble();
            continue;
          }
          var sum = 0.0;
          for (final n in neighbors) {
            sum += _index[n];
          }
          weights[v] = sum / neighbors.length;
        }
        final sorted = layer.toList()
          ..sort((a, b) {
            final cmp = weights[a].compareTo(weights[b]);
            return cmp != 0 ? cmp : _index[a] - _index[b];
          });
        for (var i = 0; i < sorted.length; i++) {
          layer[i] = sorted[i];
          _index[sorted[i]] = i;
        }
      }
      final count = _countCrossings();
      if (count < bestCrossings) {
        bestCrossings = count;
        best = _copy();
      }
    }
    layers = best;
    crossings = bestCrossings;
    _reindex();
  }

  /// Inversions between adjacent layers, in O(links log width).
  int _countCrossings() {
    var total = 0;
    for (var l = 0; l + 1 < layers.length; l++) {
      final tree = Int32List(layers[l + 1].length + 1);
      var seen = 0;
      for (final v in layers[l]) {
        for (final w in below[v]) {
          var notAfter = 0;
          for (var i = _index[w] + 1; i > 0; i -= i & -i) {
            notAfter += tree[i];
          }
          total += seen - notAfter;
        }
        // Links sharing a source never cross.
        for (final w in below[v]) {
          for (var i = _index[w] + 1; i < tree.length; i += i & -i) {
            tree[i]++;
          }
        }
        seen += below[v].length;
      }
    }
    return total;
  }

  /// Adjacent exchanges resolve plateaus that barycenters cannot distinguish.
  void _refine(int budget) {
    var remaining = budget;
    for (var pass = 0; pass < 4 && remaining > 0 && crossings > 0; pass++) {
      var changed = false;
      for (final layer in layers) {
        for (var i = 0; i + 1 < layer.length; i++) {
          final a = layer[i], b = layer[i + 1];
          final work =
              above[a].length * above[b].length +
              below[a].length * below[b].length;
          if (work > remaining) {
            budgetReached = true;
            return;
          }
          remaining -= work;
          var delta = 0;
          for (final side in [above, below]) {
            for (final x in side[a]) {
              for (final y in side[b]) {
                delta += (_index[y] - _index[x]).sign;
              }
            }
          }
          if (delta >= 0) continue;
          layer[i] = b;
          layer[i + 1] = a;
          _index[b] = i;
          _index[a] = i + 1;
          crossings += delta;
          changed = true;
        }
      }
      if (!changed) break;
    }
  }

  // --- Coordinate assignment -----------------------------------------------

  /// Cross-axis centers that minimize link displacement for the chosen order.
  ///
  /// With its neighbours fixed, the best placement of one layer is a weighted
  /// isotonic regression, which pooling solves exactly in linear time. Sweeps
  /// alternate directions, and the straightest complete solution is kept.
  ///
  /// The packed width of the widest layer is always enough. Extra width is used
  /// only where it shortens links proportionally more than it widens the scene.
  /// [layerPitch] is the approximate distance a link covers between layers.
  Float64List align({required double layerPitch, int sweeps = 24}) {
    var links = 0.0;
    for (var v = 0; v < below.length; v++) {
      for (final w in below[v]) {
        links += _weight(v, w);
      }
    }
    Float64List? best;
    var bestScore = double.infinity;
    for (final limit in const [1.0, 1.15, 1.35, double.infinity]) {
      final centers = _alignWithin(limit, sweeps);
      var left = double.infinity, right = double.negativeInfinity;
      for (var v = 0; v < realCount; v++) {
        left = math.min(left, centers[v] - extent[v] / 2);
        right = math.max(right, centers[v] + extent[v] / 2);
      }
      final score =
          (_cost(centers) + links * layerPitch) * math.max(1, right - left);
      if (score < bestScore * .98) {
        bestScore = score;
        best = centers;
      }
    }
    return best ?? _packed();
  }

  Float64List _alignWithin(double widthLimit, int sweeps) {
    _low = double.negativeInfinity;
    _high = double.infinity;
    final centers = _packed();
    if (layers.length < 2) return centers;
    var best = Float64List.fromList(centers), bestCost = _cost(centers);
    var stale = 0;
    void consider() {
      final cost = _cost(centers);
      if (cost < bestCost * (1 - 1e-4) - 1e-6) {
        stale = 0;
      } else {
        stale++;
      }
      if (cost < bestCost) {
        bestCost = cost;
        best = Float64List.fromList(centers);
      }
    }

    // Start from the widest layer: the others have room to follow it.
    var widest = 0;
    var width = -1.0;
    for (var l = 0; l < layers.length; l++) {
      final layer = layers[l];
      if (layer.isEmpty) continue;
      final w =
          centers[layer.last] -
          centers[layer.first] +
          (extent[layer.first] + extent[layer.last]) / 2;
      if (w > width) {
        width = w;
        widest = l;
      }
    }
    if (widthLimit.isFinite) {
      _low = -width / 2 * widthLimit;
      _high = width / 2 * widthLimit;
    }
    for (var l = widest - 1; l >= 0; l--) {
      _place(l, centers, up: false, down: true);
    }
    for (var l = widest + 1; l < layers.length; l++) {
      _place(l, centers, up: true, down: false);
    }
    consider();
    for (var sweep = 0; sweep < sweeps && stale < 6; sweep++) {
      if (sweep.isEven) {
        for (var l = layers.length - 1; l >= 0; l--) {
          _place(l, centers, up: sweep >= 4, down: true);
        }
      } else {
        for (var l = 0; l < layers.length; l++) {
          _place(l, centers, up: true, down: sweep >= 4);
        }
      }
      consider();
    }
    centers.setAll(0, best);
    _straighten = true;
    stale = 0;
    for (var sweep = 0; sweep < sweeps && stale < 6; sweep++) {
      for (var l = 0; l < layers.length; l++) {
        _place(
          sweep.isEven ? l : layers.length - 1 - l,
          centers,
          up: true,
          down: true,
        );
      }
      consider();
    }
    _straighten = false;
    return best;
  }

  double _low = double.negativeInfinity, _high = double.infinity;

  double _gap(int a, int b) =>
      (extent[a] + extent[b]) / 2 +
      // Neighbouring edge channels need less room than node bodies.
      spacing;

  Float64List _packed() {
    final centers = Float64List(layerOf.length);
    for (final layer in layers) {
      if (layer.isEmpty) continue;
      var at = 0.0;
      for (var i = 0; i < layer.length; i++) {
        if (i > 0) at += _gap(layer[i - 1], layer[i]);
        centers[layer[i]] = at;
      }
      final shift = at / 2;
      for (final v in layer) {
        centers[v] -= shift;
      }
    }
    return centers;
  }

  /// Links between nodes are drawn exactly here. Links through virtual points
  /// only reserve a corridor, which the router is free to leave.
  double _weight(int a, int b) => a < realCount && b < realCount ? 2 : 1;

  bool _straighten = false;

  /// Least squares spreads one long displacement over many small ones, which
  /// makes chains wander. Reweighting by the current displacement approaches the
  /// sum of absolute displacements instead: most links become exactly straight
  /// and the unavoidable offsets are concentrated in few places.
  double _pull(int a, int b, Float64List centers) => _straighten
      ? _weight(a, b) / math.max(.5, (centers[a] - centers[b]).abs())
      : _weight(a, b);

  double _cost(Float64List centers) {
    var result = 0.0;
    for (var v = 0; v < below.length; v++) {
      for (final w in below[v]) {
        result += _weight(v, w) * (centers[v] - centers[w]).abs();
      }
    }
    return result;
  }

  void _place(
    int l,
    Float64List centers, {
    required bool up,
    required bool down,
  }) {
    final layer = layers[l];
    if (layer.isEmpty) return;
    final count = layer.length;
    // Pools of touching vertices: weighted mean, weight, first member.
    final means = Float64List(count), weights = Float64List(count);
    final starts = Int32List(count);
    final offsets = Float64List(count);
    var pools = 0;
    for (var i = 0; i < count; i++) {
      final v = layer[i];
      if (i > 0) offsets[i] = offsets[i - 1] + _gap(layer[i - 1], v);
      var sum = 0.0, weight = 0.0;
      if (up) {
        for (final n in above[v]) {
          final w = _pull(n, v, centers);
          sum += w * centers[n];
          weight += w;
        }
      }
      if (down) {
        for (final n in below[v]) {
          final w = _pull(v, n, centers);
          sum += w * centers[n];
          weight += w;
        }
      }
      if (weight == 0) {
        // Nothing to align with: yield to neighbours, otherwise stay put.
        weight = 1e-3;
        sum = weight * centers[v];
      }
      var mean = sum / weight - offsets[i];
      var start = i;
      while (pools > 0 && means[pools - 1] >= mean) {
        pools--;
        final total = weights[pools] + weight;
        mean = (means[pools] * weights[pools] + mean * weight) / total;
        weight = total;
        start = starts[pools];
      }
      means[pools] = mean;
      weights[pools] = weight;
      starts[pools++] = start;
    }
    // Clipping an isotonic solution solves the same problem within bounds.
    final low = _low + extent[layer.first] / 2;
    final high = math.max(
      low,
      _high - extent[layer.last] / 2 - offsets[count - 1],
    );
    for (var p = 0; p < pools; p++) {
      final mean = means[p].clamp(low, high);
      final end = p + 1 < pools ? starts[p + 1] : count;
      for (var i = starts[p]; i < end; i++) {
        centers[layer[i]] = mean + offsets[i];
      }
    }
  }
}
