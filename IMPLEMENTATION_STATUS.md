# Dgramz implementation status

`dgramz` version `0.1.0-alpha.1` is not published or ready to host. This is a
current capability summary, not a release certificate. `PRE_HOSTING_WORK.md`
defines the unfinished requirements; `RELEASE_READINESS.md` records validation.

## Latest native routing optimization

The router now certifies clear two-bend Manhattan optima and uses feasible
candidates to bound its existing search. The 250-node routing fixtures are about
2× faster in both the Dart VM and Dart-compiled worker. Placement and obstacle
safety are unchanged. Joint layout/label refinement has mixed outcomes: one
250-node fixture halves its time, while another spends longer refining and
reduces remaining conflicts from 31 to 5. Crossings and label conflicts are not
uniformly reduced. See `release/benchmarks/native-certified-route-bounds.json`
and the benchmark README for the complete measurements and limits. This does not
close full-arrangement performance qualification or release readiness.

## Architecture

One graph model, controller, scene surface, relationship pipeline, label solver,
and stroke representation serve the gallery's diagram types. Layout strategies
place measured rectangles. Relationship adapters describe ordinary links, shared
parent stems and family unions. Routers resolve those descriptions into geometry;
painting, animation, picking and crossings consume the resulting paths.

`arrange()` is the explicit coordinated full-scene operation. It evaluates bounded
placement/routing candidates and commits the best once. The attached surface now
awaits built-in background routing, including family dependencies and measured-label
rerouting passes. Accepted routes and labels are reused after arrangement. Custom
routers retain their synchronous overrides. Settled surfaces with at least 64
edges also route in the background (configurable with `backgroundRoutingThreshold`).
Drag-time incremental routing, Flutter measurement, and label placement/evaluation
remain on the UI isolate. Exports await settled background geometry.

| Area | Current behavior | Evidence |
| --- | --- | --- |
| Routing | Direction-aware orthogonal search; bounded scene refinement; hard-node safety before geometric cost; clearance-driven shared stems; authored waypoints | Routing/channel/branch suites; high-clearance fixtures in both orientations |
| Labels | Shared measured placement; bounded alternating label/route optimization; safety-first acceptance; explicit conflict counts; stable widget identity during culling | Crowded-label and joint-optimization fixtures |
| Zoom detail | Shared label hide/show thresholds with hysteresis; no hidden label widgets or measurements; exports restore labels; geometry is retained | Zoom, cold-start and export regressions |
| Visibility transitions | Departing nodes move toward the nearest visible ancestor; expansion starts there; zero-duration rendering is immediate | Collapse/expand widget fixture |
| Partial layout | `arrangeSubtree` fixes the root and outside nodes; bounded collision packing; shared-descendant rejection; atomic undo | Preservation, collision and rollback fixtures |
| Placement | Tree, layered, circular, radial, force, family, nested-group and constrained algorithms | Existing layout suites and native/compiled-worker parity |
| Background execution | Awaited placement and relationship routing during arrangement; family dependencies and container branches; cancellation, stale rejection and accepted-result reuse | Native, compiled-JS and attached-surface regressions; load measurements in `release/benchmarks` |
| Scene virtualization | Camera-derived or explicit viewport; nodes, labels, terminals, shared strokes, groups and ports culled; crossing routes retained; route caches survive panning | 1,000-node initial-mount fixture; no-reroute-on-pan fixture; offscreen movement and crossing-route checks |
| Export | Full visible scene temporarily mounted; newly visible labels measured before capture; virtualization restored afterward | PNG export fixture with previously unmounted labels |
| Editing and persistence | Transactions/undo, nested group projection, ports, reconnect/waypoint tools, versioned archives | Existing model, gesture, compound, persistence and widget suites |
| Example | Shared application shell; one organization connection-mode selector; async arrangement; subtree action; automatic virtualization | Complete example widget workflow and browser process scene |


## Native Dart arrangement architecture

`LayoutResult.geometry` and `ArrangementBackend` are engine-independent Dart
contracts for coordinating placement, routes and measured labels. They retain
cancellation, validation, measurement and route-reuse regression coverage. They do
not provide an ELK backend. The experimental ELK gallery adapter and vendor assets
have been removed: external engines are reference/benchmark tools only.

Native improvements retained include indexed layered crossing evaluation,
better cycle cuts, label visibility and preservation, worker reuse and safe local
route invalidation. The previously reported ELK browser timings are historical
external-engine results, not native Dgramz performance. A comparable native Dart
joint arrangement engine and its performance qualification remain unfinished.

Gallery routing dependencies now retain identity through selection/toolbar rebuilds.
Expensive label overlap placement and route-around-label refinement have separate
controls with the existing quality-preserving defaults.

## Shared behavior

- Signed document coordinates survive dragging, archives, history and partial
  layout. The viewer builder projects scene geometry into the paint canvas without
  rebasing document positions. Routes and labels contribute to bounds and export.
- Controller direction uses `GraphAxis` and `GraphFlow`; horizontal flow follows
  Flutter `Directionality`. Physical orientations remain the low-level geometry
  contract. `LevelAlignment` aligns differently sized nodes within a level in tree,
  layered and family layouts, including reversed flow.
- Marquee is an overlay above nodes and ports. Space temporarily enables camera
  panning. Touch, mouse and trackpad handling have synthetic regression coverage;
  that is distinct from physical-device qualification.
- Labels follow the same interpolated routes as edges. Changing animation duration
  clears transition history; reduced motion and export use settled geometry.
- Optional crossing gaps and bridges decorate shared physical paths. True junctions
  remain connected; an unsafe bridge becomes a gap. Drawing and picking use the
  same decorated geometry.
- Named ports support direction, type, capacity and shape attachment. Connection
  previews, reconnection, authored waypoints, selection, clipboard, alignment and
  grouping use shared editor tools and transactional history.
- Background layout requests carry topology and measured sizes, not application
  edge payloads. Browser extensions need matching host/worker codecs. Native
  custom layout objects must themselves be isolate-sendable.
- Gallery scenes share fixture import/export and tested extension recipes. The
  editor shares the same inspector and camera mapping as other scenes. The
  documentation and gallery build into one static artifact; deployment is gated.

## Boundaries and remaining qualification

- Routing and label optimization are bounded heuristics. Infeasible geometry and
  exhausted budgets retain explicit conflict metadata. Node clearance can relax
  in narrow corridors; it is not a guarantee of automatic node relocation.
- Virtualization culls rendering, not whole-graph computation. Exact node sizes can
  avoid offscreen node measurement. Native label measurement is viewport-driven;
  integrated arrangement measures every label before solving, reusing mounted
  widget dimensions and measuring missing labels offstage.
- Worker cancellation terminates default jobs. Custom future executors may only
  discard stale results. Successful packaged browser workers are reused with a bounded idle lifetime;
  custom worker URLs retain per-operation startup/transfer costs.
- Family adapters preserve union/child semantics without claiming every genealogy
  convention. Boundary-constrained bundles can use a junction when portals diverge.
- Force layout is bounded; archives provide local persistence, not collaboration.
- Larger interactive scenes, crowded measured-label cases, accessibility and
  physical input still require qualification before hosting.

The main migration is committed on `dgramz`. Subsequent geometry changes need a
reviewed checkpoint and fresh archive validation. The independent viewer 0.2.0 is
published; this does not publish Dgramz. Historical test counts and intermediate
agent reports are not current acceptance evidence.
