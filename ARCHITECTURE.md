# How dgramz works

For people who change the package, or write layouts and routers for it. The
[guides](doc/docs) explain how to use it.

## From items to pixels

```text
items, edges, groups          model/, controller/
        | layout              layout/            node sizes -> positions
        | relationships       relationships/     what connects to what, and where
        | routing             routing/           lines around nodes
        | strokes and labels  edges/, labels/    shared lines drawn once, labels placed
        v
      scene                   scene/             kept until something changes
        v
     widgets                  widgets/           nodes, labels, painters, gestures
```

1. **Model.** `DiagramGraph` is an immutable graph with an index of incoming and
   outgoing edges. `DiagramDocument` adds the application's items. Every edit makes
   a new document, so undo only has to keep old ones.
2. **Controller.** `GraphController` owns the document, positions, selection and
   history. `DiagramController` and `GenogramController` say how items become a
   graph. A collapsed group is replaced by a single node before anything below
   sees it (`GroupProjection`).
3. **Layout.** A `DiagramLayout` maps sizes to positions. It knows nothing about
   widgets, and always works from top to bottom; the base class turns the result.
4. **Relationships.** `DiagramRelationships` describes the lines to draw. A family
   attaches children to a marriage, and a tree lets siblings share a line, without
   the router knowing about families or trees.
5. **Routing.** `RelationshipLayout` turns descriptions into requests for an
   `EdgeRouter`, or a `BranchRouter` for shared lines.
6. **Scene.** `SceneGeometry` runs steps 4 to 6 for the diagram and caches the
   result, an `EdgeScene`. Painting, hit testing, labels and exports all use it.

Nodes are rectangles for layouts and routers. `RelationshipLayout` then extends
edges to the outline of a `NodeShape`.

Everything is in document coordinates, which can be negative. `SceneCoordinates`
converts to the canvas, and mirrors it for right-to-left text.

Sequence diagrams, Gantt charts and treemaps (`charts/`) are not graphs. They are
separate widgets that only share the way lines are drawn.

The camera comes from
[custom_interactive_viewer](https://pub.dev/packages/custom_interactive_viewer).
Moving it changes one transform; nodes are not built or painted again.

## Routing

`OrthogonalEdgeRouter` finds each route with A* over the lines that nodes and
other edges suggest (`route_search.dart`). It then improves all routes together
(`route_refinement.dart`): edges with many crossings are routed again, ports swap
places, and lines that lie on each other move apart. A change is kept only if
`RoutingCosts` rates the result as better, so refinement never makes things worse.
All searches have limits. A route that could not avoid a node says so.

Labels and edges affect each other. `LabelRoutingOptimizer` places labels, routes
around them, and repeats a few times, keeping the best attempt.

## Speed

- **While something moves**, `IncrementalRouter` and `IncrementalBranchRouter`
  keep every route whose ends and surroundings did not change. The rest is routed
  with `EdgeRouter.interactive`, which searches less. On release, the diagram is
  solved once more at full quality.
- **In the background.** Large diagrams are routed in an isolate, or in a web
  worker, which is `lib/src/worker/entry.dart` compiled to
  `assets/diagram_worker.js`. Meanwhile the last scene stays visible.
- **Out of sight.** `Virtualization` leaves out nodes and labels, and painters
  skip strokes, that are far from the visible area.

Files that the worker needs must not import Flutter; `geometry/geometry.dart`
stands in for `dart:ui` there. After changing layouts, routing or the protocol,
run `dart tool/build_worker.dart` and commit the result. CI checks this.

## Checking changes

- `flutter test`
- `tool/quality/run.sh` draws 228 generated diagrams and compares crossings,
  bends, lengths and more with `tool/quality/baseline.json`. It lists every drawing
  that got worse. Look at the pictures too (`RENDER=name`): numbers miss things.
- `dart tool/check_doc_examples.dart` analyzes the code in the guides.
