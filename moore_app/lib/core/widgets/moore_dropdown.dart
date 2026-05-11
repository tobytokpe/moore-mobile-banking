import 'package:flutter/material.dart';
import '../design_system/colors.dart';
import '../design_system/spacing.dart';
import '../design_system/typography.dart';

class MooreDropdown<T> extends StatelessWidget {
  final T? value;
  final List<DropdownMenuItem<T>> items;
  final ValueChanged<T?> onChanged;
  final String hint;

  const MooreDropdown({
    Key? key,
    required this.value,
    required this.items,
    required this.onChanged,
    this.hint = 'Select an option',
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: MooreSpacing.md),
      decoration: BoxDecoration(
        color: MooreColors.secondaryOffWhite,
        borderRadius: MooreRadii.borderMd,
      ),
      child: DropdownButtonHideUnderline(
        child: DropdownButton<T>(
          value: value,
          isExpanded: true,
          icon: const Icon(Icons.keyboard_arrow_down, color: MooreColors.primaryBlack),
          hint: Text(hint, style: MooreTypography.body.copyWith(color: MooreColors.textSecondary)),
          style: MooreTypography.body.copyWith(color: MooreColors.primaryBlack),
          items: items,
          onChanged: onChanged,
          dropdownColor: MooreColors.surfaceWhite,
          borderRadius: MooreRadii.borderLg,
        ),
      ),
    );
  }
}
