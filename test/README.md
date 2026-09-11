# Diagram regression tests

Run `flutter test` from the package root and separately from `example/`.
Run `flutter analyze` and the formatting check used in `.github/workflows/ci.yml`.

`test/diagram/` covers graph validation, layouts, routing and clearance,
relationship dependencies and ports, stroke composition, label geometry,
transactions, tools and widget lifecycle. Controller and spatial-index tests
also live in `controllers/`, `core/` and `widgets/`.

The example test exercises the shared playground across presets. To capture
review images, run it with `--dart-define=CAPTURE_REVIEW=true`; outputs go to
`/tmp`. These are review artifacts, not baseline golden-image assertions.

Performance fixtures are bounded smoke checks. They do not establish production
scale limits or portable speedup ratios. Add representative scale benchmarks
before making throughput or large-diagram claims.
