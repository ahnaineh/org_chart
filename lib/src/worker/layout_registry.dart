import '../layout/layout.dart';
import '../layout/layouts/reflected_layout.dart';
import '../geometry/geometry.dart';
import '../layout/layouts/tree_layout.dart';
import '../layout/layouts/regional_layout.dart';
import '../layout/layouts/routing_layout.dart';
import '../layout/layouts/layered_layout.dart';
import '../layout/layouts/circular_layout.dart';
import '../layout/layouts/radial_tree_layout.dart';
import '../layout/layouts/force_directed_layout.dart';
import '../layout/layouts/genogram_layout.dart';
import '../layout/layouts/grouped_layout.dart';
import '../layout/layouts/constrained_layout.dart';

/// A codec is executable application code; only its ID and configuration cross
/// the transport. Register custom codecs in both the host and worker entrypoint.
class LayoutCodec<T extends DiagramLayout> {
  final String id;
  final Map<String, Object?> Function(T) encode;
  final T Function(Map<String, Object?>) decode;
  const LayoutCodec({
    required this.id,
    required this.encode,
    required this.decode,
  });
  bool accepts(DiagramLayout layout) => layout is T;
  Map<String, Object?> write(DiagramLayout layout) => encode(layout as T);
}

class LayoutRegistry {
  final Map<String, LayoutCodec> _codecs = {};
  Iterable<String> get ids => List.unmodifiable(_codecs.keys);
  void register<T extends DiagramLayout>(LayoutCodec<T> codec) {
    if (codec.id.isEmpty || _codecs.containsKey(codec.id)) {
      throw ArgumentError('Duplicate or empty layout codec ID: ${codec.id}');
    }
    _codecs[codec.id] = codec;
  }

  Map<String, Object?> encode(DiagramLayout algorithm) {
    final codecs = _codecs.values.where((c) => c.accepts(algorithm)).toList();
    if (codecs.length != 1) {
      throw UnsupportedError(
        'Expected exactly one layout codec for ${algorithm.runtimeType}; found ${codecs.length}',
      );
    }
    final codec = codecs.single;
    final config = codec.write(algorithm);
    if (config.containsKey('type')) {
      throw ArgumentError('Layout configuration reserves type');
    }
    return {'type': codec.id, ...config};
  }

  DiagramLayout decode(Map config) {
    final codec = _codecs[config['type']];
    if (codec == null) {
      throw FormatException('Unknown layout algorithm: ${config['type']}');
    }
    return codec.decode(Map<String, Object?>.from(config));
  }

