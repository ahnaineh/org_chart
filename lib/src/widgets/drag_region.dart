import 'package:flutter/gestures.dart';
import 'package:flutter/widgets.dart';

/// Trackpad gestures belong to the camera. Editors can additionally reserve
/// immediate touch gestures for the camera and use a long press to start a drag.
class DiagramDragRegion extends StatefulWidget {
  final bool touchDragAfterLongPress;
  final Widget child;
  final HitTestBehavior? behavior;
  final GestureTapDownCallback? onTapDown;
  final GestureTapCallback? onTap, onSecondaryTap;
  final GestureLongPressCallback? onLongPress;
  final GestureDragStartCallback? onPanStart;
  final GestureDragUpdateCallback? onPanUpdate;
  final GestureDragEndCallback? onPanEnd;
  final GestureDragCancelCallback? onPanCancel;
  const DiagramDragRegion({
    super.key,
    required this.child,
    this.touchDragAfterLongPress = false,
    this.behavior,
    this.onTapDown,
    this.onTap,
    this.onSecondaryTap,
    this.onLongPress,
    this.onPanStart,
    this.onPanUpdate,
    this.onPanEnd,
    this.onPanCancel,
  });
  @override
  State<DiagramDragRegion> createState() => _DiagramDragRegionState();
}

class _DiagramDragRegionState extends State<DiagramDragRegion> {
  Offset? _last;
  @override
  Widget build(BuildContext context) {
    final pointer = GestureDetector(
      supportedDevices: {
        PointerDeviceKind.mouse,
        PointerDeviceKind.stylus,
        PointerDeviceKind.invertedStylus,
        if (!widget.touchDragAfterLongPress) PointerDeviceKind.touch,
      },
      behavior: widget.behavior,
      onTapDown: widget.onTapDown,
      onTap: widget.onTap,
      onSecondaryTap: widget.onSecondaryTap,
      onLongPress: widget.onLongPress,
      child: RawGestureDetector(
        semantics: _DragSemantics(widget),
        behavior: widget.behavior,
        gestures: {
          if (widget.onPanStart != null)
            _SingleContactDrag:
                GestureRecognizerFactoryWithHandlers<_SingleContactDrag>(
                  () => _SingleContactDrag(),
                  (recognizer) => recognizer
                    ..supportedDevices = {
                      PointerDeviceKind.mouse,
                      PointerDeviceKind.stylus,
                      PointerDeviceKind.invertedStylus,
                      if (!widget.touchDragAfterLongPress)
                        PointerDeviceKind.touch,
                    }
                    ..onStart = widget.onPanStart
                    ..onUpdate = widget.onPanUpdate
                    ..onEnd = widget.onPanEnd
                    ..onCancel = widget.onPanCancel,
                ),
        },
        child: widget.child,
      ),
    );
    if (!widget.touchDragAfterLongPress) return pointer;
    return GestureDetector(
      supportedDevices: const {PointerDeviceKind.touch},
      behavior: widget.behavior,
      onTapDown: widget.onTapDown,
      onTap: widget.onTap,
      onLongPress: widget.onPanStart == null ? widget.onLongPress : null,
      onLongPressStart: widget.onPanStart == null
          ? null
          : (event) {
              _last = event.globalPosition;
              widget.onPanStart!(
                DragStartDetails(
                  globalPosition: event.globalPosition,
                  localPosition: event.localPosition,
                ),
              );
            },
      onLongPressMoveUpdate: widget.onPanStart == null
          ? null
          : (event) {
              final previous = _last;
              _last = event.globalPosition;
              if (previous != null) {
                widget.onPanUpdate?.call(
                  DragUpdateDetails(
                    globalPosition: event.globalPosition,
                    localPosition: event.localPosition,
                    delta: event.globalPosition - previous,
                  ),
                );
              }
            },
      onLongPressEnd: widget.onPanStart == null
          ? null
          : (event) {
              _last = null;
              widget.onPanEnd?.call(
                DragEndDetails(
                  globalPosition: event.globalPosition,
                  localPosition: event.localPosition,
                ),
              );
            },
      onLongPressCancel: () {
        if (_last != null) widget.onPanCancel?.call();
        _last = null;
      },
      child: pointer,
    );
  }
}

/// A second contact before a drag wins leaves the arena to the viewer's pinch
/// recognizer. Ordinary one-contact drags still begin without a long press.
class _SingleContactDrag extends PanGestureRecognizer {
  final Set<int> _contacts = {};
  @override
  void addAllowedPointer(PointerDownEvent event) {
    _contacts.add(event.pointer);
    super.addAllowedPointer(event);
    if (_contacts.length > 1) resolve(GestureDisposition.rejected);
  }

  @override
  void didStopTrackingLastPointer(int pointer) {
    _contacts.clear();
    super.didStopTrackingLastPointer(pointer);
  }
}

class _DragSemantics extends SemanticsGestureDelegate {
  final DiagramDragRegion region;
  _DragSemantics(this.region);
  @override
  void assignSemantics(RenderSemanticsGestureHandler renderObject) {
    void drag(DragUpdateDetails details) {
      region.onPanStart?.call(
        DragStartDetails(
          globalPosition: details.globalPosition,
          localPosition: details.localPosition,
        ),
      );
      region.onPanUpdate?.call(details);
      region.onPanEnd?.call(
        DragEndDetails(
          globalPosition: details.globalPosition,
          localPosition: details.localPosition,
        ),
      );
    }

    renderObject.onHorizontalDragUpdate = region.onPanStart == null
        ? null
        : drag;
    renderObject.onVerticalDragUpdate = region.onPanStart == null ? null : drag;
  }
}
