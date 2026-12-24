import 'dart:ui';
import 'package:flutter/foundation.dart';
import '../model/diagram_document.dart';
import '../model/graph.dart';
import '../layout/layout.dart';

/// A document/editing snapshot. Rendering animation and camera state are not
/// undoable document edits; measured sizes are retained to restore geometry.
class DiagramRevision<E> {
  final DiagramDocument<E> document;
  final Map<String, Offset> positions;
  final Set<String> collapsed, pinned, selection;
  final Map<String, Size?> requestedSizes;
  final Map<String, Size> sizes;
  final bool layoutRequested, centerAfterLayout;
  final LayoutResult? lastLayout;
  DiagramRevision(
    this.document,
    Map<String, Offset> positions,
    Set<String> collapsed,
    Set<String> pinned,
    Map<String, Size?> requestedSizes,
    Map<String, Size> sizes,
    Set<String> selection,
    this.layoutRequested,
    this.centerAfterLayout,
    this.lastLayout,
  ) : positions = Map.unmodifiable(positions),
      collapsed = Set.unmodifiable(collapsed),
      pinned = Set.unmodifiable(pinned),
      requestedSizes = Map.unmodifiable(requestedSizes),
      sizes = Map.unmodifiable(sizes),
      selection = Set.unmodifiable(selection);
  List<E> get items => document.items;
  DiagramGraph get graph => document.graph;
  bool equivalentTo(DiagramRevision<E> other) =>
      identical(graph, other.graph) &&
      listEquals(items, other.items) &&
      mapEquals(positions, other.positions) &&
      setEquals(collapsed, other.collapsed) &&
      setEquals(pinned, other.pinned) &&
      mapEquals(requestedSizes, other.requestedSizes);
}
