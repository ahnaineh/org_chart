# Diagram architecture

This is a general Flutter diagram toolkit. Organization and process diagrams use
one `DiagramController` and one `Diagram` surface. `TreeRelationships` is a
presentation policy; `TreeLayout` is an optional forest-specific algorithm.
Genograms retain an ancestry model and relationship adapter for family semantics.
They share measurement, routing, drawing, labels, gestures, history and export.

## Pipeline and ownership

1. `DiagramGraph` owns immutable topology, indexed adjacency and nested groups.
   `DiagramDocument<E>` associates it with immutable caller data.
2. Controllers own document revisions, geometry, selection, visibility and pins.
   `GroupProjection` turns collapsed groups into visible proxies without deleting
   their canonical members or edges.
3. `DiagramLayout` accepts a graph and measured sizes. It returns node positions,
   group bounds, feedback classifications and diagnostics. Algorithms do not
   depend on widgets, controllers or viewer objects.
4. `DiagramRelationships` translates domain meaning into attachment and bundle
   intent. Family unions attach child bundles to a partner relationship; they
   are not unrelated binary links with coincident endpoints.
5. `RelationshipLayout` resolves node, named-port, group-boundary and route
   attachments. `EdgeRouter` and `BranchRouter` calculate physical geometry.
6. `EdgeStrokePlan` materializes shared strokes. `EdgeLabelLayout` places measured
   labels; `LabelRoutingOptimizer` alternates placement and routing against foreign
   label bounds. `EdgePathRenderer` and `EdgeLabelLayer` paint that shared result.
   `SceneIndex` supplies viewport queries for scene layers.
7. `BaseGraphState` owns measurement, animation, tools and lifecycle.
   `FlutterDiagramView` isolates the custom viewer and PNG/PDF integration.

Geometry uses `dart:ui` in Flutter and a small numeric geometry implementation
in the standalone JavaScript worker. Conditional exports select the implementation;
both execute the same graph and layout source files. The separate viewer package remains a replaceable integration
boundary; it owns camera interaction rather than document semantics.

## Structural rules

Node and edge IDs are unique and nonempty. Edges reference existing nodes.
General graph cycles and multiple parents are legal. Algorithms validate their
own requirements: tree layout requires a forest; family ancestry rejects cycles.

Groups have disjoint **direct** node membership and an acyclic parent hierarchy.
Ancestor containment is legal. Group IDs also differ from node IDs, allowing
collapsed groups to act as proxy nodes without ambiguous identity. A collapsed
scene requires a `groupDataBuilder` producing data with that group's ID.

Caller data and edge payloads must be immutable for reliable history. Graph,
waypoint and group collections are copied and exposed read-only. A document edit
validates before installation. Transactions roll back failed operations and turn
a whole gesture into one undo step.

## Placement

- `TreeLayout` handles variable-size forests and leaf grids.
- `LayeredLayout` removes feedback edges for ranking, inserts bounded virtual
  vertices for long edges and retains the best crossing order across sweeps.
  Rank crossing counts use inversion counting. Virtual vertices never enter the
  public document; their ordering currently affects placement, not routing guides.
- `CircularLayout`, `RadialTreeLayout` and bounded `ForceDirectedLayout` provide
  alternative placement. Force-directed layout uses bounded Barnes-Hut repulsion; theta zero
  selects exact pairwise repulsion. Final packing uses a spatial index.
- `GroupedLayout` places nested groups bottom-up with independently selectable
  inner and outer algorithms.
- `ConstrainedLayout` composes exact positions, axis alignment and ordered
  separation with another algorithm. Conflicts fail explicitly. It does not
  infer constraints for every possible node overlap: callers must express the
  required ordering. Moved group bounds preserve the original container insets.

