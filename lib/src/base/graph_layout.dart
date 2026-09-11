import '../diagram/view/scene_coordinates.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/scheduler.dart';
import 'package:flutter/widgets.dart';
import 'package:dgramz/src/base/base_controller.dart';
import 'package:dgramz/src/base/collision_avoidance.dart';
import 'package:dgramz/src/common/node.dart';

class GraphLayout<E> extends MultiChildRenderObjectWidget {
  final BaseGraphController<E> controller;
  final AnimationController animationController;
  final Curve curve;
  final TextDirection textDirection;
  final Rect? paintBounds;

  const GraphLayout({
    super.key,
    required this.controller,
    required this.animationController,
    required this.curve,
    required this.textDirection,
    this.paintBounds,
    required super.children,
  });

  @override
  RenderGraphLayout<E> createRenderObject(BuildContext context) {
    return RenderGraphLayout<E>(
      controller: controller,
      animationController: animationController,
      curve: curve,
      textDirection: textDirection,
      paintBounds: paintBounds,
    );
  }

  @override
  void updateRenderObject(
    BuildContext context,
    covariant RenderGraphLayout<E> renderObject,
  ) {
    renderObject
      ..controller = controller
      ..animationController = animationController
      ..curve = curve
      ..textDirection = textDirection
      ..paintBounds = paintBounds;
    if (controller.isLayoutRequested) {
      renderObject.markNeedsLayout();
    }
  }
}

class GraphNode<E> extends ParentDataWidget<GraphLayoutParentData<E>> {
  final Node<E> node;
  final bool isBeingDragged;

  const GraphNode({
    super.key,
    required this.node,
    this.isBeingDragged = false,
    required super.child,
  });

  @override
  void applyParentData(RenderObject renderObject) {
    final GraphLayoutParentData<E> parentData =
        renderObject.parentData! as GraphLayoutParentData<E>;
    bool needsLayout = false;

    if (parentData.node != node) {
      parentData.node = node;
      needsLayout = true;
    }

    if (parentData.isBeingDragged != isBeingDragged) {
      parentData.isBeingDragged = isBeingDragged;
      needsLayout = true;
    }

    if (needsLayout) {
      final RenderObject? parent = renderObject.parent;
      if (parent is RenderObject) {
        parent.markNeedsLayout();
      }
    }
  }

  @override
  Type get debugTypicalAncestorWidgetClass => GraphLayout<E>;
}

class GraphLayoutParentData<E> extends ContainerBoxParentData<RenderBox> {
  Node<E>? node;
  bool isBeingDragged = false;
}

