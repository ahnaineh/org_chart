import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import '../editing/diagram_tools.dart';

/// Turns gestures on nodes and handles into events for the diagram's tools.
class DiagramPointers {
  final DiagramToolManager Function() tools;
  final Offset Function(Offset global) toDocument;
  final VoidCallback requestFocus;
  DiagramPointers({
    required this.tools,
    required this.toDocument,
    required this.requestFocus,
  });

  Offset _last = Offset.zero;

  void dispatch(
    ToolRegion region,
    DiagramPointerPhase phase, [
    Offset? globalPosition,
  ]) {
    final position = globalPosition == null
        ? _last
        : toDocument(globalPosition);
    final moving =
        phase == DiagramPointerPhase.update || phase == DiagramPointerPhase.end;
    final delta = moving ? position - _last : Offset.zero;
    _last = position;
    tools().dispatch(
      DiagramPointerEvent(
        nodeId: region.nodeId,
        phase: phase,
        target: region.target,
        delta: delta,
        position: position,
        altPressed: HardwareKeyboard.instance.isAltPressed,
        shiftPressed: HardwareKeyboard.instance.isShiftPressed,
        portId: region.portId,
        edgeId: region.edgeId,
        waypointIndex: region.waypointIndex,
      ),
    );
  }
}

/// A part of the diagram that tools react to, such as a node or a handle.
///
/// Trackpad gestures always belong to the camera, and so does a touch that
/// starts dragging before a long press when [longPressToDrag] is set.
class ToolRegion extends StatefulWidget {
  final DiagramPointers pointers;
  final String nodeId;
  final DiagramPointerTarget target;
  final String? portId, edgeId;
  final int? waypointIndex;
  final bool draggable, longPressToDrag;
  final Widget child;

  const ToolRegion({
    super.key,
    required this.pointers,
    required this.nodeId,
    this.target = DiagramPointerTarget.node,
    this.portId,
    this.edgeId,
    this.waypointIndex,
    this.draggable = true,
    this.longPressToDrag = false,
    required this.child,
  });

  @override
  State<ToolRegion> createState() => _ToolRegionState();
}

class _ToolRegionState extends State<ToolRegion> {
  bool _longPressing = false;

  bool get _isNode => widget.target == DiagramPointerTarget.node;
  HitTestBehavior? get _behavior => _isNode ? null : HitTestBehavior.opaque;

  void _start(Offset position) =>
      widget.pointers.dispatch(widget, DiagramPointerPhase.start, position);
  void _update(Offset position) =>
      widget.pointers.dispatch(widget, DiagramPointerPhase.update, position);
  void _end(Offset position) =>
      widget.pointers.dispatch(widget, DiagramPointerPhase.end, position);
  void _cancel() =>
      widget.pointers.dispatch(widget, DiagramPointerPhase.cancel);

  Widget _tappable(Set<PointerDeviceKind> devices, Widget child) => _isNode
      ? GestureDetector(
          supportedDevices: devices,
          onTapDown: (_) => widget.pointers.requestFocus(),
          onTap: () =>
              widget.pointers.dispatch(widget, DiagramPointerPhase.tap),
          child: child,
        )
      : child;

  @override
  Widget build(BuildContext context) {
    final devices = {
      PointerDeviceKind.mouse,
      PointerDeviceKind.stylus,
      PointerDeviceKind.invertedStylus,
      if (!widget.longPressToDrag) PointerDeviceKind.touch,
    };
    final region = _tappable(
      devices,
      !widget.draggable
          ? widget.child
          : RawGestureDetector(
              behavior: _behavior,
              semantics: _DragSemantics(this),
              gestures: {
                _SingleContactDrag:
                    GestureRecognizerFactoryWithHandlers<_SingleContactDrag>(
                      _SingleContactDrag.new,
                      (recognizer) => recognizer
                        ..supportedDevices = devices
                        // The grabbed point stays under the pointer.
                        ..dragStartBehavior = DragStartBehavior.down
                        ..onStart = ((d) => _start(d.globalPosition))
                        ..onUpdate = ((d) => _update(d.globalPosition))
                        ..onEnd = ((d) => _end(d.globalPosition))
                        ..onCancel = _cancel,
                    ),
              },
              child: widget.child,
            ),
    );
    if (!widget.longPressToDrag) return region;
    const touch = {PointerDeviceKind.touch};
    return _tappable(
      touch,
      !widget.draggable
          ? region
          : GestureDetector(
              supportedDevices: touch,
              behavior: _behavior,
              onLongPressStart: (d) {
                _longPressing = true;
                _start(d.globalPosition);
              },
              onLongPressMoveUpdate: (d) => _update(d.globalPosition),
              onLongPressEnd: (d) {
                _longPressing = false;
                _end(d.globalPosition);
              },
              onLongPressCancel: () {
                if (_longPressing) _cancel();
                _longPressing = false;
              },
              child: region,
            ),
    );
  }
}

/// A second contact before a drag wins leaves the arena to the camera's pinch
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

/// Lets assistive technology move the region like a drag would.
class _DragSemantics extends SemanticsGestureDelegate {
  final _ToolRegionState region;
  _DragSemantics(this.region);

  @override
  void assignSemantics(RenderSemanticsGestureHandler renderObject) {
    void drag(DragUpdateDetails details) {
      final end = details.globalPosition + details.delta;
      region
        .._start(details.globalPosition)
        .._update(end)
        .._end(end);
    }

    renderObject
      ..onHorizontalDragUpdate = drag
      ..onVerticalDragUpdate = drag;
  }
}
