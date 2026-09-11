# Diagram toolkit implementation ledger

The package is now named `dgramz`, with `0.1.0-alpha.1` unpublished. The table and
historical notes below describe implemented capabilities and focused evidence;
they do not establish release completion. All requirements in
`PRE_HOSTING_WORK.md` must be closed before hosting.

## Current checkpoint (2026-09-11)

- Routing uses bounded local-to-global search domains, indexed congestion checks,
  and a feasibility pass before relaxing clearance. The 100-node regression checks
  actual obstacle avoidance in addition to the router's diagnostic flag.
- Built-in routing can run through a cancellable native isolate or browser worker.
  The surface's shared relationship and measured-label pipeline is not yet fully
  moved to that backend. See the worker guide for the exact API boundary.
- Background batches deduplicate identical obstacle sets. Headless measurements
  and limitations are recorded under `release/benchmarks`.
- The Docusaurus theme, Dgramz naming, and static hosting artifact are implemented.
  Deployment is gated pending interactive performance and input qualification
  and the other pre-hosting requirements. Signed scene coordinates now use the
  viewer builder; rendering, archives, local layouts, fitting, and export share
  a stable document-to-canvas projection.
- Gallery scenes share a validated JSON fixture workflow. Extension recipes embed
  their tested Dart source rather than maintaining separate pseudocode.

| Area | Current behavior | Evidence |
| --- | --- | --- |
| Routing | Direction-aware orthogonal search; bounded scene refinement; hard-node safety before geometric cost; clearance-driven shared stems; authored waypoints | Routing/channel/branch suites; high-clearance fixtures in both orientations |
| Labels | Shared measured placement; bounded alternating label/route optimization; safety-first acceptance; explicit conflict counts; stable widget identity during culling | Crowded-label and joint-optimization fixtures |
| Visibility transitions | Departing nodes move toward the nearest visible ancestor; expansion starts there; zero-duration rendering is immediate | Collapse/expand widget fixture |
| Partial layout | `arrangeSubtree` fixes the root and outside nodes; bounded collision packing; shared-descendant rejection; atomic undo | Preservation, collision and rollback fixtures |
| Placement | Tree, layered, circular, radial, force, family, nested-group and constrained algorithms | Existing layout suites and native/compiled-worker parity |
| Browser execution | Packaged worker runs the same layout source through a versioned protocol; no UI-thread fallback; load/error/timeout handling; bounded scheduler and stale-result rejection | All eight built-in algorithm families tested through compiled JavaScript; browser worker load, success and error paths observed |
| Scene virtualization | Camera-derived or explicit viewport; nodes, labels, terminals, shared strokes, groups and ports culled; crossing routes retained; route caches survive panning | 1,000-node initial-mount fixture; no-reroute-on-pan fixture; offscreen movement and crossing-route checks |
| Export | Full visible scene temporarily mounted; newly visible labels measured before capture; virtualization restored afterward | PNG export fixture with previously unmounted labels |
| Editing and persistence | Transactions/undo, nested group projection, ports, reconnect/waypoint tools, versioned archives | Existing model, gesture, compound, persistence and widget suites |
| Example | Shared application shell; one organization connection-mode selector; async arrangement; subtree action; automatic virtualization | Complete example widget workflow and browser process scene |

## Editor follow-up (2026-09-10)

- Marquee gestures now retain the pointer-down origin; a quick drag previously
  could produce a zero-area selection. A widget drag regression reproduces it.
- Connection and reconnection previews snap to the same port hit region used
  on release; reconnect previews retain the fixed endpoint's named port.
- The example's flow animation no longer depends on Evaluate. It defaults off,
  and a separate Layout animation control disables node and route transitions.
- Reproduced the editor's gray error surface during animated arrangement:
  world-rectangle subtraction rounded a boundary port's node width downward,
  throwing "Port lies outside its node" in the handle layer and painter.
  Port validation now uses original local dimensions, retaining rejection of
  genuinely out-of-bounds/nonfinite offsets. The previously failing drag and
  animation regression now passes. Browser confirmation is separate.
- Follow-up verification: 226 package tests and all 4 node-editor example tests
  pass; focused analysis of the changed sources/tests reports no issues.

## Interaction and arrangement follow-up

- Marquee paints as an IgnorePointer overlay above nodes and ports.
- Animation-duration changes clear cached transition history; re-enabling motion
  starts from current geometry. The node editor retains separate flow/layout toggles.
- Trackpad input is reserved for the camera. Editor node dragging is immediate
  for mouse and one finger; a second contact before drag recognition yields to
  pinch. Empty-space mouse dragging pans with Marquee off; Space temporarily
  overrides Marquee for panning. Long-press touch dragging remains opt-in.
- `arrange()` is the single explicit full-scene arrangement API. Its shared
  coordinator runs worker placement passes, uses the mounted Diagram's actual
  relationship/port/label feedback, then commits the best candidate once.
  `lastArrangement` exposes diagnostics; headless callers can supply an evaluator.
- Four named orientations normalize through the common layout entry point;
  constraint wrappers retain authored scene pins. Custom layouts implement
  `computeLayout` and callers invoke `layout`.
- Automated trackpad zoom and two-finger pinch tests pass with Marquee enabled,
  alongside dragging/animation/overlay tests. Physical browser gesture verification
  remains separate from these synthetic input checks.

## Verification

- Package verification: full 238-test suite passed, including 40 seeded crossing-refinement graphs, rank constraints and immutable branch-cache invalidation.
- Focused checks cover the final no-measured-label optimization.
- Example suite: all seven tests passed, including the node editor, evaluation, selection, undo and studio workflow.
- Analysis: package, diagram tests and example checked without issues.
- JavaScript worker: reproducible build; Node worker-thread harness executes the
  shipped artifact and compares positions, feedback classification, nested group
  bounds and constrained placement with Flutter execution.
