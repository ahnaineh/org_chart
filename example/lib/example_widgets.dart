import 'package:flutter/material.dart';

/// A diagram with a row of controls above it.
class ExampleView extends StatelessWidget {
  final List<Widget> controls;
  final Widget child;
  const ExampleView({super.key, this.controls = const [], required this.child});

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      Padding(
        padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
        child: Wrap(
          spacing: 8,
          runSpacing: 8,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: controls,
        ),
      ),
      const Divider(height: 1),
      Expanded(child: child),
    ],
  );
}

/// The box that the examples use as a node.
class NodeCard extends StatelessWidget {
  final String title;
  final String? subtitle;
  final Color? accent;
  final double width;
  final bool isSelected, isHighlighted;

  /// Shown below the text.
  final Widget? child;

  const NodeCard({
    super.key,
    required this.title,
    this.subtitle,
    this.accent,
    this.width = 170,
    this.isSelected = false,
    this.isHighlighted = false,
    this.child,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context), colors = theme.colorScheme;
    return Container(
      width: width,
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: isHighlighted
            ? colors.primaryContainer
            : colors.surfaceContainerLow,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(
          color: isSelected ? colors.primary : accent ?? colors.outlineVariant,
          width: 1.5,
          strokeAlign: BorderSide.strokeAlignInside,
        ),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title,
            style: theme.textTheme.titleSmall,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
          ),
          if (subtitle case final subtitle?)
            Text(
              subtitle,
              style: theme.textTheme.bodySmall,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
          ?child,
        ],
      ),
    );
  }
}
