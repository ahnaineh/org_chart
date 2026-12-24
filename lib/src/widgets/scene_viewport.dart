import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';
import 'package:custom_interactive_viewer/custom_interactive_viewer.dart';

/// Places a measured diagram canvas in a camera viewport. Canvas extent affects
/// layout and export, but never changes the camera's scene-coordinate basis.
class SceneViewport extends SingleChildRenderObjectWidget {
  final ViewerViewport viewport;
  final ValueGetter<Offset> sceneOrigin;

  const SceneViewport({
    super.key,
    required this.viewport,
    this.sceneOrigin = _zeroOrigin,
    required super.child,
  });

  @override
  RenderSceneViewport createRenderObject(BuildContext context) =>
      RenderSceneViewport(viewport, sceneOrigin);

  @override
  void updateRenderObject(
    BuildContext context,
    RenderSceneViewport renderObject,
  ) {
    renderObject.update(viewport, sceneOrigin);
  }
}

class RenderSceneViewport extends RenderProxyBox {
  ViewerViewport _viewport;
  ValueGetter<Offset> _sceneOrigin;
  RenderSceneViewport(this._viewport, this._sceneOrigin);

  Matrix4 get _transform {
    final origin = _sceneOrigin();
    if (!origin.isFinite) throw StateError('Invalid scene origin');
    return _viewport.sceneToViewportMatrix
      ..translateByDouble(origin.dx, origin.dy, 0, 1);
  }

  void update(ViewerViewport viewport, ValueGetter<Offset> sceneOrigin) {
    if (_viewport.size != viewport.size) markNeedsLayout();
    _viewport = viewport;
    _sceneOrigin = sceneOrigin;
    markNeedsPaint();
    markNeedsSemanticsUpdate();
  }

  @override
  void performLayout() {
    size = constraints.constrain(_viewport.size);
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
  bool hitTestChildren(BoxHitTestResult result, {required Offset position}) =>
      child != null &&
      result.addWithPaintTransform(
        transform: _transform,
        position: position,
        hitTest: (result, point) => child!.hitTest(result, position: point),
      );
}

Offset _zeroOrigin() => Offset.zero;