- Browser: packaged worker returned a tree-validation error for a graph with
  multiple parents, and completed process arrangement. No browser console errors
  were reported for that process walkthrough.
- September 10 release web build: passed. The dependency wasm dry-run and optional Cupertino
  font warnings remain; this verification targets the JavaScript build.
- Actual browser checks are distinct from production deployment or universal
  performance qualification.

## Defined boundaries

- Route and label optimization is bounded and heuristic. Infeasible or exhausted
  routes retain failure metadata; `LabelRoutingResult` reports remaining conflicts.
- Clearance is a preference in physically narrow corridors. It does not force
  node relocation. A straight connection may already satisfy the requested gap.
- Rendering is virtualized; topology, initial placement and routing still use the
  complete visible graph. Exact node sizes avoid initial widget measurement.
  Labels whose widgets have never been mounted cannot have measured dimensions.
- Default worker cancellation terminates native isolates and browser workers.
  Custom future executors only discard stale results. `LayoutRegistry` supports
  matching host/custom-worker codecs. Routing remains on the UI isolate.
- Force-directed placement uses bounded Barnes-Hut repulsion and indexed packing;
  theta zero selects exact repulsion. Constraints are explicit, not universal.
- Family adapters preserve union/child semantics; they are not an exhaustive
  genealogy convention engine. Container walls are opt-in for ordinary and bundled edges. Portal-constrained
  bundles preserve a shared stem and may use a junction instead of a straight bus.
- Archives are local persistence, not a concurrent collaboration protocol.
- Package naming and publication remain undecided. Nothing has been committed,
  pushed or published for the diagram by this work. The independent viewer 0.2.0 is published.

## Current program additions

- Exact rank constraints, source/sink/compact ranking, bounded local crossing
  refinement, regional layout and conservative routing-space reservation.
- Dependency-aware route caching, immutable shared-branch caching, accepted-solve
  checkpoints and incremental measured-label placement.
- Typed/directional/capacity ports, shape attachment, multiple labels and explicit
  nested boundary portals for ordinary connections.
- Polyline visibility routing and sampled quadratic spline routing with safe
  corner fallback when sampling or obstacle constraints cannot be satisfied.
- Shared path motion and safe route transitions; focused editors remain mounted
  under virtualization.
- DiagramEditor selection, clipboard, grouping, reparenting, guides and keyboard
  commands; a separate node-editor demonstration and workflow evaluator.

## Completed final feature integration

- `EdgeCrossings` supplies optional gaps and bridges. Decorated physical paths
  are reused by drawing, animation and editor picking; true shared junctions
  remain unchanged. Unsafe bridges fall back to actual gaps.
- Boundary-aware bundles keep a single shared prefix and route terminals through
  ordered nested portals. Their bus can reduce to a branch junction when portals
  diverge; failures retain `avoidedObstacles: false`.
- `LayoutRoutingCoordinator` evaluates placement, routes and reservations over a
  bounded pass budget, retains only improved candidates, preserves explicit pins
  and reports unresolved conflicts. `arrange` is explicit and atomic.
- `ReflectedLayout` reverses placement without reversing semantic edges or text.
  Automatic ports and shared branches handle reversed placement; authored ports
  and waypoints remain explicit choices.
- Nested clipboard copying preserves groups and handles unmeasured nodes. Final
  grid snapping no longer re-applies alignment pointer displacement.
- A Flutter-independent layout contract and compiled custom-worker example verify
  extension registration outside the built-in algorithm set.

Current package evidence: 224 tests passed. The three example tests pass including
Crossings preset switching. Analysis is clean. The final release build passed; browser checks observed
gaps, bridges, reflected process placement and coordinated arrangement, without
runtime errors in the final preview. Details are recorded in WORK_PROGRAM.md. The separate application's source/data has not been
modified or runtime-verified; APP_INTEGRATION.md explains the recommended settings.

### Level alignment

`LevelAlignment.start/center/end` is a shared controller and `LayoutRequest`
option, defaulting to center. Layered, tree (including leaf-grid rows), and
family layouts reserve each visual level's maximum flow-axis extent and align
smaller nodes inside it. Start/end follow reversed orientations. Family member
alignment composes with spouse-group alignment. Composed requests and worker
messages preserve the setting; circular/force layouts do not consume it.
The studio exposes a Level dropdown. Regression coverage checks all four
orientations, all three settings, mixed node sizes, family groups, leaf rows,
and protocol parity. The package suite passes 275 tests with the rebuilt worker.

### Logical diagram direction

Controller configuration now uses independent `GraphAxis` and `GraphFlow`
settings. Horizontal flow follows ambient Flutter `Directionality`; vertical
flow follows top/bottom. Existing scene mirroring is the single RTL conversion,
so ports, edges, hit testing, and text keep their established coordinate model.
The physical `GraphOrientation` remains read-only controller geometry and a
low-level layout/router contract. Headless resolution is explicit through
`resolveGraphOrientation`. Constructors, parent factories, studio controls,
sidebar controls, and migration guidance use the new API.

Verification: 279 package tests and nine example tests pass, scoped analysis is
clean, and the worker was rebuilt. New widget tests switch LTR/RTL/LTR live for
both axes and flows, select visual nodes, and reverse flow after mounting.

### Edge label route transitions

Labels now listen to the shared motion clock and derive their displayed position
from the same interpolated terminal route as the stroke painter. The solved
arc-length anchor and avoidance offset travel with that route; no independent
label tween or routing pass runs on animation ticks. Disabled/reduced-motion and
export paths retain final geometry. Added a widget regression for route-only
animation, checking intermediate label movement and final settling.
