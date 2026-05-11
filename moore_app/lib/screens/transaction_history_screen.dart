import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/design_system/colors.dart';
import '../core/design_system/typography.dart';
import '../core/widgets/bg_header.dart';

class TransactionHistoryScreen extends StatefulWidget {
  const TransactionHistoryScreen({Key? key}) : super(key: key);

  @override
  State<TransactionHistoryScreen> createState() => _TransactionHistoryScreenState();
}

class _TransactionHistoryScreenState extends State<TransactionHistoryScreen> {
  String _activeTab = 'All';
  bool _showFilter = false;
  String _selectedCategory = 'All';
  final List<String> _tabs = ['All', 'Credits', 'Debits'];
  final List<String> _categories = ['All', 'Transfer', 'Bills', 'Income', 'Shopping', 'Subscription', 'Rewards', 'Savings', 'Transport', 'Food'];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF7F8FC),
      body: Column(
        children: [
          BgHeader(
            height: 280, // adjusted height
            child: Padding(
              padding: const EdgeInsets.only(top: 52, bottom: 48, left: 20, right: 20),
              child: Column(
                children: [
                  // Top Row
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Container(
                        width: 36,
                        height: 36,
                        decoration: BoxDecoration(color: Colors.white.withOpacity(0.15), borderRadius: BorderRadius.circular(10)),
                        child: const Icon(LucideIcons.arrowLeft, color: Colors.white, size: 24),
                      ),
                      const Text('Transaction History', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w600)),
                      GestureDetector(
                        onTap: () => setState(() => _showFilter = !_showFilter),
                        child: Container(
                          width: 36,
                          height: 36,
                          decoration: BoxDecoration(color: _showFilter ? Colors.white : Colors.white.withOpacity(0.15), borderRadius: BorderRadius.circular(10)),
                          child: Icon(LucideIcons.slidersHorizontal, color: _showFilter ? const Color(0xFF3F46D6) : Colors.white, size: 20),
                        ),
                      )
                    ],
                  ),
                  const SizedBox(height: 20),
                  // Summary Pills
                  Row(
                    children: [
                      Expanded(
                        child: Container(
                          padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 14),
                          decoration: BoxDecoration(
                            color: Colors.black.withOpacity(0.15),
                            border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5),
                            borderRadius: BorderRadius.circular(18),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: const [
                              Text('TOTAL CREDITS', style: TextStyle(color: Colors.white70, fontSize: 10, fontWeight: FontWeight.w600)),
                              SizedBox(height: 3),
                              Text('+₦1,056,250.00', style: TextStyle(color: Color(0xFF4ADE80), fontSize: 13, fontWeight: FontWeight.w600)),
                            ],
                          ),
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Container(
                          padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 14),
                          decoration: BoxDecoration(
                            color: Colors.black.withOpacity(0.15),
                            border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5),
                            borderRadius: BorderRadius.circular(18),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: const [
                              Text('TOTAL DEBITS', style: TextStyle(color: Colors.white70, fontSize: 10, fontWeight: FontWeight.w600)),
                              SizedBox(height: 3),
                              Text('-₦145,200.00', style: TextStyle(color: Color(0xFFF87171), fontSize: 13, fontWeight: FontWeight.w600)),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  // Search Bar
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 11),
                    decoration: BoxDecoration(
                      color: Colors.black.withOpacity(0.15),
                      border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5),
                      borderRadius: BorderRadius.circular(18),
                    ),
                    child: Row(
                      children: [
                        Icon(LucideIcons.search, color: Colors.white.withOpacity(0.6), size: 20),
                        const SizedBox(width: 8),
                        const Expanded(
                          child: TextField(
                            style: TextStyle(color: Colors.white, fontSize: 13),
                            decoration: InputDecoration(
                              hintText: 'Search transactions...',
                              hintStyle: TextStyle(color: Colors.white60, fontSize: 13),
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
          
          if (_showFilter)
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
              color: Colors.white,
              width: double.infinity,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('FILTER BY CATEGORY', style: TextStyle(fontSize: 11, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w600, letterSpacing: 0.5)),
                  const SizedBox(height: 10),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: _categories.map((cat) => GestureDetector(
                      onTap: () => setState(() => _selectedCategory = cat),
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
                        decoration: BoxDecoration(
                          color: _selectedCategory == cat ? const Color(0xFF3F46D6) : const Color(0xFFF9FAFB),
                          borderRadius: BorderRadius.circular(20),
                          border: Border.all(color: _selectedCategory == cat ? Colors.transparent : const Color(0xFFE5E7EB)),
                        ),
                        child: Text(cat, style: TextStyle(
                          color: _selectedCategory == cat ? Colors.white : const Color(0xFF6B7280),
                          fontSize: 11,
                          fontWeight: FontWeight.w700,
                        )),
                      ),
                    )).toList(),
                  )
                ],
              ),
            ),

          Container(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
            color: Colors.white,
            child: Container(
              padding: const EdgeInsets.all(2),
              decoration: BoxDecoration(color: const Color(0xFFF4F6FF), borderRadius: BorderRadius.circular(50)),
              child: Row(
                children: _tabs.map((tab) => Expanded(
                  child: GestureDetector(
                    onTap: () => setState(() => _activeTab = tab),
                    child: Container(
                      height: 28,
                      alignment: Alignment.center,
                      decoration: BoxDecoration(
                        color: _activeTab == tab ? Colors.white : Colors.transparent,
                        borderRadius: BorderRadius.circular(25),
                        boxShadow: _activeTab == tab ? [const BoxShadow(color: Colors.black12, blurRadius: 2, offset: Offset(0, 1))] : [],
                      ),
                      child: Text(tab, style: TextStyle(
                        color: _activeTab == tab ? const Color(0xFF3F46D6) : const Color(0xFF10315D),
                        fontSize: 12,
                        fontWeight: FontWeight.w500,
                      )),
                    ),
                  ),
                )).toList(),
              ),
            ),
          ),
          
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(top: 16, left: 20, right: 20, bottom: 100),
              children: [
                const Text('SEPTEMBER 2023', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: Color(0xFF9EA7B1), letterSpacing: 0.5)),
                const SizedBox(height: 10),
                Container(
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: const Color(0xFFF0F0F0)),
                    boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 12, offset: const Offset(0, 2))],
                  ),
                  child: Column(
                    children: [
                      _buildTransactionTile('Timothy Campbell', '+₦150,000.00', 'Transfer', '12 Sep 2023', 'TC', const Color(0xFF4361EE), true),
                      _buildTransactionTile('Airtime Purchase', '-₦2,000.00', 'Bills', '11 Sep 2023', 'AT', const Color(0xFF4361EE), false),
                      _buildTransactionTile('Electricity Bill', '-₦8,500.00', 'Bills', '10 Sep 2023', 'EB', const Color(0xFF4361EE), false, isLast: true),
                    ],
                  ),
                ),
                const SizedBox(height: 24),
                const Text('AUGUST 2023', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: Color(0xFF9EA7B1), letterSpacing: 0.5)),
                const SizedBox(height: 10),
                Container(
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: const Color(0xFFF0F0F0)),
                    boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 12, offset: const Offset(0, 2))],
                  ),
                  child: Column(
                    children: [
                      _buildTransactionTile('Emeka Nwosu', '+₦75,000.00', 'Transfer', '28 Aug 2023', 'EN', const Color(0xFF4361EE), true),
                      _buildTransactionTile('DSTV Subscription', '-₦21,000.00', 'Bills', '25 Aug 2023', 'DS', const Color(0xFF4361EE), false, isLast: true),
                    ],
                  ),
                ),
              ],
            ),
          )
        ],
      ),
    );
  }

  Widget _buildTransactionTile(String name, String amount, String category, String date, String initials, Color color, bool isCredit, {bool isLast = false}) {
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 13),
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
        if (!isLast)
          Container(margin: const EdgeInsets.only(left: 70), height: 1, color: const Color(0xFFF5F7FA)),
      ],
    );
  }
}
