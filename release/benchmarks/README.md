# Geometry measurements, 2026-09-11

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
