import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';
import 'package:custom_interactive_viewer/custom_interactive_viewer.dart';

/// Places a measured diagram canvas in a camera viewport. Canvas extent affects
/// layout and export, but never changes the camera's scene-coordinate basis.
class SceneViewport extends SingleChildRenderObjectWidget {
  final Camera camera;
  final Size viewport;
  final ValueGetter<Offset> sceneOrigin;

  /// Called with the part of the scene that something in it asks to show.
  final void Function(Rect scene, Duration duration, Curve curve) onReveal;

  const SceneViewport({
    super.key,
    required this.camera,
    required this.viewport,
    required this.sceneOrigin,
    required this.onReveal,
    required super.child,
  });

  @override
  RenderSceneViewport createRenderObject(BuildContext context) =>
      RenderSceneViewport(this);

  @override
  void updateRenderObject(
    BuildContext context,
    RenderSceneViewport renderObject,
  ) => renderObject.update(this);
}

class RenderSceneViewport extends RenderProxyBox {
  SceneViewport _widget;
  RenderSceneViewport(this._widget);

  Matrix4 get _transform {
    final origin = _widget.sceneOrigin();
    if (!origin.isFinite) throw StateError('Invalid scene origin');
    return _widget.camera.toMatrix()
      ..translateByDouble(origin.dx, origin.dy, 0, 1);
  }

  void update(SceneViewport widget) {
    if (_widget.viewport != widget.viewport) markNeedsLayout();
    _widget = widget;
    markNeedsPaint();
    markNeedsSemanticsUpdate();
  }

  @override
  void performLayout() {
    size = constraints.constrain(_widget.viewport);
    child?.layout(const BoxConstraints(), parentUsesSize: true);
  }

  @override
  void paint(PaintingContext context, Offset offset) {
    if (child == null) return;
    context.pushTransform(
      needsCompositing,
      offset,
      _transform,
      (context, offset) => context.paintChild(child!, offset),
    );
  }

  @override
  void applyPaintTransform(RenderBox child, Matrix4 transform) {
    transform.multiply(_transform);
  }

  @override
  void showOnScreen({
    RenderObject? descendant,
    Rect? rect,
    Duration duration = Duration.zero,
    Curve curve = Curves.ease,
  }) {
    if (descendant != null && child != null) {
      final area = MatrixUtils.transformRect(
        descendant.getTransformTo(child),
        rect ?? descendant.paintBounds,
      );
      _widget.onReveal(area.shift(_widget.sceneOrigin()), duration, curve);
    }
    super.showOnScreen(duration: duration, curve: curve);
  }

  @override
  bool hitTestChildren(BoxHitTestResult result, {required Offset position}) =>
      child != null &&
      result.addWithPaintTransform(
        transform: _transform,
        position: position,
        hitTest: (result, point) => child!.hitTest(result, position: point),
      );
}
