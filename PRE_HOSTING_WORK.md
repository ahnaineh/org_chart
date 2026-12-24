# Dgramz pre-hosting work

All five slices below are required before hosting or publishing Dgramz.
None is complete merely because its documentation or build exists. Track evidence
and remaining work here; do not present these requirements as a public roadmap.

## 1. Complete the scene-coordinate integration

Utilize the viewer's scene-builder API throughout diagram rendering. Support
negative node coordinates consistently in dragging, archives, labels, route
geometry, hit testing, culling, fitting, and export. Content changes must not
rebase document positions or shift the camera unexpectedly. The viewer 0.2.0
release provides the camera API. The diagram now uses that builder with a stable
scene-to-canvas projection. Signed moves, RTL projection, archive/history,
route-aware canvas bounds, and PNG export have regression coverage. Partial
layout recovery also respects reversed flow and negative anchors. Browser/input
qualification remains required before closing this slice.

## 2. Strengthen crowded-scene geometry

Expand adversarial fixtures for overlapping clearance regions, nested containers,
shared connections, parallel edges, and multiple labels. Improve placement and
routing coordination using measured labels and explicit remaining-conflict
reports. Preserve pins and unaffected geometry during local changes. Existing
coordination and routing work is bounded; this slice extends its quality and
coverage rather than introducing those features for the first time.

Local search domains, indexed congestion checks, and feasibility preservation
improve the 100-node fixture from 13.16 s to 0.813 s median routing, with zero
reported obstacle failures in the updated run. `release/benchmarks` records the
limited headless scope; larger interactive qualification is still required.

Joint optimization now measures route/node collisions even when labels are disabled
or not yet measured. Route-only scenes can accept safety-improving detours and
retain explicit conflict counts when no improvement is possible. Regressions cover the previous zero-conflict shortcut and shared physical paths.
Label placement now considers foreign painted routes and preserves node-safe
candidates when its bounded search cannot avoid every route. Labels avoid overlaps
by default and can extend beyond node bounds into the signed scene.

## 3. Extend background geometry execution

Worker placement and a public built-in routing execution API are implemented.
`startRouting`/`RoutingScheduler` use the packaged browser worker or a native
isolate, terminate cancelled jobs, discard superseded results, and expose transfer
size and elapsed time. Six regression tests cover JSON round trips, compiled JS
parity, native cancellation, stale results, result identity validation, and shared obstacle payloads.

The attached surface's `arrange()` now awaits relationship routing and the routing
passes of measured-label optimization, including family dependencies and container
boundaries. It reuses accepted geometry after placement, cancels obsolete jobs,
and preserves synchronous custom-router overrides. Native layout transport strips
application payloads and normalizes measured sizes. Regression tests cover actual
surface arrangement, cache reuse, asynchronous label feedback, custom extensions,
resource isolation, cancellation, and compiled family-branch parity.

**Still required:** finish larger interactive latency qualification. Actual
browser runs and candidate-owned incremental routing are now implemented. Settled scenes route automatically in the background at a configurable threshold
(default 64 edges), including initial rendering. Drag-time incremental geometry,
widget measurement, and label placement/evaluation remain on the UI isolate. This integration does
not close the interactive performance gate.

Native Dart joint arrangement and first-display performance remain open.
The removed ELK experiment demonstrated a reference approach, but its timings do
not satisfy Dgramz's native-runtime acceptance requirements. Preserve the Dart
measurement, cancellation and route-reuse infrastructure while implementing and
profiling the native engine.

## 4. Qualify larger interactive scenes

Current virtualization culls rendering; it does not make initial placement and
routing viewport-local. Add reproducible performance budgets covering first
layout, incremental edits, label measurement, panning, and memory. Report fixture
size and environment with results instead of universal node-count guarantees.

## 5. Finish the gallery and extension guidance

Gallery-only example selection and the current API guides are implemented.
All six scenes now share a JSON fixture dialog. Fixtures round-trip document
geometry, topology, collapse/selection state, and relevant presentation settings.
Seven new example tests cover all six scenes plus the appearance codec; invalid
input is rejected without replacing the fixture.

Executable extension recipes now include a variable-size grid strategy and an
atomic selection-alignment command; the guide embeds the tested source. The grid
honors physical orientation and level alignment and has a custom worker codec.

Every scene now uses the shared inspector, including the node editor. Camera
configuration is mapped in one place, editor fixtures include appearance settings,
and regression tests exercise real controls in both surfaces. Imported values
outside default slider ranges and deleted focus targets no longer break the panel.
The gallery zoom floor allows fitting the family scene on narrow screens. Shared
responsive controls collapse on small screens, with regression coverage for canvas
space and expansion in both the editor and process scene.

Mouse and touch gesture tests now cover both diagram/editor surfaces; gallery
regressions cover shared inspectors and responsive navigation. **Still required:**
finish the release-browser accessibility and input walkthrough.

## Release boundary

The selected name is Dgramz (`dgramz`), version `0.1.0-alpha.1`; imports and
metadata are migrated. Before publishing the alpha: validate the final archive, run package/example tests and
worker parity checks, build documentation and browser assets, and review the
migration guide against the public API. A successful build is not proof that every
roadmap item is complete. The viewer's separate publication does not publish the
diagram package.
