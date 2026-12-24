import 'dart:io';

/// Builds one static artifact containing documentation and the Flutter gallery.
/// This command never deploys. Set DOCS_URL/DOCS_BASE_URL for a custom host.
Future<void> main() async {
  final root = Directory.current;
  if (!File('doc/package.json').existsSync() ||
      !File('pubspec.yaml').existsSync()) {
    throw StateError('Run from the Dgramz repository root');
  }
  final base = Platform.environment['DOCS_BASE_URL'] ?? '/org_chart/';
  if (!base.startsWith('/') ||
      !base.endsWith('/') ||
      base.contains('..') ||
      base.contains('?') ||
      base.contains('#') ||
      base.contains('\\')) {
    throw ArgumentError(
      'DOCS_BASE_URL must be an absolute URL path ending in /',
    );
  }
  final sdkBin = File(Platform.resolvedExecutable).parent.parent.parent.parent;
  final bundledFlutter = File('${sdkBin.path}/flutter');
  final flutter = bundledFlutter.existsSync() ? bundledFlutter.path : 'flutter';
  Future<void> run(
    String executable,
    List<String> arguments,
    String directory,
  ) async {
    final process = await Process.start(
      executable,
      arguments,
      workingDirectory: directory,
      mode: ProcessStartMode.inheritStdio,
    );
    final status = await process.exitCode;
    if (status != 0) {
      throw ProcessException(
        executable,
        arguments,
        'Site build failed',
        status,
      );
    }
  }

  await run(flutter, [
    'build',
    'web',
    // Browsers without WasmGC load the JavaScript build automatically.
    '--wasm',
    '--release',
    '--base-href',
    '${base}gallery/',
  ], '${root.path}/example');
  await run('npm', ['run', 'build'], '${root.path}/doc');
  final source = Directory('${root.path}/example/build/web');
  final target = Directory('${root.path}/doc/build/gallery');
  if (target.existsSync()) target.deleteSync(recursive: true);
  target.createSync(recursive: true);
  for (final entry in source.listSync(recursive: true, followLinks: false)) {
    final path = '${target.path}${entry.path.substring(source.path.length)}';
    if (entry is Directory) Directory(path).createSync(recursive: true);
    if (entry is File) {
      File(path).parent.createSync(recursive: true);
      entry.copySync(path);
    }
  }
  stdout.writeln('Dgramz static site: ${root.path}/doc/build');
  stdout.writeln('Gallery route: ${base}gallery/');
  stdout.writeln(
    'Built for local review. Publication still requires completed release gates.',
  );
}
