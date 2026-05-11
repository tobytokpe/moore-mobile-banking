import 'package:flutter/material.dart';
import 'colors.dart';
import 'typography.dart';

class MooreTheme {
  static ThemeData get lightTheme {
    return ThemeData(
      primaryColor: MooreColors.primaryBlack,
      scaffoldBackgroundColor: MooreColors.secondaryOffWhite,
      colorScheme: const ColorScheme.light(
        primary: MooreColors.primaryBlack,
        secondary: MooreColors.accentBlue,
        surface: MooreColors.surfaceWhite,
        error: MooreColors.errorRed,
      ),
      textTheme: TextTheme(
        displayLarge: MooreTypography.h1,
        displayMedium: MooreTypography.h2,
        displaySmall: MooreTypography.h3,
        bodyLarge: MooreTypography.body,
        bodyMedium: MooreTypography.body,
        labelSmall: MooreTypography.caption,
      ),
      appBarTheme: AppBarTheme(
        backgroundColor: MooreColors.surfaceWhite,
        elevation: 0,
        iconTheme: const IconThemeData(color: MooreColors.primaryBlack),
        titleTextStyle: MooreTypography.h2,
      ),
      useMaterial3: true,
    );
  }
}
