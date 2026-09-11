import 'package:flutter/material.dart';
import 'screens/gallery_screen.dart';

void main() => runApp(const App());

class App extends StatelessWidget {
  const App({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
    debugShowCheckedModeBanner: false,
    title: 'Dgramz Gallery',
    theme: ThemeData(
      colorSchemeSeed: const Color(0xff52796f),
      brightness: Brightness.light,
      scaffoldBackgroundColor: const Color(0xfff7f8f5),
    ),
    home: const GalleryScreen(),
  );
}
