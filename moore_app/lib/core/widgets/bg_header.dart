import 'package:flutter/material.dart';
import '../design_system/colors.dart';

class BgHeader extends StatelessWidget {
  final Widget child;
  final double height;
  final EdgeInsetsGeometry? padding;

  const BgHeader({
    Key? key,
    required this.child,
    this.height = 300,
    this.padding,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      height: height,
      padding: padding ?? const EdgeInsets.symmetric(horizontal: 24.0, vertical: 48.0),
      decoration: const BoxDecoration(
        color: MooreColors.primaryBlack,
        // In a real app, this might include a subtle background pattern or gradient
      ),
      child: SafeArea(
        bottom: false,
        child: child,
      ),
    );
  }
}
