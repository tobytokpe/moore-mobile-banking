import 'package:flutter/material.dart';
import '../design_system/colors.dart';
import '../design_system/spacing.dart';
import '../design_system/typography.dart';

enum ButtonType { primary, secondary, ghost }

class MooreButton extends StatelessWidget {
  final String text;
  final VoidCallback onPressed;
  final ButtonType type;
  final bool isFullWidth;
  final Widget? icon;

  const MooreButton({
    Key? key,
    required this.text,
    required this.onPressed,
    this.type = ButtonType.primary,
    this.isFullWidth = true,
    this.icon,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    Color backgroundColor;
    Color textColor;
    BorderSide borderSide = BorderSide.none;

    switch (type) {
      case ButtonType.primary:
        backgroundColor = MooreColors.accentBlue;
        textColor = MooreColors.surfaceWhite;
        break;
      case ButtonType.secondary:
        backgroundColor = MooreColors.surfaceWhite;
        textColor = MooreColors.primaryBlack;
        borderSide = const BorderSide(color: MooreColors.primaryBlack, width: 1);
        break;
      case ButtonType.ghost:
        backgroundColor = Colors.transparent;
        textColor = MooreColors.accentBlue;
        break;
    }

    final buttonStyle = ElevatedButton.styleFrom(
      backgroundColor: backgroundColor,
      foregroundColor: textColor,
      elevation: 0,
      padding: const EdgeInsets.symmetric(vertical: MooreSpacing.md, horizontal: MooreSpacing.lg),
      shape: RoundedRectangleBorder(
        borderRadius: MooreRadii.borderLg, // Pill shape approximation based on tokens or use 999
      ),
      side: borderSide,
    ).copyWith(
      shape: MaterialStateProperty.all<RoundedRectangleBorder>(
        RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(999.0), // Ensuring pill-shape
          side: borderSide,
        ),
      ),
    );

    final textWidget = Text(
      text,
      style: MooreTypography.h3.copyWith(color: textColor, fontSize: 16),
    );

    Widget buttonChild = textWidget;
    if (icon != null) {
      buttonChild = Row(
        mainAxisSize: MainAxisSize.min,
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          icon!,
          const SizedBox(width: MooreSpacing.sm),
          textWidget,
        ],
      );
    }

    if (isFullWidth) {
      return SizedBox(
        width: double.infinity,
        child: ElevatedButton(
          onPressed: onPressed,
          style: buttonStyle,
          child: buttonChild,
        ),
      );
    }

    return ElevatedButton(
      onPressed: onPressed,
      style: buttonStyle,
      child: buttonChild,
    );
  }
}
