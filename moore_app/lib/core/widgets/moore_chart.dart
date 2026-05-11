import 'package:flutter/material.dart';
import '../design_system/colors.dart';
import '../design_system/spacing.dart';

class MooreChart extends StatelessWidget {
  final List<double> data;
  final double height;
  
  const MooreChart({
    Key? key,
    required this.data,
    this.height = 200,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    if (data.isEmpty) return const SizedBox();
    
    final maxVal = data.reduce((curr, next) => curr > next ? curr : next);
    
    return Container(
      height: height,
      padding: const EdgeInsets.all(MooreSpacing.md),
      decoration: BoxDecoration(
        color: MooreColors.surfaceWhite,
        borderRadius: MooreRadii.borderLg,
        border: Border.all(color: MooreColors.secondaryOffWhite),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceEvenly,
        crossAxisAlignment: CrossAxisAlignment.end,
        children: data.map((val) {
          final barHeight = maxVal == 0 ? 0.0 : (val / maxVal) * (height - MooreSpacing.xl * 2);
          return Container(
            width: 24,
            height: barHeight,
            decoration: const BoxDecoration(
              color: MooreColors.accentBlue,
              borderRadius: BorderRadius.vertical(top: Radius.circular(MooreRadii.sm)),
            ),
          );
        }).toList(),
      ),
    );
  }
}
