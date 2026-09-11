import 'dart:io';

/// Type-check every Dart fence in the Docusaurus guides against this checkout.
/// Each fence is a complete library; factory examples explicitly leave ownership
/// to their caller. Generated files live in .dart_tool and are never published.
Future<void> main() async {
  final root = Directory.current;
  final output = Directory('${root.path}/.dart_tool/documentation_examples');
  if (output.existsSync()) output.deleteSync(recursive: true);
  output.createSync(recursive: true);
  final files =
      Directory('${root.path}/doc/docs')
          .listSync(recursive: true)
          .whereType<File>()
          .where((f) => f.path.endsWith('.mdx'))
          .toList()
        ..sort((a, b) => a.path.compareTo(b.path));
  final fences = RegExp(r'^```dart[^\n]*\n([\s\S]*?)^```\s*$', multiLine: true);
  var count = 0;
  for (final file in files) {
    var index = 0;
    for (final match in fences.allMatches(file.readAsStringSync())) {
      final relative = file.path.substring(root.path.length + 1);
      final name = relative.replaceAll(RegExp(r'[^a-zA-Z0-9_]'), '_');
      File('${output.path}/${name}_${index++}.dart').writeAsStringSync(
        '// Source: $relative, Dart example $index\n${match[1]}',
      );
      count++;
    }
  }
  if (count == 0) throw StateError('No documentation Dart examples found');
  stdout.writeln('Checking $count Dart examples from Docusaurus guides.');
  final result = await Process.run(Platform.resolvedExecutable, [
    'analyze',
    output.path,
  ]);
  stdout.write(result.stdout);
  stderr.write(result.stderr);
  exitCode = result.exitCode;
}
