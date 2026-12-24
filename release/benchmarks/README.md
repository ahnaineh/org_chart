> Runtime policy: Dgramz ships Dart algorithms only. ELK is an external research
> reference. The ELK browser adapter and gallery option described in historical
> entries below were removed; those timings are not native package improvements.
> Node reference scripts remain repository-only and require a separately supplied
> ELK installation. Native-runtime performance qualification remains open.

# Geometry and worker measurements

## Native route-bound optimization (2026-09-19)

`native-certified-route-bounds.json` records the latest bounded optimization
trial. Clear two-bend Manhattan routes are accepted immediately only when their
cost meets a proven lower bound after evaluating the zero/one-bend alternatives.
Other feasible candidates tighten the existing A* upper bound. Obstacle checks,
clearance, penalties and search/refinement budgets are unchanged.

| Routing-only fixture | Dart VM median before → after | Dart-compiled worker median before → after |
| --- | --- | --- |
| 100-node tree | 266 → 175 ms | 585 → 391 ms |
| 100 nodes with cross-links | 327 → 207 ms | 1,054 → 398 ms |
| 250-node tree | 1,609 → 734 ms | 3,401 → 1,517 ms |
| 250 nodes with cross-links | 1,814 → 829 ms | 4,016 → 1,974 ms |

Each routing fixture has one warmup and three samples. Worker measurements use
Node worker_threads running the Dart-compiled worker, not browser frame timings.
Node positions are identical and independent geometry checks find zero node
intersections before and after. The weighted route objective improves across
these fixtures; overlaps and contacts decrease, while crossings increase.

The larger joint pipeline includes placement, measured labels, routing and two
label-refinement passes. It is **not** the attached surface's full outer
arrangement coordinator. These are single observations after small-fixture warmup:

| Joint fixture | Before → after | Remaining conflicts before → after |
| --- | --- | --- |
| 100-node tree | 2.54 → 2.64 s | 0 → 1 |
| 100 nodes with cross-links | 3.62 → 2.83 s | 5 → 3 |
| 250-node tree | 20.55 → 10.27 s | 2 → 3 |
| 250 nodes with cross-links | 10.84 → 15.37 s | 31 → 5 |

The last case performs three routing calls instead of two: the faster initial
routes change refinement's trajectory. Do not describe this as a universal
arrangement speedup or as complete label-conflict resolution. No browser visual
acceptance was performed in this trial. The package suite passed 412 tests.

Reproduce the current native measurements:

```sh
dart run tool/benchmark_route_bounds.dart /tmp/native-route-bounds.json
flutter test tool/benchmark_joint_routing.dart --reporter expanded \
  --dart-define=BENCH_OUTPUT=/tmp/native-joint-routing.json
```

A sweep-based congestion-cost index was also evaluated and removed: it helped
VM timings but slowed the compiled worker. It is not part of the implementation.

## Earlier geometry measurements

Reproduce from the repository root after `flutter pub get`:

```sh
dart --packages=.dart_tool/package_config.json tool/benchmark_geometry.dart 100 5
dart --packages=.dart_tool/package_config.json tool/benchmark_geometry.dart 250 5
```

The JSON files retain environment details and individual samples. Measurements
come from the same Linux machine using Dart 3.11.4, native JIT, and the deterministic
`variable-size-ternary-with-cross-links-v1` fixture. The baseline precedes local
search domains, indexed congestion scoring, feasibility preservation, and shared
obstacle encoding. The final measurements include those changes.

| Fixture | Routing median | Requests | Reported unavoided routes |
| --- | ---: | ---: | ---: |
| Baseline, 100 nodes / 108 edges | 13.16 s | 334,508 bytes | 20 |
| Updated, 100 nodes / 108 edges | 0.813 s | 36,853 bytes | 0 |
| Updated, 250 nodes / 272 edges | 5.762 s | 92,931 bytes | 0 |

