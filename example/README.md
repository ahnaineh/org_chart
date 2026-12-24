# Diagram Gallery

Run `flutter pub get` and `flutter run -d chrome` from this directory.
The gallery opens six focused playgrounds using the same diagram package.

| Scene | Explore |
| --- | --- |
| Process | Multiple parents, feedback edges, self loops, and interchangeable layouts |
| Organization | Tree placement, shared stems, separate ports, and branch collapse |
| Family | Partner relationships and shared child connections |
| Crossings | Plain intersections, gaps, and bridges |
| Compound | Nested groups and connections across group boundaries |
| Node editor | Typed sockets, reconnection, selection, undo, and evaluation |

## Controls

Drag a node to move it. Drag empty space to pan. Pinch to zoom, or hold Ctrl
while scrolling. In the node editor, Marquee changes empty-space dragging into
rectangle selection; hold Space to pan temporarily. The selection rectangle
includes nodes it intersects.

Use **Fit diagram** to change the camera without rearranging nodes. **Arrange**
(also **Arrange nodes** in the inspector) changes document positions using the
selected layout and routing configuration. It preserves the edited document; it
does not restore the initial fixture.
The layout-animation option controls transitions between positions. Flow
animation is a separate visual effect along connections.

**All customizations** opens the shared inspector in every scene, including the
node editor.
Routing settings expose clearance, bend cost, port distribution, crossing style,
and label placement. Clearance is a routing preference constrained by available
space; it does not promise a fixed distance when nodes obstruct one another.
Family relationships retain their shared connection semantics.

The node editor's evaluator belongs to this example application. The diagram
package provides the document, ports, connections and editing infrastructure;
it does not impose arithmetic or workflow execution semantics.

## Development boundary

Local `pubspec_overrides.yaml` files can link the sibling viewer checkout. They
are ignored and are not part of the published dependency contract. The diagram
uses the viewer scene-builder API: document positions can be negative, while the
camera remains independent of content bounds. Physical-device input and browser
performance still require release qualification.
