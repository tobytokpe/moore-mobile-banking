import 'package:flutter/material.dart';
import '../design_system/colors.dart';
import '../design_system/spacing.dart';
import '../design_system/typography.dart';

class MooreInput extends StatelessWidget {
  final String hintText;
  final TextEditingController? controller;
  final bool obscureText;
  final Widget? prefixIcon;
  final Widget? suffixIcon;
  final TextInputType keyboardType;

  const MooreInput({
    Key? key,
    required this.hintText,
    this.controller,
    this.obscureText = false,
    this.prefixIcon,
    this.suffixIcon,
    this.keyboardType = TextInputType.text,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return TextField(
      controller: controller,
      obscureText: obscureText,
      keyboardType: keyboardType,
      style: MooreTypography.body,
      decoration: InputDecoration(
        hintText: hintText,
        hintStyle: MooreTypography.body.copyWith(color: MooreColors.textSecondary),
        filled: true,
        fillColor: MooreColors.surfaceWhite,
        contentPadding: const EdgeInsets.symmetric(
          vertical: MooreSpacing.md,
          horizontal: MooreSpacing.lg,
        ),
        prefixIcon: prefixIcon,
        suffixIcon: suffixIcon,
        enabledBorder: OutlineInputBorder(
          borderRadius: MooreRadii.borderMd,
          borderSide: BorderSide(color: MooreColors.textSecondary.withOpacity(0.2)),
        ),
        focusedBorder: const OutlineInputBorder(
          borderRadius: MooreRadii.borderMd,
          borderSide: BorderSide(color: MooreColors.accentBlue, width: 2),
        ),
        errorBorder: const OutlineInputBorder(
          borderRadius: MooreRadii.borderMd,
          borderSide: BorderSide(color: MooreColors.errorRed, width: 2),
        ),
      ),
    );
  }
}
