import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'node_shape.dart';

/// A box in any [NodeShape], as large as its [child] needs. Its colors come from
/// the theme, and only the area inside the outline reacts to pointers.
class ShapeNode extends StatelessWidget {
  final NodeShape shape;
  final Color? color;

  /// Replaces the [NodeShape.side] of [shape].
  final BorderSide? border;
  final double elevation;
  final EdgeInsets padding;
  final bool isSelected;
  final Widget child;

  const ShapeNode({
    super.key,
    required this.shape,
    this.color,
    this.border,
    this.elevation = 0,
    this.padding = const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
    this.isSelected = false,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    var side = border ?? shape.side;
    if (side.style == BorderStyle.none) {
      side = BorderSide(color: colors.outlineVariant, width: 1.5);
    }
    if (isSelected) side = side.copyWith(color: colors.primary);
    return Material(
      color: color ?? colors.surfaceContainerLow,
      elevation: elevation,
      shape: shape.copyWith(side: side),
      animationDuration: Duration.zero,
      child: _ShapePadding(
        shape: shape,
        padding: padding,
        child: DefaultTextStyle.merge(
          textAlign: TextAlign.center,
          child: child,
        ),
      ),
    );
  }
}

class _ShapePadding extends SingleChildRenderObjectWidget {
  final NodeShape shape;
  final EdgeInsets padding;
  const _ShapePadding({
    required this.shape,
    required this.padding,
    required super.child,
  });

  @override
  _RenderShapePadding createRenderObject(BuildContext context) =>
      _RenderShapePadding(shape, padding);

  @override
  void updateRenderObject(
    BuildContext context,
    _RenderShapePadding renderObject,
  ) => renderObject.update(shape, padding);
}

/// A render object that uses [shapeOf] while it lays out its children.
abstract interface class ShapeReader implements RenderObject {}

/// The shape of the [ShapeNode] that fills [box], if any.
NodeShape? shapeOf(RenderBox box) {
  RenderObject? next = box;
  while (next != null && next is! _RenderShapePadding) {
    RenderObject? child;
    next.visitChildren((c) => child ??= c);
    next = child;
  }
  return next is _RenderShapePadding && next._filled == box.size
      ? next._shape
      : null;
}

/// Places its child in the part of a shape that contents can use.
class _RenderShapePadding extends RenderShiftedBox {
  NodeShape _shape;
  EdgeInsets _padding;

  /// A copy of [size], which only the parent may read during layout.
  Size? _filled;
  _RenderShapePadding(this._shape, this._padding) : super(null);

  void update(NodeShape shape, EdgeInsets padding) {
    if (shape == _shape && padding == _padding) return;
    if (shape != _shape) {
      _shape = shape;
      // With a fixed size, layout would not reach the reader by itself.
      RenderObject? reader = parent;
      while (reader != null && reader is! ShapeReader) {
        reader = reader.parent;
      }
      reader?.markNeedsLayout();
    }
    _padding = padding;
    markNeedsLayout();
  }

  EdgeInsets _insets(Size size) => _shape.contentPadding(size) + _padding;

  /// The size of the shape around contents of [size]. What the outline takes
  /// away grows more slowly than the shape, so that this settles quickly.
  Size _around(Size size) {
    var result = size;
    for (var i = 0; i < 40; i++) {
      var next = _insets(result).inflateSize(size);
      if (_shape.isSquare) next = Size.square(next.longestSide);
      final change =
          (next.width - result.width) + (next.height - result.height);
      result = next;
      if (change.abs() < .01) break;
    }
    return result;
  }

  /// Room for the child, assuming the largest shape that is allowed.
  BoxConstraints _childConstraints(BoxConstraints constraints) {
    final width = constraints.maxWidth, height = constraints.maxHeight;
    final longest = math.max(
      width.isFinite ? width : 0.0,
      height.isFinite ? height : 0.0,
    );
    return BoxConstraints(maxWidth: width, maxHeight: height).deflate(
      _insets(
        Size(
          width.isFinite ? width : longest,
          height.isFinite ? height : longest,
        ),
      ),
    );
  }

  @override
  void performLayout() {
    final child = this.child!
      ..layout(_childConstraints(constraints), parentUsesSize: true);
    size = _filled = constraints.constrain(_around(child.size));
    final area = _insets(size).deflateRect(Offset.zero & size);
    (child.parentData! as BoxParentData).offset =
        area.center - child.size.center(Offset.zero);
  }

  @override
  Size computeDryLayout(BoxConstraints constraints) => constraints.constrain(
    _around(child!.getDryLayout(_childConstraints(constraints))),
  );

  Size _intrinsic(double width, double height) =>
      computeDryLayout(BoxConstraints(maxWidth: width, maxHeight: height));
  @override
  double computeMinIntrinsicWidth(double height) =>
      _around(Size(child!.getMinIntrinsicWidth(double.infinity), 0)).width;
  @override
  double computeMaxIntrinsicWidth(double height) =>
      _intrinsic(double.infinity, height).width;
  @override
  double computeMinIntrinsicHeight(double width) =>
      _intrinsic(width, double.infinity).height;
  @override
  double computeMaxIntrinsicHeight(double width) =>
      _intrinsic(width, double.infinity).height;
}
