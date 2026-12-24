# Dgramz for Flutter

Build connected interfaces with Flutter widgets: org charts, family genograms,
workflows, and general directed diagrams with multiple parents and cycles.

**Dgramz is the breaking successor to org_chart.** The new package is
`dgramz`; the general entry point is `package:dgramz/dgramz.dart`.
Requires Flutter 3.41+ / Dart 3.11+.

![Diagram Studio](example/screenshots/diagram-studio.png)

## Start with a diagram

```dart
import 'package:flutter/material.dart';
import 'package:dgramz/dgramz.dart';

final controller = DiagramController<String>(
  items: ['Discover', 'Design', 'Build', 'Review'],
  idProvider: (item) => item,
  edges: const [
    DiagramEdge(id: 'discover-design', source: 'Discover', target: 'Design'),
    DiagramEdge(id: 'design-build', source: 'Design', target: 'Build'),
    DiagramEdge(id: 'build-review', source: 'Build', target: 'Review'),
    DiagramEdge(id: 'feedback', source: 'Review', target: 'Design'),
  ],
  layout: const LayeredLayout(),
);

// Place inside a bounded widget, for example Expanded in a Scaffold.
Diagram<String>(
  controller: controller,
  isResizable: true,
  builder: (details) => Container(
    width: 180,
    padding: const EdgeInsets.all(20),
    decoration: BoxDecoration(
      color: details.isSelected ? Colors.blue.shade50 : Colors.white,
      border: Border.all(color: Colors.blueGrey),
      borderRadius: BorderRadius.circular(12),
    ),
    child: Text(details.item),
  ),
);
```

Own the controller in your widget's state and dispose it when that state is
removed. One controller attaches to one diagram surface at a time. Data objects
should be immutable: replace them through controller operations so validation,
indexes, notifications, and history stay consistent.

Run `flutter run` from `example/` for the **Diagram Gallery**. Open Process,
Organization, Family, Crossings, Compound, or Node editor. Each card explains
what to try; diagram scenes share the routing and customization inspector.
See [gallery controls](example/README.md).
The [project direction](ROADMAP.md) distinguishes future priorities from the
mandatory release qualification still in progress. This checkout is unpublished.

Camera navigation uses the independently published `custom_interactive_viewer`
0.2.0. Diagram positions use signed scene coordinates, including negative values;
camera movement does not rebase document positions. Browser and physical-input
qualification remains part of release preparation.

## What is included

| Area | Capabilities |
| --- | --- |
| Graph | Explicit edge IDs, multiple parents, cycles, self loops, parallel edges, disconnected components |
| Layout | Variable-size tree/leaf grids, layered directed graphs, circular arrangements, spouse-group genograms, nested compound groups |
| Routing | Straight or orthogonal edges, optional named ports, bounded obstacle-avoidance search |
| Editing | Node selection, drag, optional resize handles, controller connect/reconnect/delete operations |
| History | Undo/redo for data/edge/group edits, collapse, drag and resize; Ctrl/Cmd+Z and Ctrl/Cmd+Shift+Z |
| Presentation | Flutter node/label builders, edge styling, animated positions, RTL, PNG and PDF export |
| Navigation | Pan/zoom and fit-to-view through the separately maintained `custom_interactive_viewer` package |

## Layouts are independent algorithms

A `DiagramLayout` consumes an immutable `LayoutRequest` containing an indexed
`DiagramGraph`, measured sizes, orientation, and spacing. It returns a
`LayoutResult` with positions, bounds, feedback edges, group bounds, and
optional diagnostics. An integrated backend can also supply validated route and
measured-label geometry. Layout algorithms do not reference widget state or the camera.

```dart
controller.layoutAlgorithm = const CircularLayout();
controller.layoutAlgorithm = const LayeredLayout(crossingSweeps: 6);
controller.requestLayout();
```

`TreeLayout` requires a forest: one incoming edge per node and no cycles. It
reserves complete subtree widths and supports compact leaf grids.
`LayeredLayout` uses deterministic feedback-edge detection, ranking, and
barycenter ordering. Feedback edges remain in the original graph with their
original IDs/directions. It is a practical heuristic, not an optimal crossing
minimizer or a full implementation of every Sugiyama phase.

## Editing and history

```dart
controller.upsertItem('Ship');
controller.connect(const DiagramEdge(id: 'ship', source: 'Review', target: 'Ship'));
controller.reconnect('ship', source: 'Build', target: 'Ship');
controller.select('Ship');
controller.moveNode('Ship', const Offset(300, 200));
controller.resizeNode('Ship', const Size(220, 100));
controller.setCollapsed('Design', true);
controller.undo();
controller.redo();
```

Batch edits validate before committing and notify once. Lists returned by
`nodes`, graph indexes, and relationships cannot be structurally mutated.
`Node` geometry remains available for advanced integrations; direct writes
bypass history and notifications. Prefer controller methods.

