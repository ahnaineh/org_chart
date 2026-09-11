import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

/// Shared import/export workflow. The owner validates a complete snapshot before
/// committing it. Explicit paste works without browser clipboard-read permission.
Future<void> showFixtureDialog({
  required BuildContext context,
  required Map<String, Object?> snapshot,
  required void Function(Map<String, dynamic>) restore,
}) => showDialog<void>(
  context: context,
  builder: (_) => _FixtureDialog(snapshot: snapshot, restore: restore),
);

class _FixtureDialog extends StatefulWidget {
  final Map<String, Object?> snapshot;
  final void Function(Map<String, dynamic>) restore;
  const _FixtureDialog({required this.snapshot, required this.restore});
  @override
  State<_FixtureDialog> createState() => _FixtureDialogState();
}

class _FixtureDialogState extends State<_FixtureDialog> {
  late final text = TextEditingController(
    text: const JsonEncoder.withIndent('  ').convert(widget.snapshot),
  );
  String? error;
  bool copied = false;
  @override
  void dispose() {
    text.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: const Text('Scene fixture'),
    content: SizedBox(
      width: 640,
      height: 420,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'Copy this JSON to reproduce the scene, or paste a saved fixture and restore it.',
          ),
          const SizedBox(height: 12),
          Expanded(
            child: TextField(
              controller: text,
              expands: true,
              minLines: null,
              maxLines: null,
              textAlignVertical: TextAlignVertical.top,
              style: const TextStyle(fontFamily: 'monospace', fontSize: 12),
              decoration: const InputDecoration(
                labelText: 'Fixture JSON',
                alignLabelWithHint: true,
                border: OutlineInputBorder(),
              ),
              onChanged: (_) => setState(() {
                copied = false;
                error = null;
              }),
            ),
          ),
          if (error != null)
            Padding(
              padding: const EdgeInsets.only(top: 8),
              child: Semantics(
                liveRegion: true,
                child: Text(
                  error!,
                  style: TextStyle(color: Theme.of(context).colorScheme.error),
                ),
              ),
            ),
        ],
      ),
    ),
    actions: [
      TextButton(
        onPressed: () => Navigator.pop(context),
        child: const Text('Close'),
      ),
      TextButton(
        onPressed: () async {
          try {
            await Clipboard.setData(ClipboardData(text: text.text));
            if (mounted) setState(() => copied = true);
          } catch (e) {
            if (mounted) setState(() => error = 'Could not copy: $e');
          }
        },
        child: Text(copied ? 'Copied' : 'Copy JSON'),
      ),
      FilledButton(
        onPressed: () {
          try {
            if (text.text.length > 10000000) {
              throw const FormatException('Fixture is too large');
            }
            widget.restore(jsonDecode(text.text) as Map<String, dynamic>);
            Navigator.pop(context);
          } catch (e) {
            setState(() => error = 'Could not restore: $e');
          }
        },
        child: const Text('Restore fixture'),
      ),
    ],
  );
}
