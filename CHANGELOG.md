# Changelog

## Dgramz 0.1.0-alpha.1 — unreleased

This is the first release preparation under the new package name `dgramz`.
The public import is `package:dgramz/dgramz.dart`. It is not published yet.

- Migrate the package, examples, worker asset URLs, and documentation to Dgramz.
- Rewrite `LayeredLayout` ordering and coordinate assignment. Layers align with
  their neighbours instead of being packed and centred, so parents sit over
  children and long edges run straight. Diagrams are arranged differently.
- Slide lone automatic ports slightly to replace small jogs with straight edges.
- Retry a cancelled first arrangement instead of leaving edges hidden, and keep
  that automatic arrangement out of undo history.
- Resolve node overlaps at negative coordinates without moving nodes to zero.
- Build the gallery with WebAssembly, which halves drag time in browsers.
- Reorder automatic ports after routing where edges leaving or entering the same
  side of a node cross each other.
- Slide edge segments apart after routing, so unrelated edges no longer share a
  line where there is room, and remove jogs that serve no purpose.
- Keep chains straight in `LayeredLayout`; long edges no longer pull nodes aside.
- Redraw crossing bridges as arcs. The flatter edge always hops, upwards unless a
  node is in the way, and an edge is never left broken beside a corner. Straight
  runs are cached, which removes most of the per-frame cost.
- Try every open lane between two nodes before falling back, keep avoiding other
  edges when a crowded search runs out of budget, and repair the worst routes
  first on graphs of up to 400 edges.
- Hand finished branches to the surface so the first drag does not rebuild them.
- Drop cached routes after a new layout, undo or controller change.
- Drag nodes without re-solving the scene: score only the changed route, keep
  branches whose surroundings did not change, and reuse unchanged edges and
  strokes. Routes solved during movement are provisional and are solved again at
  full quality on release; label negotiation also resumes on release.
- Add `EdgeRouter.interactive` for routers that offer a faster moving policy.
- Store search state, occupied lanes and spatial indexes in typed arrays.
- Add cancellable background routing for built-in strategies with compiled-worker
  parity checks and shared obstacle payloads.
- Bound routing searches locally, index congestion geometry, and preserve feasible
  paths when congestion optimization exhausts its budget. Use direction-aware A*,
  lazily allocated numeric state pages, and feasible-candidate pruning.
- Integrate background ordinary/family routing into coordinated arrangement and
  measured-label rerouting; reuse accepted geometry and cancel obsolete work.
- Route settled scenes in the background at a configurable threshold; wait for
  pending geometry during export and reject superseded edits.
- Reuse unaffected routes during worker label retries. Cooperatively schedule
  measured-label placement with cancellation checkpoints inside candidate searches.
- Reuse retained scenes during background redraws and spatially index route-quality
  scoring without changing its exact geometry predicates.
- Score actual shared strokes, avoid foreign routes during label placement, and
  default to overlap avoidance without clamping labels to node bounds.
- Preserve route caches when only label builder identity changes; stabilize
  projected paint bounds to prevent endless family-scene repainting.
- Keep application payloads and Flutter debug geometry out of native layout jobs.
- Add shared JSON scene fixtures and an inspector across all gallery examples,
  including editor appearance settings and imported-value handling.
- Fit narrow gallery scenes with a lower default minimum zoom.
- Update the documentation framework and theme; embed tested extension recipes.
- Require completion evidence before hosting or publication workflows can run.

The following entries describe work inherited from the org_chart alpha migration.
Historical version numbers below refer to the former package.

## Unreleased diagram-engine completion

- Add canonical gap/bridge crossing presentation shared by strokes, motion and picking.
- Route shared bundles through nested container portals with a preserved common stem.
- Add bounded placement/routing feedback with explicit conflicts and pin preservation.
- Add reflected placement, facing automatic ports, and reversed shared branches.
- Fix unmeasured-node clipboard copying and alignment/grid snapping interactions.
- Add generic layout extension contracts, a compiled custom worker example and CI smoke check.
- Expose crossing, reverse-flow and coordinated-layout controls in the shared example.

