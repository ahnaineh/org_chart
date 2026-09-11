import 'package:flutter/material.dart';

import 'diagram_screen.dart';
import 'node_editor_screen.dart';

/// Discoverable entry points into the same diagram engine and editing tools.
class GalleryScreen extends StatelessWidget {
  const GalleryScreen({super.key});

  static const scenes = [
    (
      'Process',
      Icons.account_tree_outlined,
      'Multiple parents, feedback loops, and self connections.',
      'Move a step, compare layouts, then adjust routing clearance.',
    ),
    (
      'Organization',
      Icons.workspaces_outline,
      'A hierarchy with shared stems and individual connections.',
      'Compare connection modes and collapse or expand a branch.',
    ),
    (
      'Family',
      Icons.family_restroom,
      'Partners and children connected through family relationships.',
      'Move a family member and inspect the shared relationship routes.',
    ),
    (
      'Crossings',
      Icons.add_road_outlined,
      'Independent connections crossing without forming a junction.',
      'Compare plain crossings, gaps, and bridges.',
    ),
    (
      'Compound',
      Icons.select_all,
      'Nested groups with connections across their boundaries.',
      'Inspect group geometry and try a different placement algorithm.',
    ),
    (
      'Node editor',
      Icons.hub_outlined,
      'Typed ports, editable values, and executable connections.',
      'Connect sockets, select with Marquee, and evaluate the graph.',
    ),
  ];

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('Diagram Gallery')),
    body: LayoutBuilder(
      builder: (context, constraints) {
        final columns = constraints.maxWidth >= 1100
            ? 3
            : constraints.maxWidth >= 700
            ? 2
            : 1;
        return SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1280),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Explore the connections.',
                    style: Theme.of(context).textTheme.headlineLarge,
                  ),
                  const SizedBox(height: 12),
                  const Text(
                    'Choose a scene, experiment with its layout, and edit it. '
                    'Every example uses the package’s shared rendering and interaction tools.',
                  ),
                  const SizedBox(height: 28),
                  LayoutBuilder(
                    builder: (context, grid) => Wrap(
                      spacing: 16,
                      runSpacing: 16,
                      children: [
                        for (final scene in scenes)
                          SizedBox(
                            width:
                                (grid.maxWidth - 16 * (columns - 1)) / columns,
                            child: Card(
                              clipBehavior: Clip.antiAlias,
                              child: InkWell(
                                onTap: () => Navigator.of(context).push(
                                  MaterialPageRoute<void>(
                                    builder: (_) => scene.$1 == 'Node editor'
                                        ? const NodeEditorScreen()
                                        : DiagramScreen(
                                            initialPreset: scene.$1,
                                          ),
                                  ),
                                ),
                                child: Padding(
                                  padding: const EdgeInsets.all(24),
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Icon(
                                        scene.$2,
                                        size: 32,
                                        color: Theme.of(
                                          context,
                                        ).colorScheme.primary,
                                      ),
                                      const SizedBox(height: 20),
                                      Text(
                                        scene.$1,
                                        style: Theme.of(
                                          context,
                                        ).textTheme.titleLarge,
                                      ),
                                      const SizedBox(height: 12),
                                      Text(scene.$3),
                                      const SizedBox(height: 20),
                                      Text(
                                        scene.$4,
                                        style: Theme.of(
                                          context,
                                        ).textTheme.bodySmall,
                                      ),
                                      const SizedBox(height: 24),
                                      const Row(
                                        children: [
                                          Text('Open playground'),
                                          SizedBox(width: 8),
                                          Icon(Icons.arrow_forward, size: 18),
                                        ],
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        );
      },
    ),
  );
}
