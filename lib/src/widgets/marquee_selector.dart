import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

/// Selects an area by dragging across the background. Holding the space bar
/// leaves the drag to the camera.
class MarqueeSelector extends StatefulWidget {
  /// Called with two opposite corners in global coordinates.
  final void Function(Offset start, Offset end) onSelected;
  final Widget child;
  const MarqueeSelector({
    super.key,
    required this.onSelected,
    required this.child,
  });

  @override
  State<MarqueeSelector> createState() => _MarqueeSelectorState();
}

class _MarqueeSelectorState extends State<MarqueeSelector> {
  Offset? _start, _end;
  bool _panning = false;

  @override
  void initState() {
    super.initState();
    HardwareKeyboard.instance.addHandler(_onKey);
  }

  @override
  void dispose() {
    HardwareKeyboard.instance.removeHandler(_onKey);
    super.dispose();
  }

  bool _onKey(KeyEvent event) {
    if (event.logicalKey == LogicalKeyboardKey.space) {
      final pressed = event is! KeyUpEvent;
      if (pressed != _panning) {
        setState(() {
          _panning = pressed;
          if (pressed) _start = _end = null;
        });
      }
    }
    return false;
  }

  void _clear() => setState(() => _start = _end = null);

  Offset _local(Offset global) =>
      (context.findRenderObject()! as RenderBox).globalToLocal(global);

  @override
  Widget build(BuildContext context) {
    final color = Theme.of(context).colorScheme.primary;
    return GestureDetector(
      behavior: HitTestBehavior.opaque,
      supportedDevices: const {
        PointerDeviceKind.mouse,
        PointerDeviceKind.stylus,
      },
      dragStartBehavior: DragStartBehavior.down,
      onPanStart: _panning
          ? null
          : (d) => setState(() => _start = _end = d.globalPosition),
      onPanUpdate: _panning
          ? null
          : (d) => setState(() => _end = d.globalPosition),
      onPanEnd: _panning
          ? null
          : (_) {
              if ((_start, _end) case (final start?, final end?)) {
                widget.onSelected(start, end);
              }
              _clear();
            },
      // Even a recognizer that only handles cancellation competes with panning.
      onPanCancel: _panning ? null : _clear,
      child: Stack(
        fit: StackFit.passthrough,
        children: [
          widget.child,
          if ((_start, _end) case (final start?, final end?))
            Positioned.fromRect(
              rect: Rect.fromPoints(_local(start), _local(end)),
              child: IgnorePointer(
                child: DecoratedBox(
                  key: const ValueKey('diagram-marquee'),
                  decoration: BoxDecoration(
                    color: color.withValues(alpha: .13),
                    border: Border.all(color: color),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}
