import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

class _Group {
  final String id, name, description, frequency, status;
  final int amount, filledSlots, totalBalance;
  final bool isAdmin;
  const _Group({required this.id, required this.name, required this.description,
    required this.frequency, required this.status, required this.amount,
    required this.filledSlots, required this.totalBalance, this.isAdmin = false});
}

class ChitFundScreen extends StatefulWidget {
  const ChitFundScreen({Key? key}) : super(key: key);
  @override
  State<ChitFundScreen> createState() => _ChitFundScreenState();
}

class _ChitFundScreenState extends State<ChitFundScreen> {
  String _tab = 'active';

  static const List<_Group> _groups = [
    _Group(id: '1', name: 'Family Savings Circle', description: 'Monthly contributions for family emergencies', frequency: 'Monthly', status: 'active', amount: 50000, filledSlots: 8, totalBalance: 400000, isAdmin: true),
    _Group(id: '2', name: 'Office Colleagues', description: 'Weekly savings for office colleagues', frequency: 'Weekly', status: 'active', amount: 10000, filledSlots: 12, totalBalance: 120000),
    _Group(id: '3', name: 'Old School Friends', description: 'Monthly savings with secondary school friends', frequency: 'Monthly', status: 'completed', amount: 25000, filledSlots: 6, totalBalance: 150000),
  ];

