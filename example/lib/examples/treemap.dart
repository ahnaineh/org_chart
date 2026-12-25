import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';

const _storage = {
  'Media': {'Video': 38, 'Photos': 21, 'Audio': 7, 'Artwork': 4},
  'Projects': {'Client work': 18, 'Prototypes': 9, 'Assets': 6, 'Notes': 2},
  'Backups': {'Laptop': 14, 'Phone': 9, 'Tablet': 4},
};

/// Each file type takes up its share of the disk.
class TreemapExample extends StatelessWidget {
  const TreemapExample({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context), colors = theme.colorScheme;
    final groups = {
      for (final group in _storage.keys)
        for (final name in _storage[group]!.keys) name: group,
    };
    return Padding(
      padding: const EdgeInsets.all(12),
      child: Treemap<String>(
        roots: _storage.keys.toList(),
        childrenOf: (name) => _storage[name]?.keys ?? const [],
        valueOf: (name) => _storage[groups[name]]![name]!,
        headerExtent: 34,
        gap: 5,
        onTap: (tile) => ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(
              '${tile.data} uses ${(tile.share * 100).round()}% of the disk',
            ),
          ),
        ),
        tileBuilder: (context, tile) {
          final amount = '${tile.value.round()} GB';
          if (tile.depth == 0) {
            return Align(
              alignment: AlignmentDirectional.centerStart,
              child: Text(
                '${tile.data}  ·  $amount',
                style: theme.textTheme.titleSmall,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
              ),
            );
          }
          final color = switch (groups[tile.data]) {
            'Media' => colors.primaryContainer,
            'Projects' => colors.tertiaryContainer,
            _ => colors.secondaryContainer,
          };
          final narrow =
              tile.size.width < 70 && tile.size.height > tile.size.width;
          return Container(
            alignment: AlignmentDirectional.topStart,
            padding: EdgeInsets.all(narrow ? 6 : 12),
            decoration: BoxDecoration(
              color: Color.lerp(color, colors.surface, .35 - tile.share),
              borderRadius: BorderRadius.circular(10),
            ),
            child: FittedBox(
              fit: BoxFit.scaleDown,
              child: narrow
                  ? RotatedBox(
                      quarterTurns: 3,
                      child: Text('${tile.data}  ·  $amount'),
                    )
                  : Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(tile.data, style: theme.textTheme.titleMedium),
                        Text(amount, style: theme.textTheme.bodyMedium),
                      ],
                    ),
            ),
          );
        },
      ),
    );
  }
}
