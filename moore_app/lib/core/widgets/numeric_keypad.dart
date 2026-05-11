import 'package:flutter/material.dart';
import '../design_system/colors.dart';
import '../design_system/typography.dart';
import '../design_system/spacing.dart';

class NumericKeypad extends StatelessWidget {
  final Function(String) onNumberTapped;
  final VoidCallback onBackspaceTapped;
  final VoidCallback? onBiometricTapped;
  final bool showBiometric;

  const NumericKeypad({
    Key? key,
    required this.onNumberTapped,
    required this.onBackspaceTapped,
    this.onBiometricTapped,
    this.showBiometric = true,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return GridView.count(
      crossAxisCount: 3,
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      childAspectRatio: 1.2,
      mainAxisSpacing: MooreSpacing.sm,
      crossAxisSpacing: MooreSpacing.sm,
      children: [
        for (var i = 1; i <= 9; i++) _buildNumberButton(i.toString()),
        showBiometric
            ? _buildIconButton(Icons.fingerprint, onBiometricTapped ?? () {})
            : const SizedBox.shrink(),
        _buildNumberButton('0'),
        _buildIconButton(Icons.backspace_outlined, onBackspaceTapped),
      ],
    );
  }

  Widget _buildNumberButton(String number) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: () => onNumberTapped(number),
        customBorder: const CircleBorder(),
        child: Center(
          child: Text(
            number,
            style: MooreTypography.h1.copyWith(
              color: MooreColors.textPrimary,
              fontWeight: FontWeight.w500,
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildIconButton(IconData icon, VoidCallback onTap) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: onTap,
        customBorder: const CircleBorder(),
        child: Center(
          child: Icon(
            icon,
            size: 28,
            color: MooreColors.textPrimary,
          ),
        ),
      ),
    );
  }
}