The 100-node runs contain five samples. The 250-node run contains **one sample**;
its percentile fields are not statistical estimates. This is evidence of a
specific improvement, not an interactive latency or memory guarantee. The RSS
measurement covers the whole Dart process, including its VM and compiler.

The benchmark checks routing protocol round-trip parity. The 100-node regression
also independently checks every route against node interiors and verifies
orthogonal segments. These checks do not prove minimum clearance everywhere,
optimal crossings, or label feasibility.

## Qualification still required

Browser worker startup/transport, widget measurement, label optimization, input
latency during computation, pan/zoom frame times, incremental edit times, and
browser memory remain separate requirements. No performance release gate is
closed by these files. Establish budgets with representative gallery fixtures and
record a final source revision before using measurements as release evidence.

## Worker transport qualification, 2026-09-12

The same benchmark accepts `native` and `javascript` backends:

```sh
dart --packages=.dart_tool/package_config.json tool/benchmark_geometry.dart 100 3 native
dart --packages=.dart_tool/package_config.json tool/benchmark_geometry.dart 250 3 native
dart --packages=.dart_tool/package_config.json tool/benchmark_geometry.dart 100 3 javascript
```

These runs include startup, transport and result decoding. Each contains three
samples and passes direct-protocol path parity; all report zero unavoided routes.
JavaScript runs the compiled shipped artifact in Node worker_threads, not a browser.

| Backend / nodes | Routing median including transport | Largest sampled host timer gap |
| --- | ---: | ---: |
| native-100 | 472.5 ms | 15.5 ms |
| native-250 | 3190.9 ms | 22.7 ms |
| javascript-100 | 1238.2 ms | 18.6 ms |

A 5 ms timer on the host continues ticking during remote work. Its maximum gap
helps detect accidental host blocking during dispatch/decoding; it is not a Flutter
frame, input-latency or browser-memory measurement. Encoding is reported separately
and occurs before this timer starts. RSS includes the host VM and native isolates,
but excludes the Node child process. These results do not close the interactive
performance gate or qualify the complete measured-label pipeline under load.

## Actual surface exploration

`example/tool/qualify_surface.dart` runs the labelled scene in Flutter release
mode, measures initial settling, coordinated arrangement, a local edit, and camera
frames, and displays JSON. Build with `flutter build web --release
-t tool/qualify_surface.dart` from `example`, serve its output, and use **Run
qualification**. Keep the tab visible; the record includes visibility at start/end.

`2026-09-12-surface-exploration.json` records exploratory measurements that exposed
full-scene retry costs and long label-placement tasks. They are intermediate,
single-sample observations at a narrow viewport and do not close the release gate.
The newer implementation also yields inside label candidate searches; final
qualification must use that implementation and record repeat runs at fixed
viewport sizes without competing builds.


## Bounded optimization checkpoint

`2026-09-12-bounded-optimization.json` records an isolated label-search change:
collision counting stops once a candidate provably cannot improve the incumbent.
The winning score and candidate ordering remain unchanged. A temporary reference
solver comparison checked all positions, rotations and bounds for 840 labels in
24 crowded fixtures, in both execution orders. Both comparisons matched exactly;
aggregate solver time decreased by 15–16% in the Flutter test VM.

A matched 100-node release-browser observation at a 1422.2 × 800 logical viewport
changed arrangement from 4759.9 to 2962.4 ms and local-edit settling from 1309.6 to
709.4 ms, with zero reported conflicts. Pan P95 was essentially unchanged
(31.6 → 32.1 ms). These are individual observations, not repeated statistical
qualification. The runtime fingerprint is in
`../qualification/2026-09-12-bounded-source.json`; the earlier source manifest
remains a historical checkpoint. Rendering caches were also regression-tested,
including arrow-size changes invalidating crossing clearance. No release gate
is closed by this checkpoint.


## Camera lifecycle checkpoint

`2026-09-12-camera-lifecycle.json` records retaining scene widgets across camera
transforms, using the existing overscan reserve before virtualized scene refresh,
and restricting fallback label placement to missing canonical positions.

