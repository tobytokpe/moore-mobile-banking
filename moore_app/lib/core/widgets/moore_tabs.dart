import 'package:flutter/material.dart';
import '../design_system/colors.dart';
import '../design_system/spacing.dart';
import '../design_system/typography.dart';

class MooreTabs extends StatefulWidget {
  final List<String> tabs;
  final List<Widget> views;
  final int initialIndex;

  const MooreTabs({
    Key? key,
    required this.tabs,
    required this.views,
    this.initialIndex = 0,
  }) : assert(tabs.length == views.length),
       super(key: key);

  @override
  State<MooreTabs> createState() => _MooreTabsState();
}

class _MooreTabsState extends State<MooreTabs> with SingleTickerProviderStateMixin {
  late TabController _controller;

  @override
  void initState() {
    super.initState();
    _controller = TabController(
      length: widget.tabs.length,
      vsync: this,
      initialIndex: widget.initialIndex,
    );
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Container(
          margin: const EdgeInsets.symmetric(horizontal: MooreSpacing.lg, vertical: MooreSpacing.md),
          decoration: BoxDecoration(
            color: MooreColors.secondaryOffWhite,
            borderRadius: MooreRadii.borderLg,
          ),
          child: TabBar(
            controller: _controller,
            indicator: BoxDecoration(
              color: MooreColors.primaryBlack,
              borderRadius: MooreRadii.borderLg,
            ),
            labelColor: MooreColors.surfaceWhite,
            unselectedLabelColor: MooreColors.textSecondary,
            labelStyle: MooreTypography.caption.copyWith(fontWeight: FontWeight.w600),
            unselectedLabelStyle: MooreTypography.caption,
            indicatorSize: TabBarIndicatorSize.tab,
            dividerColor: Colors.transparent,
            tabs: widget.tabs.map((tab) => Tab(text: tab)).toList(),
          ),
        ),
        Expanded(
          child: TabBarView(
            controller: _controller,
            children: widget.views,
          ),
        ),
      ],
    );
  }
}
