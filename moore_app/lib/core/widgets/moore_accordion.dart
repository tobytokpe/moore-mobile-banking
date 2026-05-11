import 'package:flutter/material.dart';
import '../design_system/colors.dart';
import '../design_system/spacing.dart';
import '../design_system/typography.dart';

class MooreAccordion extends StatelessWidget {
  final String title;
  final Widget content;
  final bool initiallyExpanded;

  const MooreAccordion({
    Key? key,
    required this.title,
    required this.content,
    this.initiallyExpanded = false,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: MooreSpacing.md),
      decoration: BoxDecoration(
        color: MooreColors.surfaceWhite,
        borderRadius: MooreRadii.borderMd,
        border: Border.all(color: MooreColors.secondaryOffWhite, width: 1.5),
      ),
      child: Theme(
        data: Theme.of(context).copyWith(dividerColor: Colors.transparent),
        child: ExpansionTile(
          initiallyExpanded: initiallyExpanded,
          iconColor: MooreColors.primaryBlack,
          collapsedIconColor: MooreColors.textSecondary,
          title: Text(
            title,
            style: MooreTypography.body.copyWith(fontWeight: FontWeight.w600),
          ),
          childrenPadding: const EdgeInsets.fromLTRB(MooreSpacing.md, 0, MooreSpacing.md, MooreSpacing.md),
          expandedCrossAxisAlignment: CrossAxisAlignment.start,
          children: [content],
        ),
      ),
    );
  }
}