At the same recorded 1422.2 × 800 viewport as the previous bounded checkpoint,
median pan latency measured 27.9 → 16.4 ms, but P95 measured 32.1 → 37.9 ms.
A repeat pan measured 16.1 ms median and 43.8 ms P95. Typical frames improved;
expensive frames remain, so this does not close the performance gate. Arrangement
and local-edit settling stayed near 3 seconds and 710 ms. Intermediate narrower
viewport observations are recorded separately and are not matched comparisons.
The source snapshot is `../qualification/2026-09-12-camera-source.json`.

## Prepared scene lifecycle checkpoint

`2026-09-12-prepared-scene.json` records measured-label updates reusing prepared
routes and retained labels surviving canvas-origin changes. Safety checks remain
active. At a 464.2 × 511.1 logical viewport, local editing measured 606 → 371 ms,
arrangement 2709 → 2308 ms, and pan P95 77 → 32 ms (repeat: 33 ms), with zero
reported node/label conflicts. The baseline used temporary diagnostic logging;
these single observations do not establish statistical performance guarantees.
The source snapshot is `../qualification/2026-09-12-prepared-scene-source.json`.
All 340 package tests and 37 gallery tests pass. Large-scene, memory and device
qualification remain open; no release gate is closed.

## Relationship indexes and shared obstacle snapshots

`2026-09-12-relationship-preparation.json` isolates relationship preparation using
an instrumented straight router. Routing requests match the pre-change reference,
including geometric port order and obstacle exclusions. For the 1,000-node fan-out
fixture, preparation fell from 795–844 ms to 6–8 ms. The ternary fixture fell from
43–62 ms to 7–14 ms. Each connection group is sorted once, bundle readiness is
indexed, and common obstacle lists are shared instead of copied per edge.

`2026-09-12-incremental-snapshots.json` isolates cached-route validation. With
1,000 stable routes and 1,000 shared obstacles, validation fell from 503–541 ms
to 2–4 ms. Each shared obstacle snapshot is normalized and compared once; physical
collision checks for added obstacles still invalidate affected routes. These are
Flutter test VM observations with JIT effects, not fresh orthogonal routing or
browser timings. The final source fingerprint is
`../qualification/2026-09-12-indexed-source.json`.

## Channel-routing feasibility experiment — 2026-09-19

`2026-09-19-channel-prototype.json` is the historical, single-run experiment
using channel midpoints without lane allocation. Its ports and quality were not
comparable with production routing; do not use its speedups as release claims.

The follow-up lives under `tool/experiments/`, outside the production library.
`dart run tool/benchmark_channel_prototype.dart [rank-spacing]` compares lane
allocation with equivalent distributed ports and reports geometry quality.
`flutter test tool/qualify_channel_trial.dart --reporter expanded` additionally
runs variable-size layered placement, actual text measurement, and the existing
joint label/routing optimizer with two allowed refinement passes. It writes
`/tmp/dgramz-channel-full-trial.json`. The 30-node fixtures warm the VM; each
100/250-node case has three samples, with and without extra graph connections,
at existing and channel-reserved rank spacing.

Both routers receive identical placement, ports, labels and optimization options
within each comparison. Reserved-space runs report their preliminary planning
cost separately; add it to the pipeline time when comparing with normal spacing.
These are Flutter test VM results with test fonts, not browser, widget,
transport, animation, or complete `Diagram.arrange` measurements.

The channel planner preserves explicit facing ports, assigns separate horizontal
tracks, and falls back for unsupported requests or blocked/undersized channels.
It is intentionally not exported, registered in the worker codec, or enabled in
the gallery. It is not yet a general routing replacement: shared-port routing,
side ports, loops, feedback, and waypoints use the existing router. Pairwise lane
constraints and ordering are experimental, and clearance along vertical stems is
not independently certified by the channel planner.

### Full measured-label trial result

