# Breaking alpha migration

The public entry point is `package:dgramz/dgramz.dart`. The package is now
`dgramz`, beginning at `0.1.0-alpha.1`. `org_chart.dart` and
legacy geometry-generating painter APIs have been removed.

## Data and editing

Use immutable application values and stable nonempty IDs. `DiagramController`
accepts explicit edges, including cycles, multiple parents and parallel links.
`DiagramController` permits general directed topology; `GenogramController` enforces acyclic
parentage and normalizes partner unions. These are domain constraints, not
restrictions on the general graph model.

- Replace `OrgChartController` with `DiagramController`; `fromParents` imports existing parent references once. Use explicit edge operations afterward; there is no parent setter.
- Replace `addItem` / `updateItem` with `upsertItem`; use `upsertItems` for batches.
- Replace `updateItems` with `replaceAll` for whole-document replacement.
- Replace `calculatePosition` with `await controller.arrange()` for user-triggered arrangement. `requestLayout()` requests the surface placement phase without coordinated refinement.
- Replace `getSubNodes` / `isSubNode` with `childrenOf` / `isReachable` (with node IDs).

`controller.document` exposes the immutable document. Commands execute through
`controller.commands`; compound commands are atomic and undo together. Custom
commands implement `DiagramCommand` against `DiagramEditTarget`.

```dart
controller.commands.execute(CompoundDiagramCommand([
  const MoveNodeCommand('a', Offset(100, 80)),
  const ResizeNodeCommand('a', Size(180, 100)),
]));
controller.commands.undo();
```

## Surface and extension points

`Diagram` is the shared surface. Organization uses `Diagram` directly; `Genogram` remains a family preset.
Use `layoutOverride` to replace placement and the router configuration to replace
routing. Layout strategies still validate their supported topology.

Replace geometry callbacks and chart-specific painters with
`DiagramRelationships.describe`. Return `DiagramRelationship` descriptors with
node/port/route attachments, explicit junctions and bundle IDs. The common
`RelationshipLayout` resolves geometry. `GraphRelationships`, `TreeRelationships`
and `GenogramRelationships` are the supplied adapters.

`EdgePathRenderer` renders supplied paths only. `EdgeLabelConfig` controls label
anchoring consistently; labels use the same materialized strokes as painting.
Custom label-point metadata no longer overrides that policy.

Pass an ordered `tools` list to replace selection, movement, resize or connection
creation. The default connection tool uses Alt-drag between nodes; the playground
also exposes a Connect nodes mode. `shortcuts` and `actions` override keyboard
behavior. Tools share command transactions and cancel without leaving half edits.

## Measurement and routing behavior

Size changes default to local collision avoidance, preserving manual positions.
Choose `SizeChangeAction.ignore` for fixed positions or explicitly opt into
relayout. Initial placement, topology changes and explicit arrange requests still
invoke layout. Selection does not request layout.

Clearance is preferred spacing. Routing retries smaller margins if inflated
obstacles close a usable corridor; it never treats clearance as permission to
cross a node. Inspect `avoidedObstacles` on routed geometry: a false fallback is
not a successful obstacle-avoidance result. Routing is bounded and deterministic,
not globally optimal. See [Architecture](ARCHITECTURE.md) for implemented limits.

## Organization ports and shared stems

`Diagram(relationships: TreeRelationships(bundleChildren: false), ...)` uses independent parent-child links.
Configure `OrthogonalEdgeRouter(distributePorts: true)` or
`StraightEdgeRouter(distributePorts: true)` to separate their attachments.
Set `bundleChildren: true` for the traditional single parent stem; that explicit
bundle fixes its attachment and takes precedence over automatic port placement.
Custom surfaces select the same policy with `TreeRelationships(bundleChildren: ...)`.

Centered orthogonal links coordinate common approach channels by default.
Set `coordinateSharedPorts: false` to use independent obstacle search throughout.
Named ports remain authoritative and are excluded from automatic channel planning.

## Unified organization and process API

`OrgChart`, `OrgChartController` and `ActionOnNodeRemoval` are removed.
Use `DiagramController`, `Diagram`, `TreeLayout` and optionally `TreeRelationships`.
`fromParents` imports references into edges once. To edit topology use
`connect`, `reconnect`, `disconnect`, or `replaceEdges`; `upsertItem` edits data only.
Use `parentsOf` instead of single-parent queries, `isReachable` instead of tree-only
ancestry traversal, and `removeNodes(ids, policy: NodeRemovalPolicy.reconnect)`
for graph-level removal policies. No business records are rewritten on deletion.

