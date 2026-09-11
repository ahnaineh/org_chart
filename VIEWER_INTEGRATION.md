# Local viewer integration

The diagram repository is linked to the sibling `custom_interactive_viewer`
checkout using ignored `pubspec_overrides.yaml` files at the root and in `example`.
The dependency declaration now requires the published viewer ^0.2.0. Local `pub get` also
updates the example lockfile to reflect the override; review that development
path before committing or publishing.

Changes in the viewer checkout:

- Handle Flutter browser `PointerScaleEvent` directly. Browser pinch need not emit
  a physical Ctrl-key event, and is not the same path as PointerScrollEvent.
- Resolve pointer signals through Flutter's signal resolver.
- Preserve the initial contact centroid across pinch recognition and scale around
  the previous focal point before applying its translation.
- Respect disabled zoom for scale signals and Ctrl-scroll.
- Add browser scale-signal tests, preserve existing LTR/RTL focal-point tests,
  and fix a missing await in the existing Ctrl-scroll test.

The node editor has an optional Input diagnostics display recording event type,
kind, button mask and scale/scroll signals. The editor's empty-space click-drag
failure was reproduced inside the edge surface: an unconditional `onPanCancel`
installed a pan recognizer even with Marquee disabled. All marquee drag callbacks
are now disabled together, leaving the gesture to the viewer. Regression coverage
drags between nodes both with Marquee off and with Space overriding Marquee;
the earlier outer-margin test did not exercise this surface.
A primary-button drag should show mouse down/move events
with buttons=1, followed by an up event with buttons=0. With Marquee enabled,
empty-space dragging selects; Space temporarily switches it to panning.

The viewer's 19 tests and nine diagram example tests pass with the local
checkout. Viewer and example analysis also pass. The user confirmed physical
trackpad zoom in an external browser; the Codex preview behaves differently.

## Version 0.1.0 redesign

The independent viewer now provides `CustomInteractiveViewer.builder`, whose
builder receives a `ViewerViewport` with camera conversions and visible world
bounds. Its camera uses stable scene coordinates, including negative positions,
without deriving its origin from the child's dimensions. Finite-child rendering
remains available through the ordinary constructor.

`SceneBoundsBehavior` supplies optional signed bounds. Fit and reveal validate
geometry, controller replacement detaches old callbacks, and fling and animated
camera commands share a single interruption-safe animation owner.

Pub.dev accepted the 0.1.0 upload on 2026-09-11.
The diagram still uses the finite-child adapter: negative document positions,
rendering, hit testing, labels, culling and export need coordinated migration.
The viewer API alone does not complete that integration.

## Scene terminology

Version 0.2.0 replaces the initial camera API names with the agreed scene and
viewport vocabulary. Use `CustomInteractiveViewer.builder`,
`SceneBoundsBehavior`, `sceneToViewport`, `viewportToScene`,
`sceneToViewportMatrix`, `visibleSceneBounds`, and `visibleSceneCorners`.
Pub.dev accepted the release; camera and gesture behavior is unchanged.
