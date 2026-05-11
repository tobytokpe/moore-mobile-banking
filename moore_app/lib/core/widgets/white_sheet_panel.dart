import 'package:flutter/material.dart';
import '../design_system/colors.dart';
import '../design_system/spacing.dart';

class WhiteSheetPanel extends StatelessWidget {
  final Widget child;
  final EdgeInsetsGeometry? padding;
  final bool overlap;

  const WhiteSheetPanel({
    Key? key,
    required this.child,
    this.padding,
    this.overlap = true,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      // If overlapping, we translate it up. Alternatively, we just use a decoration.
      // Usually, in a layout, the parent positions it with a top margin or a Stack.
      // Here we provide the styling.
      transform: overlap ? Matrix4.translationValues(0.0, -24.0, 0.0) : null,
      padding: padding ?? const EdgeInsets.all(MooreSpacing.lg),
      decoration: const BoxDecoration(
        color: MooreColors.surfaceWhite,
        borderRadius: BorderRadius.only(
          topLeft: Radius.circular(MooreRadii.lg),
          topRight: Radius.circular(MooreRadii.lg),
        ),
      ),
      child: child,
    );
  }
}
