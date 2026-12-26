/// Interactive diagrams: org charts, graphs, node editors and genograms.
///
/// Show a [Diagram] of a [DiagramController], or of a [GenogramController] for
/// families.
library;

export 'package:custom_interactive_viewer/custom_interactive_viewer.dart'
    show
        CustomInteractiveViewerController,
        InteractionConfig,
        KeyboardConfig,
        ScrollMode,
        ZoomConfig;

// Widget
export 'src/charts/gantt_chart.dart';
export 'src/charts/sequence_diagram.dart';
export 'src/charts/treemap.dart' hide squarify;
export 'src/widgets/diagram.dart' show Diagram;
export 'src/widgets/diagram_options.dart';
export 'src/widgets/node_details.dart' show NodeDetails;

// Controllers and data
export 'src/controller/diagram_controller.dart';
export 'src/controller/graph_controller.dart' show GraphController;
export 'src/controller/size_change_policy.dart'
    show CollisionSettings, SizeChangeAction, SizeChangePolicy;
export 'src/genogram/genogram_controller.dart' show GenogramController;
export 'src/genogram/genogram_style.dart';
export 'src/model/diagram_archive.dart';
export 'src/model/diagram_document.dart';
export 'src/model/graph.dart';
export 'src/model/node.dart' show Node;

// Shapes
export 'src/shapes/node_shape.dart';
export 'src/shapes/shape_node.dart' show ShapeNode;

// Edges
export 'src/edges/edge_crossings.dart' show EdgeCrossings, EdgeCrossingStyle;
export 'src/edges/edge_models.dart' hide EdgeStyler;
export 'src/edges/edge_motion.dart' show EdgeMotion, EdgeMotionKind;
export 'src/labels/edge_labels.dart' hide EdgeLabels;
export 'src/relationships/relationships.dart';

// Routing
export 'src/routing/branch_router.dart' show BranchRouter;
export 'src/routing/curved_router.dart' show CurvedEdgeRouter;
export 'src/routing/edge_router.dart'
    show EdgeRoute, EdgeRouteRequest, EdgeRouter, PortSide;
export 'src/routing/group_boundaries.dart' show GroupBoundaryRouting;
export 'src/routing/orthogonal_router.dart' show OrthogonalEdgeRouter;
export 'src/routing/polyline_router.dart' show PolylineEdgeRouter;
export 'src/routing/route_quality.dart' show RoutingCosts;
export 'src/routing/straight_router.dart' show StraightEdgeRouter;
export 'src/scene/scene_settings.dart' show RoutingOptions;

// Layouts
export 'src/layout/layout.dart';
export 'src/layout/layouts/circular_layout.dart';
export 'src/layout/layouts/constrained_layout.dart';
export 'src/layout/layouts/force_directed_layout.dart';
export 'src/layout/layouts/genogram_layout.dart';
export 'src/layout/layouts/grouped_layout.dart';
export 'src/layout/layouts/layered_layout.dart';
export 'src/layout/layouts/radial_tree_layout.dart';
export 'src/layout/layouts/reflected_layout.dart';
export 'src/layout/layouts/swimlane_layout.dart';
export 'src/layout/layouts/tree_layout.dart';

// Editing
export 'src/editing/alignment_guides.dart';
export 'src/editing/connection_policy.dart';
export 'src/editing/diagram_actions.dart';
export 'src/editing/diagram_editor.dart';
export 'src/editing/diagram_tools.dart' hide DiagramToolManager;
export 'src/editing/editor_shortcuts.dart';
