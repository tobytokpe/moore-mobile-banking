import 'package:flutter/material.dart';
import '../design_system/colors.dart';
import '../design_system/typography.dart';
import '../design_system/spacing.dart';
import 'numeric_keypad.dart';

class PinScreen extends StatefulWidget {
  final String title;
  final String subtitle;
  final int pinLength;
  final Function(String) onPinComplete;
  final bool showBiometric;
  final VoidCallback? onBiometricTapped;

  const PinScreen({
    Key? key,
    required this.title,
    required this.subtitle,
    required this.onPinComplete,
    this.pinLength = 4,
    this.showBiometric = true,
    this.onBiometricTapped,
  }) : super(key: key);

  @override
  State<PinScreen> createState() => _PinScreenState();
}

class _PinScreenState extends State<PinScreen> {
  String _pin = '';

  void _handleNumberTapped(String number) {
    if (_pin.length < widget.pinLength) {
      setState(() {
        _pin += number;
      });
      if (_pin.length == widget.pinLength) {
        widget.onPinComplete(_pin);
      }
    }
  }

  void _handleBackspace() {
    if (_pin.isNotEmpty) {
      setState(() {
        _pin = _pin.substring(0, _pin.length - 1);
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MooreColors.surfaceWhite,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: MooreSpacing.lg),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Spacer(flex: 2),
              Text(
                widget.title,
                style: MooreTypography.h2,
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: MooreSpacing.md),
              Text(
                widget.subtitle,
                style: MooreTypography.body.copyWith(color: MooreColors.textSecondary),
                textAlign: TextAlign.center,
              ),
              const Spacer(),
              _buildPinDots(),
              const Spacer(flex: 2),
              NumericKeypad(
                onNumberTapped: _handleNumberTapped,
                onBackspaceTapped: _handleBackspace,
                showBiometric: widget.showBiometric,
                onBiometricTapped: widget.onBiometricTapped,
              ),
              const SizedBox(height: MooreSpacing.xl),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildPinDots() {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: List.generate(widget.pinLength, (index) {
        final isActive = index < _pin.length;
        return Container(
          margin: const EdgeInsets.symmetric(horizontal: 12.0),
          width: 16.0,
          height: 16.0,
          decoration: BoxDecoration(
            color: isActive ? MooreColors.accentBlue : MooreColors.textSecondary.withOpacity(0.2),
            shape: BoxShape.circle,
          ),
        );
      }),
    );
  }
}
