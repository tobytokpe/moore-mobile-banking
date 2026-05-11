import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

class RewardOffer {
  final String title, subtitle;
  final IconData icon;
  RewardOffer(this.title, this.subtitle, this.icon);
}

class RewardsScreen extends StatelessWidget {
  const RewardsScreen({Key? key}) : super(key: key);

  static final List<RewardOffer> _offers = [
    RewardOffer("Cashback", "Earn cash back on every eligible transaction", LucideIcons.percent),
    RewardOffer("Refer & Earn", "Invite friends and earn ₦500 per referral", LucideIcons.userPlus),
    RewardOffer("Transact & Earn", "Earn reward points on every transfer you make", LucideIcons.zap),
    RewardOffer("Receive & Earn", "Get rewarded each time money lands in your account", LucideIcons.arrowDownLeft),
    RewardOffer("Earn Moore", "Earn a revenue share from every transaction your referrals make", LucideIcons.trophy),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: CustomScrollView(slivers: [
        SliverToBoxAdapter(
          child: BgHeader(
            child: Padding(
              padding: const EdgeInsets.only(top: 52, bottom: 56, left: 20, right: 20),
              child: Column(children: [
                Column(children: [
                  Text('Total Rewards Earned', style: TextStyle(color: Colors.white.withOpacity(0.65), fontSize: 12, fontWeight: FontWeight.w500)),
                  const SizedBox(height: 4),
                  const Text('₦3,450.00', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 30, letterSpacing: -0.5)),
                  const SizedBox(height: 10),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 5),
                    decoration: BoxDecoration(color: Colors.white.withOpacity(0.15), borderRadius: BorderRadius.circular(20)),
                    child: Row(mainAxisSize: MainAxisSize.min, children: const [Icon(Icons.star, color: Color(0xFFFFD700), size: 20), SizedBox(width: 5), Text('2,450 Points', style: TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.w600))]),
                  )
                ]),
                const SizedBox(height: 20),
                Container(
                  padding: const EdgeInsets.symmetric(vertical: 14, horizontal: 8),
                  decoration: BoxDecoration(color: Colors.black.withOpacity(0.15), border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5), borderRadius: BorderRadius.circular(18)),
                  child: Row(children: [Expanded(child: _buildStat('This Month', '₦850', true)), Expanded(child: _buildStat('Lifetime', '₦12,400', true)), Expanded(child: _buildStat('Rank', '🥇 Gold', false))]),
                ),
                const SizedBox(height: 14),
                Container(height: 28, padding: const EdgeInsets.symmetric(horizontal: 14), decoration: BoxDecoration(color: Colors.black.withOpacity(0.15), border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5), borderRadius: BorderRadius.circular(18)), child: Row(mainAxisSize: MainAxisSize.min, children: const [Icon(LucideIcons.download, color: Colors.white, size: 16), SizedBox(width: 5), Text('Withdraw Rewards', style: TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.w500))]))
              ]),
            ),
          ),
        ),
        SliverToBoxAdapter(
          child: Container(
            transform: Matrix4.translationValues(0.0, -24.0, 0.0), padding: const EdgeInsets.all(20),
            decoration: const BoxDecoration(color: Colors.white, borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24))),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Text('YOUR REWARDS', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 11, color: Color(0xFF9EA7B1), letterSpacing: 0.5)),
              const SizedBox(height: 4),
              Container(
                decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(18), border: Border.all(color: const Color(0xFFF0F0F0)), boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 10, offset: const Offset(0, 2))]),
                child: Column(children: _offers.asMap().entries.map((e) => Column(children: [
                  InkWell(
                    onTap: () {}, borderRadius: BorderRadius.circular(18),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 13),
                      child: Row(children: [
                        Container(width: 44, height: 44, decoration: const BoxDecoration(color: Color(0xFFF4F6FF), shape: BoxShape.circle), alignment: Alignment.center, child: Icon(e.value.icon, color: const Color(0xFF4361EE), size: 22)),
                        const SizedBox(width: 12),
                        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(e.value.title, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Color(0xFF121212)), maxLines: 1), const SizedBox(height: 3), Text(e.value.subtitle, style: const TextStyle(fontSize: 10, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w500), maxLines: 1)])),
                        const Icon(LucideIcons.arrowRight, size: 24, color: Color(0xFFCFD3D8)),
                      ]),
                    ),
                  ),
                  if (e.key < _offers.length - 1) Container(height: 1, color: const Color(0xFFF5F7FA), margin: const EdgeInsets.only(left: 72)),
                ])).toList()),
              )
            ]),
          ),
        )
      ]),
    );
  }

  Widget _buildStat(String label, String value, bool showBorder) {
    return Container(
      decoration: BoxDecoration(border: showBorder ? Border(right: BorderSide(color: Colors.white.withOpacity(0.15))) : null),
      child: Column(children: [Text(value, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 14)), Text(label, style: TextStyle(color: Colors.white.withOpacity(0.6), fontSize: 10, fontWeight: FontWeight.w500))]),
    );
  }
}