class RenderGraphLayout<E> extends RenderBox
    with
        ContainerRenderObjectMixin<RenderBox, GraphLayoutParentData<E>>,
        RenderBoxContainerDefaultsMixin<RenderBox, GraphLayoutParentData<E>> {
  BaseGraphController<E> _controller;
  AnimationController _animationController;
  Curve _curve;
  TextDirection _textDirection;
  Rect? _paintBounds;

  final Map<Node<E>, Offset> _startPositions = {};
  bool _isAnimating = false;
  bool _animationPending = false;
  bool _deferredExplicitLayout = false;
  bool _deferredCollision = false;
  final Set<String> _sizeChangedIds = {};
  Object? _presentedLayout;
  bool _hasLaidOut = false;

  RenderGraphLayout({
    required BaseGraphController<E> controller,
    required AnimationController animationController,
    required Curve curve,
    required TextDirection textDirection,
    Rect? paintBounds,
  }) : _controller = controller,
       _animationController = animationController,
       _curve = curve,
       _textDirection = textDirection,
       _paintBounds = paintBounds;

  set paintBounds(Rect? value) {
    if (_paintBounds == value) return;
    _paintBounds = value;
    markNeedsLayout();
  }

  BaseGraphController<E> get controller => _controller;
  set controller(BaseGraphController<E> value) {
    if (_controller == value) return;
    _controller = value;
    _animationPending = false;
    _startPositions.clear();
    _sizeChangedIds.clear();
    _hasLaidOut = false;
    markNeedsLayout();
  }

  AnimationController get animationController => _animationController;
  set animationController(AnimationController value) {
    if (_animationController == value) return;
    _animationController.removeListener(_handleAnimationTick);
    _animationController = value;
    _animationController.addListener(_handleAnimationTick);
    markNeedsLayout();
  }

  Curve get curve => _curve;
  set curve(Curve value) {
    if (_curve == value) return;
    _curve = value;
    markNeedsPaint();
  }

  TextDirection get textDirection => _textDirection;
  set textDirection(TextDirection value) {
    if (_textDirection == value) return;
    _textDirection = value;
    markNeedsPaint();
  }

  @override
  void setupParentData(RenderObject child) {
    if (child.parentData is! GraphLayoutParentData<E>) {
      child.parentData = GraphLayoutParentData<E>();
    }
  }

  @override
  void detach() {
    _animationPending = false;
    _animationController.removeListener(_handleAnimationTick);
    super.detach();
  }

  @override
  void attach(PipelineOwner owner) {
    super.attach(owner);
    _animationController.addListener(_handleAnimationTick);
  }

  @override
  void performLayout() {
    final BoxConstraints childConstraints = constraints.loosen();
    bool sizeChanged = false;
    bool sizeChangeCollisionRequested = false;
    bool significantSizeChange = false;

    RenderBox? child = firstChild;
    while (child != null) {
      final GraphLayoutParentData<E> parentData =
          child.parentData! as GraphLayoutParentData<E>;
      child.layout(childConstraints, parentUsesSize: true);
      final Node<E>? node = parentData.node;
      if (node != null) {
        final Size previousSize = node.size;
        node.size = child.size;
        if (previousSize != child.size) {
          sizeChanged = true;
        }
        if (_isSizeChangeSignificant(previousSize, child.size)) {
          significantSizeChange = true;
          if (controller.sizeChangeAction ==
              SizeChangeAction.collisionAvoidance) {
            sizeChangeCollisionRequested = true;
            _sizeChangedIds.add(controller.idProvider(node.data));
          }
        }
      }
      child = parentData.nextSibling;
    }

    final bool explicitLayoutRequested = controller.isLayoutRequested;
    final bool isDragging = _isAnyNodeDragging();
    final bool hasPendingLayout =
        explicitLayoutRequested ||
        _deferredExplicitLayout ||
        (significantSizeChange &&
            controller.sizeChangeAction == SizeChangeAction.relayout);
    final bool hasPendingCollision =
        sizeChangeCollisionRequested || _deferredCollision;

    bool layoutPerformed = false;
    bool collisionPerformed = false;

    if (hasPendingLayout) {
      if (isDragging) {
        _deferredExplicitLayout = true;
      } else {
        if (explicitLayoutRequested) {
          controller.consumeLayoutRequest();
        }
        _deferredExplicitLayout = false;
        controller.performLayout(
          preservePinned:
              !explicitLayoutRequested &&
              controller.preserveManualPositionsOnSizeChange,
        );
        layoutPerformed = true;
      }
    }

    if (hasPendingCollision) {
      if (isDragging) {
        _deferredCollision = true;
      } else if (controller.sizeChangeAction ==
          SizeChangeAction.collisionAvoidance) {
        _deferredCollision = false;
        final Set<String> pinnedIds =
            controller.preserveManualPositionsOnSizeChange
            ? controller.manualPositionIds
            : <String>{};
        collisionPerformed = CollisionAvoidance.resolveGlobal(
          nodes: controller.visibleNodes,
          idProvider: controller.idProvider,
          pinnedIds: pinnedIds,
          affectedIds: _sizeChangedIds,
          settings: controller.collisionSettings,
        );
        _sizeChangedIds.clear();
      } else {
        _deferredCollision = false;
      }
    }

    if (layoutPerformed || collisionPerformed || sizeChanged) {
      controller.onLayoutComplete();
    }

    final bounds = _calculateContentBounds();
    controller.updateContentBounds(bounds);
    size = constraints.constrain(bounds.size);

    if (layoutPerformed) {
      final bool shouldCenter = controller.consumeCenterAfterLayout();
      if (shouldCenter) {
        SchedulerBinding.instance.addPostFrameCallback((_) {
          controller.centerGraph();
        });
      }
    }

    _syncParentOffsets();
    if (_hasLaidOut) {
      _maybeStartAnimation(
        layoutPerformed ||
            collisionPerformed ||
            !identical(_presentedLayout, controller.lastLayout),
      );
    } else {
      _isAnimating = false;
      _animationController.stop();
    }
    _applyRenderPositions();
    _presentedLayout = controller.lastLayout;
    _hasLaidOut = true;
  }

  bool _isAnyNodeDragging() {
    RenderBox? child = firstChild;
    while (child != null) {
      final GraphLayoutParentData<E> parentData =
          child.parentData! as GraphLayoutParentData<E>;
      if (parentData.isBeingDragged) {
        return true;
      }
      child = parentData.nextSibling;
    }
    return false;
  }

  bool _isSizeChangeSignificant(Size previous, Size current) {
    if (previous == current) return false;
    final double threshold = controller.sizeChangeThreshold < 0
        ? 0
        : controller.sizeChangeThreshold;
    final double widthDelta = (previous.width - current.width).abs();
    final double heightDelta = (previous.height - current.height).abs();
    return widthDelta > threshold || heightDelta > threshold;
  }

  Rect _calculateContentBounds() {
    var bounds = _paintBounds?.expandToInclude(Rect.zero) ?? Rect.zero;
    for (final node in controller.visibleNodes) {
      bounds = bounds.expandToInclude(node.position & node.size);
      bounds = bounds.expandToInclude(node.renderPosition & node.size);
    }
    for (final group in controller.lastLayout?.groupBounds.values ?? <Rect>[]) {
      bounds = bounds.expandToInclude(group);
    }
    return Rect.fromLTRB(
      bounds.left,
      bounds.top,
      bounds.right + controller.layoutPadding,
      bounds.bottom + controller.layoutPadding,
    );
  }

  Offset _paintOffset(Node<E> node) => SceneCoordinates(
    controller.contentBounds,
    _textDirection,
  ).rectToCanvas(node.renderPosition & node.size).topLeft;

  void _syncParentOffsets() {
    RenderBox? child = firstChild;
    while (child != null) {
      final GraphLayoutParentData<E> parentData =
          child.parentData! as GraphLayoutParentData<E>;
      final Node<E>? node = parentData.node;
      if (node != null) {
        parentData.offset = node.position;
      }
      child = parentData.nextSibling;
    }
  }

  void _maybeStartAnimation(bool layoutUpdated) {
    if (!layoutUpdated) return;

    final positionsChanged = controller.visibleNodes.any(
      (node) =>
          controller.idProvider(node.data) != controller.draggedNodeId &&
          node.renderPosition != node.position,
    );

    if (!positionsChanged) {
      _animationPending = false;
      _isAnimating = false;
      _animationController.stop();
      return;
    }

    _startPositions
      ..clear()
      ..addEntries(
        controller.visibleNodes.map(
          (node) => MapEntry(node, node.renderPosition),
        ),
      );

    _isAnimating = _animationController.duration != Duration.zero;
    if (_isAnimating) {
      _animationPending = true;
      SchedulerBinding.instance.addPostFrameCallback((_) {
        if (!attached || !_animationPending) return;
        _animationPending = false;
        _animationController.forward(from: 0.0);
      });
    }
  }

  void _handleAnimationTick() {
    if (!_isAnimating || _animationPending) {
      return;
    }
    _applyRenderPositions();
    if (_animationController.isCompleted) {
      _isAnimating = false;
    }
    markNeedsPaint();
  }

  void _applyRenderPositions() {
    final double t = _animationPending
        ? 0
        : _curve.transform(_animationController.value);
    for (final node in controller.visibleNodes) {
      if (controller.idProvider(node.data) == controller.draggedNodeId) {
        node.renderPosition = node.position;
      } else if (_isAnimating) {
        final start = _startPositions[node] ?? node.renderPosition;
        node.renderPosition = Offset.lerp(start, node.position, t)!;
      } else {
        node.renderPosition = node.position;
      }
    }
  }

  @override
  void paint(PaintingContext context, Offset offset) {
    RenderBox? child = firstChild;
    while (child != null) {
      final GraphLayoutParentData<E> parentData =
          child.parentData! as GraphLayoutParentData<E>;
      final Node<E>? node = parentData.node;
      Offset childOffset = parentData.offset;
      if (node != null) {
        childOffset = _paintOffset(node);
      }
      context.paintChild(child, offset + childOffset);
      child = parentData.nextSibling;
    }
  }

  @override
  void applyPaintTransform(RenderBox child, Matrix4 transform) {
    final data = child.parentData! as GraphLayoutParentData<E>;
    final node = data.node;
    final offset = node == null ? data.offset : _paintOffset(node);
    transform.translateByDouble(offset.dx, offset.dy, 0, 1);
  }

  @override
  bool hitTestChildren(BoxHitTestResult result, {required Offset position}) {
    RenderBox? child = lastChild;
    while (child != null) {
      final GraphLayoutParentData<E> parentData =
          child.parentData! as GraphLayoutParentData<E>;
      final Node<E>? node = parentData.node;
      Offset childOffset = parentData.offset;
      if (node != null) {
        childOffset = _paintOffset(node);
      }

      final bool isHit = result.addWithPaintOffset(
        offset: childOffset,
        position: position,
        hitTest: (BoxHitTestResult result, Offset transformed) {
          return child!.hitTest(result, position: transformed);
        },
      );

      if (isHit) {
        return true;
      }
      child = parentData.previousSibling;
    }
    return false;
  }
}

double mathMax(double a, double b) => a > b ? a : b;
