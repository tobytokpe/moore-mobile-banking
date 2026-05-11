import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'profile_screen.dart';
import 'cards_screen.dart';
import 'transaction_history_screen.dart';
import 'save_invest_screen.dart'; // We'll map "Save" to save_invest_screen
import 'invest_screen.dart';
import 'chit_fund_screen.dart';
import 'support_screen.dart';
import 'whatsapp_banking_screen.dart';
// Note: Design Guidelines mapped to nothing or a placeholder if missing

class MoreScreen extends StatefulWidget {
  const MoreScreen({Key? key}) : super(key: key);

  @override
  State<MoreScreen> createState() => _MoreScreenState();
}

class _MoreScreenState extends State<MoreScreen> {
  bool _showWA = true;

  void _navigateTo(Widget screen) {
    Navigator.push(context, MaterialPageRoute(builder: (context) => screen));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: CustomScrollView(
        slivers: [
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.only(top: 52, bottom: 12, left: 20, right: 20),
              child: Column(
                children: [
                  const Text(
                    'More Services',
                    style: TextStyle(fontWeight: FontWeight.w600, fontSize: 20, color: Color(0xFF131C44)),
                  ),
                  const SizedBox(height: 16),
                  Container(
                    decoration: BoxDecoration(
                      border: Border.all(color: const Color(0xFFE5E7EB)),
                      borderRadius: BorderRadius.circular(14),
                      color: const Color(0xFFFAFAFA),
                    ),
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 11),
                    child: Row(
                      children: [
                        const Icon(LucideIcons.search, size: 24, color: Color(0xFF9EA7B1)),
                        const SizedBox(width: 8),
                        Expanded(
                          child: TextField(
                            decoration: const InputDecoration(
                              hintText: 'Search',
                              hintStyle: TextStyle(fontSize: 14, color: Color(0xFF121212), fontWeight: FontWeight.w500),
                              border: InputBorder.none,
                              isDense: true,
                              contentPadding: EdgeInsets.zero,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.only(left: 20, right: 20, bottom: 100),
              child: Column(
                children: [
                  if (_showWA)
                    Container(
                      margin: const EdgeInsets.only(bottom: 20),
                      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                      decoration: BoxDecoration(
                        color: const Color(0xFFF4F6FF),
                        border: Border.all(color: const Color(0xFFA3B3FF), width: 0.5),
                        borderRadius: BorderRadius.circular(14),
                      ),
                      child: Stack(
                        children: [
                          Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Container(
                                width: 52,
                                height: 52,
                                decoration: BoxDecoration(
                                  color: const Color(0xFF25D366),
                                  borderRadius: BorderRadius.circular(12),
                                ),
                                alignment: Alignment.center,
                                child: const Icon(Icons.wechat, color: Colors.white, size: 32),
                              ),
                              const SizedBox(width: 10),
                              Expanded(
                                child: Padding(
                                  padding: const EdgeInsets.only(right: 20),
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: const [
                                      Text('WhatsApp Banking', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 12, color: Color(0xFF040738))),
                                      SizedBox(height: 4),
                                      Text(
                                        'Manage your banking effortlessly! Check your balance, transfer funds, and purchase airtime directly through WhatsApp.',
                                        style: TextStyle(fontSize: 10, color: Color(0xFF424242), height: 1.5),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ],
                          ),
                          Positioned(
                            top: -2,
                            right: -2,
                            child: GestureDetector(
                              onTap: () => setState(() => _showWA = false),
                              child: const Icon(LucideIcons.x, size: 20, color: Color(0xFF040738)),
                            ),
                          )
                        ],
                      ),
                    ),
                  
                  _buildMenuItem(LucideIcons.user, 'My Profile', 'View and manage your personal details and settings', () => _navigateTo(const ProfileScreen())),
                  _buildMenuItem(LucideIcons.creditCard, 'Cards', 'Manage your credit and debit cards seamlessly', () => _navigateTo(const CardsScreen())),
                  _buildMenuItem(LucideIcons.history, 'Transaction History', 'View a detailed record of your debits and credits', () => _navigateTo(const TransactionHistoryScreen())),
                  _buildMenuItem(LucideIcons.circleArrowDown, 'Save', 'Grow your wealth with smart savings plans and goals', () => _navigateTo(const SaveInvestScreen())),
                  _buildMenuItem(LucideIcons.trendingUp, 'Invest', 'Stocks, mutual funds, T-Bills, and bonds in one place', () => _navigateTo(const InvestScreen())),
                  _buildMenuItem(LucideIcons.box, 'Chit Fund (Ajo)', 'Participate in community savings and borrowing with ease', () => _navigateTo(const ChitFundScreen())),
                  _buildMenuItem(LucideIcons.info, 'Support', 'Get the help you need, right at your fingertips', () => _navigateTo(const SupportScreen())),
                  _buildMenuItem(LucideIcons.messageCircle, 'WhatsApp Banking', 'Effortlessly manage your finances via WhatsApp', () => _navigateTo(const WhatsAppBankingScreen()), isLast: true),
                ],
              ),
            ),
          )
        ],
      ),
    );
  }

  Widget _buildMenuItem(IconData icon, String title, String subtitle, VoidCallback onTap, {bool isLast = false}) {
    return Column(
      children: [
        InkWell(
          onTap: onTap,
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 12),
            child: Row(
              children: [
                Container(
                  width: 42,
                  height: 42,
                  decoration: BoxDecoration(color: const Color(0xFFF4F6FF), shape: BoxShape.circle),
                  alignment: Alignment.center,
                  child: Icon(icon, size: 24, color: const Color(0xFF4361EE)),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(title, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 14, color: Color(0xFF121212))),
                      const SizedBox(height: 2),
                      Text(subtitle, style: const TextStyle(fontSize: 10, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400, height: 1.4)),
                    ],
                  ),
                ),
                const Icon(LucideIcons.chevronRight, size: 24, color: Color(0xFFCFD3D8)),
              ],
            ),
          ),
        ),
        if (!isLast)
          Container(height: 1, color: const Color(0xFFF5F5F5)),
      ],
    );
  }
}
