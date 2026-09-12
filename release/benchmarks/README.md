# Geometry and worker measurements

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