  LayoutRegistry();
  factory LayoutRegistry.builtins() {
    final registry = LayoutRegistry();
    registry.register(
      LayoutCodec<ReflectedLayout>(
        id: 'reflected',
        encode: (a) => {
          'base': registry.encode(a.base),
          'main': a.mainAxis,
          'cross': a.crossAxis,
        },
        decode: (c) => ReflectedLayout(
          base: registry.decode((c['base'] as Map).cast<String, Object?>()),
          mainAxis: c['main'] as bool,
          crossAxis: c['cross'] as bool,
        ),
      ),
    );
    registry.register(
      LayoutCodec<TreeLayout>(
        id: 'tree',
        encode: (a) => {'columns': a.leafColumns},
        decode: (c) => TreeLayout(leafColumns: c['columns'] as int),
      ),
    );
    registry.register(
      LayoutCodec<LayeredLayout>(
        id: 'layered',
        encode: (a) => {
          'sweeps': a.crossingSweeps,
          'refinementBudget': a.crossingRefinementBudget,
          'dummies': a.maxDummyNodes,
          'ranking': a.ranking.index,
          'fixedRanks': a.fixedRanks,
        },
        decode: (c) => LayeredLayout(
          crossingSweeps: c['sweeps'] as int,
          crossingRefinementBudget: (c['refinementBudget'] as int?) ?? 20000,
          maxDummyNodes: c['dummies'] as int,
          ranking: LayerRanking.values[(c['ranking'] as int?) ?? 0],
          fixedRanks:
              (c['fixedRanks'] as Map?)?.cast<String, int>() ?? const {},
        ),
      ),
    );
    registry.register(
      LayoutCodec<CircularLayout>(
        id: 'circular',
        encode: (_) => {},
        decode: (_) => const CircularLayout(),
      ),
    );
    registry.register(
      LayoutCodec<RadialTreeLayout>(
        id: 'radial',
        encode: (a) => {'angle': a.startAngle},
        decode: (c) =>
            RadialTreeLayout(startAngle: (c['angle'] as num).toDouble()),
      ),
    );
    registry.register(
      LayoutCodec<ForceDirectedLayout>(
        id: 'force',
        encode: (a) => {
          'iterations': a.iterations,
          'length': a.idealLength,
          'theta': a.theta,
        },
        decode: (c) => ForceDirectedLayout(
          iterations: c['iterations'] as int,
          idealLength: (c['length'] as num).toDouble(),
          theta: (c['theta'] as num?)?.toDouble() ?? .7,
        ),
      ),
    );
    registry.register(
      LayoutCodec<GenogramLayout>(
        id: 'family',
        encode: (a) => {
          'unions': [
            for (final u in a.unions) [u.$1, u.$2],
          ],
          'spacing': a.spouseSpacing,
        },
        decode: (c) => GenogramLayout(
          unions: [
            for (final u in c['unions'] as List)
              (u[0] as String, u[1] as String),
          ],
          spouseSpacing: (c['spacing'] as num).toDouble(),
        ),
      ),
    );
    registry.register(
      LayoutCodec<GroupedLayout>(
        id: 'grouped',
        encode: (a) => {
          'inner': registry.encode(a.inner),
          'outer': registry.encode(a.outer),
          'padding': a.padding,
        },
        decode: (c) => GroupedLayout(
          inner: registry.decode(c['inner'] as Map),
          outer: registry.decode(c['outer'] as Map),
          padding: (c['padding'] as num).toDouble(),
        ),
      ),
    );
    List<Object> axes(List<AxisConstraint> values) => [
      for (final a in values) [a.axis.index, a.nodes],
    ];
    List<AxisConstraint> readAxes(Object? values) => [
      for (final a in values as List)
        AxisConstraint(
          ConstraintAxis.values[a[0] as int],
          List<String>.from(a[1]),
        ),
    ];
    registry.register(
      LayoutCodec<ConstrainedLayout>(
        id: 'constrained',
        encode: (a) => {
          'base': registry.encode(a.base),
          'pins': {
            for (final p in a.constraints.pinned.entries)
              p.key: [p.value.dx, p.value.dy],
          },
          'align': axes(a.constraints.alignments),
          'order': axes(a.constraints.ordering),
          'gap': a.constraints.gap,
        },
        decode: (c) => ConstrainedLayout(
          base: registry.decode(c['base'] as Map),
          constraints: LayoutConstraints(
            pinned: {
              for (final e in (c['pins'] as Map).entries)
                e.key as String: Offset(
                  (e.value[0] as num).toDouble(),
                  (e.value[1] as num).toDouble(),
                ),
            },
            alignments: readAxes(c['align']),
            ordering: readAxes(c['order']),
            gap: (c['gap'] as num).toDouble(),
          ),
        ),
      ),
    );
    registry.register(
      LayoutCodec<RoutingLayout>(
        id: 'routing',
        encode: (a) => {
          'base': registry.encode(a.base),
          'clearance': a.clearance,
          'ports': a.portSpacing,
          'conflict': a.conflict.index,
          'reservations': {
            for (final e in a.reservations.entries)
              e.key: [e.value.left, e.value.top, e.value.right, e.value.bottom],
          },
          'labels': {
            for (final e in a.labels.entries)
              e.key: [
                for (final s in e.value) [s.width, s.height],
              ],
          },
        },
        decode: (c) => RoutingLayout(
          base: registry.decode(c['base'] as Map),
          clearance: (c['clearance'] as num).toDouble(),
          portSpacing: (c['ports'] as num).toDouble(),
          conflict: RoutingSpaceConflict.values[c['conflict'] as int],
          reservations: {
            for (final e in (c['reservations'] as Map).entries)
              e.key as String: RoutingReservation(
                left: (e.value[0] as num).toDouble(),
                top: (e.value[1] as num).toDouble(),
                right: (e.value[2] as num).toDouble(),
                bottom: (e.value[3] as num).toDouble(),
              ),
          },
          labels: {
            for (final e in (c['labels'] as Map).entries)
              e.key as String: [
                for (final s in e.value)
                  Size((s[0] as num).toDouble(), (s[1] as num).toDouble()),
              ],
          },
        ),
      ),
    );
    registry.register(
      LayoutCodec<RegionalLayout>(
        id: 'regional',
        encode: (a) => {
          'base': registry.encode(a.base),
          'region': a.region.toList(),
          'anchor': a.anchor,
          'positions': {
            for (final e in a.positions.entries)
              e.key: [e.value.dx, e.value.dy],
          },
          'bounds': {
            for (final e in a.groupBounds.entries)
              e.key: [e.value.left, e.value.top, e.value.right, e.value.bottom],
          },
          'feedback': a.feedbackEdges.toList(),
        },
        decode: (c) => RegionalLayout(
          base: registry.decode(c['base'] as Map),
          region: List<String>.from(c['region'] as List),
          anchor: c['anchor'] as String?,
          positions: {
            for (final e in (c['positions'] as Map).entries)
              e.key as String: Offset(
                (e.value[0] as num).toDouble(),
                (e.value[1] as num).toDouble(),
              ),
          },
          groupBounds: {
            for (final e in (c['bounds'] as Map).entries)
              e.key as String: Rect.fromLTRB(
                (e.value[0] as num).toDouble(),
                (e.value[1] as num).toDouble(),
                (e.value[2] as num).toDouble(),
                (e.value[3] as num).toDouble(),
              ),
          },
          feedbackEdges: Set<String>.from(c['feedback'] as List),
        ),
      ),
    );
    return registry;
  }
}