## [6.1.0-alpha.1]

- Integrated browser layout worker with compiled/native parity fixtures.
- Shared joint label/routing optimization and viewport culling across scene layers.
- Clearance-driven shared stems, parent-directed collapse/expand transitions,
  and undoable subtree-only arrangement with fixed outside nodes.

- Added bounded scene route refinement, subdivision-invariant route quality metrics, reserved annotation obstacles for ordinary and bundled links, and authored waypoints.
- Added bounded long-edge normalization, best-sweep crossing selection with inversion counting, and composable pin/alignment/ordering constraints.
- Added nested groups, bottom-up compound placement, collapsed-group projection, group movement and explicit group-boundary attachments.
- Added multi-node dragging/snapping, named-port handles, edge reconnection and waypoint handles through common transactional tools.
- Added versioned document archives with validated, undoable restoration and configurable application-data codecs.
- Added bounded asynchronous layout scheduling with stale-result rejection and optional viewport node culling that preserves full-scene geometry and export.
- Added a compound playground preset and interaction, persistence, narrow-channel and 500-node acceptance fixtures.

- Merged organization and process into DiagramController/Diagram; removed organization-only widget/controller APIs. Parent imports produce ordinary editable edges. Tree validation lives in TreeLayout.
- Added general indexed parent/child queries, cycle-safe reachability and graph deletion policies with atomic undo.

- Independent organization links support automatic split ports; explicit shared stems remain an option.
- Geometric port ordering and validated coordinated approach channels for centered links.

- Breaking API: `dgramz.dart` is the main Flutter entry point; removed compatibility aliases and geometry-generating painter utilities.
- Immutable documents, atomic nested command transactions, rollback and gesture undo.
- Replaceable selection/move/resize/connect tools, scene previews and overridable keyboard actions.
- Declarative graph/tree/family relationship adapters with validated port and route dependencies, resolved by one geometry pipeline.
- Shared stroke junctions now use explicit ownership, so coincident unrelated routes do not alter corner composition.

- One concrete Diagram surface, shared stroke renderer, uniform label anchors, and configurable routing across all presets.
- Separate history and view capabilities; unified playground replaces separate example applications.
- Constrained endpoint routing in narrow gaps, unified loop detours, and adaptive relationship bus clearance.
- Node-aware measured label placement and junction-preserving rounded family strokes.
- Restored the shared customization drawer for appearance, spacing, viewer interactions, keyboard, zoom and exports.
- Size changes now resolve affected collisions without global reflow and preserve manual positions by default. Shared-to-child corners round consistently.
- Shared stroke plans split interior stem junctions before rounding both bus ends; labels consume the same materialized paths as painting.
### Diagram engine migration
- Immutable indexed graph revisions and independently testable layout/routing contracts.
- General directed diagrams: multiple parents, cycles, loops, parallel edges and flat groups.
- Tree, layered, circular, genogram and compound layout strategies.
- Shared node measurement, animation, selection, drag/resize, labels and viewer lifecycle.
- Validated topology operations and bounded undo/redo history, including gesture transactions.
- Orthogonal obstacle routing and named ports, alongside straight routing.
- Diagram Studio example and graph/geometry/lifecycle regression coverage.
- Corrected deletion indexes, wide-parent extents, quadtree boundary queries,
  ancestry-cycle handling, missing-relative layout and spouse normalization.
- Removed controller mixins and duplicated chart widget implementations.
- See MIGRATION.md for API and behavior changes, requirements and alpha version ordering.

## [6.0.0-beta.1]

