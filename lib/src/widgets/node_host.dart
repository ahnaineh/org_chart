import 'package:flutter/material.dart';
import 'package:flutter/semantics.dart';
import '../editing/diagram_tools.dart';
import '../model/node.dart';
import 'diagram_options.dart';
import 'diagram_pointers.dart';
import 'node_details.dart';

/// Builds a node, and connects it to the diagram's tools.
class NodeHost<E> extends StatelessWidget {
  final NodeDetails<E> details;

  /// The size chosen by the user, if any.
  final Size? size;
  final Widget Function(BuildContext context, NodeDetails<E> node) builder;
  final DiagramInteraction interaction;
  final DiagramPointers pointers;
  final void Function(String id, bool focused) onFocusChange;

  /// For screen readers.
  final String? semanticLabel;
  final int readingOrder;

  const NodeHost({
    super.key,
    required this.details,
    required this.size,
    required this.builder,
    required this.interaction,
    required this.pointers,
    required this.onFocusChange,
    required this.semanticLabel,
    required this.readingOrder,
  });

  @override
  Widget build(BuildContext context) => Focus(
    skipTraversal: true,
    canRequestFocus: false,
    onFocusChange: (focused) => onFocusChange(details.id, focused),
    child: RepaintBoundary(
      child: Semantics(
        container: true,
        label: semanticLabel,
        sortKey: OrdinalSortKey(readingOrder.toDouble()),
        selected: details.isSelected,
        expanded: details.childCount == 0 ? null : !details.isCollapsed,
        onExpand: details.childCount > 0 && details.isCollapsed
            ? details.toggleCollapsed
            : null,
        onCollapse: details.childCount > 0 && !details.isCollapsed
            ? details.toggleCollapsed
            : null,
        child: ToolRegion(
          pointers: pointers,
          nodeId: details.id,
          draggable: interaction.dragNodes,
          longPressToDrag: interaction.longPressToDrag,
          child: SizedBox(
            width: size?.width,
            height: size?.height,
            child: Stack(
              fit: StackFit.passthrough,
              children: [
                Builder(builder: (context) => builder(context, details)),
                if (interaction.resizeNodes && details.isSelected)
                  PositionedDirectional(
                    end: 0,
                    bottom: 0,
                    child: ToolRegion(
                      pointers: pointers,
                      nodeId: details.id,
                      target: DiagramPointerTarget.resizeHandle,
                      longPressToDrag: interaction.longPressToDrag,
                      child: const SizedBox.square(
                        dimension: 20,
                        child: Icon(Icons.drag_handle, size: 16),
                      ),
                    ),
                  ),
              ],
            ),
          ),
        ),
      ),
    ),
  );
}

/// Keeps node widgets until something they show changes, so that moving nodes
/// rebuilds none of them.
class NodeHostCache<E> {
  final _hosts = <String, NodeHost<E>>{};

  void clear() => _hosts.clear();
  void retain(Set<String> ids) =>
      _hosts.removeWhere((id, _) => !ids.contains(id));

  Widget host(
    Node<E> node,
    NodeDetails<E> details,
    NodeHost<E> Function() create,
  ) {
    final cached = _hosts[node.id];
    if (cached != null &&
        cached.size == node.requestedSize &&
        cached.details == details) {
      return cached;
    }
    return _hosts[node.id] = create();
  }
}
