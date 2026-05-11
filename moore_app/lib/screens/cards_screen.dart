import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

class _CardData {
  final String type, number, holder, expiry, scheme, balance, currency;
  final List<Color> gradientColors;
  final Color chipColor;
  const _CardData({
    required this.type, required this.number, required this.holder,
    required this.expiry, required this.scheme, required this.balance,
    required this.currency, required this.gradientColors, required this.chipColor,
  });
}

class CardsScreen extends StatefulWidget {
  const CardsScreen({Key? key}) : super(key: key);
  @override
  State<CardsScreen> createState() => _CardsScreenState();
}

class _CardsScreenState extends State<CardsScreen> {
  int _activeCard = 0;

  static const List<_CardData> _cards = [
    _CardData(type: 'Virtual', number: '**** **** **** 4523', holder: 'Oluwabunmi Adeyemi',
      expiry: '09/28', scheme: 'Verve', balance: '₦250,000', currency: 'NGN',
      gradientColors: [Color(0xFF040738), Color(0xFF1a1a8c), Color(0xFF3F46D6)],
      chipColor: Color(0xFFFFD700)),
    _CardData(type: 'Physical', number: '**** **** **** 7891', holder: 'Oluwabunmi Adeyemi',
      expiry: '12/27', scheme: 'Mastercard', balance: '₦2,650,000', currency: 'NGN',
      gradientColors: [Color(0xFF0d3b2e), Color(0xFF166534), Color(0xFF22c55e)],
      chipColor: Color(0xFFFFA000)),
    _CardData(type: 'Dollar', number: '**** **** **** 2341', holder: 'Oluwabunmi Adeyemi',
      expiry: '03/29', scheme: 'Visa', balance: r'$1,450', currency: 'USD',
      gradientColors: [Color(0xFF7c2d12), Color(0xFFb91c1c), Color(0xFFf97316)],
      chipColor: Color(0xFFE0E0E0)),
  ];

  static const _actions = [
    {'icon': LucideIcons.eye,        'label': 'View Details', 'color': Color(0xFF3F46D6)},
    {'icon': LucideIcons.lock,       'label': 'Block Card',   'color': Color(0xFFEF4444)},
    {'icon': LucideIcons.settings,   'label': 'Preference',   'color': Color(0xFFF97316)},
    {'icon': LucideIcons.creditCard, 'label': 'Fund Card',    'color': Color(0xFF16A34A)},
  ];

  static const _txns = [
    {'name': 'Netflix Subscription', 'date': '08 Mar 2026', 'amount': '-\$15.99',  'positive': false, 'emoji': '🎬'},
    {'name': 'Amazon Purchase',       'date': '07 Mar 2026', 'amount': '-\$45.00',  'positive': false, 'emoji': '🛒'},
    {'name': 'Cashback Reward',       'date': '05 Mar 2026', 'amount': '+₦1,200',   'positive': true,  'emoji': '💰'},
    {'name': 'POS Transaction',       'date': '03 Mar 2026', 'amount': '-₦12,500',  'positive': false, 'emoji': '🏪'},
  ];

