import 'dart:math' as math;

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

/// The part of a treemap available to a builder.
class TreemapTile<T> {
  /// The item represented by this tile.
  final T data;

  /// Number of ancestors, starting at zero for roots.
  final int depth;

  /// Sum of the leaf values under this item.
  final double value;

  /// Fraction of the whole chart represented by [value].
  final double share;

  /// Space for the widget, just the header for an expanded parent.
  final Size size;

  const TreemapTile._(this.data, this.depth, this.value, this.share, this.size);
}

/// Divides the available area among the leaves of a hierarchy.
class Treemap<T> extends StatelessWidget {
  /// Items at the top level. Siblings have to differ from each other.
  final List<T> roots;

  /// Returns an empty iterable for leaves.
  final Iterable<T> Function(T item) childrenOf;

  /// Nonnegative weight of a leaf. Zero leaves are omitted.
  final num Function(T item) valueOf;

  /// Builds a leaf or a parent header in the space given by [TreemapTile.size].
  final Widget Function(BuildContext context, TreemapTile<T> tile) tileBuilder;

  /// Height reserved above a parent's children.
  final double headerExtent;

  /// Space between adjacent tiles.
  final double gap;

  /// Deepest level to show, or null to show the entire hierarchy.
  final int? maxDepth;

  /// Called for taps on leaves and parent headers.
  final ValueChanged<TreemapTile<T>>? onTap;

  const Treemap({
    super.key,
    required this.roots,
    required this.childrenOf,
    required this.valueOf,
    required this.tileBuilder,
    this.headerExtent = 24,
    this.gap = 2,
    this.maxDepth,
    this.onTap,
  }) : assert(headerExtent >= 0 && headerExtent < double.infinity),
       assert(gap >= 0 && gap < double.infinity),
       assert(maxDepth == null || maxDepth >= 0);

  @override
  Widget build(BuildContext context) {
    final path = <T>{};
    _Node<T> visit(T data, Object? parent) {
      final key = (parent, data);
      if (!path.add(data)) throw ArgumentError('Cycle at $data');
      final children = [
        for (final child in childrenOf(data)) visit(child, key),
      ];
      path.remove(data);
      final value = children.isEmpty
          ? valueOf(data).toDouble()
          : children.fold(0.0, (sum, child) => sum + child.value);
      if (!value.isFinite || value < 0) {
        throw ArgumentError('Invalid value $value for $data');
      }
      return _Node(key, data, value, children);
    }

    final nodes = [for (final root in roots) visit(root, null)];
    final total = nodes.fold(0.0, (sum, child) => sum + child.value);
    if (!total.isFinite) {
      throw ArgumentError('Treemap total exceeds double range');
    }
    if (total == 0) return const SizedBox.shrink();
    final rtl = Directionality.of(context) == TextDirection.rtl;
    final color = Theme.of(context).colorScheme.primary;
    final localizations = MaterialLocalizations.of(context);

    return LayoutBuilder(
      builder: (context, box) {
        final width = box.hasBoundedWidth
            ? box.maxWidth
            : box.constrainWidth(400);
        final height = box.hasBoundedHeight
            ? box.maxHeight
            : box.constrainHeight(width * .75);
        final tiles = <Widget>[], small = <Rect>[];

        void layout(List<_Node<T>> items, Rect bounds, int depth) {
          final rects = squarify([
            for (final node in items) node.value,
          ], bounds);
          for (final (i, node) in items.indexed) {
            final rect = rects[i];
            if (rect.isEmpty) continue;
            var tile = rect.deflate(math.min(gap / 2, rect.shortestSide / 4));
            if (node.children.isNotEmpty &&
                depth != maxDepth &&
                tile.height > headerExtent + gap) {
              final top = tile.top + headerExtent;
              layout(
                node.children,
                Rect.fromLTRB(
                  rect.left,
                  top + gap / 2,
                  rect.right,
                  rect.bottom,
                ),
                depth + 1,
              );
              tile = Rect.fromLTRB(tile.left, tile.top, tile.right, top);
            }
            if (tile.isEmpty) continue;
            if (rtl) tile = tile.shift(Offset(width - 2 * tile.center.dx, 0));
            if (tile.shortestSide < 12) {
              small.add(tile);
              continue;
            }
            // Reuse the same LayoutBuilder so only a change in its own
            // constraints rebuilds a tile when the chart changes size.
            node.child ??= LayoutBuilder(
              builder: (context, constraints) {
                final info = TreemapTile._(
                  node.data,
                  depth,
                  node.value,
                  node.value / total,
                  constraints.biggest,
                );
                return Semantics(
                  container: true,
                  value:
                      '${localizations.formatDecimal((info.share * 100).round())}%',
                  child: GestureDetector(
                    behavior: HitTestBehavior.opaque,
                    onTap: onTap == null ? null : () => onTap!(info),
                    child: ClipRect(child: tileBuilder(context, info)),
                  ),
                );
              },
            );
            tiles.add(
              Positioned.fromRect(
                key: ValueKey(node.key),
                rect: tile,
                child: node.child!,
              ),
            );
          }
        }

        layout(nodes, Rect.fromLTWH(0, 0, width, height), 0);
        return SizedBox(
          width: width,
          height: height,
          child: CustomPaint(
            painter: _SmallTiles(small, color),
            child: Stack(children: tiles),
          ),
        );
      },
    );
  }
}