`2026-09-19-channel-full-trial.json` records 48 observations (three per scenario).
Median times below include placement, initial routing, text measurement and the
joint label solver. The candidate total **also includes** the separate preliminary
space-planning probe, rather than hiding that cost. Both algorithms are compared
at each spacing in the raw file; this table shows the practical existing-spacing
baseline versus the candidate with additional reserved space.

| Nodes / fixture | Existing pipeline | Channel pipeline + planning | Diagram height increase |
| --- | ---: | ---: | ---: |
| 100 / tree | 2.332 s | 0.511 s | 2.92× |
| 100 / cross-links | 3.469 s | 0.904 s | 3.01× |
| 250 / tree | 21.270 s | 6.938 s | 6.74× |
| 250 / cross-links | 11.111 s | 10.778 s | 7.52× |

All recorded runs retained zero node-route and label-placement conflicts. Those
fields do not include routes crossing somebody else's label.
`2026-09-19-channel-quality-replay.json` records a separate one-sample replay
with the optimizer's complete `remainingConflicts` count. The reserved-space
channel cases have zero remaining conflicts except the 250-node cross-link
fixture, which retains one route/label conflict. At normal spacing, both routers
leave conflicts in some fixtures; the candidate is not uniformly better.
At unchanged spacing, the 250-node cross-link candidate was **slower**: 21.43 s
versus 11.11 s. Initial routing alone can become much faster with large channels,
but that does not establish a full-pipeline speedup or acceptable compactness.

**Decision: do not promote this router to production.** The existing rank packing
creates long cross-axis spans; separating those spans requires excessive space.
A simple bottom-up parent-median alignment pass was also tried and did not reliably
reduce lane requirements. The next architecture must coordinate node coordinates,
long-edge segments, ports, channel capacity and measured label space before final
paths. It should expose the plan separately, so determining capacity does not
itself run a complete fallback router. Arbitrary manual geometry should retain
the general router. Replacing only path search is insufficient on these fixtures.

This conclusion closes the experiment, not the performance release gate. These
VM results must not be compared numerically with the previous release-browser
arrangement timings. No gallery router, public API, or worker protocol was changed.

Reproduce the quality replay with `flutter test tool/qualify_channel_trial.dart
--dart-define=CHANNEL_SAMPLES=1 --reporter expanded`. It writes the same temporary
output path; preserve earlier timing data before rerunning. The optional
`--dart-define=CHANNEL_ALIGN=true` enables the experimental median-alignment pass.
Its routing-only rejection check is recorded in
`2026-09-19-channel-alignment-probe.json`, reproduced with
`dart run tool/benchmark_channel_prototype.dart 90 align`. It is not a
measured-label result or a qualified general coordinate-assignment algorithm.

Six focused tests passed for orientation transforms, explicit port preservation,
orthogonal paths, deterministic input reordering, waypoint delegation and blocked
channel fallback. Focused static analysis was clean. No browser trial was run
for the rejected router, and existing release gates remain open.

## ELK reference comparison — 2026-09-19

This experiment uses **elkjs 0.12.0** in an isolated temporary npm installation;
Dgramz has no new runtime dependency. The reference input comes from the same
100/250-node ternary-tree and cross-link fixtures as the channel trial. Flutter
`TextPainter` measures `Relation <edge ID>` using the test font. Both engines get
the same node and label sizes and distributed south/north port coordinates.
ELK uses `FIXED_POS` ports, orthogonal routing, center inline labels, 35 px node
spacing, 90 px minimum rank spacing, 16 px edge/node spacing and 12 px edge spacing.
These spacing knobs are not identical optimization objectives or a fixed output
size. Dgramz uses its existing longest-segment label preference and two refinement
passes; ELK integrates center labels into layout. Labels include text as well as
measured dimensions: an initial adapter omitted text and ELK did not place those
labels. The independent checker caught that failure; those timings are discarded.

