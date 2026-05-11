import 'package:flutter/material.dart';
import 'core/design_system/theme.dart';
import 'screens/main_navigation.dart';

void main() {
  runApp(const MooreApp());
}

class MooreApp extends StatelessWidget {
  const MooreApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Moore Neobank',
      debugShowCheckedModeBanner: false,
      theme: MooreTheme.lightTheme,
      home: const MainNavigation(),
    );
  }
}
