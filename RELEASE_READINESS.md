# Dgramz alpha release preparation

**Not ready to host or publish.** The selected package name is `dgramz`, version
`0.1.0-alpha.1`. The independent viewer 0.2.0 is published and remains a separate
package. All requirements in `PRE_HOSTING_WORK.md` must be completed first.

## Last fully validated checkpoint — 2026-09-12

- Package suite: **331 tests pass**. Gallery suite: **37 tests pass**.
- Shared-inspector tests cover actual process/editor controls, imported values
  beyond slider defaults, deleted focus targets, and narrow-screen canvas space.
- Static analysis reports no issues; changed Dart sources are formatted and
  `git diff --check` passes.
- The rebuilt packaged JavaScript worker passes parity checks for ordinary routes,
  family branches and container boundaries. Actual attached-surface arrangement
  awaits routing and measured-label feedback and reuses accepted geometry.
- Native layout jobs omit application edge payloads and normalize measured sizes.
  Tests cover unsendable application resources and custom layout/router behavior.
- The combined Docusaurus documentation and Flutter gallery production build passes.
  Browser checks completed family and process arrangement. This is a limited
  walkthrough, not full input or large-scene acceptance.
- Reproducible worker load runs cover 100 nodes on native and compiled JavaScript,
  plus 250 nodes on native, with three samples each. Startup/transport are included
  and no routes reported obstacle failures. See `release/benchmarks/README.md` for
  timings and the precise headless scope; these are not browser frame benchmarks.
- A fresh staging snapshot passes all 331 package tests against hosted
  `custom_interactive_viewer` 0.2.0 without local overrides. Publication dry-run:
  **zero warnings**, 1 MB compressed archive. This validates the current source
  snapshot, not a published package or a committed release revision.
- Actual release-browser exploration covers 100 and 250 measured, labelled nodes.
  It exposed expensive repeated routing and label-search tasks. Accepted snapshots,
  incremental remote retries and cooperative label searches address those paths;
  final repeated performance qualification remains open. Intermediate observations
  are recorded in `release/benchmarks/2026-09-12-surface-exploration.json`.
- Mouse/touch tests verify node dragging and empty-space panning in both the plain
  diagram and node editor. The family repaint-loop regression is covered by gallery
  scene settling. These are synthetic input tests, not physical-device acceptance.

## Bounded optimization checkpoint — 2026-09-12

- Current package suite: **334 tests pass**. Gallery suite: **37 tests pass**.
- Per-stroke path/metric reuse and corner broad-phase checks are covered. Crossing
  clearance now invalidates when arrow size changes without rerounding base paths.
- Label candidate collision counting stops when its score cannot improve the
  incumbent. Both-order differential experiments preserve all 840 placements
  exactly and reduce aggregate solver time by 15–16% on those crowded fixtures.
- Full static analysis found only a test-helper super-parameter lint. It was
  corrected; analysis of the changed production and test files then passed.
- The focused release-browser harness built and completed the matched 100-node
  scene with zero reported conflicts. Arrangement measured 4.76 → 2.96 seconds;
  local edits 1.31 → 0.71 seconds. Pan P95 remains about 32 ms. These single samples
  do not qualify large-scene performance, physical input, or browser memory.
- Results and runtime source fingerprint are in
  `release/benchmarks/2026-09-12-bounded-optimization.json` and
  `release/qualification/2026-09-12-bounded-source.json`.
- The combined documentation/gallery artifact and hosted-dependency publication
  staging remain at the earlier checkpoint; they were not rebuilt for each
  optimization. Publication dry-run still needs refreshing, including the
  repository-only tool exclusions in `.pubignore`. Nothing was published.

This bounded batch stops here to preserve the user's weekly quota. The remaining
performance work is still open; unchanged pan latency and substantial host gaps
must be resolved and qualified before the interactive-performance gate can close.

## Camera lifecycle checkpoint — 2026-09-12

- Camera transforms reuse the scene child. Virtualization refreshes only when
  crossing half of the configured overscan reserve; zoom/resize refreshes its
  extent, and explicit viewport bounds retain their existing semantics.
- Settled labels reuse their canonical positions; fallback anchor computation
  is restricted to missing labels instead of repeated and discarded on redraw.
- **336 package tests and 37 gallery tests pass.** Changed-file analysis is clean.
  Tests cover transform movement without node/label rebuilding, buffer exit and
  re-entry, selection invalidation, and existing mouse/touch input behavior.
- Runtime fingerprint: `release/qualification/2026-09-12-camera-source.json`.
  Browser observations: `release/benchmarks/2026-09-12-camera-lifecycle.json`.
- At the prior 1422.2 × 800 logical viewport, median pan time measured 27.9 →
  16.4 ms, but P95 measured 32.1 → 37.9 ms; repeat pan P95 was 43.8 ms. Typical
  frames improve while tail latency remains unresolved. Arrangement and local
  edit settling are essentially unchanged. These single samples do not establish
  that every frame stays within budget. Browser performance qualification is open.
- Work stopped at 38% reported weekly quota consumed, below the user's 40% cap;
  the temporary browser viewport override was restored. Nothing was published.

## Settled animation checkpoint — 2026-09-12

- Settled edge animations skip obstacle scans that could only return the same
  final route. Active interpolation still checks node collisions. Counting-list
  regressions verify both the removed work and collision fallback behavior.
- The package suite passes **338 tests**; changed transition files pass analysis.
  The direction-switch test was then strengthened to clear prior selection and
  center the scene before tapping, eliminating false passes from offscreen taps.
  All six focused direction/transition tests pass after that test-only correction.
