# Viewer release and diagram playground program

User authorization: redesign and fix the independently published viewer through
release, then rebuild the diagram gallery and documentation. Publication of the
viewer is authorized; no release is claimed until pub.dev confirms it.

## Sequence and acceptance gates

1. Audit current camera, input, lifecycle, bounds and publishing baseline.
2. Separate stable world camera coordinates from finite child rendering; support
   negative coordinates, free/explicit/content bounds, consistent conversion,
   fit/reveal and interruption-safe animation through common camera operations.
3. Regress mouse, touch, trackpad, wheel, keyboard, mixed input, gesture ownership,
   RTL, resize, controller replacement, cancellation and invalid numeric inputs.
4. Integrate diagram placement, drag, route, labels, culling, export and camera
   behavior without rebasing document positions at zero.
5. Viewer docs, examples, migration, SDK constraints, version, publication dry-run,
   source review and actual release verification. Authentication may require user
   participation; other work continues while external release access is blocked.
6. Rebuild diagram playground: shared gallery shell and inspectors, domain scenes,
   adversarial fixtures, diagnostics, reproducible save/load and documentation.
7. Final package/widget tests, analysis, worker parity and web/browser checks.

## Current evidence

- Viewer local version: 0.1.0; pub.dev accepted the upload on 2026-09-11.
- Camera conversions include child-size-dependent alignment origin/offset.
- Finite child layout uses OverflowBox and directional Transform alignment.
- Existing viewer modifications include browser scale signal and pinch anchoring.
- Both checkouts contain prior work; preserve it. Viewer has many content-neutral
  executable mode changes; do not reset or stage those as source edits.

## Status

Viewer scene-camera API, signed bounds, controller lifecycle and unified animation
ownership implemented. All 19 viewer tests and full analysis pass. Earlier diagram
integration checks passed (279 package tests and 9 example tests). External-browser
trackpad zoom confirmed by the user; Codex-preview behavior is excluded by agreement.

Pub.dev confirmed successful upload of 0.1.0 after renewed OAuth authorization. Gallery entry point now exposes six focused scenes with responsive cards. The
shared playground toolbar uses actual layout constraints, preserves its back
button on narrow screens, and bounds/scrolls controls to retain graph space.
Automatic diagram fit handles small viewports with adaptive padding.

Validation: viewer 19 tests and analysis; diagram 277 tests passed against the
published dependency, with two worker cases initially blocked by an omitted
helper in the temporary test copy. After restoring the helper, all 12 tests in
that worker file passed. Gallery 10 tests pass, including narrow-screen Family
navigation and return. Documentation production build passes after repairing
image/document links and controller lifecycle examples.

Remaining: signed-scene diagram rendering/hit-testing/labels/culling/export
integration; deeper gallery consolidation and reproducible fixture workflows.
These are not implied complete by the viewer release or gallery landing page.
