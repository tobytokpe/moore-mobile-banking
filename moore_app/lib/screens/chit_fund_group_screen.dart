import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

class ChitFundGroupScreen extends StatelessWidget {
  const ChitFundGroupScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF7F8FC),
      body: CustomScrollView(
        slivers: [
          SliverToBoxAdapter(
            child: BgHeader(
              height: 240,
              child: Column(
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      IconButton(onPressed: () => Navigator.pop(context), icon: const Icon(LucideIcons.arrowLeft, color: Colors.white)),
                      const Text("Family Circle", style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w600)),
                      IconButton(onPressed: () {}, icon: const Icon(LucideIcons.settings, color: Colors.white, size: 20)),
                    ],
                  ),
                  const SizedBox(height: 20),
                  const Text("TOTAL POOL CONTRIBUTION", style: TextStyle(color: Colors.white70, fontSize: 10, fontWeight: FontWeight.bold, letterSpacing: 0.5)),
                  const Text("₦1,250,000", style: TextStyle(color: Colors.white, fontSize: 32, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 4),
                  const Text("Payout Date: 15th Oct 2026", style: TextStyle(color: Colors.white60, fontSize: 12)),
                ],
              ),
            ),
          ),
          SliverToBoxAdapter(
            child: Container(
              transform: Matrix4.translationValues(0, -24, 0),
              decoration: const BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24)),
              ),
              padding: const EdgeInsets.fromLTRB(20, 24, 20, 40),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  _buildSectionTitle("GROUP STATS"),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      _buildStatCard("Members", "12/15", LucideIcons.users, Colors.blue),
                      const SizedBox(width: 12),
                      _buildStatCard("Contribution", "₦50k/mo", LucideIcons.wallet, Colors.green),
                    ],
                  ),
                  const SizedBox(height: 24),
                  _buildSectionTitle("CONTRIBUTION PROGRESS"),
                  const SizedBox(height: 12),
                  Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: const Color(0xFFEDEFFA))),
                    child: Column(
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: const [
                            Text("Current Round: 8/12", style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                            Text("65%", style: TextStyle(color: Colors.blue, fontWeight: FontWeight.bold)),
                          ],
                        ),
                        const SizedBox(height: 12),
                        ClipRRect(
                          borderRadius: BorderRadius.circular(4),
                          child: LinearProgressIndicator(value: 0.65, minHeight: 8, backgroundColor: Colors.blue.withOpacity(0.1), color: Colors.blue),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 24),
                  _buildSectionTitle("MEMBERS & STATUS"),
                  const SizedBox(height: 12),
                  _buildMemberTile("You (Admin)", "₦50,000 Paid", true),
                  _buildMemberTile("Sarah Jenkins", "₦50,000 Paid", true),
                  _buildMemberTile("Michael Chen", "Pending", false),
                  _buildMemberTile("Jessica Wu", "₦50,000 Paid", true),
                  _buildMemberTile("David Miller", "Pending", false),
                  const SizedBox(height: 32),
                  SizedBox(
                    width: double.infinity,
                    child: ElevatedButton(
                      onPressed: () {},
                      style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF4361EE), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)), padding: const EdgeInsets.symmetric(vertical: 16)),
                      child: const Text("Make Contribution", style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSectionTitle(String title) {
    return Text(title, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Color(0xFF9EA7B1), letterSpacing: 0.5));
  }

  Widget _buildStatCard(String label, String value, IconData icon, Color color) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(color: color.withOpacity(0.05), borderRadius: BorderRadius.circular(16), border: Border.all(color: color.withOpacity(0.1))),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Icon(icon, color: color, size: 20),
            const SizedBox(height: 12),
            Text(label, style: const TextStyle(color: Colors.grey, fontSize: 12)),
            Text(value, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16, color: Color(0xFF10315D))),
          ],
        ),
      ),
    );
  }

  Widget _buildMemberTile(String name, String status, bool isPaid) {
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12), border: Border.all(color: const Color(0xFFF0F0F0))),
      child: Row(
        children: [
          CircleAvatar(backgroundColor: Colors.grey.withOpacity(0.1), child: Text(name[0], style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold))),
          const SizedBox(width: 12),
          Expanded(child: Text(name, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13))),
          Text(status, style: TextStyle(color: isPaid ? Colors.green : Colors.orange, fontWeight: FontWeight.bold, fontSize: 11)),
        ],
      ),
    );
  }
}
