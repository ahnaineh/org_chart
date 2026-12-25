import '../geometry/geometry.dart';
import '../layout/layout.dart';
import 'edge_router.dart';

/// The middle of one side of a node.
Offset sidePort(Rect rect, PortSide side) => switch (side) {
  PortSide.left => rect.centerLeft,
  PortSide.right => rect.centerRight,
  PortSide.top => rect.topCenter,
  PortSide.bottom => rect.bottomCenter,
};

/// Where an edge that follows the flow attaches by default. Edges that share a
/// side of a node are spread along it when [distribute] is set.
Offset forwardPort(
  EdgeRouteRequest r,
  Rect rect,
  bool source,
  bool distribute,
) {
  final index = source ? r.sourceIndex : r.targetIndex;
  final count = source ? r.sourceCount : r.targetCount;
  final fraction = distribute ? (index + 1) / (count + 1) : 0.5;
  final vertical = r.orientation.isVertical;
  final reverse = vertical
      ? r.target.center.dy < r.source.center.dy
      : r.target.center.dx < r.source.center.dx;
  final positive = source != reverse;
  return vertical
      ? Offset(
          rect.left + rect.width * fraction,
          positive ? rect.bottom : rect.top,
        )
      : Offset(
          positive ? rect.right : rect.left,
          rect.top + rect.height * fraction,
        );
}

/// The direction in which an edge leaves [rect] at [p], or arrives there.
Offset outward(Offset p, Rect rect, GraphOrientation orientation, bool source) {
  if (rect.isEmpty) {
    final distance = source ? 1.0 : -1.0;
    return orientation.isVertical ? Offset(0, distance) : Offset(distance, 0);
  }
  final distances = [
    (p.dx - rect.left).abs(),
    (p.dx - rect.right).abs(),
    (p.dy - rect.top).abs(),
    (p.dy - rect.bottom).abs(),
  ];
  var i = 0;
  for (var j = 1; j < 4; j++) {
    if (distances[j] < distances[i]) i = j;
  }
  return [
    const Offset(-1, 0),
    const Offset(1, 0),
    const Offset(0, -1),
    const Offset(0, 1),
  ][i];
}