## Compound documents and editing

`DiagramGroup` now has `parentId` and `collapsed`. Membership lists contain direct
nodes; ancestor groups include descendants through the hierarchy. Supply
`DiagramController.groupDataBuilder` before collapsing groups, and use
`setGroupCollapsed` so projection, history and visibility change together.
Group IDs must differ from node IDs.

`DiagramEdge.waypoints` stores authored scene coordinates. Use
`setEdgeWaypoints`, `ReconnectEdgeCommand`, and `SetEdgeWaypointsCommand` for
undoable edits. Set `Diagram.showPorts` with a `ports` provider and
`editableEdgeId` to expose connection and route handles. Custom tool lists should
include `ReconnectEdgeTool` and `EdgeWaypointTool` if these handles are shown.

Use `DiagramCodec<E>(idProvider: ..., encodeItem: ..., decodeItem: ...)` to encode
`controller.archive()` and decode archives for `controller.restoreArchive`.
Provide payload codecs when edge data is not JSON-compatible. Archive version 1
is a new format; it does not reinterpret legacy application JSON.

## Placement and workload controls

`ConstrainedLayout(base: ..., constraints: LayoutConstraints(...))` adds exact
positions, axis alignment and minimum-gap ordering. `LayeredLayout.maxDummyNodes`
bounds long-edge normalization. Orthogonal scene refinement has pass, attempt,
edge and segment budgets; it can be disabled with `optimizationPasses: 0`.

`controller.arrange()` runs in a native isolate or the bundled browser worker
and rejects stale results. Custom web algorithms use `LayoutScheduler(executor: ...)`.
The worker asset is included by Flutter's package asset bundling. Host it under
the application's asset base and permit same-origin workers in your CSP. Worker
failures are reported, with no main-thread fallback. Maintainers regenerate it
with `dart tool/build_worker.dart`; no consumer build step is required.

`Diagram.virtualize: true` tracks the viewer automatically. `viewportBounds` is an
optional logical-scene override. Culling includes nodes, labels, routes, shared
strokes, groups and ports. Supply exact `nodeSizeProvider` dimensions to avoid
initial offscreen mounting. Export restores and measures the full visible scene.

`controller.arrangeSubtree(id)` preserves the root and every outside node, rejects
shared descendants owned by outside parents, and records one undo step.
`LabelRoutingOptions` controls bounded joint label/route refinement for every
preset. `BranchRouter` now defaults to clearance-driven stem length; set an explicit
`branchFraction` if proportional channel placement is desired.

## Unified arrangement and direction

Replace both previous arrangement entry points with `await controller.arrange()`.
A mounted Diagram supplies routing feedback from actual ports, relationships and
measured labels. Placement passes run through the scheduler; the winning placement
is committed once. `lastArrangement` exposes pass and remaining-conflict counts.
Headless applications can supply `evaluate` for custom relationship semantics.
Automatic measurement still invokes the placement phase; it does not run an
expensive multi-pass search on selection or each pointer movement.

Low-level layout requests use the four physical `GraphOrientation` values;
controller configuration uses logical axis and flow as described below. Custom
layout implementations override `computeLayout`; callers use `layout`, which owns
direction handling.
Constraint/composition wrappers delegate direction so scene pins remain fixed.

### Logical axis and flow

Controller `orientation` configuration and `switchOrientation` are replaced by
`axis: GraphAxis.horizontal/vertical` and
`flow: GraphFlow.startToEnd/endToStart`. The default is vertical, start-to-end.
For example, an English left-to-right controller becomes
`axis: GraphAxis.horizontal`; it automatically reads right-to-left under Arabic
`Directionality`. To reverse it, set `flow: GraphFlow.endToStart`.

`controller.orientation` is now a read-only geometry direction in the logical
scene. Flutter mirrors that scene once for ambient RTL, including routes and
hit targets. Do not resolve RTL again before passing data to this surface.
Low-level `LayoutRequest` and routing APIs still accept physical
`GraphOrientation` values. Headless consumers can call
`resolveGraphOrientation(axis, flow, rightToLeft: ...)` when producing physical
coordinates directly. Those APIs cannot infer a Flutter application's locale.
