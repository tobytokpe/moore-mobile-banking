import 'package:flutter/material.dart';
import '../design_system/colors.dart';
import '../design_system/spacing.dart';

class MooreCarousel extends StatefulWidget {
  final List<Widget> items;
  final double height;
  final double viewportFraction;
  
  const MooreCarousel({
    Key? key,
    required this.items,
    this.height = 200,
    this.viewportFraction = 0.85,
  }) : super(key: key);

  @override
  State<MooreCarousel> createState() => _MooreCarouselState();
}

class _MooreCarouselState extends State<MooreCarousel> {
  late PageController _pageController;
  int _currentIndex = 0;

  @override
  void initState() {
    super.initState();
    _pageController = PageController(viewportFraction: widget.viewportFraction);
  }

  @override
  void dispose() {
    _pageController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        SizedBox(
          height: widget.height,
          child: PageView.builder(
            controller: _pageController,
            onPageChanged: (index) => setState(() => _currentIndex = index),
            itemCount: widget.items.length,
            itemBuilder: (context, index) {
              return Padding(
                padding: const EdgeInsets.symmetric(horizontal: MooreSpacing.sm),
                child: widget.items[index],
              );
            },
          ),
        ),
        const SizedBox(height: MooreSpacing.md),
        Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: List.generate(
            widget.items.length,
            (index) => AnimatedContainer(
              duration: const Duration(milliseconds: 300),
              margin: const EdgeInsets.symmetric(horizontal: 4),
              height: 8,
              width: _currentIndex == index ? 24 : 8,
              decoration: BoxDecoration(
                color: _currentIndex == index ? MooreColors.primaryBlack : MooreColors.textSecondary.withOpacity(0.3),
                borderRadius: BorderRadius.circular(4),
              ),
            ),
          ),
        ),
      ],
    );
  }
}