### Added
1. Render-object layout pipeline (`GraphLayout`/`RenderGraphLayout`) to measure node widgets and compute sizes/positions in a single layout pass.
2. Global collision avoidance utility with controller settings (`sizeChangeAction`, `sizeChangeThreshold`, `collisionSettings`, `preserveManualPositionsOnSizeChange`).
3. Render-position animation path to keep edges and nodes in sync during layout changes.
4. Manual drag position tracking to preserve pinned nodes during collision resolution.

### Changed
1. Node sizing is now inferred from actual widget size; fixed box sizes are no longer the default path.
2. Initial centering now uses the viewer size resolver and runs post-frame for safer layout timing.
3. Edge repaint notifications now use `ValueNotifier` ticks for analyzer-safe updates.
4. Genogram layout minimum position is decoupled from spacing to avoid left-offset drift.

### Fixed
1. Animated positioning and edge repaint synchronization during layout updates.
2. Quadtree updates after layout/collision changes to keep spatial queries correct.
3. Example widgets and tests updated to reflect intrinsic sizing and new layout flow.

### Removed
1. Auto-reflow on size change (replaced by explicit collision avoidance when enabled).
2. Legacy fixed box-size usage across org chart and genogram widgets/examples.

### Breaking Changes
1. `boxSize`-based sizing is removed; node widgets rely on intrinsic size.
2. Auto-reflow behavior on size change is fully dropped; opt into `collisionAvoidance` via `sizeChangeAction` if needed.

## [5.2.0]
1. Bump `custom_interactive_viewer` to version 0.0.9
2. Add RTL support across org chart and genogram layouts (nodes, edges, labels).
3. Fix node positioning in RTL by using directional placement.
4. Fix edge/label rendering in RTL by mirroring edge points and sizing edge layers to graph bounds.
5. Fix: Update usage of deprecated api in the example.

## [5.1.0]
1. Add `edgeStyleProvider` for per-edge styling across org charts and genograms.
2. Add widget-based edge labels via `edgeLabelBuilder` and `EdgeLabelConfig`.
3. Example: tap to highlight horizontal relations and fade unrelated edges/nodes.
4. Genogram: render marriage decorators (e.g., divorce slash).
5. Genogram: optional `spouseSpacing` and marriage labels anchored to marriage point.
6. Genogram: configurable `marriageAnchorDistance`.

## [5.0.4]
1. Genogram: adjust couple generation to avoid parent-child arrow oddities when spouse has ancestors.
2. Example: refresh sample family names and remove duplicate siblings.