Selection does not trigger full layout. Size-change behavior is configurable.
`arrangeSubtree(root)` lays out reachable descendants while keeping the root and
outside nodes fixed. Descendants shared with outside parents are rejected before
mutation. A bounded block-placement search avoids outside branches; the operation
is undoable. Constraints remain available for permanent pins.
Collapse keeps departing nodes in a noninteractive transition layer, moving them
back to their nearest visible ancestor. Expansion starts there. Animation affects
render positions, not canonical topology; zero-duration rendering stays immediate.
`arrange` uses a bounded scheduler and rejects results made stale by document,
geometry, visibility, configuration, synchronous arrangement or disposal changes.
Native execution uses a cancellable isolate; browser execution uses the packaged
`assets/diagram_worker.js` worker with a versioned data-only protocol. The default
scheduler terminates superseded jobs. Custom future executors can only discard
stale results. `LayoutRegistry` recursively serializes built-in and registered
algorithms; custom browser algorithms must register matching codecs in both the
host and a custom worker entrypoint. Successful packaged browser workers are
reused exclusively between operations, with at most two idle workers retained for
30 seconds. Cancellation, errors and timeouts terminate workers; custom worker
URLs keep per-job lifetimes. Native jobs terminate on completion. Browser jobs
time out after 30 seconds. There is no silent UI-thread fallback.
Run `dart tool/build_worker.dart` after algorithm changes. Attached-surface
arrangement also awaits built-in ordinary and family-branch routing, including
routing passes requested by measured-label optimization. Synchronous and async
drivers resume the same relationship and optimization kernels. Accepted geometry
is reused after placement. Custom routers without codecs retain synchronous
execution; custom overrides are never replaced by built-in routing. Settled
surfaces route automatically in the background at 64 edges by default; the
threshold is configurable or disabled with null. Completed paths remain visible
while replacements run, and exports await pending geometry. Drag-time incremental
routing, measurement, label placement and conflict scoring remain on the UI isolate.
Asynchronous label placement cooperatively yields inside candidate searches, reuses
scene indexes, and lazily enumerates nearby positions. Accepted routing snapshots
seed background edits; rejected passes remain isolated. Native layout requests, like browser requests, omit
application payloads and copy measured sizes into plain geometry values.


### Integrated arrangement results

`Diagram.arrangementBackend` selects an optional joint engine for initial display
and explicit arrangement. The surface supplies an `ArrangementRequest` with
measured label sizes, relationship semantics, ports and layout input; the backend
returns a cancellable job. `LayoutResult.geometry` carries independent routes and
measured label rectangles with the placement. The surface validates and retains a compatible
result instead of replacing its routes with a second engine. Worker transport and
reflection preserve that geometry; changed measurements or scene state invalidate
it. Shared strokes, rounding, crossing decoration, animation and picking still
use the common renderer. Later document edits resume incremental routing.

The initial contract does not represent family route attachments, shared parent
stems or compound boundary relationships. Backends must reject combinations they
cannot preserve. Dgramz's runtime algorithms are implemented in Dart. External
engines such as ELK are research and benchmark references only, not shipped
backends, dependencies, or gallery options.


## Routing and presentation

Orthogonal routing uses A* over coordinate and arrival-direction states. Node
bodies are hard obstacles; clearance is a preference that may shrink in a narrow
physical corridor. End stubs are included in collision checks. Explicit waypoints
are routed in order and remain authored document state.

Automatic shared ports receive coordinated endpoint channels. Explicit bundles
retain a shared stem and child terminals. Both receive caller-supplied reserved
routing rectangles. Named group boundary attachments are resolved by the same
relationship pipeline; expanded group boundaries do not automatically become
impermeable walls.

A bounded scene refinement pass reroutes individual links against the other
routes. Safe candidates are accepted only when the geometric objective improves;
repairing an unsafe route takes precedence over cost. Edge, segment, search,
pass and attempt limits bound work. This is heuristic optimization, not a global
minimum. Route quality measures length, bends, proper crossings and coincident
length; collinear subdivision does not change its score.

If no safe path is found, the route retains its endpoints and reports
`avoidedObstacles: false`; the surface exposes this in edge metadata. Straight
routing intentionally does not avoid obstacles. An impossible authored waypoint
is reported rather than silently moved.

One presentation pipeline resolves stroke rounding and label placement across
all presets. Labels avoid measured node rectangles and use exclusive segments
when a shared segment would make ownership ambiguous. `routingObstacles` reserves
fixed annotations. Measured edge-label bounds feed a bounded alternating solver:
route, place labels, reroute around foreign labels, and re-evaluate. Acceptance is
lexicographic: route/node safety, label overlaps, foreign edge/label intersections,
then total route length. Only improving scenes are retained, preventing oscillation.
Own labels do not obstruct their edge; a bundle excludes its member labels from
its shared-stem obstacles. Remaining conflicts and accepted pass count are exposed
by `LabelRoutingResult`. This is a bounded local optimizer, not a global optimum.
`LabelRoutingOptions(maxPasses: 3, padding: 4)` controls this shared stage.

Shared-stem clearance controls the distance from the parent envelope, capped by
available space. An explicit `BranchRouter.branchFraction` overrides that default
channel preference. Independent centered ports, independent distributed ports and
a shared stem are different connection topologies; the example selects one mode.

## Editing, persistence and scale

