import 'package:flutter/material.dart';

/// Keep editing space available when toolbar controls need several rows.
class SceneControls extends StatelessWidget {
  final Widget child;
  const SceneControls({super.key, required this.child});
  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      if (constraints.maxWidth >= 700) return child;
      return ExpansionTile(
        title: const Text('Tools and settings'),
        leading: const Icon(Icons.tune),
        children: [
          ConstrainedBox(
            constraints: BoxConstraints(
              maxHeight: MediaQuery.sizeOf(context).height * .45,
            ),
            child: SingleChildScrollView(child: child),
          ),
        ],
      );
    },
  );
}