- No new browser timing claim: the existing timing harness disables edge
  transitions. The camera source manifest and browser artifact predate this
  production change; final release staging must incorporate it.
- Stopped at **39% reported weekly usage consumed**, below the 40% cap.

## Prepared scene lifecycle checkpoint — 2026-09-12

- Label measurement refreshes reuse matching prepared routes. Accepted arrangement
  geometry takes precedence over an older painted scene. Joint collision checks
  and rerouting remain active; routing budgets and quality weights are unchanged.
- Retained labels are translated when the canvas origin changes, then checked
  against current paths, nodes, physical strokes, and configured canvas bounds.
- **340 package tests and 37 gallery tests pass**; changed-file analysis and the
  release browser harness build pass. Regressions cover measurement-only reuse,
  endpoint movement invalidation, translated placements, obstacles and clamping.
- At a 464.2 × 511.1 logical viewport, the 100-node browser fixture measured
  arrangement 2709 → 2308 ms, local editing 606 → 371 ms, and pan P95 77 → 32 ms.
  Repeat pan P95 was 33 ms; all reported node/label conflicts were zero.
  These are individual observations; the baseline included diagnostic logging.
  They are not statistical qualification or comparisons to earlier wide viewports.
- Evidence: `release/benchmarks/2026-09-12-prepared-scene.json`; runtime fingerprint:
  `release/qualification/2026-09-12-prepared-scene-source.json`.
- Arrangement still exceeds the subsecond target, initial host stalls remain,
  and large-scene/device qualification is open. Combined hosting/publication
  artifacts remain at the earlier checkpoint. No release gate is closed.

## Zoom-dependent label visibility — 2026-09-12

- `EdgeLabelVisibility` is shared by Diagram and Genogram. Hidden labels are not
  constructed, measured or animated; cached geometry remains stable across zoom.
  Separate hide/show thresholds provide hysteresis. Exports include all labels.
- The gallery's common inspector exposes the option for diagrams and node editor.
  The package default retains all zoom levels; the gallery hides below 0.5 and
  restores at 0.6. Existing serialized gallery settings remain readable.
- Visible-label filtering uses relationship-ID set membership, and animation
  preparation shares one visible-label query without copying offscreen placements.
- The full package suite passes 341 tests; the additional initially-hidden-label
  regression and the zoom/export regression both pass in a subsequent focused run.
  Gallery tests: 37 passed. Changed-file analysis and diff whitespace checks pass.
- No new browser performance claim or refreshed combined hosting artifact. The
  prepared-scene source manifest predates these visibility changes.
- An experimental A* lower-bound precheck preserved all output in 27 differential
  runs across 40/100/250-node fixtures and three bend penalties, but generally
  slowed the native router slightly. It was discarded; routing source is unchanged.
- Still open: visible-first geometry scheduling, deferring invalid offscreen label
  calculations, full-scene algorithm optimization and the existing release gates.

## Indexed relationship preparation — 2026-09-12

- Port groups are sorted once per dependency batch; bundle readiness is indexed.
  Common immutable obstacle lists are shared. Incremental routing normalizes each
  shared obstacle snapshot once and compares each previous/current pair once.
- Reference comparisons preserve routing inputs, including port order and label
  exclusions. Added-obstacle tests retain selective route invalidation.
- Isolated 1,000-node fan-out preparation: 795–844 → 6–8 ms. Cached validation of
  1,000 routes against 1,000 shared obstacles: 503–541 → 2–4 ms. These Flutter VM
  measurements exclude fresh orthogonal routing and browser rendering.
- Final release-browser 100-node observation: local edit 286 ms, arrangement
  2308 ms, pan P95 32.9 ms, zero reported node/label conflicts. Earlier matched
  checkpoint: local edit 371 ms, arrangement 2308 ms. Arrangement remains open;
  single observations do not establish statistically qualified improvements.
- **347 package tests and 37 gallery tests pass**, changed-file analysis is clean,
  and the release performance harness builds. Evidence is recorded in the
  relationship-preparation, incremental-snapshots and indexed-surface benchmark
  files; runtime fingerprint: `release/qualification/2026-09-12-indexed-source.json`.
- Weekly usage: 45% consumed, below the authorized 50% ceiling. No release gate
  closed; combined hosting and publication artifacts remain at the older checkpoint.

## Remaining requirements

1. Complete browser/input qualification of the signed scene-coordinate changes.
2. Finish crowded-scene geometry and measured-label qualification.
3. Qualify background relationship/label routing under load. Arrangement integration,
   family branches, cancellation, and custom synchronous extensions are implemented;
   settled scenes also route automatically in the background; dragging remains incremental on the UI.
4. Qualify interactive performance, input latency, and browser memory against
   documented fixture-specific budgets.
5. Qualify the consolidated gallery inspector and shared surface for accessibility
   and input across target devices.
6. Finalize a reviewable source checkpoint, then repeat release checks against that
   exact revision. The migration has a committed baseline on `dgramz`; subsequent geometry changes
   remain uncommitted and need their own reviewed checkpoint.

## Hosting preparation

`dart tool/build_site.dart` builds documentation and the gallery into `doc/build`.
`DOCS_URL` and `DOCS_BASE_URL` configure the final host; the default path retains
this repository's existing `/org_chart/` location. No new repository or domain is
assumed. This artifact is for local review until the gates are complete.

The Pages workflow is manual and checks `release/readiness.json` before building
or deploying. Package publication uses the same gate. All gates remain incomplete;
`python3 tool/check_release_readiness.py` correctly refuses publication. No site
has been deployed and no Dgramz package has been uploaded by this work.