  @override
  Widget build(BuildContext context) {
    final card = _cards[_activeCard];
    return Scaffold(
      backgroundColor: Colors.white,
      body: CustomScrollView(
        slivers: [
          SliverToBoxAdapter(
            child: BgHeader(
              child: Padding(
                padding: const EdgeInsets.only(top: 52, bottom: 56, left: 20, right: 20),
                child: Column(children: [
                  // Nav row
                  Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                    _circleBtn(LucideIcons.arrowLeft, () => Navigator.maybePop(context)),
                    const Text('My Cards', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 17)),
                    _circleBtn(LucideIcons.plus, () {}),
                  ]),
                  const SizedBox(height: 24),
                  // Card visual
                  _buildCardVisual(card),
                  const SizedBox(height: 16),
                  // Dots
                  Row(mainAxisAlignment: MainAxisAlignment.center, children: List.generate(_cards.length, (i) {
                    final isActive = i == _activeCard;
                    return GestureDetector(
                      onTap: () => setState(() => _activeCard = i),
                      child: AnimatedContainer(
                        duration: const Duration(milliseconds: 250),
                        width: isActive ? 22 : 7, height: 7,
                        margin: const EdgeInsets.symmetric(horizontal: 3),
                        decoration: BoxDecoration(
                          color: isActive ? Colors.white : Colors.white.withOpacity(0.35),
                          borderRadius: BorderRadius.circular(3.5),
                        ),
                      ),
                    );
                  })),
                ]),
              ),
            ),
          ),
          SliverToBoxAdapter(
            child: Container(
              transform: Matrix4.translationValues(0.0, -24.0, 0.0),
              decoration: const BoxDecoration(color: Colors.white, borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24))),
              padding: const EdgeInsets.all(20),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                // Balance
                Column(children: [
                  const Text('Card Balance', style: TextStyle(color: Color(0xFF9EA7B1), fontSize: 12, fontWeight: FontWeight.w500)),
                  const SizedBox(height: 4),
                  Text(card.balance, style: const TextStyle(color: Color(0xFF121212), fontWeight: FontWeight.w600, fontSize: 28, letterSpacing: -0.5)),
                ]),
                const SizedBox(height: 24),
                // Actions
                Row(mainAxisAlignment: MainAxisAlignment.spaceAround, children: _actions.map((a) {
                  final color = a['color'] as Color;
                  return GestureDetector(
                    onTap: () {},
                    child: Column(children: [
                      Container(
                        width: 54, height: 54,
                        decoration: BoxDecoration(
                          color: color.withOpacity(0.07),
                          border: Border.all(color: color.withOpacity(0.15)),
                          borderRadius: BorderRadius.circular(18),
                        ),
                        child: Icon(a['icon'] as IconData, color: color, size: 24),
                      ),
                      const SizedBox(height: 7),
                      Text(a['label'] as String, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: Color(0xFF424242)), textAlign: TextAlign.center),
                    ]),
                  );
                }).toList()),
                const SizedBox(height: 26),
                Container(height: 1, color: const Color(0xFFF5F5F5)),
                const SizedBox(height: 20),
                const Text('Card Transactions', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14, color: Color(0xFF121212))),
                const SizedBox(height: 14),
                Column(children: _txns.asMap().entries.map((e) {
                  final tx = e.value;
                  final isPositive = tx['positive'] as bool;
                  return Column(children: [
                    Padding(
                      padding: const EdgeInsets.symmetric(vertical: 13),
                      child: Row(children: [
                        Container(
                          width: 42, height: 42,
                          decoration: const BoxDecoration(color: Color(0xFFF4F6FF), shape: BoxShape.circle),
                          alignment: Alignment.center,
                          child: Text(tx['emoji'] as String, style: const TextStyle(fontSize: 20)),
                        ),
                        const SizedBox(width: 12),
                        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Text(tx['name'] as String, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Color(0xFF121212))),
                          const SizedBox(height: 2),
                          Text(tx['date'] as String, style: const TextStyle(fontSize: 10, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400)),
                        ])),
                        Text(tx['amount'] as String, style: TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: isPositive ? const Color(0xFF16A34A) : const Color(0xFFEF4444))),
                      ]),
                    ),
                    if (e.key < _txns.length - 1) Container(height: 1, color: const Color(0xFFF5F5F5)),
                  ]);
                }).toList()),
              ]),
            ),
          ),
        ],
      ),
    );
  }

  Widget _circleBtn(IconData icon, VoidCallback onTap) => GestureDetector(
    onTap: onTap,
    child: Container(
      width: 34, height: 34,
      decoration: BoxDecoration(color: Colors.white.withOpacity(0.12), shape: BoxShape.circle),
      child: Icon(icon, color: Colors.white, size: 20),
    ),
  );

  Widget _buildCardVisual(_CardData card) {
    return Container(
      height: 196,
      decoration: BoxDecoration(
        gradient: LinearGradient(colors: card.gradientColors, begin: Alignment.topLeft, end: Alignment.bottomRight),
        borderRadius: BorderRadius.circular(24),
        boxShadow: const [BoxShadow(color: Color(0x59000000), blurRadius: 60, offset: Offset(0, 24))],
      ),
      padding: const EdgeInsets.all(22),
      child: Stack(children: [
        Positioned(top: -40, right: -40, child: Container(width: 160, height: 160, decoration: BoxDecoration(color: Colors.white.withOpacity(0.08), shape: BoxShape.circle))),
        Positioned(bottom: -50, left: -20, child: Container(width: 160, height: 160, decoration: BoxDecoration(color: Colors.white.withOpacity(0.05), shape: BoxShape.circle))),
        Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
              decoration: BoxDecoration(color: Colors.white.withOpacity(0.18), borderRadius: BorderRadius.circular(8)),
              child: Text('${card.type} · ${card.currency}', style: const TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.w600)),
            ),
            Text(card.scheme, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 16, letterSpacing: 1)),
          ]),
          const SizedBox(height: 18),
          Container(width: 34, height: 26, decoration: BoxDecoration(color: card.chipColor, borderRadius: BorderRadius.circular(5))),
          const SizedBox(height: 18),
          Text(card.number, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 16, letterSpacing: 3)),
          const Spacer(),
          Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
            Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('CARD HOLDER', style: TextStyle(color: Colors.white.withOpacity(0.55), fontSize: 9, fontWeight: FontWeight.w600, letterSpacing: 0.5)),
              const SizedBox(height: 2),
              Text(card.holder, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 11)),
            ]),
            Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
              Text('EXPIRES', style: TextStyle(color: Colors.white.withOpacity(0.55), fontSize: 9, fontWeight: FontWeight.w600, letterSpacing: 0.5)),
              const SizedBox(height: 2),
              Text(card.expiry, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 11)),
            ]),
          ]),
        ]),
      ]),
    );
  }
}