History snapshots retain data references, so in-place mutation of application
data cannot be undone. Layout selection, camera changes, selection, and style
changes are not history commands. Explicit layout requests arrange the diagram
again; manual positioning is not a permanent layout constraint. Automatic size changes resolve affected overlaps without rerunning the layout,
preserving manually positioned nodes by default. Set `sizeChangeAction` to
`relayout` for automatic reflow or `ignore` for completely fixed positions.

Collapse stops traversal of a node's outgoing edges. A shared descendant stays
visible through another expanded parent. Rootless cyclic components use a
stable input-order seed.

## Groups and ports

```dart
controller.replaceGroups([
  DiagramGroup(id: 'delivery', label: 'Delivery', members: ['Build', 'Review']),
]);
```

Nested groups lay out their direct members and child groups internally, then participate as blocks in the
outer layout. Each node can belong to one group. Nested and overlapping groups
are intentionally rejected/not modeled in this alpha.

Supply a `ports` builder to `Diagram` and reference its IDs with
`DiagramEdge.sourcePort` / `targetPort`. `DiagramPort.alignment` is a fractional
position in node bounds; use boundary points such as `(1, .5)` for the right
edge. Unknown ports fail with a useful error.

## Org charts and genograms

`DiagramController.fromParents` imports parent references into ordinary graph edges and
uses `TreeLayout`. `GenogramController` adapts father/mother/spouse providers and
uses `GenogramLayout`. Both use the same measurement, gesture, animation, and
controller attachment pipeline as `Diagram`.

The general document accepts multiple parents and cycles; TreeLayout validates
its forest requirement when arranging. Parent imports reject dangling references.
The family adapter still rejects ancestry cycles and permits missing relatives. Spouse relations
are normalized in either direction and painted once, independent of gender.
Connected spouse groups stay together; this is not yet a complete genealogy
constraint solver for every pedigree convention.

## Shared routing and labels

Every preset uses the same `Diagram` surface, edge renderer, and label layer.
Supply a router to `Diagram` or `Genogram`:

```dart
router: const OrthogonalEdgeRouter(
  clearance: 20,
  bendPenalty: 32,
  parallelSpacing: 12,
  distributePorts: true,
  feedbackSide: PortSide.bottom,
  selfLoopSide: PortSide.right,
  loopExtent: 32,
),
edgeLabelConfig: const EdgeLabelConfig(
  anchor: EdgeLabelAnchor.longestSegment,
  avoidOverlaps: true,
),
```

For vertical diagrams, choose a feedback side appropriate to that orientation
or omit it for the orientation-dependent default. Explicit named ports override
automatic endpoint distribution. Custom routers implement `EdgeRouter`.
Genogram union strokes preserve their relationship decoration; child connections
use the shared router. `layoutOverride` can select another placement strategy on
any controller; set it to null to restore the preset layout.

Org-chart and genogram presets preserve one parent/union stem and a shared
sibling bus. `BranchRouter(clearance: 12)` controls this
structure; clearance controls stem length where space permits. Set an explicit
`branchFraction` to prefer a fraction of the available channel. Terminal branches
use the selected edge router. The renderer paints
shared strokes once. Labels anchor to the same materialized paths used to paint terminal strokes.

`RadialTreeLayout` supports forests with measured-size-safe generation rings.
`ForceDirectedLayout` supports general graphs with bounded iterations and a
final non-overlap pass. It uses Barnes-Hut repulsion by default; set theta to zero for exact pairwise forces.

## Routing and rendering limits

Orthogonal routing searches measured node obstacles and exposes
`EdgeInfo.data['avoidedObstacles']`. If bounded search cannot find a path, it
returns a fallback with that value false. Self loops attempt obstacle detours; endpoint escape segments are included in
collision diagnostics. A failed search still returns a flagged fallback. Straight routes do not avoid nodes.
Batch routing uses deterministic occupied-lane costs and bounded scene refinement.
Explicit waypoints are preserved. Labels avoid nodes; fixed annotations can be
reserved using `Diagram.routingObstacles`. Measured labels and routes are jointly
refined by `LabelRoutingOptions(maxPasses: 3, padding: 4)`, retaining only improving
scenes and prioritizing route safety. This is bounded optimization, not a guarantee
that every crowded scene has a feasible or globally optimal solution.

Named ports, reconnect handles and waypoint handles are exposed with `showPorts`
and `editableEdgeId`. Shift-click selects multiple nodes; dragging and snapping
preserve their relative offsets in one undoable gesture.

`DiagramGroup.parentId` supports nesting; `setGroupCollapsed` creates a visible
proxy while preserving the document. Supply `groupDataBuilder` when collapsing.
`GroupAttachment` lets relationship adapters attach to expanded group boundaries.

`ConstrainedLayout` adds explicit pins, alignment and ordering. `arrange`
runs through `LayoutScheduler`, rejecting stale results. Native execution uses
an isolate; web execution uses the packaged JavaScript worker. Custom algorithms
on web need a custom executor. Worker load/error/timeout failures are explicit.
`arrangeSubtree(id)` preserves the selected root and outside nodes and supports undo;
shared descendants with outside parents require an explicit application decision.