  @override
  Widget build(BuildContext context) {
    final activeGroups   = _groups.where((g) => g.status == 'active').toList();
    final inactiveGroups = _groups.where((g) => g.status == 'completed').toList();
    final visibleGroups  = _tab == 'active' ? activeGroups : inactiveGroups;
    final totalBalance   = activeGroups.fold(0, (s, g) => s + g.totalBalance);
    final totalMembers   = activeGroups.fold(0, (s, g) => s + g.filledSlots);

    return Scaffold(
      backgroundColor: Colors.white,
      body: CustomScrollView(slivers: [
        SliverToBoxAdapter(
          child: BgHeader(
            child: Padding(
              padding: const EdgeInsets.only(top: 52, bottom: 56, left: 20, right: 20),
              child: Column(children: [
                Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                  _circleBtn(LucideIcons.arrowLeft, () => Navigator.maybePop(context)),
                  const Text('Ajo (Chit Fund)', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 17)),
                  _circleBtn(LucideIcons.plus, () {}),
                ]),
                const SizedBox(height: 20),
                Container(
                  padding: const EdgeInsets.all(20),
                  decoration: BoxDecoration(color: Colors.black.withOpacity(0.15), border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5), borderRadius: BorderRadius.circular(22)),
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text('TOTAL ACROSS ALL GROUPS', style: TextStyle(color: Colors.white.withOpacity(0.6), fontSize: 10, fontWeight: FontWeight.w600, letterSpacing: 0.5)),
                    const SizedBox(height: 4),
                    Text('₦${totalBalance.toStringAsFixed(0)}.00', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 30, letterSpacing: -0.5)),
                    const SizedBox(height: 16),
                    Row(children: [
                      Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text('ACTIVE GROUPS', style: TextStyle(color: Colors.white.withOpacity(0.55), fontSize: 9, fontWeight: FontWeight.w600, letterSpacing: 0.3)),
                        const SizedBox(height: 3),
                        Text('${_groups.length}', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 18)),
                      ])),
                      Container(width: 1, height: 32, color: Colors.white.withOpacity(0.2)),
                      Expanded(child: Padding(padding: const EdgeInsets.only(left: 16), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text('TOTAL MEMBERS', style: TextStyle(color: Colors.white.withOpacity(0.55), fontSize: 9, fontWeight: FontWeight.w600, letterSpacing: 0.3)),
                        const SizedBox(height: 3),
                        Text('$totalMembers', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 18)),
                      ]))),
                      Container(width: 1, height: 32, color: Colors.white.withOpacity(0.2)),
                      Expanded(child: Padding(padding: const EdgeInsets.only(left: 16), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text('NEXT PAYOUT', style: TextStyle(color: Colors.white.withOpacity(0.55), fontSize: 9, fontWeight: FontWeight.w600, letterSpacing: 0.3)),
                        const SizedBox(height: 3),
                        const Text('15 Mar 2026', style: TextStyle(color: Color(0xFFFFD700), fontWeight: FontWeight.w600, fontSize: 13)),
                      ]))),
                    ]),
                  ]),
                ),
              ]),
            ),
          ),
        ),
        SliverToBoxAdapter(
          child: Container(
            transform: Matrix4.translationValues(0.0, -24.0, 0.0),
            decoration: const BoxDecoration(color: Colors.white, borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24))),
            padding: const EdgeInsets.fromLTRB(16, 24, 16, 100),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Padding(
                padding: const EdgeInsets.only(left: 4, right: 4, bottom: 14),
                child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                  const Text('My Groups', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 15, color: Color(0xFF121212))),
                  Container(padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4), decoration: BoxDecoration(color: const Color(0xFFEEF0FF), borderRadius: BorderRadius.circular(20)),
                    child: Text('${activeGroups.length} active', style: const TextStyle(fontSize: 11, color: Color(0xFF4361EE), fontWeight: FontWeight.w600))),
                ]),
              ),
              Container(
                padding: const EdgeInsets.all(2), margin: const EdgeInsets.only(bottom: 16),
                decoration: BoxDecoration(color: const Color(0xFFF4F6FF), borderRadius: BorderRadius.circular(50)),
                child: Row(children: [
                  _tabBtn('Active (${activeGroups.length})', 'active'),
                  _tabBtn('Inactive (${inactiveGroups.length})', 'inactive'),
                ]),
              ),
              if (visibleGroups.isEmpty)
                Center(
                  child: Padding(
                    padding: const EdgeInsets.all(40),
                    child: Column(children: [
                      const Text('🪣', style: TextStyle(fontSize: 40)),
                      const SizedBox(height: 10),
                      Text(_tab == 'active' ? 'No active groups yet' : 'No completed groups', style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 14, color: Color(0xFF121212))),
                      const SizedBox(height: 6),
                      Text(_tab == 'active' ? 'Tap + to create your first Ajo group' : 'Completed groups will appear here', style: const TextStyle(fontSize: 12, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400)),
                    ]),
                  ),
                )
              else
                Container(
                  decoration: BoxDecoration(color: Colors.white, border: Border.all(color: const Color(0xFFEDEFFA)), borderRadius: BorderRadius.circular(16), boxShadow: [BoxShadow(color: const Color(0xFF4361EE).withOpacity(0.04), blurRadius: 8, offset: const Offset(0, 2))]),
                  child: Column(children: visibleGroups.asMap().entries.map((e) {
                    final g = e.value;
                    return Column(children: [
                      InkWell(
                        onTap: () {},
                        child: Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                          child: Row(children: [
                            Container(width: 46, height: 46, decoration: const BoxDecoration(color: Color(0xFFF4F6FF), shape: BoxShape.circle),
                              child: const Icon(LucideIcons.users, color: Color(0xFF4361EE), size: 22)),
                            const SizedBox(width: 14),
                            Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                              Row(children: [
                                Text(g.name, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Color(0xFF121212))),
                                if (g.isAdmin) ...[
                                  const SizedBox(width: 6),
                                  Container(padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2), decoration: BoxDecoration(color: const Color(0xFFEEF0FF), borderRadius: BorderRadius.circular(20)),
                                    child: const Text('Admin', style: TextStyle(fontSize: 9, color: Color(0xFF4361EE), fontWeight: FontWeight.w600))),
                                ],
                              ]),
                              const SizedBox(height: 3),
                              Text(g.description, style: const TextStyle(fontSize: 11, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400), maxLines: 1, overflow: TextOverflow.ellipsis),
                              const SizedBox(height: 3),
                              Text('₦${g.amount.toStringAsFixed(0)}/${g.frequency == "Monthly" ? "mo" : "wk"} · ${g.filledSlots} members',
                                style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: _tab == 'inactive' ? const Color(0xFF9EA7B1) : const Color(0xFF4361EE))),
                            ])),
                            const Icon(LucideIcons.chevronRight, size: 18, color: Color(0xFFCFD3D8)),
                          ]),
                        ),
                      ),
                      if (e.key < visibleGroups.length - 1) Container(height: 1, color: const Color(0xFFF5F7FA), margin: const EdgeInsets.only(left: 76)),
                    ]);
                  }).toList()),
                ),
              const SizedBox(height: 16),
              GestureDetector(
                onTap: () {},
                child: Container(
                  width: double.infinity, padding: const EdgeInsets.all(18),
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(20), border: Border.all(color: const Color(0xFF4361EE), style: BorderStyle.solid, width: 1.5)),
                  child: Row(children: [
                    Container(width: 46, height: 46, decoration: const BoxDecoration(color: Color(0xFFF4F6FF), shape: BoxShape.circle),
                      child: const Icon(LucideIcons.plus, color: Color(0xFF4361EE), size: 22)),
                    const SizedBox(width: 14),
                    Column(crossAxisAlignment: CrossAxisAlignment.start, children: const [
                      Text('Create New Group', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Color(0xFF4361EE))),
                      SizedBox(height: 2),
                      Text('Start a new Ajo savings circle', style: TextStyle(fontSize: 11, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400)),
                    ]),
                  ]),
                ),
              ),
            ]),
          ),
        ),
      ]),
    );
  }

  Widget _tabBtn(String label, String key) {
    final isActive = _tab == key;
    return Expanded(child: GestureDetector(
      onTap: () => setState(() => _tab = key),
      child: Container(
        height: 32, alignment: Alignment.center,
        decoration: BoxDecoration(color: isActive ? Colors.white : Colors.transparent, borderRadius: BorderRadius.circular(25),
          boxShadow: isActive ? [BoxShadow(color: Colors.black.withOpacity(0.16), blurRadius: 2, offset: const Offset(0, 1))] : null),
        child: Text(label, style: TextStyle(fontWeight: FontWeight.w500, fontSize: 12, color: isActive ? const Color(0xFF3F46D6) : const Color(0xFF9EA7B1))),
      ),
    ));
  }

  Widget _circleBtn(IconData icon, VoidCallback onTap) => GestureDetector(
    onTap: onTap,
    child: Container(width: 34, height: 34, decoration: BoxDecoration(color: Colors.white.withOpacity(0.15), shape: BoxShape.circle),
      child: Icon(icon, color: Colors.white, size: 20)),
  );
}