class _Node<T> {
  /// The item after the key of its parent, as items may repeat elsewhere.
  final Object key;
  final T data;
  final double value;
  final List<_Node<T>> children;
  Widget? child;

  _Node(this.key, this.data, this.value, this.children);
}

class _SmallTiles extends CustomPainter {
  final List<Rect> tiles;
  final Color color;
  const _SmallTiles(this.tiles, this.color);

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()..color = color;
    for (final rect in tiles) {
      canvas.drawRect(rect, paint);
    }
  }

  @override
  bool shouldRepaint(_SmallTiles old) =>
      color != old.color || !listEquals(tiles, old.tiles);
}

/// Squarified rectangles in input order, with an empty rect for each zero.
List<Rect> squarify(List<double> values, Rect bounds) {
  final result = List.filled(values.length, Rect.zero);
  final order = <int>[];
  var total = 0.0;
  for (final (i, value) in values.indexed) {
    if (!value.isFinite || value < 0) {
      throw ArgumentError.value(value, 'values[$i]');
    }
    if (value > 0) order.add(i);
    total += value;
  }
  if (order.isEmpty || bounds.isEmpty) return result;
  order.sort((a, b) {
    final byValue = values[b].compareTo(values[a]);
    return byValue == 0 ? a.compareTo(b) : byValue;
  });
  final areas = [
    for (final i in order) values[i] / total * bounds.width * bounds.height,
  ];

  // Bruls, Huizing and van Wijk: grow a strip along the shorter side
  // while the worst aspect ratio in that strip improves.
  var first = 0;
  while (first < order.length && !bounds.isEmpty) {
    final vertical = bounds.width >= bounds.height;
    final side = bounds.shortestSide;
    var end = first, sum = 0.0, worst = double.infinity;
    while (end < order.length) {
      final next = sum + areas[end];
      final thickness = next / side;
      final square = thickness * thickness;
      final ratio = math.max(areas[first] / square, square / areas[end]);
      if (ratio > worst) break;
      worst = ratio;
      sum = next;
      end++;
    }
    final thickness = end == order.length ? bounds.longestSide : sum / side;
    var offset = vertical ? bounds.top : bounds.left;
    final limit = vertical ? bounds.bottom : bounds.right;
    for (var j = first; j < end; j++) {
      final next = j + 1 == end
          ? limit
          : math.min(limit, offset + areas[j] / thickness);
      result[order[j]] = vertical
          ? Rect.fromLTRB(bounds.left, offset, bounds.left + thickness, next)
          : Rect.fromLTRB(offset, bounds.top, next, bounds.top + thickness);
      offset = next;
    }
    bounds = Rect.fromLTRB(
      bounds.left + (vertical ? thickness : 0),
      bounds.top + (vertical ? 0 : thickness),
      bounds.right,
      bounds.bottom,
    );
    first = end;
  }
  return result;
}
