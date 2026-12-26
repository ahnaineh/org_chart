import 'package:custom_interactive_viewer/custom_interactive_viewer.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import '../controller/graph_controller.dart';
import '../editing/diagram_actions.dart';
import '../editing/diagram_editor.dart';
import '../editing/diagram_tools.dart';
import '../model/node.dart';
import 'diagram_options.dart';

/// Handles the keys of a diagram, and those of the viewer in [child] whenever
/// something is selected.
class DiagramKeys<E> extends StatefulWidget {
  final GraphController<E> controller;
  final DiagramEditor<E>? editor;
  final DiagramInteraction interaction;
  final ValueGetter<DiagramToolManager> tools;
  final VoidCallback onFit;

  /// Called with a node that was selected with the arrow keys.
  final ValueChanged<Node<E>> onReveal;
  final Widget child;

  const DiagramKeys({
    super.key,
    required this.controller,
    required this.editor,
    required this.interaction,
    required this.tools,
    required this.onFit,
    required this.onReveal,
    required this.child,
  });

  @override
  State<DiagramKeys<E>> createState() => _DiagramKeysState<E>();
}

class _DiagramKeysState<E> extends State<DiagramKeys<E>> {
  final _manager = _KeyManager();

  @override
  void dispose() {
    _manager.dispose();
    super.dispose();
  }

  static Map<ShortcutActivator, Intent> _command(
    LogicalKeyboardKey key,
    Intent intent, {
    bool shift = false,
  }) => {
    SingleActivator(key, control: true, shift: shift): intent,
    SingleActivator(key, meta: true, shift: shift): intent,
  };

  static final _shortcuts = <ShortcutActivator, Intent>{
    const SingleActivator(LogicalKeyboardKey.escape):
        const CancelDiagramToolIntent(),
    ..._command(LogicalKeyboardKey.keyZ, const UndoDiagramIntent()),
    ..._command(
      LogicalKeyboardKey.keyZ,
      const RedoDiagramIntent(),
      shift: true,
    ),
  };

  static final _editorShortcuts = <ShortcutActivator, Intent>{
    ..._command(LogicalKeyboardKey.keyA, const SelectAllNodesIntent()),
    ..._command(LogicalKeyboardKey.keyC, const CopyNodesIntent()),
    ..._command(LogicalKeyboardKey.keyX, const CopyNodesIntent(cut: true)),
    ..._command(LogicalKeyboardKey.keyV, const PasteNodesIntent()),
    const SingleActivator(LogicalKeyboardKey.delete):
        const DeleteSelectionIntent(),
    const SingleActivator(LogicalKeyboardKey.backspace):
        const DeleteSelectionIntent(),
    // Without shift, these come from the viewer.
    for (final (key, direction) in const [
      (LogicalKeyboardKey.arrowLeft, AxisDirection.left),
      (LogicalKeyboardKey.arrowRight, AxisDirection.right),
      (LogicalKeyboardKey.arrowUp, AxisDirection.up),
      (LogicalKeyboardKey.arrowDown, AxisDirection.down),
    ])
      SingleActivator(key, shift: true): PanViewerIntent(direction),
  };

  /// Moves the selection in an editor, and otherwise selects the next node.
  /// Returns false when the camera should move instead.
  bool _arrow(AxisDirection direction) {
    final controller = widget.controller, editor = widget.editor;
    final selection = controller.selection;
    if (selection.isEmpty) return false;
    final isMirrored = Directionality.of(context) == TextDirection.rtl;
    final step = switch (direction) {
      AxisDirection.up => const Offset(0, -1),
      AxisDirection.down => const Offset(0, 1),
      AxisDirection.left => Offset(isMirrored ? 1 : -1, 0),
      AxisDirection.right => Offset(isMirrored ? -1 : 1, 0),
    };
    if (editor != null) {
      editor.nudge(step * (HardwareKeyboard.instance.isShiftPressed ? 10 : 1));
      return true;
    }
    final from = controller.nodeById(selection.last);
    if (from == null) return false;
    if (_nextNode(controller.visibleNodes, from, step) case final next?) {
      controller.select([next.id]);
      widget.onReveal(next);
    }
    return true;
  }

