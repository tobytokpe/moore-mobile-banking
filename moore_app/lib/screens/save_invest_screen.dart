import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/design_system/colors.dart';
import '../core/widgets/bg_header.dart';
import '../core/widgets/frosted_glass_card.dart';

class SaveInvestScreen extends StatefulWidget {
  const SaveInvestScreen({Key? key}) : super(key: key);

  @override
  State<SaveInvestScreen> createState() => _SaveInvestScreenState();
}

class _SaveInvestScreenState extends State<SaveInvestScreen> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MooreColors.primaryBlack,
      body: SingleChildScrollView(
        child: Column(
          children: [
            Stack(
              children: [
                const BgHeader(
                  height: 180,
                  child: SizedBox(),
                ),
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 60, 20, 0),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          IconButton(
                            icon: const Icon(LucideIcons.arrowLeft, color: Colors.white),
                            onPressed: () => Navigator.pop(context),
                          ),
                          const Text(
                            'Save & Invest',
                            style: TextStyle(
                              color: Colors.white,
                              fontSize: 20,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 20),
                      const FrostedGlassCard(
                        child: Padding(
                          padding: EdgeInsets.all(20.0),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'Total Savings',
                                style: TextStyle(
                                  color: Colors.white70,
                                  fontSize: 14,
                                ),
                              ),
                              SizedBox(height: 8),
                              Text(
                                '₦4,250,000.00',
                                style: TextStyle(
                                  color: Colors.white,
                                  fontSize: 28,
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            Padding(
              padding: const EdgeInsets.all(20.0),
              child: Column(
                children: [
                  _buildSectionTitle('Savings'),
                  const SizedBox(height: 12),
                  _buildOption(
                    'Regular Savings',
                    'Save daily, weekly or monthly',
                    LucideIcons.wallet,
                    Colors.blue,
                  ),
                  _buildOption(
                    'Target Savings',
                    'Save towards a specific goal',
                    LucideIcons.target,
                    Colors.green,
                  ),
                  _buildOption(
                    'Fixed Deposit',
                    'Lock funds for a fixed period',
                    LucideIcons.lock,
                    Colors.orange,
                  ),
                  const SizedBox(height: 30),
                  _buildSectionTitle('Investments'),
                  const SizedBox(height: 12),
                  _buildOption(
                    'Mutual Funds',
                    'Invest in a pool of assets',
                    LucideIcons.chartPie,
                    Colors.purple,
                  ),
                  _buildOption(
                    'Stocks',
                    'Buy shares in top companies',
                    LucideIcons.trendingUp,
                    Colors.red,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildSectionTitle(String title) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(
          title,
          style: const TextStyle(
            fontSize: 18,
            fontWeight: FontWeight.bold,
            color: Colors.white,
          ),
        ),
      ],
    );
  }

  Widget _buildOption(String title, String subtitle, IconData icon, Color color) {
    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: const Color(0xFF1E1E1E),
        borderRadius: BorderRadius.circular(16),
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: color.withOpacity(0.1),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(icon, color: color),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 16,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  subtitle,
                  style: const TextStyle(
                    color: Colors.white70,
                    fontSize: 12,
                  ),
                ),
              ],
            ),
          ),
          const Icon(LucideIcons.chevronRight, color: Colors.white24),
        ],
      ),
    );
  }
}