`2026-09-19-elk-reference.json` contains five warmed ELK samples per fixture and
one fresh Dgramz baseline sample. Both engines first run the 30-node fixtures.
ELK times include graph adaptation, integrated placement/routing/label positioning
and output normalization, but exclude module initialization and already-completed
text measurement. Initialization is recorded separately. Dgramz times similarly
exclude text measurement. **Node/V8 and Flutter test VM are different runtimes:**
these results establish a useful external reference, not a controlled speedup
factor or release-browser latency. No UI, transport, rendering or animation is
included. The original multi-sample Dgramz trial remains available separately.

| Fixture | ELK median | Dgramz fresh sample | Crossings: Dgramz → ELK | ELK / Dgramz area |
| --- | ---: | ---: | ---: | ---: |
| 100 / tree | 80.8 ms | 2427.6 ms | 607 → 0 | 1.65× |
| 100 / cross-links | 105.3 ms | 3667.8 ms | 703 → 110 | 3.08× |
| 250 / tree | 132.8 ms | 21194.1 ms | 3331 → 0 | 2.05× |
| 250 / cross-links | 212.3 ms | 10975.1 ms | 3405 → 960 | 5.81× |

The Brandes–Köpf placement configuration has zero checked node overlaps,
node-route intersections, label-node or label-label overlaps, routes crossing
other labels, diagonal segments, or port errors. Nonincident node clearance at
16 px also passes. Label checks use 4 px inflation; these are numerical geometry
checks, not rendered stroke, arrowhead or corner-radius certification. Output
geometry is identical across the five repetitions for each fixture. Cross-link
fixtures still have edge crossings; all-scene crossing optimality is not claimed.

A second `NETWORK_SIMPLEX` placement configuration reduces cross-link scene area
(to 1.86× and 2.49× baseline), but takes median 267 and 1404 ms, respectively. It
also shifts 14/34 target endpoints by about 0.333 px relative to requested fixed
fractional ports. This is recorded as an exact-port mismatch, not concealed by
loosening the checker. Its node/label collision checks pass. It is an alternative
tradeoff, not an equivalent-contract winner.

**Decision:** a mature integrated layout engine gives a materially stronger
reference than the isolated channel prototype. Evaluate an optional ELK arrangement
backend in the real Flutter surface before investing in another custom replacement.
Do not make it the default yet: compactness, cold startup, worker transport,
rendering, editing, cycles, groups and family conventions remain unqualified.
A cross-platform Dart/native strategy is also required for production adoption.

### Reproduction and evidence

```sh
npm install --prefix /tmp/dgramz-elk-reference --ignore-scripts --no-audit --no-fund elkjs@0.12.0
flutter test tool/qualify_elk_reference.dart --reporter expanded
node tool/benchmark_elk_reference.cjs /tmp/dgramz-elk-reference/node_modules/elkjs BRANDES_KOEPF
dart run tool/check_elk_reference.dart
```

The exporter writes `/tmp/dgramz-elk-fixtures.json`, the Node benchmark writes
`/tmp/dgramz-elk-results.json`, and the checker writes
`/tmp/dgramz-elk-comparison.json`. Preserve them before rerunning with
`NETWORK_SIMPLEX`. Compressed measured inputs/baseline geometry and both ELK
outputs are retained alongside this report; decompress them to those temporary
paths to repeat geometry checks without timing another arrangement. The source
fingerprint, Flutter version and npm package integrity are in
`../qualification/2026-09-19-elk-reference-source.json`.

Four checker regression tests passed: valid inline labels, unplaced labels,
fractional port drift/diagonal segments, and foreign-edge label intersections.
The fixture exporter passed and focused Dart analysis is clean. These do not
close package release or browser performance gates.

