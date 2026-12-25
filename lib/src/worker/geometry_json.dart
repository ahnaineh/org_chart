import '../geometry/geometry.dart';
import '../model/graph.dart';

/// Identifies messages of this package version. A browser may still have the
/// worker of another one in its cache.
const protocolVersion = 3;

double decodeDouble(Object? json) => (json as num).toDouble();

List<double> encodePoint(Offset point) => [point.dx, point.dy];
Offset decodePoint(Object? json) {
  final [x, y] = (json as List).cast<num>();
  final point = Offset(x.toDouble(), y.toDouble());
  if (!point.isFinite) throw const FormatException('Point is not finite');
  return point;
}

List<List<double>> encodePath(List<Offset> path) => [
  for (final point in path) encodePoint(point),
];
List<Offset> decodePath(Object? json) => [
  for (final point in json as List) decodePoint(point),
];

List<double> encodeRect(Rect rect) => [
  rect.left,
  rect.top,
  rect.right,
  rect.bottom,
];
Rect decodeRect(Object? json) {
  final [left, top, right, bottom] = (json as List).cast<num>();
  final rect = Rect.fromLTRB(
    left.toDouble(),
    top.toDouble(),
    right.toDouble(),
    bottom.toDouble(),
  );
  if (!rect.isFinite || rect.width < 0 || rect.height < 0) {
    throw const FormatException('Invalid rectangle');
  }
  return rect;
}

Map<String, Object?> encodeMap<T>(
  Map<String, T> values,
  Object? Function(T) encode,
) => {for (final MapEntry(:key, :value) in values.entries) key: encode(value)};
Map<String, T> decodeMap<T>(Object? json, T Function(Object?) decode) => {
  for (final MapEntry(:key, :value) in (json as Map).entries)
    key as String: decode(value),
};

List<Object?> encodeGroups(List<DiagramGroup> groups) => [
  for (final group in groups)
    [group.id, group.parentId, group.isLane, group.members.toList()],
];
List<DiagramGroup> decodeGroups(Object? json) => [
  for (final [id as String, parent as String?, lane as bool, members as List]
      in (json as List).cast<List>())
    DiagramGroup(
      id: id,
      parentId: parent,
      isLane: lane,
      members: members.cast(),
    ),
];
