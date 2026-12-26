import 'package:flutter/widgets.dart';

class UndoDiagramIntent extends Intent {
  const UndoDiagramIntent();
}

class RedoDiagramIntent extends Intent {
  const RedoDiagramIntent();
}

class CancelDiagramToolIntent extends Intent {
  const CancelDiagramToolIntent();
}

// These need a DiagramEditor.

class SelectAllNodesIntent extends Intent {
  const SelectAllNodesIntent();
}

class CopyNodesIntent extends Intent {
  final bool cut;
  const CopyNodesIntent({this.cut = false});
}

class PasteNodesIntent extends Intent {
  const PasteNodesIntent();
}

/// Deletes the selected nodes and edges.
class DeleteSelectionIntent extends Intent {
  const DeleteSelectionIntent();
}
