import 'package:flutter/painting.dart';
import 'package:dgramz/dgramz.dart';

class FamilyGeometryFixture<E> {
  final GenogramController<E> controller;
  FamilyGeometryFixture({required this.controller});
  List<EdgeInfo<E>> buildEdges(Size size) => const RelationshipLayout().build(
    relationships:
        GenogramRelationships<E>(
          fatherProvider: controller.fatherProvider,
          motherProvider: controller.motherProvider,
          spousesProvider: controller.spousesProvider,
        ).describe(
          RelationshipContext(
            document: controller.document,
            visibleIds: controller.visibleIds,
            collapsedIds: controller.collapsedIds,
          ),
        ),
    nodes: {for (final n in controller.visibleNodes) n.id: n},
    orientation: controller.orientation,
    canvasSize: size,
  );
}
