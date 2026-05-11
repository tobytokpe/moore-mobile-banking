import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/design_system/colors.dart';
import '../core/design_system/spacing.dart';
import '../core/design_system/typography.dart';
import '../core/widgets/bg_header.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({Key? key}) : super(key: key);

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  bool _balanceHidden = false;
  bool _showWABanner = true;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MooreColors.primaryBlack,
      body: CustomScrollView(
        slivers: [
          SliverToBoxAdapter(
            child: BgHeader(
              height: 380, // adjusted height
              child: Padding(
                padding: const EdgeInsets.only(top: 52, bottom: 56, left: 20, right: 20),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.center,
                  children: [
                    // Top row: Avatar | Name + Badge | Icons
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Row(
                          children: [
                            Container(
                              width: 42,
                              height: 42,
                              decoration: BoxDecoration(
                                shape: BoxShape.circle,
                                color: const Color(0xFF3F46D6),
                                border: Border.all(color: Colors.white.withOpacity(0.5), width: 2),
                              ),
                              alignment: Alignment.center,
                              child: const Text('TC', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 13)),
                            ),
                            const SizedBox(width: 10),
                            Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Text('Hi, Oluwabunmi', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 15)),
                                const SizedBox(height: 3),
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                                  decoration: BoxDecoration(
                                    color: const Color(0xFF4361EE).withOpacity(0.35),
                                    border: Border.all(color: Colors.white.withOpacity(0.3)),
                                    borderRadius: BorderRadius.circular(20),
                                  ),
                                  child: const Text('Tier 1', style: TextStyle(color: Colors.white, fontSize: 9, fontWeight: FontWeight.w600)),
                                ),
                              ],
                            ),
                          ],
                        ),
                        Row(
                          children: [
                            _buildTopIconButton(LucideIcons.sparkles),
                            const SizedBox(width: 6),
                            _buildTopIconButton(LucideIcons.search),
                            const SizedBox(width: 6),
                            _buildTopIconButton(Icons.more_vert),
                          ],
                        )
                      ],
                    ),
                    const SizedBox(height: 40),
                    // Switch Account Pill
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                      decoration: BoxDecoration(
                        color: Colors.black.withOpacity(0.15),
                        border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5),
                        borderRadius: BorderRadius.circular(18),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: const [
                          Text('Switch Account', style: TextStyle(color: Colors.white, fontSize: 10)),
                          SizedBox(width: 5),
                          Icon(Icons.keyboard_arrow_down, color: Colors.white, size: 14),
                        ],
                      ),
                    ),
                    const SizedBox(height: 20),
                    // Balance Row
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text(
                          _balanceHidden ? "₦ ••••••••" : "₦2,905,215.23",
                          style: MooreTypography.h1.copyWith(color: Colors.white, fontSize: 32, letterSpacing: -1),
                        ),
                        const SizedBox(width: 10),
                        GestureDetector(
                          onTap: () => setState(() => _balanceHidden = !_balanceHidden),
                          child: Icon(_balanceHidden ? LucideIcons.eyeOff : LucideIcons.eye, color: Colors.white, size: 24),
                        )
                      ],
                    ),
                    const SizedBox(height: 6),
                    const Text('Wallet Account', style: TextStyle(color: Colors.white70, fontSize: 10)),
                    const SizedBox(height: 20),
                    // Quick Actions
                    Container(
                      height: 66,
                      constraints: const BoxConstraints(maxWidth: 335),
                      padding: const EdgeInsets.symmetric(horizontal: 16),
                      decoration: BoxDecoration(
                        color: Colors.black.withOpacity(0.15),
                        border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5),
                        borderRadius: BorderRadius.circular(18),
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          _buildQuickAction(Icons.add_circle_outline, 'Add Money'),
                          _buildQuickAction(Icons.phone_android, 'Airtime'),
                          _buildQuickAction(Icons.wifi, 'Data'),
                          _buildQuickAction(Icons.receipt_long, 'Bills'),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
          SliverToBoxAdapter(
            child: Transform.translate(
              offset: const Offset(0, -24),
              child: Container(
                decoration: const BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
                ),
                child: Column(
                  children: [
                    const SizedBox(height: 10),
                    Container(
                      width: 43,
                      height: 4,
                      decoration: BoxDecoration(
                        color: const Color(0xFFE7E9EB),
                        borderRadius: BorderRadius.circular(50),
                      ),
                    ),
                    if (_showWABanner) _buildWhatsAppBanner(),
                    const SizedBox(height: 14),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        _buildDot(true),
                        _buildDot(false),
                        _buildDot(false),
                        _buildDot(false),
                        _buildDot(false),
                      ],
                    ),
                    const SizedBox(height: 12),
                    const Text('Swipe up to view more transactions', style: TextStyle(fontSize: 10, color: Color(0xFF9EA7B1))),
                    const SizedBox(height: 14),
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 20),
                      child: Column(
                        children: [
                          _buildTransactionTile('Timothy Campbell', '+₦150,000.00', 'Transfer', '12 Sep 2023', 'TC', const Color(0xFF4361EE), true),
                          _buildTransactionTile('Samuel Darasimi', '+₦50,000.00', 'Income', 'Today, 14:22', 'SD', const Color(0xFF4361EE), true),
                          _buildTransactionTile('Electricity Bill', '-₦8,500.00', 'Bills', '10 Sep 2023', 'EB', const Color(0xFF4361EE), false),
                          _buildTransactionTile('Shoprite Purchase', '-₦14,300.00', 'Shopping', '08 Sep 2023', 'SH', const Color(0xFF4361EE), false),
                          _buildTransactionTile('Moore Rewards', '+₦1,250.00', 'Rewards', '05 Sep 2023', 'MR', const Color(0xFF4361EE), true),
                        ],
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.all(20),
                      child: ElevatedButton(
                        onPressed: () {},
                        style: ElevatedButton.styleFrom(
                          backgroundColor: const Color(0xFF4361EE),
                          minimumSize: const Size(double.infinity, 48),
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                          elevation: 0,
                        ),
                        child: const Text('See all Transactions', style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.w600)),
                      ),
                    ),
                    const SizedBox(height: 80),
                  ],
                ),
              ),
            ),
          )
        ],
      ),
    );
  }

  Widget _buildTopIconButton(IconData icon) {
    return Container(
      width: 34,
      height: 34,
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.15),
        border: Border.all(color: Colors.white.withOpacity(0.25), width: 0.5),
        borderRadius: BorderRadius.circular(9),
      ),
      child: Icon(icon, color: Colors.white, size: 20),
    );
  }

  Widget _buildQuickAction(IconData icon, String label) {
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Icon(icon, color: Colors.white, size: 24),
        const SizedBox(height: 3),
        Text(label, style: const TextStyle(color: Color(0xFFE7E9EB), fontSize: 10, fontWeight: FontWeight.w600)),
      ],
    );
  }

  Widget _buildDot(bool active) {
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 3),
      width: active ? 18 : 8,
      height: 8,
      decoration: BoxDecoration(
        color: active ? const Color(0xFF4361EE) : const Color(0xFFD9DBF1),
        borderRadius: BorderRadius.circular(4),
      ),
    );
  }

  Widget _buildWhatsAppBanner() {
    return Container(
      margin: const EdgeInsets.only(top: 14, left: 20, right: 20),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: Colors.white,
        border: Border.all(color: const Color(0xFFEBEBEB)),
        borderRadius: BorderRadius.circular(14),
        boxShadow: [
          BoxShadow(color: Colors.black.withOpacity(0.06), blurRadius: 12, offset: const Offset(0, 2)),
        ],
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 60,
            height: 60,
            decoration: BoxDecoration(color: const Color(0xFF25D366), borderRadius: BorderRadius.circular(14)),
            child: const Icon(Icons.wechat, color: Colors.white, size: 34),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: const [
                Text('WhatsApp Banking', style: TextStyle(color: Color(0xFF040738), fontSize: 12, fontWeight: FontWeight.w600)),
                SizedBox(height: 6),
                Text(
                  'Manage your banking effortlessly! Check your balance, transfer funds, and purchase airtime directly through WhatsApp.',
                  style: TextStyle(color: Color(0xFF424242), fontSize: 10, height: 1.5),
                ),
              ],
            ),
          ),
          GestureDetector(
            onTap: () => setState(() => _showWABanner = false),
            child: const Icon(LucideIcons.x, size: 18, color: Color(0xFF040738)),
          )
        ],
      ),
    );
  }

  Widget _buildTransactionTile(String name, String amount, String category, String date, String initials, Color color, bool isCredit) {
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 13),
          child: Row(
            children: [
              SizedBox(
                width: 44,
                height: 44,
                child: Stack(
                  children: [
                    Container(
                      width: 44,
                      height: 44,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        color: color.withOpacity(0.18),
                        border: Border.all(color: color.withOpacity(0.3), width: 1.5),
                      ),
                      alignment: Alignment.center,
                      child: Text(initials, style: TextStyle(color: color, fontWeight: FontWeight.w600, fontSize: 13)),
                    ),
                    Positioned(
                      bottom: -1,
                      right: -1,
                      child: Container(
                        width: 16,
                        height: 16,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: isCredit ? const Color(0xFFDCFCE7) : const Color(0xFFFEE2E2),
                          border: Border.all(color: Colors.white, width: 1.5),
                        ),
                        child: Icon(
                          isCredit ? LucideIcons.arrowDownLeft : LucideIcons.arrowUpRight,
                          size: 9,
                          color: isCredit ? const Color(0xFF16A34A) : const Color(0xFFEF4444),
                        ),
                      ),
                    )
                  ],
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(name, style: const TextStyle(color: Color(0xFF121212), fontWeight: FontWeight.w600, fontSize: 13), maxLines: 1, overflow: TextOverflow.ellipsis),
                    const SizedBox(height: 3),
                    Text(date, style: const TextStyle(color: Color(0xFFC4C9D4), fontSize: 10, fontWeight: FontWeight.w500)),
                  ],
                ),
              ),
              Text(
                amount,
                style: TextStyle(
                  color: isCredit ? const Color(0xFF16A34A) : const Color(0xFFEF4444),
                  fontWeight: FontWeight.w600,
                  fontSize: 13,
                ),
              ),
            ],
          ),
        ),
        Container(margin: const EdgeInsets.only(left: 56), height: 1, color: const Color(0xFFF5F5F5)),
      ],
    );
  }
}