References: [ELK's phased layered algorithm](https://eclipse.dev/elk/blog/posts/2025/25-08-21-layered.html),
[fixed port constraints](https://eclipse.dev/elk/reference/options/org-eclipse-elk-portConstraints.html),
[inline labels](https://eclipse.dev/elk/reference/options/org-eclipse-elk-edgeLabels-inline.html).

## Integrated arrangement in the Flutter browser — 2026-09-19

`2026-09-19-integrated-browser.json` records the visible output of the release
`example/tool/qualify_surface.dart` harness at 1422.2 × 800. Both backends use
variable-size ternary trees, actual widget measurements, distributed automatic
ports, and the same initial measured labels. No build/test ran during measurement.

| Nodes | Dgramz arrange | ELK joint arrange | Crossings, Dgramz → ELK | ELK area ratio |
| --- | --- | --- | --- | --- |
| 100 | 2858 ms | 739, 720 ms | 596 → 0 | 1.09× |
| 250 | 29020 ms | 1067 ms | 3314 → 0 | 1.88× |

All observations reported zero node-route and label-placement conflicts. ELK's
integrated routes/labels remained available after settling. Timings include eight
settle frames, and the different placements mount different numbers of widgets.
This is a small observational comparison, not a statistical or general graph
claim. Labels remain measured on demand: 93/99 and 184/249 were available at
arrange start, identically for both backends. Dgramz uses its existing two-pass
coordinator; ELK returns one joint solution.

**Initial display is not accelerated by this trial.** Both 250-node first scenes
still used Dgramz and took approximately 23 seconds. First-scene integration,
cyclic/cross-linked browser fixtures, family/compound semantics, local-edit
handoff and memory qualification remain open. Do not promote ELK to default
solely from this result.

The gallery's opt-in Process trial also ran in the real browser; selection retained
node/route placement. The official worker entry point is necessary: importing
`elk.bundled.js` inside a worker failed initialization. The corrected adapter is
covered by `node tool/check_elk_gallery_worker.cjs`, including errors and measured
labels. Vendor code is unmodified elkjs 0.12.0, distributed with EPL-2.0 notices.

Reproduce with `flutter build web --release -t tool/qualify_surface.dart` from
`example`, serve the output, and select each backend in the harness. Adjust the
base href to the hosting path. The measured compiled bundle hashes and current
source hashes are in `release/qualification/2026-09-19-integrated-browser-source.json`.
The final source indexes incident port fractions once; the measured binary used
the equivalent repeated construction. Later gallery-only fit/settings guards are
also outside that benchmark binary.

## Cold joint arrangement integration — 2026-09-19

`2026-09-19-cold-integrated-browser.json` records the updated release harness,
which attaches the backend before first display and measures **all** labels.
It preserves the same variable-size ternary fixture and visible 1422.2 × 800
viewport. No build or test ran during these observations.

| Nodes | First scene | Arrange | Measured labels | Local edit + settling |
| --- | --- | --- | --- | --- |
| 100 | 629 ms | 391 ms | 99 / 99 | 172 ms |
| 250 | 902 ms | 542 ms | 249 / 249 | 187 ms |
| 250 repeat | 2379 ms | 654 ms | 249 / 249 | 171 ms |
| 500 | 1191 ms | 893 ms | 499 / 499 | 206 ms |

Every sample retained integrated geometry and reported zero crossings, contacts,
node-route conflicts and label-placement conflicts. Pan frame P95 was 23–25 ms.
The slower repeated cold mount had a 1003 ms maximum host-timer gap; no cause is
asserted without a profile. These small samples are not latency guarantees.
Cold means a new scene within the loaded application, not an uncached application
or browser start. Timings include eight settle frames and scene replacement.

The native pipeline previously recorded about 23 seconds for this 250-node
first scene. That historical comparison is not a fresh matched native benchmark.
The new 250-node layout area is 35,023,593 units², versus the prior native
20,078,160 units²: compactness remains a material tradeoff. The 500-node camera
mounts only two nodes and ten labels after arrangement; this does not measure heap
usage. Cyclic/named-port/parallel topology has separate official-worker geometry
checks, not browser timing coverage here. Family and compound backends remain open.

Source and runtime hashes are in
`../qualification/2026-09-19-cold-integrated-browser-source.json`.