`DiagramToolManager` owns the interaction transaction. Tools implement selection,
multi-node dragging and snapping, resize, named-port connection, reconnection and
waypoint editing. Shift-click toggles selection. `showPorts` and `editableEdgeId`
expose handles through the shared surface. Escape cancels the active transaction.
Applications can replace tools and bind commands to keyboard actions.

`DiagramCodec<E>` encodes a versioned archive with caller-supplied item codecs,
optional edge-payload codecs, topology, nested groups, authored routes, requested
sizes, positions, pins, selection and collapse state. Decoding validates schema
version, references, geometry and node/edge limits. `restoreArchive` is undoable.
It is a local persistence format, not a concurrent collaboration protocol.

`virtualize: true` derives a logical viewport from the viewer's actual render
transform; `viewportBounds` can override it. Nodes, labels, edge terminals, shared
strokes, port handles and groups are culled. Route bounds retain crossing edges
even when both endpoints are outside. Selected and dragged nodes stay mounted.
Scene geometry and physical stroke indexes survive camera-only changes. Placement
and initial routing still consider the complete visible graph for correctness;
this is rendering virtualization, not partitioned graph layout.

An exact `nodeSizeProvider` skips initial offscreen widget measurement. Without
one, nodes must mount once to learn their dimensions. Labels measure lazily when
their routes enter the viewport; measured placements remain scene state. Transitions
refresh the visible node set. Export mounts the full visible scene, measures its
labels, waits for stable placement and restores virtualization afterward.

The tests include initial mounting of fewer than ten widgets for a 1,000-node
scene with known sizes, camera changes without route calls, crossing-route index
queries, native/compiled-worker parity, subtree preservation/undo, and collapse
transitions. These are acceptance fixtures rather than a throughput SLA.

## Source map

- `src/diagram/model/`: document, archive and visible group projection.
- `src/diagram/layout.dart`, `layouts/`, `layout_scheduler.dart`: placement.
- `src/diagram/relationships/`, `routing/`: semantics and routed geometry.
- `src/diagram/editing/`: commands, transactions, revisions and tools.
- `src/base/`: common controller and Flutter surface infrastructure.
- `src/common/`: shared drawing, labels, node geometry, spatial index and export.
- `src/genogram/`: family semantics and convenience preset.
- `src/diagram/view/`: viewer integration boundary.

The selected package name is `dgramz`. This migration intentionally removes
legacy organization-specific APIs; publication is a separate decision.

## Generic ranking and incremental geometry

`LayeredLayout` defaults to compact ranking. `LayerRanking.sources` and
`LayerRanking.sinks` align branches toward their sources or destinations.
Orientation controls the drawing axis independently. `fixedRanks` maps selected
node IDs to exact one-based ranks; infeasible constraints throw before placement.
Feedback edges are excluded from rank constraints, without changing graph edges.
No application-specific node categories are built into the algorithm.

`RegionalLayout` and `arrangeRegion` preserve outside positions. Containers cannot
be split by a region. `RoutingLayout` allocates conservative node envelopes for
ports, labels and explicit reservations; its conflict policy reports or rejects
infeasible envelopes. This is not a global optimal placement/routing solver.

Incremental routers reuse safe geometry, invalidating changed endpoints and new
obstacles. Shared branches are cached as immutable units. Accepted joint-solver
candidates commit route caches; rejected candidates do not. Unchanged measured
labels retain safe placements. Initial placement and routing still consider the
whole visible graph; viewport culling only reduces rendering work.

## Crossing presentation and layout feedback

`EdgeCrossingResolver` builds canonical physical paths with optional gaps or
bridges. Proper crossings are found through a spatial index over sampled metrics;
shared owners/endpoints are excluded. Geometry caches are invalidated by path,
obstacle or policy changes. Moving particles traverse the same path contours and
editor picking uses their metrics. Gaps never erase the scene background.

Nested bundles route through a shared portal prefix before branching into
individually constrained terminals. Domain union semantics remain in adapters.
`LayoutRoutingCoordinator` accepts actual-scene feedback and space requests;
`arrange` applies the best placement in one transaction. It does not run
on selection. Mounted Diagram surfaces evaluate their actual relationships, ports,
bundles and measured labels on candidate node copies; accepted scene caches are
not mutated. Headless custom relationships can supply their own evaluator. Budgets and unresolved conflicts are explicit.

`ReflectedLayout` changes reading direction independently of graph edges and
rank selection. Explicit ports/waypoints remain authored state. See
`APP_INTEGRATION.md` and `example/tool/README.md` in the repository.
