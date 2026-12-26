import 'package:flutter/material.dart';
import 'examples/family.dart';
import 'examples/gantt_chart.dart';
import 'examples/groups.dart';
import 'examples/large_chart.dart';
import 'examples/node_editor.dart';
import 'examples/org_chart.dart';
import 'examples/process.dart';
import 'examples/sequence_diagram.dart';
import 'examples/swimlanes.dart';
import 'examples/treemap.dart';

void main() => runApp(const Gallery());

typedef Example = ({
  String title,
  String hint,
  IconData icon,
  Widget Function() build,
});

/// Every example is one file in `examples/`, and shows one way to use dgramz.
final List<Example> examples = [
  (
    title: 'Org chart',
    hint: 'Drop a person on another to change who they report to.',
    icon: Icons.account_tree_outlined,
    build: OrgChartExample.new,
  ),
  (
    title: 'Process',
    hint: 'Move a step: edges and labels find new ways around it.',
    icon: Icons.route_outlined,
    build: ProcessExample.new,
  ),
  (
    title: 'Swimlanes',
    hint: 'Drop a step in another lane to give it to someone else.',
    icon: Icons.view_stream_outlined,
    build: SwimlanesExample.new,
  ),
  (
    title: 'Sequence diagram',
    hint: 'Follow a request through the cache and the database.',
    icon: Icons.swap_horiz,
    build: SequenceExample.new,
  ),
  (
    title: 'Gantt chart',
    hint: 'Drag a task to move it or drag either end to resize it.',
    icon: Icons.view_timeline_outlined,
    build: GanttExample.new,
  ),
  (
    title: 'Treemap',
    hint: 'Tap a file type to see its share of the disk.',
    icon: Icons.dashboard_outlined,
    build: TreemapExample.new,
  ),
  (
    title: 'Family',
    hint: 'Children branch off their parents’ marriage line.',
    icon: Icons.family_restroom,
    build: FamilyExample.new,
  ),
  (
    title: 'Groups',
    hint: 'Collapse a team to see it as a single node.',
    icon: Icons.select_all,
    build: GroupsExample.new,
  ),
  (
    title: 'Node editor',
    hint:
        'Drag from a port to connect it. Tap an edge to change it. '
        'Ctrl+C, Ctrl+V, Ctrl+Z and Delete work.',
    icon: Icons.hub_outlined,
    build: NodeEditorExample.new,
  ),
  (
    title: 'Large chart',
    hint: 'Only what is on screen is built. Zoom in and drag someone.',
    icon: Icons.grid_view,
    build: LargeChartExample.new,
  ),
];

class Gallery extends StatefulWidget {
  const Gallery({super.key});

  @override
  State<Gallery> createState() => _GalleryState();
}

class _GalleryState extends State<Gallery> {
  int _index = 0;
  bool _dark = false;

  @override
  Widget build(BuildContext context) {
    final example = examples[_index];
    return MaterialApp(
      title: 'dgramz gallery',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorSchemeSeed: const Color(0xff52796f),
        brightness: _dark ? Brightness.dark : Brightness.light,
      ),
      home: LayoutBuilder(
        builder: (context, constraints) {
          final wide = constraints.maxWidth >= 800;
          return Scaffold(
            appBar: AppBar(
              title: Text(example.title),
              actions: [
                IconButton(
                  tooltip: _dark ? 'Light theme' : 'Dark theme',
                  icon: Icon(_dark ? Icons.light_mode : Icons.dark_mode),
                  onPressed: () => setState(() => _dark = !_dark),
                ),
              ],
            ),
            drawer: wide ? null : _navigation(closes: true),
            body: Row(
              children: [
                if (wide) _navigation(closes: false),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      Padding(
                        padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
                        child: Text(example.hint),
                      ),
                      Expanded(
                        child: KeyedSubtree(
                          key: ValueKey(_index),
                          child: example.build(),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          );
        },
      ),
    );
  }

  Widget _navigation({required bool closes}) => Builder(
    builder: (context) => NavigationDrawer(
      selectedIndex: _index,
      onDestinationSelected: (index) {
        setState(() => _index = index);
        if (closes) Navigator.pop(context);
      },
      children: [
        const SizedBox(height: 12),
        for (final example in examples)
          NavigationDrawerDestination(
            icon: Icon(example.icon),
            label: Text(example.title),
          ),
      ],
    ),
  );
}
