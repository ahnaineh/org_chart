# Dgramz release readiness

**Not ready to host or publish.** The package is `dgramz` version
`0.1.0-alpha.1`. The independently published viewer 0.2.0 does not publish
Dgramz. All requirements in `PRE_HOSTING_WORK.md` remain mandatory.

## Current evidence

Evidence is scoped to its source snapshot. Earlier counts and intermediate timings
are historical; they do not certify the current dirty checkout or final archive.
Detailed experiments, environment notes and source fingerprints live in
[`release/benchmarks/README.md`](release/benchmarks/README.md) and
`release/qualification/`.

| Checkpoint | Verified result | Boundary |
| --- | --- | --- |
| 2026-09-12 release staging | 331 package tests, 37 gallery tests, clean analysis, combined docs/gallery build, publication dry-run with no warnings using hosted viewer 0.2.0 | Predates subsequent geometry changes; repeat against the final source revision |
| 2026-09-19 joint arrangement integration | 366 package tests, 41 gallery tests, five additional focused joint-result regressions; analysis, 13 documentation examples, Docusaurus and browser harness builds passed | Integration checkpoint, not current release certification |
| 2026-09-19 pre-removal integration checkpoint | 410 package tests, 50 gallery tests, 13 opt-in official-worker tests; analysis, 13 documentation examples and Docusaurus build passed | Local dependencies; hosted-dependency archive and broader interactive qualification remain open |
| Browser worker reuse | Warm reuse, concurrency, cancellation and failure recovery verified in a real browser | Custom worker URLs keep per-job lifetimes; large-scene input and memory acceptance remains open |
| Removed external-engine browser experiment | 100-node arrangement 2858 → 720–739 ms; 250-node arrangement 29020 → 1067 ms; reported crossings zero; area 1.09× / 1.88× the baseline | Small matched observational samples, on-demand measured labels, independent routes only; not a general latency guarantee |

**Runtime boundary: native Dart only.** The ELK adapter, vendor worker and gallery
option have been removed. Historical ELK results above are external-engine
comparison evidence; they do not qualify native Dgramz performance. The generic
Dart arrangement/measurement infrastructure is retained, while a competitive
native joint algorithm and its browser measurements remain open.

Removal verification: 38 native gallery tests passed, scoped analysis and all 13
Dart documentation examples passed, and gallery/Docusaurus production builds
succeeded. The rebuilt gallery contains no ELK assets or trial controls.

## Acceptance work before hosting

Keep `release/readiness.json` incomplete until each requirement has reviewable
evidence for the final source snapshot.

| Requirement | Acceptance needed |
| --- | --- |
| Scene coordinates | Browser walkthrough of negative coordinates, signed moves, camera stability, RTL, fitting and full-scene export; distinguish synthetic gestures from physical-device input |
| Crowded geometry | Measured-label fixtures with close nodes, overlapping clearance, parallel links, cycles/cross-links, shared family stems and nested groups; inspect route/label/node conflicts and geometric compactness |
| Background geometry | Cold start and explicit arrangement under load; stale-result rejection, cancellation, failure recovery and unsupported backend combinations; retain family and custom-router semantics |
| Interactive performance | Repeatable first-display, arrangement, local-edit, pan/zoom, frame-tail and memory measurements with fixture sizes, viewport, environment and measurement scope recorded |
| Gallery and extensions | All six scenes: responsive controls, keyboard/accessibility, inspector, fixture round-trip, editing, arrangement and export; real input walkthrough on target devices |
| Release validation | Reviewed source checkpoint; complete package/gallery suites and worker parity; executable documentation examples; combined site build; hosted-dependency staging and publication dry-run; verify archive contents |

An integrated backend is accepted only when placement, routes and measured labels
survive controller commit and shared rendering without a second engine silently
replacing its geometry. Its limitations must be explicit. It must not flatten
family unions or group-boundary semantics to claim support.

## Releasing the reviewed snapshot

1. Record the exact source revision and clear all mandatory acceptance rows with
   their evidence. Do not substitute a successful build for behavioral acceptance.
2. Run package and gallery tests, analysis, documentation examples and worker
   parity against that revision. Rebuild packaged worker assets when their source
   changes.
3. Build the combined site with `dart tool/build_site.dart`. Check the actual
   configured base path and gallery navigation in the built artifact.
4. Stage with hosted dependencies and no local overrides, then repeat tests and
   `dart pub publish --dry-run`. Inspect files, metadata, license and migration
   examples in the archive.
5. Run `python3 tool/check_release_readiness.py`; deployment and publication remain
   gated until every requirement has evidence and is explicitly marked complete.

`DOCS_URL` and `DOCS_BASE_URL` configure hosting. The default path is `/org_chart/`;
no new repository or domain is assumed. The Pages workflow is manual and checks
the same readiness gate as package publication. Local builds do not deploy or
upload the package. Nothing in this checklist authorizes declaring an unfinished
gate complete.
