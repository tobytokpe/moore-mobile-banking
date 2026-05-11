import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'home_screen.dart';
import 'transfer_screen.dart';
import 'rewards_screen.dart';
import 'games_screen.dart';
import 'more_screen.dart';

class MainNavigation extends StatefulWidget {
  const MainNavigation({Key? key}) : super(key: key);

  @override
  State<MainNavigation> createState() => _MainNavigationState();
}

class _MainNavigationState extends State<MainNavigation> {
  int _currentIndex = 0;

  final List<Widget> _screens = const [
    HomeScreen(),
    TransferScreen(),
    RewardsScreen(),
    GamesScreen(),
    MoreScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: IndexedStack(
        index: _currentIndex,
        children: _screens,
      ),
      bottomNavigationBar: Container(
        decoration: BoxDecoration(
          color: Colors.white,
          border: Border(top: BorderSide(color: Colors.black.withOpacity(0.06), width: 1)),
          boxShadow: [
            BoxShadow(color: Colors.black.withOpacity(0.06), blurRadius: 20, offset: const Offset(0, -4)),
          ],
        ),
        child: BottomNavigationBar(
          currentIndex: _currentIndex,
          onTap: (index) => setState(() => _currentIndex = index),
          type: BottomNavigationBarType.fixed,
          backgroundColor: Colors.white,
          elevation: 0,
          selectedItemColor: const Color(0xFF3F46D6),
          unselectedItemColor: const Color(0xFF9EA7B1),
          selectedLabelStyle: const TextStyle(fontFamily: 'Montserrat', fontWeight: FontWeight.w700, fontSize: 10),
          unselectedLabelStyle: const TextStyle(fontFamily: 'Montserrat', fontWeight: FontWeight.w500, fontSize: 10),
          items: const [
            BottomNavigationBarItem(icon: Padding(padding: EdgeInsets.only(bottom: 3), child: Icon(LucideIcons.house)), label: 'Home'),
            BottomNavigationBarItem(icon: Padding(padding: EdgeInsets.only(bottom: 3), child: Icon(LucideIcons.arrowLeftRight)), label: 'Transfers'),
            BottomNavigationBarItem(icon: Padding(padding: EdgeInsets.only(bottom: 3), child: Icon(LucideIcons.gift)), label: 'Rewards'),
            BottomNavigationBarItem(icon: Padding(padding: EdgeInsets.only(bottom: 3), child: Icon(LucideIcons.gamepad2)), label: 'Games'),
            BottomNavigationBarItem(icon: Padding(padding: EdgeInsets.only(bottom: 3), child: Icon(LucideIcons.ellipsis)), label: 'More'),
          ],
        ),
      ),
    );
  }
}
