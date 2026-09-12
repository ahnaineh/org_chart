import 'package:flutter/material.dart';
import '../utils/chart_utils.dart';
import 'package:dgramz/dgramz.dart';

/// Shared presentation and camera settings for gallery scenes.
class ChartConfig {
  // Layout settings
  GraphAxis axis;
  GraphFlow flow;
  double nodeSpacing;
  double levelSpacing;
  double cornerRadius;

  /// Number of columns to arrange leaf nodes in (nodes without children)
  /// Higher values create wider but shorter charts
  int leafColumnCount;

  // Arrow style
  GraphArrowStyle arrowStyle;
  LineEndingType lineEndingType;
  List<double> dashPattern;
  double dashThickness;

  // Interaction settings
  bool isDraggable;
  bool enableZoom;
  bool hideLabelsAtLowZoom;

  EdgeLabelVisibility get edgeLabelVisibility => hideLabelsAtLowZoom
      ? const EdgeLabelVisibility(hideBelow: .5, showAbove: .6)
      : const EdgeLabelVisibility();

  // Scale settings
  double minScale;
  double maxScale;

  // Animation settings
  Duration animationDuration;
  Curve animationCurve;

  // Interactive viewer settings
  bool enableRotation;
  bool constrainBounds;
  bool enableDoubleTapZoom;
  double doubleTapZoomFactor;
  bool enableKeyboardControls;
  double keyboardPanDistance;
  double keyboardZoomFactor;
  bool enableKeyRepeat;
  Duration keyRepeatInitialDelay;
  Duration keyRepeatInterval;
  bool enableCtrlScrollToScale;
  bool enableFling;
  bool enablePan;
  // Zoom on node Settings
  String? zoomOnNodeId;
  double zoomOnNodeScaleFactor;
  // Keyboard animation settings
  bool animateKeyboardTransitions;
  Curve keyboardAnimationCurve;
  Duration keyboardAnimationDuration;

  // Keyboard direction settings
  bool invertArrowKeyDirection;
  ChartConfig({
    this.axis = GraphAxis.vertical,
    this.flow = GraphFlow.startToEnd,
    this.nodeSpacing = 20.0,
    this.levelSpacing = 40.0,
    this.cornerRadius = 8.0,
    this.leafColumnCount = 4,
    GraphArrowStyle? arrowStyle,
    this.lineEndingType = LineEndingType.arrow,
    List<double>? dashPattern,
    this.dashThickness = 2.0,
    this.isDraggable = true,
    this.enableZoom = true,
    this.hideLabelsAtLowZoom = true,
    this.minScale = 0.1,
    this.maxScale = 4.0,
    this.animationDuration = const Duration(milliseconds: 300),
    this.animationCurve = Curves.easeInOut,
    this.enableRotation = false,
    this.constrainBounds = false,
    this.enableDoubleTapZoom = false,
    this.doubleTapZoomFactor = 2.0,
    this.enableKeyboardControls = true,
    this.keyboardPanDistance = 20.0,
    this.keyboardZoomFactor = 1.1,
    this.enableKeyRepeat = true,
    this.keyRepeatInitialDelay = const Duration(milliseconds: 500),
    this.keyRepeatInterval = const Duration(milliseconds: 50),
    this.enableCtrlScrollToScale = true,
    this.enableFling = true,
    this.enablePan = true,
    this.zoomOnNodeId,
    this.zoomOnNodeScaleFactor = 1.5,
    this.animateKeyboardTransitions = true,
    this.keyboardAnimationCurve = Curves.easeInOut,
    this.keyboardAnimationDuration = const Duration(milliseconds: 300),
    this.invertArrowKeyDirection = false,
  }) : dashPattern = dashPattern ?? [8.0, 4.0],
       arrowStyle = arrowStyle ?? const SolidGraphArrow();

  InteractionConfig get interactionConfig => InteractionConfig(
    enableRotation: enableRotation,
    constrainBounds: constrainBounds,
    enableFling: enableFling,
    scrollMode: enablePan ? ScrollMode.both : ScrollMode.none,
  );
  ZoomConfig get zoomConfig => ZoomConfig(
    minScale: minScale,
    maxScale: maxScale,
    enableZoom: enableZoom,
    enableDoubleTapZoom: enableDoubleTapZoom,
    doubleTapZoomFactor: doubleTapZoomFactor,
    enableCtrlScrollToScale: enableCtrlScrollToScale,
  );
  KeyboardConfig get keyboardConfig => KeyboardConfig(
    enableKeyboardControls: enableKeyboardControls,
    keyboardPanDistance: keyboardPanDistance,
    keyboardZoomFactor: keyboardZoomFactor,
    animateKeyboardTransitions: animateKeyboardTransitions,
    keyboardAnimationCurve: keyboardAnimationCurve,
    keyboardAnimationDuration: keyboardAnimationDuration,
    invertArrowKeyDirection: invertArrowKeyDirection,
    enableKeyRepeat: enableKeyRepeat,
    keyRepeatInitialDelay: keyRepeatInitialDelay,
    keyRepeatInterval: keyRepeatInterval,
  );

  /// Get a Paint object for lines based on current settings
  Paint getLinePaint(BuildContext context) {
    return Paint()
      ..color = Theme.of(context).colorScheme.primary
      ..strokeWidth = arrowStyle is DashedGraphArrow ? dashThickness : 2
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round;
  }

  /// Update the arrow style based on current dash pattern
  void updateDashedArrowStyle() {
    if (arrowStyle is DashedGraphArrow) {
      arrowStyle = DashedGraphArrow(pattern: dashPattern);
    }
  }

