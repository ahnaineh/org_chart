import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'diagram_editor.dart';

/// Keyboard policy for an editor surface. Embedded text controls retain their
/// own copy/paste, selection, arrow keys and undo behavior.
class DiagramEditorShortcuts<E> extends StatefulWidget {
  final DiagramEditor<E> editor;
  final E Function(E, String)? clone;
  final String Function(String)? newId;
  final Widget child;
  const DiagramEditorShortcuts({
    super.key,
    required this.editor,
    required this.child,
    this.clone,
    this.newId,
  });
  @override
  State<DiagramEditorShortcuts<E>> createState() =>
      _DiagramEditorShortcutsState<E>();
}

class _DiagramEditorShortcutsState<E> extends State<DiagramEditorShortcuts<E>> {
  DiagramFragment<E>? _clipboard;
  KeyEventResult _key(FocusNode focus, KeyEvent event) {
    if (event is! KeyDownEvent && event is! KeyRepeatEvent) {
      return KeyEventResult.ignored;
    }
    final context = FocusManager.instance.primaryFocus?.context;
    if (context?.widget is EditableText ||
        context?.findAncestorWidgetOfExactType<EditableText>() != null) {
      return KeyEventResult.ignored;
    }
    final keys = HardwareKeyboard.instance;
    final command = keys.isControlPressed || keys.isMetaPressed;
    final key = event.logicalKey, editor = widget.editor;
    if (command && key == LogicalKeyboardKey.keyA) {
      editor.selectAll();
    } else if (command && key == LogicalKeyboardKey.keyC) {
      _clipboard = editor.copy();
    } else if (command && key == LogicalKeyboardKey.keyX) {
      _clipboard = editor.copy();
      editor.deleteSelection();
    } else if (command &&
        key == LogicalKeyboardKey.keyV &&
        _clipboard != null &&
        widget.clone != null &&
        widget.newId != null) {
      editor.paste(_clipboard!, clone: widget.clone!, newId: widget.newId!);
    } else if (!command &&
        (key == LogicalKeyboardKey.delete ||
            key == LogicalKeyboardKey.backspace)) {
      editor.deleteSelection();
    } else if (!command &&
        [
          LogicalKeyboardKey.arrowLeft,
          LogicalKeyboardKey.arrowRight,
          LogicalKeyboardKey.arrowUp,
          LogicalKeyboardKey.arrowDown,
        ].contains(key)) {
      final step = keys.isShiftPressed ? 10.0 : 1.0;
      editor.nudge(
        Offset(
          key == LogicalKeyboardKey.arrowLeft
              ? -step
              : key == LogicalKeyboardKey.arrowRight
              ? step
              : 0,
          key == LogicalKeyboardKey.arrowUp
              ? -step
              : key == LogicalKeyboardKey.arrowDown
              ? step
              : 0,
        ),
      );
    } else {
      return KeyEventResult.ignored;
    }
    return KeyEventResult.handled;
  }

  @override
  Widget build(BuildContext context) =>
      Focus(onKeyEvent: _key, child: widget.child);
}
