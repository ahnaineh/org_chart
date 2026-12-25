import '../internals.dart';

class FamilyGeometryFixture<E> {
  final GenogramController<E> controller;
  FamilyGeometryFixture({required this.controller});
  List<EdgeInfo<E>> buildEdges() => const RelationshipLayout().build(
    RelationshipScene(
      relationships: controller.relationships.describe(
        RelationshipContext(
          document: controller.document,
          visibleIds: controller.visibleIds,
          collapsedIds: controller.collapsedIds,
        ),
      ),
      nodes: {for (final n in controller.visibleNodes) n.id: n},
      orientation: controller.orientation,
    ),
  );
}