  /// Helper method to determine the current dash pattern type
  String getDashPatternType() {
    if (dashPattern.length > 2) return 'complex';
    if (dashPattern[0] <= 1.0) return 'dotted';
    return 'simple';
  }

  Map<String, Object?> toJson() => {
    'isDraggable': isDraggable,
    'enableZoom': enableZoom,
    'hideLabelsAtLowZoom': hideLabelsAtLowZoom,
    'enableRotation': enableRotation,
    'constrainBounds': constrainBounds,
    'enableDoubleTapZoom': enableDoubleTapZoom,
    'enableKeyboardControls': enableKeyboardControls,
    'enableKeyRepeat': enableKeyRepeat,
    'enableCtrlScrollToScale': enableCtrlScrollToScale,
    'enableFling': enableFling,
    'enablePan': enablePan,
    'animateKeyboardTransitions': animateKeyboardTransitions,
    'invertArrowKeyDirection': invertArrowKeyDirection,
    'nodeSpacing': nodeSpacing,
    'levelSpacing': levelSpacing,
    'cornerRadius': cornerRadius,
    'dashThickness': dashThickness,
    'minScale': minScale,
    'maxScale': maxScale,
    'doubleTapZoomFactor': doubleTapZoomFactor,
    'keyboardPanDistance': keyboardPanDistance,
    'keyboardZoomFactor': keyboardZoomFactor,
    'zoomOnNodeScaleFactor': zoomOnNodeScaleFactor,
    'animationDuration': animationDuration.inMilliseconds,
    'keyRepeatInitialDelay': keyRepeatInitialDelay.inMilliseconds,
    'keyRepeatInterval': keyRepeatInterval.inMilliseconds,
    'keyboardAnimationDuration': keyboardAnimationDuration.inMilliseconds,
    'animationCurve': ChartUtils.getCurveName(animationCurve),
    'keyboardAnimationCurve': ChartUtils.getCurveName(keyboardAnimationCurve),
    'axis': axis.name,
    'flow': flow.name,
    'lineEndingType': lineEndingType.name,
    'leafColumnCount': leafColumnCount,
    'dashPattern': dashPattern,
    'dashed': arrowStyle is DashedGraphArrow,
    'zoomOnNodeId': zoomOnNodeId,
  };

  factory ChartConfig.fromJson(Map<String, dynamic> json) {
    double number(String key) {
      final value = (json[key] as num).toDouble();
      if (!value.isFinite || value < 0) throw FormatException('Invalid $key');
      return value;
    }

    Duration duration(String key) =>
        Duration(milliseconds: number(key).round());
    Curve curve(String key) {
      final name = json[key] as String;
      final value = ChartUtils.getCurveFromName(name);
      if (ChartUtils.getCurveName(value) != name) {
        throw FormatException('Unknown curve $name');
      }
      return value;
    }

    final result = ChartConfig(
      isDraggable: json['isDraggable'] as bool,
      enableZoom: json['enableZoom'] as bool,
      hideLabelsAtLowZoom: json['hideLabelsAtLowZoom'] as bool? ?? true,
      enableRotation: json['enableRotation'] as bool,
      constrainBounds: json['constrainBounds'] as bool,
      enableDoubleTapZoom: json['enableDoubleTapZoom'] as bool,
      enableKeyboardControls: json['enableKeyboardControls'] as bool,
      enableKeyRepeat: json['enableKeyRepeat'] as bool,
      enableCtrlScrollToScale: json['enableCtrlScrollToScale'] as bool,
      enableFling: json['enableFling'] as bool,
      enablePan: json['enablePan'] as bool,
      animateKeyboardTransitions: json['animateKeyboardTransitions'] as bool,
      invertArrowKeyDirection: json['invertArrowKeyDirection'] as bool,
      nodeSpacing: number('nodeSpacing'),
      levelSpacing: number('levelSpacing'),
      cornerRadius: number('cornerRadius'),
      dashThickness: number('dashThickness'),
      minScale: number('minScale'),
      maxScale: number('maxScale'),
      doubleTapZoomFactor: number('doubleTapZoomFactor'),
      keyboardPanDistance: number('keyboardPanDistance'),
      keyboardZoomFactor: number('keyboardZoomFactor'),
      zoomOnNodeScaleFactor: number('zoomOnNodeScaleFactor'),
      animationDuration: duration('animationDuration'),
      keyRepeatInitialDelay: duration('keyRepeatInitialDelay'),
      keyRepeatInterval: duration('keyRepeatInterval'),
      keyboardAnimationDuration: duration('keyboardAnimationDuration'),
      animationCurve: curve('animationCurve'),
      keyboardAnimationCurve: curve('keyboardAnimationCurve'),
      axis: GraphAxis.values.byName(json['axis'] as String),
      flow: GraphFlow.values.byName(json['flow'] as String),
      lineEndingType: LineEndingType.values.byName(
        json['lineEndingType'] as String,
      ),
      leafColumnCount: json['leafColumnCount'] as int,
      dashPattern: (json['dashPattern'] as List)
          .map((e) => (e as num).toDouble())
          .toList(),
      zoomOnNodeId: json['zoomOnNodeId'] as String?,
    );
    if (result.minScale <= 0 ||
        result.maxScale < result.minScale ||
        result.leafColumnCount < 1 ||
        result.doubleTapZoomFactor <= 0 ||
        result.keyboardZoomFactor <= 0 ||
        result.zoomOnNodeScaleFactor <= 0 ||
        result.dashPattern.isEmpty ||
        result.dashPattern.any((v) => !v.isFinite || v <= 0)) {
      throw const FormatException('Invalid fixture appearance settings');
    }
    result.arrowStyle = json['dashed'] as bool
        ? DashedGraphArrow(pattern: result.dashPattern)
        : const SolidGraphArrow();
    return result;
  }
}