## [5.0.3]
1. Genogram update arrows when drawing link from parents to child.
2. Update [Docs](https://ahnaineh.github.io/org_chart)

## [5.0.2]
1. Orgchart fix drawing parental arrows when parents are not married (mother arow was missing)


## [5.0.1]
1. fix: missing setState in genogram calculatePosition method


## [5.0.0]
 - Stable


## [5.0.0-alpha.5]

### Performance Improvements
1. **Optimized node level calculations** - Added caching mechanism for `getLevel()` calls
   - 400x performance improvement (15ms vs 5000ms for 100k calls)
   - Cache automatically invalidated on node modifications

2. **Implemented parent-child index mapping** - O(1) lookups for `getSubNodes()`
   - 60x performance improvement (22ms vs 1000ms for 10k calls)  
   - Index automatically rebuilt on node modifications

3. **Added spatial indexing with QuadTree** - Optimized overlap detection
   - 80x performance improvement (24ms vs 2000ms for 1k calls in 2500 nodes)
   - Reduced complexity from O(n) to O(log n) for spatial queries

4. **Fixed edge painter efficiency** - Optimized `shouldRepaint` logic
   - Only repaints when actual properties change
   - Smoother animations and reduced CPU usage

### Added
- QuadTree implementation for spatial indexing (`lib/src/common/quadtree.dart`)
- Performance test suite to benchmark optimizations

### Internal Changes
- Modified `NodeQueryMixin` to include caching and indexing capabilities
- Updated `OrgChartController` to manage cache lifecycle
- Enhanced both `OrgChartEdgePainter` and `GenogramEdgePainter` with proper repaint conditions

### Additional Performance Improvements
5. **Implemented drag operation debouncing**
   - Reduced frequency of expensive overlap calculations during drag
   - Maintains smooth visual feedback while improving performance
   - Configurable debounce delay (default: 16ms for 60fps)


### Testing
- Added comprehensive test suite covering:
  - Core components (Node, QuadTree)
  - Controllers (OrgChartController with all operations)
  - Widgets (OrgChart rendering and interactions)
  - Performance optimizations verification
- Created test documentation and unified test runner
- Performance benchmarks included to verify optimization gains

### Code Quality
- Removed magic numbers throughout codebase
- Created separate constant classes for each component:
  - `OrgChartConstants` for org chart specific values
  - `GenogramConstants` for genogram specific values  
  - `BaseGraphConstants` for shared functionality
  - `QuadTreeConstants` for spatial indexing
- Improved maintainability and consistency


## [5.0.0-alpha.4]
....

## [5.0.0-alpha.3]

### Added
1. `addItems` method to the BaseController, allowing batch addition of nodes.
2. `clearItems` method to the BaseController, allowing clearing of all nodes in the chart.

### Changed
1. Reimplemented `addItem` such that both `addItem` and `addItems` replace the node if the node being added has the same ID as the one originally in the list.
2. Updated the `toSetter` method, now you return a new instance that replaces the old one, instead of modifying the old one in place, allowing you to use final instances with copyWith.
3. Updated the naming convention of `ActionOnNodeRemoval` to better reflect the purpose:
   - `unlink` → `unlinkDescendants`
   - `connectToParent` → `connectDescendantsToParent`
   - `remove` → `removeDescendants`


## [5.0.0-alpha.2]

### Added
1) Export functionality for charts - ability to export as PDF or image
2) Additional node styling options for better visualization (genogram)

### Improved
1) Performance optimizations for large charts with many nodes
2) More intuitive zoom and pan controls with configurable settings
3) Better handling of node visibility and centering
4) Refined user interface for chart manipulation

### Fixed
1) Resolved edge rendering issues in complex hierarchies
2) Fixed positioning calculation for nodes with specific relationship patterns
3) Improved node centering when some nodes are hidden
4) Addressed bugs related to node dragging and dropping


Bumped `custom_interactive_viewer` to version 0.0.6.


## [5.0.0-alpha.1]
Initial genogram implementation.


## [4.2.2]
### Fixed
1) Fixed an issue with node overlapping detection.


## [4.2.1]

### Fixed
1) Fix, the context menu was being rendered offsetted.
2) The node is checked for being hidden when centerNode method is used.

### Added
1) CustomInteractiveViewer now in focus on tap, allowing for the direct use of keyboard arrows, instead of needing to navigate to the graph using tab or arrow keys.
2) Added invertArrowDirection flag to the OrgChart widget.
3) Fix bugs in the example, and update with new changes.

