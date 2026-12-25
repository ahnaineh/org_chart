import 'package:flutter/painting.dart';
import '../edges/edge_style.dart';

/// State of the marriage between two people.
enum MarriageStatus {
  married,
  separated,
  divorced;

  /// Slashes drawn across the marriage line, following genogram notation.
  int get slashes => index;
}

/// Appearance of the lines in a genogram. Each style is applied over the
/// diagram's own edge style.
class GenogramStyle {
  final EdgeStyle married, separated, divorced;

  /// The line from a marriage to a child of both spouses.
  final EdgeStyle child;

  /// The line from a lone parent to a child.
  final EdgeStyle singleParentChild;

  /// Colors that tell marriages and their children apart, assigned in turn to
  /// styles without a color. An empty list draws all of them alike.
  final List<Color> marriageColors;

  /// Length of the slashes that mark separations and divorces.
  final double slashLength;

  /// Distance from the spouse to the point where children branch off.
  final double childBranchDistance;

  /// Gap between the lines of a person's marriages.
  final double marriageSpacing;

  const GenogramStyle({
    this.married = const EdgeStyle(),
    this.separated = const EdgeStyle(),
    this.divorced = const EdgeStyle(),
    this.child = const EdgeStyle(),
    this.singleParentChild = const EdgeStyle(),
    this.marriageColors = const [
      Color(0xff2196f3),
      Color(0xfff44336),
      Color(0xff4caf50),
      Color(0xffff9800),
      Color(0xff9c27b0),
      Color(0xff009688),
    ],
    this.slashLength = 12,
    this.childBranchDistance = 16,
    this.marriageSpacing = 8,
  });

  EdgeStyle marriage(MarriageStatus status) => switch (status) {
    MarriageStatus.married => married,
    MarriageStatus.separated => separated,
    MarriageStatus.divorced => divorced,
  };
}
