import 'package:dgramz/dgramz.dart';
import 'package:flutter/material.dart';

/// Two ways to answer the same request.
class SequenceExample extends StatelessWidget {
  const SequenceExample({super.key});

  @override
  Widget build(BuildContext context) => const Center(
    child: SingleChildScrollView(
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        padding: EdgeInsets.all(16),
        child: SequenceDiagram(
          participants: ['Browser', 'API', 'Database'],
          steps: [
            SequenceMessage('Browser', 'API', label: 'GET /orders'),
            SequenceMessage('API', 'API', label: 'Check token'),
            SequenceMessage('API', 'API', label: 'Valid', reply: true),
            SequenceFragment('alt', [
              SequenceBranch('Cache hit', [
                SequenceMessage(
                  'API',
                  'Browser',
                  label: 'Cached orders',
                  reply: true,
                ),
              ]),
              SequenceBranch('Cache miss', [
                SequenceNote(['API', 'Database'], 'Read replica'),
                SequenceMessage('API', 'Database', label: 'Find orders'),
                SequenceMessage('Database', 'API', label: 'Rows', reply: true),
                SequenceMessage(
                  'API',
                  'Browser',
                  label: 'Fresh orders',
                  reply: true,
                ),
              ]),
            ]),
          ],
        ),
      ),
    ),
  );
}