Check [CustomInteractiveViewer](https://pub.dev/packages/custom_interactive_viewer/changelog) version 0.0.4 for more details.


## [4.2.0]

### Added
1) Implemented a [CustomInteractiveViewer](https://pub.dev/packages/custom_interactive_viewer) to replace the default one. Benefits include:
   - Fixed centering issues when zooming in/out and panning.
   - A new InteractiveViewerController allowing more control over the zoom and pan (and a new rotational 🔥) behavior in the graph.
   - fling behavior 😁
   - Fixed a bug in the `getSize` method of the `OrgChartController`. All nodes were checked, even hidden nodes, returning the wrong size. Which also caused issues in centering the graph.
   - Traverse the graph using keyboard arrows. zoom in and out using + & -

## [4.1.0]

### Added
- Recursive node removal functionality.
- Holding the Ctrl key changes trackpad scroll behavior to "scaling in".

### Fixed
- Resolved an issue where `removeItem` with `ActionOnNodeRemoval.connectToParent` incorrectly behaved like `ActionOnNodeRemoval.unlink`.

Thanks to [@fabionuno](https://github.com/fabionuno) for implementing all of these features and fixes!


## [4.0.2]

### Fixed
- Graph not being drawn due to a recursion issue.


## [4.0.1]

### Fixed
- Bug when centering the graph with some hidden nodes.


## [4.0.0]

### Added
1. Dashed arrow styles:  
   - Introduced `arrowStyle` to the `OrgChart` widget with options `SolidGraphArrow` and `DashedGraphArrow`.

2. Graph centering:
   - Graph now centers on initialization and orientation change.
   - Can be disabled during orientation change using the new `center` parameter in `switchOrientation`.
   - The `orientation` setter is now deprecated.
   - `calculatePosition` also accepts the `center` parameter (defaults to `true`).
   - New `centerChart()` method added to controller.

3. Zoom control:
   - Exposed `minScale` and `maxScale` in the `OrgChart` widget.

4. Drag behavior:
   - Prevents dragging nodes into negative positions.
   - Fixed node index changing unnecessarily when starting to drag a node.

### Fixed
- Boundary issues where nodes could be placed out of view and become unclickable or undraggable.

### Removed
- Removed `onTap` and `onDoubleTap` from the `OrgChart` widget due to delayed callbacks. Use `GestureDetector` in the builder method instead.

### Updated
- Example project improvements.


## [3.1.0]

### Added
1. `switchOrientation` method on the controller to toggle orientation.
2. Automatic position recalculation when setting `controller.orientation`.

3. Spacing improvements:
   - Replaced `offset` with `spacing` and `runSpacing` based on current orientation.

4. Tree rendering:
   - Multiple roots now display side-by-side (or vertically) depending on orientation.

5. Visual polish:
   - Line radius added to leaf nodes.

6. Node removal improvements:
   - Added `idSetter` to controller for subnode reattachment.
   - New `action` parameter in `removeItem` with options:
     - `ActionOnNodeRemoval.unlink`
     - `ActionOnNodeRemoval.linkToParent`


## [3.0.0+1]

### Changed
- Updated README.


## [3.0.0]

### Changed
1. Major internal cleanup.
2. Fixed arrow-spacing calculation.
3. Added `cornerRadius` to customize arrow curves.
4. Added `level` to `NodeBuilderDetails` to indicate depth in tree.
5. Added `isTargetSubnode` to `onDrop` to detect drops on subnodes.
6. Updated and restyled example.
7. Removed deprecated `Graph` class and `graph` parameter from `OrgChart`.
8. Automatic UI updates after `calculatePosition` — no more need to call `setState`.
9. Only the first tree is shown if multiple roots exist.


## [2.2.0]

### Added
1. Support for top-to-bottom and left-to-right orientations.
2. Customizable arrow paint.
3. Resetting positions in the example also toggles orientation.

### Fixed
- Positioning bug for nodes with a single subnode chain.


## [2.1.0]

### Added
1. `onTap` and `onDoubleTap` to `OrgChart` widget.
2. `addItem` method in `Graph` for easier node addition.
3. A new example showcasing recent features.
4. `uniqueNodeId` method in `Graph` for auto-generating node IDs.

### Changed
- Minor arrow drawing tweaks.


## [2.0.1]

### Changed
- Code cleanup.


## [2.0.0]

### Changed
1. Removed the need to manually map data types to `Node` — done internally now.
2. Builder method now receives a `NodeBuilderDetails` object containing:
   - `data`
   - `hideNodes`
   - `nodesHidden`
   - `beingDragged`
   - `isOverlapped`
3. Added customizable animation curve and duration when resetting positions.
4. Added documentation and internal tweaks.


## [1.0.1]

### Changed
- No API changes.


## [1.0.0]

### Added
- First semi-stable implementation.
