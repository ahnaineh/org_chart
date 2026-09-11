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

## 3. Extend background geometry execution

Worker placement and a public built-in routing execution API are implemented.
`startRouting`/`RoutingScheduler` use the packaged browser worker or a native
isolate, terminate cancelled jobs, discard superseded results, and expose transfer
size and elapsed time. Six regression tests cover JSON round trips, compiled JS
parity, native cancellation, stale results, result identity validation, and shared obstacle payloads.

**Still required:** integrate background routing into the shared relationship and
measured-label pipeline, including family branches, qualify transfer/latency under
load, and preserve synchronous custom-router extension behavior. Flutter widget
measurement necessarily remains on the UI isolate.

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

**Still required:** consolidate inspectors and complete accessibility, keyboard,
touch, and desktop-input qualification across the shared surface.

## Release boundary

The selected name is Dgramz (`dgramz`), version `0.1.0-alpha.1`; imports and
metadata are migrated. Before publishing the alpha: validate the final archive, run package/example tests and
worker parity checks, build documentation and browser assets, and review the
migration guide against the public API. A successful build is not proof that every
roadmap item is complete. The viewer's separate publication does not publish the
diagram package.
