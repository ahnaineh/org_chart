import '../layout/layout.dart';
import '../layout/layouts/circular_layout.dart';
import '../layout/layouts/constrained_layout.dart';
import '../layout/layouts/force_directed_layout.dart';
import '../layout/layouts/genogram_layout.dart';
import '../layout/layouts/grouped_layout.dart';
import '../layout/layouts/layered_layout.dart';
import '../layout/layouts/radial_tree_layout.dart';
import '../layout/layouts/reflected_layout.dart';
import '../layout/layouts/routing_layout.dart';
import '../layout/layouts/swimlane_layout.dart';
import '../layout/layouts/tree_layout.dart';
import 'geometry_json.dart';

/// Turns a built-in layout into JSON for the web worker. Throws an
/// [UnsupportedError] for any other, which the worker does not know.
Map<String, Object?> encodeLayout(DiagramLayout layout) {
  for (final MapEntry(key: type, value: codec) in _codecs.entries) {
    if (codec.layout == layout.runtimeType) {
      return {'type': type, ...codec.write(layout)};
    }
  }
  throw UnsupportedError('${layout.runtimeType} is not a built-in layout');
}

DiagramLayout decodeLayout(Map<String, Object?> json) {
  final codec = _codecs[json['type']];
  if (codec == null) throw FormatException('Unknown layout ${json['type']}');
  return codec.decode(json);
}

class _Codec<T extends DiagramLayout> {
  final Map<String, Object?> Function(T) encode;
  final T Function(Map<String, Object?>) decode;
  const _Codec(this.encode, this.decode);

  /// Compared exactly: a subclass may lay out differently.
  Type get layout => T;
  Map<String, Object?> write(DiagramLayout layout) => encode(layout as T);
}

DiagramLayout _nested(Object? json) =>
    decodeLayout((json as Map).cast<String, Object?>());

List<Object> _axes(List<AxisConstraint> constraints) => [
  for (final c in constraints) [c.axis.name, c.nodes],
];
List<AxisConstraint> _decodeAxes(Object? json) => [
  for (final [axis as String, nodes as List] in (json as List).cast<List>())
    AxisConstraint(ConstraintAxis.values.byName(axis), nodes.cast()),
];

final _codecs = <String, _Codec>{
  'tree': _Codec<TreeLayout>(
    (l) => {'leafColumns': l.leafColumns},
    (j) => TreeLayout(leafColumns: j['leafColumns'] as int),
  ),
  'layered': _Codec<LayeredLayout>(
    (l) => {
      'sweeps': l.crossingSweeps,
      'refinementBudget': l.crossingRefinementBudget,
      'maxDummyNodes': l.maxDummyNodes,
      'ranking': l.ranking.name,
      'fixedRanks': l.fixedRanks,
    },
    (j) => LayeredLayout(
      crossingSweeps: j['sweeps'] as int,
      crossingRefinementBudget: j['refinementBudget'] as int,
      maxDummyNodes: j['maxDummyNodes'] as int,
      ranking: LayerRanking.values.byName(j['ranking'] as String),
      fixedRanks: (j['fixedRanks'] as Map).cast(),
    ),
  ),
  'circular': _Codec<CircularLayout>((_) => {}, (_) => const CircularLayout()),
  'radial': _Codec<RadialTreeLayout>(
    (l) => {'startAngle': l.startAngle},
    (j) => RadialTreeLayout(startAngle: decodeDouble(j['startAngle'])),
  ),
  'force': _Codec<ForceDirectedLayout>(
    (l) => {
      'iterations': l.iterations,
      'idealLength': l.idealLength,
      'theta': l.theta,
    },
    (j) => ForceDirectedLayout(
      iterations: j['iterations'] as int,
      idealLength: decodeDouble(j['idealLength']),
      theta: decodeDouble(j['theta']),
    ),
  ),
  'genogram': _Codec<GenogramLayout>(
    (l) => {
      'marriages': [
        for (final (a, b) in l.marriages) [a, b],
      ],
      'spouseSpacing': l.spouseSpacing,
    },
    (j) => GenogramLayout(
      marriages: [
        for (final [a as String, b as String]
            in (j['marriages'] as List).cast<List>())
          (a, b),
      ],
      spouseSpacing: decodeDouble(j['spouseSpacing']),
    ),
  ),
  'grouped': _Codec<GroupedLayout>(
    (l) => {
      'inner': encodeLayout(l.inner),
      'outer': encodeLayout(l.outer),
      'padding': l.padding,
    },
    (j) => GroupedLayout(
      inner: _nested(j['inner']),
      outer: _nested(j['outer']),
      padding: decodeDouble(j['padding']),
    ),
  ),
  'swimlane': _Codec<SwimlaneLayout>(
    (l) => {'base': encodeLayout(l.base)},
    (j) => SwimlaneLayout(base: _nested(j['base']) as LayeredLayout),
  ),
  'reflected': _Codec<ReflectedLayout>(
    (l) => {
      'base': encodeLayout(l.base),
      'mainAxis': l.mainAxis,
      'crossAxis': l.crossAxis,
    },
    (j) => ReflectedLayout(
      base: _nested(j['base']),
      mainAxis: j['mainAxis'] as bool,
      crossAxis: j['crossAxis'] as bool,
    ),
  ),
  'constrained': _Codec<ConstrainedLayout>(
    (l) => {
      'base': encodeLayout(l.base),
      'pinned': encodeMap(l.constraints.pinned, encodePoint),
      'alignments': _axes(l.constraints.alignments),
      'ordering': _axes(l.constraints.ordering),
      'gap': l.constraints.gap,
    },
    (j) => ConstrainedLayout(
      base: _nested(j['base']),
      constraints: LayoutConstraints(
        pinned: decodeMap(j['pinned'], decodePoint),
        alignments: _decodeAxes(j['alignments']),
        ordering: _decodeAxes(j['ordering']),
        gap: decodeDouble(j['gap']),
      ),
    ),
  ),
  'routing': _Codec<RoutingLayout>(
    (l) => {
      'base': encodeLayout(l.base),
      'clearance': l.clearance,
      'portSpacing': l.portSpacing,
      'margin': l.margin,
    },
    (j) => RoutingLayout(
      base: _nested(j['base']),
      clearance: decodeDouble(j['clearance']),
      portSpacing: decodeDouble(j['portSpacing']),
      margin: decodeDouble(j['margin']),
    ),
  ),
};