Set `virtualize: true` to cull scene layers automatically with the viewer's camera,
or supply logical `viewportBounds`. `nodeSizeProvider` supplies exact dimensions
so offscreen nodes need not mount for initial measurement. Labels measure lazily;
route/stroke caches survive panning. Initial layout/routing still sees the full
graph. Export temporarily restores and measures the full visible scene.
Collapse/expand transitions move descendants toward/from their visible ancestor.

`DiagramCodec<E>` and `controller.archive()` provide versioned local persistence;
`restoreArchive` validates and restores it as an undoable operation. See
[the architecture](ARCHITECTURE.md) for contracts and algorithm limits.

## Validation and migration

```sh
flutter pub get
dart tool/build_worker.dart
flutter analyze --no-pub
flutter test --no-pub
cd example
flutter test --no-pub
flutter build web --release
```

See [MIGRATION.md](MIGRATION.md) for breaking changes and
[ARCHITECTURE.md](ARCHITECTURE.md) for extension boundaries.

## Modular editing and relationships

The public API is `package:dgramz/dgramz.dart`. The new architecture exposes
immutable documents, transactional commands, replaceable pointer tools and
keyboard actions, declarative relationship adapters, layout strategies and
routers. Org chart and family presets use the same surface, physical stroke
composition and measured label placement as general graphs.

See [Architecture](ARCHITECTURE.md) for contracts and limits and
[Breaking migration](MIGRATION.md) for removed APIs. The publishing name is still
`dgramz`; the earlier org_chart entry point is not retained.

### Ranking independently of orientation

```dart
const layout = LayeredLayout(
  ranking: LayerRanking.compact,
  fixedRanks: {'inputA': 1, 'inputB': 1, 'merge': 2},
);
```

Rank constraints are optional, generic and one-based. Conflicting constraints
throw before placement. Source and sink ranking are also available; changing the
orientation changes the drawing axis, not semantic edge direction.

See [the implementation ledger](IMPLEMENTATION_STATUS.md) for current verification
and remaining integration boundaries, and [the work program](WORK_PROGRAM.md) for
unfinished qualification work.

### Crossings and coordinated arrangement

Use `crossings: const EdgeCrossings(style: EdgeCrossingStyle.bridge)` on `Diagram`
or `Genogram`; `gap` and `none` are also available. Shared junctions retain their
meaning. The same decorated geometry drives motion and picking.

`await controller.arrange()` runs placement in the worker, evaluates the mounted
surface's actual relationships, ports, shared stems and measured labels, and
refines placement within a bounded budget. Only the best accepted placement is
applied, as one undoable change. Inspect `controller.lastArrangement` for pass
and conflict counts. Headless callers can supply `evaluate` for custom semantics.

`GraphOrientation` has four directions: `topToBottom`, `bottomToTop`,
`leftToRight`, and `rightToLeft`. The core normalizes direction for algorithms;
custom layouts implement `computeLayout`, while callers invoke `layout`.

Marquee is a non-interactive overlay above nodes. Trackpad gestures belong to the
viewer. Mouse and one-finger node drags are immediate; a second contact before
drag recognition yields to pinch. Empty-space dragging pans when Marquee is off;
hold Space to pan empty space while Marquee is on. Applications can optionally
set `touchDragAfterLongPress: true` for long-press touch editing.

See [the integration guide](APP_INTEGRATION.md) for root-first layouts and
[the custom worker example](example/tool/README.md) for algorithm extensions.

### Alignment within levels

Tree, layered, and genogram layouts support `LevelAlignment.start`, `center`
(the default), and `end`. Set `controller.levelAlignment` or pass
`levelAlignment` to `LayoutRequest` for headless/worker layouts. Each level
reserves its largest node extent along the flow axis; smaller nodes align inside
that band. Start/end follow the reading direction in all four orientations.
Tree leaf grids apply the option per visual row, and family layouts apply it
both between spouse groups and within each group. Layouts without levels, such
as circular and force-directed layouts, ignore this option. The example's
`Level` dropdown lets you compare the three settings.

### Axis and app-relative flow

```dart
final controller = DiagramController<String>(
  items: ['a', 'b'],
  idProvider: (id) => id,
  axis: GraphAxis.horizontal,
  flow: GraphFlow.startToEnd,
);
```

Horizontal start-to-end follows the surrounding Flutter `Directionality`: left
to right in LTR, right to left in RTL, including changes while mounted.
End-to-start reverses that flow. Vertical start-to-end is top to bottom;
vertical end-to-start is bottom to top regardless of language. Level alignment
continues to follow this flow. Set `controller.axis` or `controller.flow` to
change either independently. Low-level headless layouts retain physical
orientations; use `resolveGraphOrientation` with an explicit `rightToLeft`
context when needed.
