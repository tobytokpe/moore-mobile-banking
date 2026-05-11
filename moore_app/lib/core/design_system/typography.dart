import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'colors.dart';

class MooreTypography {
  static TextStyle get h1 => GoogleFonts.montserrat(
    fontSize: 32,
    fontWeight: FontWeight.w600,
    color: MooreColors.textPrimary,
  );

  static TextStyle get h2 => GoogleFonts.montserrat(
    fontSize: 24,
    fontWeight: FontWeight.w600,
    color: MooreColors.textPrimary,
  );

  static TextStyle get h3 => GoogleFonts.montserrat(
    fontSize: 20,
    fontWeight: FontWeight.w600,
    color: MooreColors.textPrimary,
  );

  static TextStyle get body => GoogleFonts.montserrat(
    fontSize: 16,
    fontWeight: FontWeight.w400,
    color: MooreColors.textPrimary,
  );

  static TextStyle get caption => GoogleFonts.montserrat(
    fontSize: 12,
    fontWeight: FontWeight.w400,
    color: MooreColors.textSecondary,
  );
}