  Action<T> _action<T extends Intent>(void Function(T intent) onInvoke) =>
      CallbackAction<T>(
        onInvoke: (intent) {
          onInvoke(intent);
          return null;
        },
      );

  @override
  Widget build(BuildContext context) {
    final controller = widget.controller, editor = widget.editor;
    _manager.shortcuts = {
      ..._shortcuts,
      if (editor != null) ..._editorShortcuts,
      ...widget.interaction.shortcuts,
    };
    return Shortcuts.manager(
      manager: _manager,
      child: Actions(
        actions: {
          CancelDiagramToolIntent: _action<CancelDiagramToolIntent>(
            (_) => widget.tools().cancel(),
          ),
          UndoDiagramIntent: _action<UndoDiagramIntent>(
            (_) => widget.tools().isActive
                ? widget.tools().cancel()
                : controller.undo(),
          ),
          RedoDiagramIntent: _action<RedoDiagramIntent>((_) {
            if (!widget.tools().isActive) controller.redo();
          }),
          PanViewerIntent: _ArrowAction(_arrow),
          FitViewerIntent: _action<FitViewerIntent>((_) => widget.onFit()),
          if (editor != null) ...{
            SelectAllNodesIntent: _action<SelectAllNodesIntent>(
              (_) => editor.selectAll(),
            ),
            CopyNodesIntent: _action<CopyNodesIntent>(
              (intent) => intent.cut ? editor.cut() : editor.copy(),
            ),
            PasteNodesIntent: _action<PasteNodesIntent>((_) {
              if (editor.canPaste) editor.paste();
            }),
            DeleteSelectionIntent: _action<DeleteSelectionIntent>(
              (_) => editor.deleteSelection(),
            ),
          },
          ...widget.interaction.actions,
        },
        child: widget.child,
      ),
    );
  }
}

/// The node that is closest to [from] in a direction, given as a unit vector.
/// Being out of line counts double.
Node<E>? _nextNode<E>(List<Node<E>> nodes, Node<E> from, Offset direction) {
  double along(Offset d) => d.dx * direction.dx + d.dy * direction.dy;
  Node<E>? next;
  var best = double.infinity;
  for (final node in nodes) {
    final offset = node.bounds.center - from.bounds.center;
    if (node.id == from.id || along(offset) <= 0) continue;
    final a = from.bounds, b = node.bounds;
    final gap = Offset(
      [0.0, b.left - a.right, a.left - b.right].reduce((a, b) => a > b ? a : b),
      [0.0, b.top - a.bottom, a.top - b.bottom].reduce((a, b) => a > b ? a : b),
    );
    final ahead = along(gap).abs();
    final aside = gap.dx + gap.dy - ahead;
    // Nodes beside this one, rather than in the given direction.
    if (ahead == 0 && aside > 0) continue;
    final score = ahead + 2 * aside + offset.distance / 1000;
    if (score < best) {
      best = score;
      next = node;
    }
  }
  return next;
}

class _ArrowAction extends Action<PanViewerIntent> {
  final bool Function(AxisDirection direction) _onArrow;
  _ArrowAction(this._onArrow);

  @override
  void invoke(PanViewerIntent intent) {
    if (!_onArrow(intent.direction)) callingAction?.invoke(intent);
  }
}

/// Leaves keys alone while somebody types in a text field inside a node.
class _KeyManager extends ShortcutManager {
  @override
  KeyEventResult handleKeypress(BuildContext context, KeyEvent event) {
    final focused = FocusManager.instance.primaryFocus?.context;
    return focused?.widget is EditableText ||
            focused?.findAncestorWidgetOfExactType<EditableText>() != null
        ? KeyEventResult.ignored
        : super.handleKeypress(context, event);
  }
}
