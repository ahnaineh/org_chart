import '../diagram/diagram.dart';
import 'genogram_relationships.dart';
import 'genogram_controller.dart';
import 'genogram_edge_config.dart';
import 'genogram_enums.dart';

/// Convenience preset: the same Diagram surface with family relationship geometry.
class Genogram<E> extends Diagram<E> {
  Genogram({
    super.key,
    required super.builder,
    super.isDraggable,
    super.isResizable,
    super.tools,
    super.shortcuts,
    super.actions,
    super.curve,
    super.duration,
    super.touchDragAfterLongPress,
    super.linePaint,
    super.cornerRadius,
    super.crossings,
    super.arrowStyle,
    super.lineEndingType,
    super.edgeStyleProvider,
    super.edgeLabelBuilder,
    super.edgeLabels,
    super.edgeLabelConfig,
    super.edgeLabelVisibility,
    super.router,
    super.backgroundRoutingThreshold,
    super.edgeMotionProvider,
    super.edgeTransitionDuration,
    super.onConnectionRejected,
    super.labelRoutingOptions,
    super.viewportBounds,
    super.virtualize,
    super.nodeSizeProvider,
    super.viewportCacheExtent,
    super.branchRouter,
    super.boundaryRouting,
    super.incrementalRouting,
    super.optionsBuilder,
    super.onOptionSelect,
    super.viewerController,
    super.interactionConfig,
    super.keyboardConfig,
    super.zoomConfig,
    super.focusNode,
    required GenogramController<E> super.controller,
    super.onDrop,
    GenogramEdgeConfig edgeConfig = const GenogramEdgeConfig(),
    MarriageStatus Function(E person, E spouse)? marriageStatusProvider,
  }) : super(
         relationships: GenogramRelationships<E>(
           fatherProvider: controller.fatherProvider,
           motherProvider: controller.motherProvider,
           spousesProvider: controller.spousesProvider,
           config: edgeConfig,
           marriageStatusProvider: marriageStatusProvider,
         ),
       );
}
