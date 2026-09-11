import 'package:flutter/widgets.dart';
import '../editing/diagram_commands.dart';

class UndoDiagramIntent extends Intent {
  const UndoDiagramIntent();
}

class RedoDiagramIntent extends Intent {
  const RedoDiagramIntent();
}

class CancelDiagramToolIntent extends Intent {
  const CancelDiagramToolIntent();
}

class ExecuteDiagramCommandIntent extends Intent {
  final DiagramCommand command;
  const ExecuteDiagramCommandIntent(this.command);
}
