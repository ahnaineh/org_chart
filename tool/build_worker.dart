import 'dart:io';

Future<void> main() async {
  final result = await Process.run(Platform.resolvedExecutable, [
    'compile',
    'js',
    '-O2',
    'lib/src/diagram/worker/entry.dart',
    '-o',
    'assets/diagram_worker.js',
  ]);
  stdout.write(result.stdout);
  stderr.write(result.stderr);
  exitCode = result.exitCode;
}
