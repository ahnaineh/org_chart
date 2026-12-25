import 'dart:convert';
import 'dart:ui';
import 'graph.dart';
import 'diagram_document.dart';

/// Versioned document plus persistent editing geometry. User values and edge
/// payloads are encoded with explicit codecs; widget/camera state is excluded.
class DiagramArchive<E> {
  final DiagramDocument<E> document;
  final Map<String, Offset> positions;
  final Map<String, Size> sizes;
  final Set<String> pinned, collapsed, selection;
  DiagramArchive({
    required this.document,
    Map<String, Offset> positions = const {},
    Map<String, Size> sizes = const {},
    Set<String> pinned = const {},
    Set<String> collapsed = const {},
    Set<String> selection = const {},
  }) : positions = Map.unmodifiable(positions),
       sizes = Map.unmodifiable(sizes),
       pinned = Set.unmodifiable(pinned),
       collapsed = Set.unmodifiable(collapsed),
       selection = Set.unmodifiable(selection);

  /// Throws when geometry is invalid or refers to unknown nodes.
  void validate() {
    final known = {
      ...document.graph.nodeIds,
      ...document.graph.groups.map((g) => g.id),
    };
    if (![
          ...positions.keys,
          ...sizes.keys,
          ...pinned,
          ...collapsed,
          ...selection,
        ].every(known.contains) ||
        positions.values.any((p) => !p.isFinite) ||
        sizes.values.any((s) => !s.isFinite || s.isEmpty)) {
      throw ArgumentError('Invalid archive geometry or node reference');
    }
  }
}

class DiagramCodec<E> {
  final String Function(E) idOf;
  final Object? Function(E) encodeItem;
  final E Function(Object?) decodeItem;
  final Object? Function(Object?) encodeEdgeData, decodeEdgeData;
  final int maxNodes, maxEdges;
  DiagramCodec({
    required this.idOf,
    required this.encodeItem,
    required this.decodeItem,
    Object? Function(Object?)? encodeEdgeData,
    Object? Function(Object?)? decodeEdgeData,
    this.maxNodes = 100000,
    this.maxEdges = 500000,
  }) : encodeEdgeData = encodeEdgeData ?? _identity,
       decodeEdgeData = decodeEdgeData ?? _identity;
  static Object? _identity(Object? value) => value;
  String encode(DiagramArchive<E> archive) => jsonEncode({
    'version': 1,
    'items': archive.document.items.map(encodeItem).toList(),
    'edges': [
      for (final e in archive.document.graph.edges)
        {
          'id': e.id,
          'source': e.source,
          'target': e.target,
          'sourcePort': e.sourcePort,
          'targetPort': e.targetPort,
          'data': encodeEdgeData(e.data),
          'waypoints': [
            for (final p in e.waypoints) [p.dx, p.dy],
          ],
        },
    ],
    'groups': [
      for (final g in archive.document.graph.groups)
        {
          'id': g.id,
          'label': g.label,
          'parent': g.parentId,
          'collapsed': g.collapsed,
          'lane': g.isLane,
          'members': g.members.toList(),
        },
    ],
    'positions': {
      for (final e in archive.positions.entries)
        e.key: [e.value.dx, e.value.dy],
    },
    'sizes': {
      for (final e in archive.sizes.entries)
        e.key: [e.value.width, e.value.height],
    },
    'pinned': archive.pinned.toList(),
    'collapsed': archive.collapsed.toList(),
    'selection': archive.selection.toList(),
  });
  DiagramArchive<E> decode(String source) {
    try {
      final json = jsonDecode(source) as Map<String, dynamic>;
      if (json['version'] != 1) {
        throw const FormatException('Unsupported diagram version');
      }
      final rawItems = json['items'] as List, rawEdges = json['edges'] as List;
      if (rawItems.length > maxNodes || rawEdges.length > maxEdges) {
        throw const FormatException('Diagram exceeds codec limits');
      }
      final items = rawItems.map(decodeItem).toList();
      Offset point(Object? value) {
        final pair = value as List;
        if (pair.length != 2) {
          throw const FormatException('Expected coordinate pair');
        }
        final x = (pair[0] as num).toDouble(), y = (pair[1] as num).toDouble();
        if (!x.isFinite || !y.isFinite) {
          throw const FormatException('Nonfinite geometry');
        }
        return Offset(x, y);
      }

      final graph = DiagramGraph(
        nodes: items.map(idOf),
        edges: [
          for (final raw in rawEdges)
            DiagramEdge(
              id: raw['id'] as String,
              source: raw['source'] as String,
              target: raw['target'] as String,
              sourcePort: raw['sourcePort'] as String?,
              targetPort: raw['targetPort'] as String?,
              data: decodeEdgeData(raw['data']),
              waypoints: (raw['waypoints'] as List? ?? []).map(point).toList(),
            ),
        ],
        groups: [
          for (final raw in json['groups'] as List? ?? [])
            DiagramGroup(
              id: raw['id'] as String,
              label: raw['label'] as String? ?? '',
              parentId: raw['parent'] as String?,
              collapsed: raw['collapsed'] as bool? ?? false,
              isLane: raw['lane'] as bool? ?? false,
              members: (raw['members'] as List).cast<String>(),
            ),
        ],
      );
      Map<String, Offset> points(String key) => {
        for (final e in (json[key] as Map<String, dynamic>? ?? {}).entries)
          e.key: point(e.value),
      };
      final positions = points('positions'), sizes = points('sizes');
      Set<String> ids(String key) =>
          (json[key] as List? ?? []).cast<String>().toSet();
      return DiagramArchive(
        document: DiagramDocument(items: items, idOf: idOf, graph: graph),
        positions: positions,
        sizes: {
          for (final e in sizes.entries) e.key: Size(e.value.dx, e.value.dy),
        },
        pinned: ids('pinned'),
        collapsed: ids('collapsed'),
        selection: ids('selection'),
      )..validate();
    } on FormatException {
      rethrow;
    } on Object catch (error) {
      throw FormatException('Invalid diagram document: $error');
    }
  }
}
