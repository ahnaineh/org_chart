# Integrating the engine into a root-first graph application

The supplied screenshots show a sink-rooted graph: arrows lead toward the starting
statement. The application source and graph data have not been inspected. The
following choices therefore preserve the semantic edge directions and assume the
small relationship bubbles are actual nodes. If they are labels, use edge labels
instead of introducing layout nodes solely to position text.

## Start with configuration

```dart
controller.layoutAlgorithm = const LayeredLayout(ranking: LayerRanking.sinks);
controller.orientation = GraphOrientation.bottomToTop;
```

`bottomToTop` reverses placement along the vertical axis; it does not mirror text,
reverse semantic edges or swap relationship payloads. The sink appears at the top.
Automatic orthogonal and straight ports face reversed placements. Explicit named
ports remain authored choices: an input socket fixed on the top will remain on
the top. Choose bottom-facing inputs if your incoming connections arrive below.
Existing waypoints likewise remain authored coordinates; clear or migrate them
when changing layout direction if they no longer describe the intended route.

The orientation enum now exposes all four directions. No separate reverse toggle
is needed. `ReflectedLayout` remains an advanced geometry wrapper, not the normal
way to choose reading direction.

## Different depths and mixed rows

Sink ranking brings short branches closer to their destination. Compact ranking
instead prioritizes edge span and may intentionally stagger alternatives. Start
with sink ranking for the illustrated graph.

If the application requires statement and relationship nodes to alternate rows,
compute generic ranks in the application and pass `fixedRanks` to `LayeredLayout`.
Ranks are one-based and apply before reflection. Keep real dependencies valid:
cycles and cross-links can make rigid row constraints infeasible. The package
rejects conflicting constraints instead of silently violating them. A branch that
actually passes through an intermediate statement has greater dependency depth;
do not flatten it merely because another response is visually nearby.

## Crossings and lane clarity

```dart
Diagram(
  controller: controller,
  crossings: const EdgeCrossings(style: EdgeCrossingStyle.bridge, radius: 5),
  // Keep the application's builder and other options.
  builder: buildNode,
)
```

Use `gap` for a quieter presentation. These decorate proper crossings between
unrelated physical strokes; shared stems and genuine endpoints remain connected.
A bridge that cannot fit around a node becomes a gap. The crossing resolver has a
comparison budget and exposes exhaustion rather than claiming every crossing was
processed. Avoid treating unrelated relationships as one bundle merely because
they share a destination. Use separate ports when endpoint identity matters.

Keep clearance moderate relative to actual node spacing. Clearance cannot create
physical room between pinned nodes. For an explicit placement/routing feedback
pass, call `await controller.arrange(...)`. A mounted Diagram supplies its actual
ports, shared relationships, obstacles and measured labels for candidate scoring.
Headless custom relationships can supply `evaluate`; the fallback evaluates
ordinary graph edges. Inspect `controller.lastArrangement` for remaining conflicts.

## Node sizes, labels and stability

Provide exact measured card and bubble sizes where possible. Use multiple
`EdgeLabelSpec`s for actual edge labels, so the common label solver can avoid nodes
and other labels. Selection is presentation state. Invoke coordinated arrangement
explicitly after meaningful edits; do not run it from a selection callback.
`arrangeRegion` keeps outside nodes fixed when only one area should change.

The screenshots alone cannot determine the application's current port settings,
edge direction model, whether bubbles are nodes, or whether old waypoints remain.
Verify those four facts before adding application-side position adjustments.
