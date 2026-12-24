/// Presentation-only zoom thresholds for edge labels. Geometry stays cached;
/// camera changes do not request layout or rerouting. Exports include labels.
class EdgeLabelVisibility {
  /// Hide below this scale. Zero keeps labels visible at every scale.
  final double hideBelow;

  /// Restore hidden labels at this scale. A value above [hideBelow] prevents
  /// flickering when zoom oscillates near the threshold.
  final double showAbove;

  const EdgeLabelVisibility({this.hideBelow = 0, this.showAbove = 0})
    : assert(hideBelow >= 0 && hideBelow < double.infinity),
      assert(showAbove >= hideBelow && showAbove < double.infinity);

  bool visibleAt(double scale, {required bool wasVisible}) =>
      scale >= (wasVisible ? hideBelow : showAbove);
}
