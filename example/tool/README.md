# Custom worker extension

`lib/layout_extensions/grid_layout.dart` imports the Flutter-independent
`package:dgramz/diagram_layout.dart` contract and defines both an algorithm and
its codec. Register that codec in the host before encoding the algorithm:

```dart
registerGridLayout(LayoutProtocol.registry);
```

Build the matching worker from the repository root:

```sh
dart compile js -O2 example/tool/custom_layout_worker.dart -o example/web/custom_layout_worker.js
```

Use `startLayout(const GridLayout(), request, workerUrl: 'custom_layout_worker.js')`
or a `LayoutScheduler` backend factory calling it. Both registrations must use the
same codec ID and configuration schema. Do not send executable code or application
payloads through the protocol. Native jobs and browser workers are cancellable;
custom Future-only executors can discard stale results but cannot stop computation.

The source was compiled and exercised through the Node worker transport harness.
The built custom file is not required by the default example or published asset.
