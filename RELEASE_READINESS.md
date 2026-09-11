# Dgramz alpha release preparation

**Not ready to host or publish.** The selected package name is `dgramz`, version
`0.1.0-alpha.1`. The independent viewer 0.2.0 is published and remains a separate
package. All requirements in `PRE_HOSTING_WORK.md` must be completed first.

## Current scene-coordinate checkpoint — 2026-09-11

- The viewer builder now renders signed document positions through a stable scene
  projection. Routes and labels contribute to canvas bounds and export waits for
  settled geometry. Subtree recovery honors all four physical orientations.
- Package suite: 301 tests pass; gallery suite: 32 tests pass. New coverage includes
  signed archive/history, LTR/RTL camera stability, route-inclusive PNG dimensions,
  and marquee selection beginning outside the content rectangle.
- Packaged worker and combined documentation/gallery build pass. The editor loads
  in the browser and responds to mouse panning. This is not full input or large
  interactive scene qualification.
- The clean staged publication check below predates these source changes and must
  be repeated before publication.

## Earlier archive and documentation checkpoint — 2026-09-11

- Full package suite: 289 tests pass, including routing feasibility and compiled
  JavaScript parity. The suite also passes in a clean temporary staging copy
  against the hosted `custom_interactive_viewer` 0.2.0, without local overrides.
- Gallery/example suite: 32 tests pass. The final bounded-column grid change also
  passes its 13 orientation/alignment/empty-input cases.
- Flutter analysis: no issues. Dart formatting and `git diff --check` pass.
- Custom layout worker compiles and passes the Node worker transport harness.
- Documentation: Docusaurus 3.10.2, React 19.3.0, TypeScript 7.0.2; typecheck and
  production build pass. All 11 standalone Dart guide examples analyze. Extension
  recipes embed example source covered by the example suite.
- Browser review: homepage and guides checked in light/dark and narrow layouts;
  the final extension guide renders its actual Dart source. The gallery loads
  from the combined static artifact and restores its process fixture.
- Publication dry run in a clean staging copy: 0 warnings, 1 MB compressed archive.
  The stale 20 MB preview GIF is excluded. This is archive qualification only, not
  a publication or proof that the unfinished implementation gates are complete.

## Remaining requirements

1. Complete browser/input qualification of the signed scene-coordinate changes.
2. Finish crowded-scene geometry and measured-label qualification.
3. Integrate background routing into shared relationships and label optimization,
   including family branches; preserve custom synchronous extension behavior.
4. Qualify interactive performance, input latency, and browser memory against
   documented fixture-specific budgets.
5. Finish gallery inspector consolidation and input/accessibility qualification.
6. Finalize a reviewable source checkpoint, then repeat release checks against that
   exact revision. The working repository contains the existing uncommitted
   migration; its direct dry run warns about modified/ignored tracked files.

## Hosting preparation

`dart tool/build_site.dart` builds documentation and the gallery into `doc/build`.
`DOCS_URL` and `DOCS_BASE_URL` configure the final host; the default path retains
this repository's existing `/org_chart/` location. No new repository or domain is
assumed. This artifact is for local review until the gates are complete.

The Pages workflow is manual and checks `release/readiness.json` before building
or deploying. Package publication uses the same gate. All gates remain incomplete;
`python3 tool/check_release_readiness.py` correctly refuses publication. No site
has been deployed and no Dgramz package has been uploaded by this work.
