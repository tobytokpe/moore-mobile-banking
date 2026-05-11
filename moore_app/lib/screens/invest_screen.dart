import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

// ── Data ──────────────────────────────────────────────────
class _Product {
  final String key, title, desc, rate, badge;
  final IconData icon;
  final Color color, badgeColor;
  const _Product(this.key, this.title, this.desc, this.rate, this.badge, this.icon, this.color, this.badgeColor);
}

class _Investment {
  final int id;
  final String name, detail;
  final double invested, currentValue, gain, gainPct;
  final Color color;
  final IconData icon;
  const _Investment(this.id, this.name, this.detail, this.invested, this.currentValue, this.gain, this.gainPct, this.color, this.icon);
}

const _products = [
  _Product('mutual-fund', 'Mutual Funds',   'Diversified portfolios — money market, balanced & equity', '12–28% p.a.',    'Popular',       LucideIcons.chartBar,  Color(0xFF4361EE), Color(0xFF4361EE)),
  _Product('stocks',      'Stocks (NGX)',    'Buy & sell shares listed on the Nigerian Exchange',         'Variable',        'High Potential', LucideIcons.trendingUp, Color(0xFF16a34a), Color(0xFF16a34a)),
  _Product('tbills',      'Treasury Bills',  'Short-term government securities, low risk',                'Up to 22% p.a.', 'Gov\'t Backed',  LucideIcons.fileText,   Color(0xFF7C3AED), Color(0xFF7C3AED)),
  _Product('bonds',       'FGN Bonds',       'Long-term government bonds with fixed coupon payments',     '14–17% p.a.',    'Fixed Income',   LucideIcons.landmark,   Color(0xFFF97316), Color(0xFFF97316)),
];

const _myInvestments = [
  _Investment(1, 'Stanbic IBTC Money Market', 'Money Market Fund',    250000, 287500, 37500, 15.0,  Color(0xFF4361EE), LucideIcons.chartBar),
  _Investment(2, 'GT Holdings (GTCO)',         '500 units @ ₦45.50',  22750,  24650,  1900,  8.35,  Color(0xFF16a34a), LucideIcons.trendingUp),
  _Investment(3, '91-Day T-Bills',             'Due 10 Jun 2026',     100000, 104625, 4625,  4.625, Color(0xFF7C3AED), LucideIcons.fileText),
];

String _fmt(double n) => '₦${n.toStringAsFixed(0).replaceAllMapped(RegExp(r'(\d{1,3})(?=(\d{3})+(?!\d))'), (m) => '${m[1]},')}';
String _fmtStr(String raw) {
  if (raw.isEmpty || raw == '.') return '₦0';
  final n = double.tryParse(raw) ?? 0;
  return _fmt(n);
}

// ── Shared widgets ────────────────────────────────────────
class _PrimaryBtn extends StatelessWidget {
  final String label;
  final VoidCallback? onTap;
  final bool disabled;
  const _PrimaryBtn(this.label, {this.onTap, this.disabled = false});
  @override
  Widget build(BuildContext context) => SizedBox(
    width: double.infinity, height: 50,
    child: ElevatedButton(
      onPressed: disabled ? null : onTap,
      style: ElevatedButton.styleFrom(
        backgroundColor: disabled ? const Color(0xFFA3B3FF) : const Color(0xFF4361EE),
        disabledBackgroundColor: const Color(0xFFA3B3FF),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
        elevation: disabled ? 0 : 4, shadowColor: const Color(0xFF4361EE).withOpacity(0.25),
      ),
      child: Text(label, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 15)),
    ),
  );
}

class _ReviewCard extends StatelessWidget {
  final List<Map<String, String>> rows;
  const _ReviewCard(this.rows);
  @override
  Widget build(BuildContext context) => Container(
    margin: const EdgeInsets.only(bottom: 24),
    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
    decoration: BoxDecoration(color: const Color(0xFFF9FAFB), borderRadius: BorderRadius.circular(16)),
    child: Column(children: rows.asMap().entries.map((e) {
      final r = e.value;
      final color = r['color'] != null ? Color(int.parse(r['color']!)) : const Color(0xFF121212);
      return Column(children: [
        Padding(padding: const EdgeInsets.symmetric(vertical: 10), child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
          Text(r['label']!, style: const TextStyle(fontSize: 12, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400)),
          Text(r['value']!, style: TextStyle(fontSize: 13, color: color, fontWeight: FontWeight.w600)),
        ])),
        if (e.key < rows.length - 1) Container(height: 1, color: const Color(0xFFF0F0F0)),
      ]);
    }).toList()),
  );
}

class _PinEntry extends StatelessWidget {
  final String pin;
  final ValueChanged<String> onKey;
  const _PinEntry({required this.pin, required this.onKey});
  @override
  Widget build(BuildContext context) => Column(children: [
    const SizedBox(height: 20),
    const Text('Enter your PIN', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 16, color: Color(0xFF121212))),
    const SizedBox(height: 6),
    const Text('4-digit transaction PIN', style: TextStyle(fontSize: 12, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400)),
    const SizedBox(height: 32),
    Row(mainAxisAlignment: MainAxisAlignment.center, children: List.generate(4, (i) => Container(
      width: 14, height: 14, margin: const EdgeInsets.symmetric(horizontal: 8),
      decoration: BoxDecoration(shape: BoxShape.circle,
        color: i < pin.length ? const Color(0xFF4361EE) : Colors.transparent,
        border: Border.all(color: i < pin.length ? const Color(0xFF4361EE) : const Color(0xFFC4C9D4), width: 2)),
    ))),
    const SizedBox(height: 40),
    GridView.count(crossAxisCount: 3, shrinkWrap: true, physics: const NeverScrollableScrollPhysics(), mainAxisSpacing: 10, crossAxisSpacing: 10, childAspectRatio: 1.6,
      children: ['1','2','3','4','5','6','7','8','9','','0','⌫'].map((k) => GestureDetector(
        onTap: k.isEmpty ? null : () => onKey(k),
        child: Container(
          decoration: BoxDecoration(color: k.isEmpty ? Colors.transparent : const Color(0xFFF4F6FF), borderRadius: BorderRadius.circular(14)),
          alignment: Alignment.center,
          child: k == '⌫'
            ? const Icon(LucideIcons.delete, size: 22, color: Color(0xFF121212))
            : Text(k, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 20, color: Color(0xFF121212))),
        ),
      )).toList()),
  ]);
}

class _Keypad extends StatelessWidget {
  final ValueChanged<String> onKey;
  const _Keypad({required this.onKey});
  @override
  Widget build(BuildContext context) => GridView.count(crossAxisCount: 3, shrinkWrap: true, physics: const NeverScrollableScrollPhysics(), mainAxisSpacing: 8, crossAxisSpacing: 8, childAspectRatio: 2.0,
    children: ['1','2','3','4','5','6','7','8','9','.','0','⌫'].map((k) => GestureDetector(
      onTap: () => onKey(k),
      child: Container(
        decoration: BoxDecoration(color: k == '⌫' ? Colors.transparent : const Color(0xFFF4F6FF), borderRadius: BorderRadius.circular(14)),
        alignment: Alignment.center,
        child: k == '⌫'
          ? const Icon(LucideIcons.delete, size: 22, color: Color(0xFF121212))
          : Text(k, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 18, color: Color(0xFF121212))),
      ),
    )).toList());
}

class _PaymentMethods extends StatelessWidget {
  final String selected;
  final ValueChanged<String> onSelect;
  const _PaymentMethods({required this.selected, required this.onSelect});
  @override
  Widget build(BuildContext context) {
    final opts = [
      {'key': 'moore', 'label': 'Moore Account Balance', 'sub': 'Available: ₦482,300.00', 'icon': LucideIcons.smartphone},
      {'key': 'bank',  'label': 'Bank Transfer',          'sub': 'GT Bank ··· 4521',        'icon': LucideIcons.building2},
      {'key': 'card',  'label': 'Debit Card',             'sub': 'Mastercard ··· 8843',     'icon': LucideIcons.creditCard},
    ];
    return Column(children: opts.map((o) {
      final isActive = selected == o['key'];
      return GestureDetector(
        onTap: () => onSelect(o['key'] as String),
        child: Container(
          margin: const EdgeInsets.only(bottom: 10),
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: isActive ? const Color(0xFFF4F6FF) : const Color(0xFFFAFAFA),
            border: Border.all(color: isActive ? const Color(0xFF4361EE) : const Color(0xFFEDEFFA), width: isActive ? 1.5 : 1),
            borderRadius: BorderRadius.circular(14),
          ),
          child: Row(children: [
            Container(width: 42, height: 42, decoration: BoxDecoration(color: isActive ? const Color(0xFFEEF0FF) : const Color(0xFFF0F0F0), borderRadius: BorderRadius.circular(12)),
              child: Icon(o['icon'] as IconData, color: isActive ? const Color(0xFF4361EE) : const Color(0xFF9EA7B1), size: 20)),
            const SizedBox(width: 14),
            Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(o['label'] as String, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Color(0xFF121212))),
              const SizedBox(height: 2),
              Text(o['sub'] as String, style: const TextStyle(fontSize: 11, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400)),
            ])),
            Container(width: 20, height: 20, decoration: BoxDecoration(shape: BoxShape.circle,
              color: isActive ? const Color(0xFF4361EE) : Colors.transparent,
              border: Border.all(color: isActive ? const Color(0xFF4361EE) : const Color(0xFFD1D5DB), width: 2)),
              child: isActive ? const Icon(LucideIcons.check, color: Colors.white, size: 12) : null),
          ]),
        ),
      );
    }).toList());
  }
}

class _InfoBox extends StatelessWidget {
  final String emoji, text;
  final Color bg, textColor;
  const _InfoBox({required this.emoji, required this.text, required this.bg, required this.textColor});
  @override
  Widget build(BuildContext context) => Container(
    margin: const EdgeInsets.only(bottom: 24),
    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
    decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(14)),
    child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text(emoji, style: const TextStyle(fontSize: 18)),
      const SizedBox(width: 10),
      Expanded(child: Text(text, style: TextStyle(fontSize: 11, color: textColor, fontWeight: FontWeight.w500, height: 1.5))),
    ]),
  );
}

// ── Success Screen ────────────────────────────────────────
class _SuccessScreen extends StatelessWidget {
  final String emoji, title, subtitle;
  final List<Map<String, String>> rows;
  final VoidCallback onDone;
  const _SuccessScreen({required this.emoji, required this.title, required this.subtitle, required this.rows, required this.onDone});
  @override
  Widget build(BuildContext context) => Scaffold(
    backgroundColor: Colors.white,
    body: SafeArea(child: Padding(
      padding: const EdgeInsets.all(24),
      child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
        Text(emoji, style: const TextStyle(fontSize: 80)),
        const SizedBox(height: 16),
        Text(title, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w600, color: Color(0xFF121212))),
        const SizedBox(height: 8),
        Text(subtitle, style: const TextStyle(fontSize: 13, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400, height: 1.6), textAlign: TextAlign.center),
        const SizedBox(height: 32),
        _ReviewCard(rows),
        _PrimaryBtn('Done', onTap: onDone),
      ]),
    )),
  );
}

// ── Mutual Funds Flow ─────────────────────────────────────
class _MFFlow extends StatefulWidget {
  final VoidCallback onBack, onDone;
  const _MFFlow({required this.onBack, required this.onDone});
  @override State<_MFFlow> createState() => _MFFlowState();
}
class _MFFlowState extends State<_MFFlow> {
  String _step = 'amount', _amount = '', _pay = 'moore', _pin = '';
  static const _funds = [
    {'key': 'money', 'name': 'Money Market Fund', 'risk': 'Low Risk',    'rate': '12–14% p.a.', 'color': 0xFF4361EE, 'desc': 'Short-term instruments. Stable, liquid returns.'},
    {'key': 'bal',   'name': 'Balanced Fund',     'risk': 'Medium Risk', 'rate': '16–20% p.a.', 'color': 0xFF7C3AED, 'desc': 'Mix of bonds and equities. Growth + stability.'},
    {'key': 'eq',    'name': 'Equity Fund',       'risk': 'High Risk',   'rate': '20–28% p.a.', 'color': 0xFF16a34a, 'desc': 'Stock market investments. Higher growth potential.'},
  ];
  Map<String, dynamic> _fund = _funds[0];

  void _onAmt(String k) {
    if (k == '⌫') { setState(() => _amount = _amount.isEmpty ? '' : _amount.substring(0, _amount.length - 1)); return; }
    if (k == '.' && _amount.contains('.')) return;
    if (_amount.replaceAll('.', '').length >= 10) return;
    setState(() => _amount += k);
  }
  void _onPin(String k) {
    if (k == '⌫') { setState(() => _pin = _pin.isEmpty ? '' : _pin.substring(0, _pin.length - 1)); return; }
    if (_pin.length >= 4) return;
    setState(() => _pin += k);
    if (_pin.length == 3) Future.delayed(const Duration(milliseconds: 350), () { if (mounted) setState(() => _step = 'success'); });
  }
  void _back() {
    if (_step == 'amount') { widget.onBack(); return; }
    final steps = ['amount', 'fund', 'review', 'pin'];
    final i = steps.indexOf(_step);
    if (i > 0) setState(() { _step = steps[i - 1]; });
  }

  @override
  Widget build(BuildContext context) {
    if (_step == 'success') return _SuccessScreen(emoji: '📈', title: 'Investment Active!',
      subtitle: '${_fmtStr(_amount)} invested in\n${_fund['name']}.',
      rows: [{'label': 'Amount', 'value': _fmtStr(_amount)}, {'label': 'Fund', 'value': _fund['name'] as String},
        {'label': 'Risk Level', 'value': _fund['risk'] as String}, {'label': 'Expected Returns', 'value': _fund['rate'] as String},
        {'label': 'Status', 'value': '✓ Active', 'color': '0xFF16A34A'}],
      onDone: widget.onDone);

    return Scaffold(
      backgroundColor: const Color(0xFFF7F8FC),
      body: Column(children: [
        BgHeader(child: Padding(padding: const EdgeInsets.fromLTRB(20, 52, 20, 56), child: Column(children: [
          _navRow(context),
          if (_step != 'pin') _amtCard(_fmtStr(_amount), 'INVESTMENT AMOUNT', '${_fund['name']} · ${_fund['rate']}'),
        ]))),
        Expanded(child: Container(transform: Matrix4.translationValues(0, -24, 0),
          decoration: const BoxDecoration(color: Colors.white, borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24))),
          child: SingleChildScrollView(padding: const EdgeInsets.fromLTRB(20, 24, 20, 40), child: _buildBody()))),
      ]),
    );
  }

  Widget _buildBody() {
    if (_step == 'amount') return Column(children: [
      _amtDisplay(_amount, 'AMOUNT TO INVEST', 'Minimum ₦5,000'),
      _Keypad(onKey: _onAmt),
      const SizedBox(height: 20),
      const Text('PAYMENT METHOD', style: TextStyle(fontSize: 11, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w600)),
      const SizedBox(height: 10),
      _PaymentMethods(selected: _pay, onSelect: (v) => setState(() => _pay = v)),
      _PrimaryBtn('Choose Fund', onTap: () => setState(() => _step = 'fund'),
        disabled: _amount.isEmpty || (double.tryParse(_amount) ?? 0) < 5000),
    ]);
    if (_step == 'fund') return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      const Text('Select Fund Type', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14, color: Color(0xFF121212))),
      const SizedBox(height: 16),
      ..._funds.map((f) {
        final isActive = _fund['key'] == f['key'];
        final c = Color(f['color'] as int);
        return GestureDetector(
          onTap: () => setState(() => _fund = f),
          child: Container(margin: const EdgeInsets.only(bottom: 10), padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(color: isActive ? const Color(0xFFF4F6FF) : const Color(0xFFFAFAFA),
              border: Border.all(color: isActive ? c : const Color(0xFFEDEFFA), width: isActive ? 1.5 : 1), borderRadius: BorderRadius.circular(14)),
            child: Row(children: [
              Container(width: 42, height: 42, decoration: BoxDecoration(color: c.withOpacity(0.09), borderRadius: BorderRadius.circular(12)),
                child: Icon(LucideIcons.chartBar, color: c, size: 20)),
              const SizedBox(width: 14),
              Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(children: [Text(f['name'] as String, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Color(0xFF121212))),
                  const SizedBox(width: 8),
                  Container(padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2), decoration: BoxDecoration(color: c.withOpacity(0.09), borderRadius: BorderRadius.circular(6)),
                    child: Text(f['risk'] as String, style: TextStyle(fontSize: 8, fontWeight: FontWeight.w600, color: c)))]),
                const SizedBox(height: 3),
                Text(f['desc'] as String, style: const TextStyle(fontSize: 11, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400)),
                const SizedBox(height: 3),
                Text(f['rate'] as String, style: TextStyle(fontSize: 12, color: c, fontWeight: FontWeight.w600)),
              ])),
              Container(width: 20, height: 20, decoration: BoxDecoration(shape: BoxShape.circle,
                color: isActive ? c : Colors.transparent, border: Border.all(color: isActive ? c : const Color(0xFFD1D5DB), width: 2)),
                child: isActive ? const Icon(LucideIcons.check, color: Colors.white, size: 12) : null),
            ])),
        );
      }).toList(),
      _PrimaryBtn('Review Investment', onTap: () => setState(() => _step = 'review')),
    ]);
    if (_step == 'review') return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      const Text('Review Investment', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14, color: Color(0xFF121212))),
      const SizedBox(height: 16),
      _ReviewCard([{'label': 'Amount', 'value': _fmtStr(_amount)}, {'label': 'Fund', 'value': _fund['name'] as String},
        {'label': 'Risk Level', 'value': _fund['risk'] as String}, {'label': 'Expected Returns', 'value': _fund['rate'] as String},
        {'label': 'Payment', 'value': _pay == 'moore' ? 'Moore Balance' : _pay == 'bank' ? 'Bank Transfer' : 'Debit Card'}]),
      _InfoBox(emoji: '📊', text: 'Returns are estimates and not guaranteed. Mutual fund investments are subject to market risk.', bg: const Color(0xFFF0FDF4), textColor: const Color(0xFF166534)),
      _PrimaryBtn('Confirm & Enter PIN', onTap: () => setState(() { _step = 'pin'; _pin = ''; })),
    ]);
    return _PinEntry(pin: _pin, onKey: _onPin);
  }

  Widget _navRow(BuildContext context) => Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
    GestureDetector(onTap: _back, child: Container(width: 34, height: 34, decoration: BoxDecoration(color: Colors.white.withOpacity(0.15), shape: BoxShape.circle), child: const Icon(LucideIcons.arrowLeft, color: Colors.white, size: 20))),
    Text({'amount': 'Mutual Funds', 'fund': 'Choose Fund', 'review': 'Review', 'pin': 'Payment PIN'}[_step] ?? '', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 17)),
    const SizedBox(width: 34),
  ]);

  Widget _amtCard(String amount, String label, String sub) => Container(padding: const EdgeInsets.all(16),
    decoration: BoxDecoration(color: Colors.black.withOpacity(0.15), border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5), borderRadius: BorderRadius.circular(20)),
    child: Column(children: [
      Text(label, style: TextStyle(color: Colors.white.withOpacity(0.6), fontSize: 10, fontWeight: FontWeight.w600, letterSpacing: 0.3)),
      const SizedBox(height: 6),
      Text(amount, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 32, letterSpacing: -1)),
      const SizedBox(height: 4),
      Text(sub, style: TextStyle(color: Colors.white.withOpacity(0.65), fontSize: 12)),
    ]));

  Widget _amtDisplay(String amount, String label, String sub) => Column(children: [
    Text(label, style: const TextStyle(fontSize: 9, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w600, letterSpacing: 0.5)),
    const SizedBox(height: 6),
    Text(amount.isEmpty ? '₦0' : _fmtStr(amount), style: TextStyle(fontSize: 38, fontWeight: FontWeight.w600, color: amount.isEmpty ? const Color(0xFFD1D5DB) : const Color(0xFF121212), letterSpacing: -1)),
    const SizedBox(height: 4),
    Text(sub, style: const TextStyle(fontSize: 11, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w500)),
    const SizedBox(height: 20),
  ]);
}

// ── Main InvestScreen ─────────────────────────────────────
class InvestScreen extends StatefulWidget {
  const InvestScreen({Key? key}) : super(key: key);
  @override State<InvestScreen> createState() => _InvestScreenState();
}

class _InvestScreenState extends State<InvestScreen> {
  String? _flow;

  double get _totalValue => _myInvestments.fold(0, (s, i) => s + i.currentValue);
  double get _totalGain  => _myInvestments.fold(0, (s, i) => s + i.gain);

  @override
  Widget build(BuildContext context) {
    if (_flow != null) return _MFFlow(
      onBack: () => setState(() => _flow = null),
      onDone: () => setState(() => _flow = null),
    );

    return Scaffold(
      backgroundColor: Colors.white,
      body: CustomScrollView(slivers: [
        SliverToBoxAdapter(child: BgHeader(child: Padding(
          padding: const EdgeInsets.fromLTRB(20, 52, 20, 56),
          child: Column(children: [
            Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
              GestureDetector(onTap: () => Navigator.maybePop(context),
                child: Container(width: 34, height: 34, decoration: BoxDecoration(color: Colors.white.withOpacity(0.15), shape: BoxShape.circle), child: const Icon(LucideIcons.arrowLeft, color: Colors.white, size: 20))),
              const Text('Investments', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 17)),
              const SizedBox(width: 34),
            ]),
            const SizedBox(height: 20),
            // Portfolio summary frosted card
            Container(padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(color: Colors.black.withOpacity(0.15), border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5), borderRadius: BorderRadius.circular(22)),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('TOTAL PORTFOLIO VALUE', style: TextStyle(color: Colors.white.withOpacity(0.6), fontSize: 10, fontWeight: FontWeight.w600, letterSpacing: 0.5)),
                const SizedBox(height: 4),
                Text(_fmt(_totalValue), style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 30, letterSpacing: -0.5)),
                const SizedBox(height: 16),
                Row(children: [
                  Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text('TOTAL INVESTED', style: TextStyle(color: Colors.white.withOpacity(0.55), fontSize: 9, fontWeight: FontWeight.w600, letterSpacing: 0.3)),
                    const SizedBox(height: 3),
                    Text(_fmt(_myInvestments.fold(0, (s, i) => s + i.invested)), style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 14)),
                  ])),
                  Container(width: 1, height: 32, color: Colors.white.withOpacity(0.2)),
                  Expanded(child: Padding(padding: const EdgeInsets.only(left: 16), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text('TOTAL GAINS', style: TextStyle(color: Colors.white.withOpacity(0.55), fontSize: 9, fontWeight: FontWeight.w600, letterSpacing: 0.3)),
                    const SizedBox(height: 3),
                    Text(_fmt(_totalGain), style: const TextStyle(color: Color(0xFF4ADE80), fontWeight: FontWeight.w600, fontSize: 14)),
                  ]))),
                ]),
              ])),
          ]),
        ))),
        SliverToBoxAdapter(child: Container(
          transform: Matrix4.translationValues(0, -24, 0),
          decoration: const BoxDecoration(color: Colors.white, borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24))),
          padding: const EdgeInsets.fromLTRB(20, 24, 20, 100),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            // Products
            const Text('INVEST IN', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: Color(0xFF9EA7B1), letterSpacing: 0.5)),
            const SizedBox(height: 12),
            ..._products.map((p) => GestureDetector(
              onTap: () => setState(() => _flow = p.key),
              child: Container(margin: const EdgeInsets.only(bottom: 10), padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(color: Colors.white, border: Border.all(color: const Color(0xFFEDEFFA)), borderRadius: BorderRadius.circular(16),
                  boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 8, offset: const Offset(0, 2))]),
                child: Row(children: [
                  Container(width: 46, height: 46, decoration: BoxDecoration(color: p.color.withOpacity(0.08), borderRadius: BorderRadius.circular(14)),
                    child: Icon(p.icon, color: p.color, size: 22)),
                  const SizedBox(width: 12),
                  Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Row(children: [
                      Text(p.title, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Color(0xFF121212))),
                      const SizedBox(width: 7),
                      Container(padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2), decoration: BoxDecoration(color: p.badgeColor.withOpacity(0.1), borderRadius: BorderRadius.circular(6)),
                        child: Text(p.badge, style: TextStyle(fontSize: 8, fontWeight: FontWeight.w600, color: p.badgeColor))),
                    ]),
                    const SizedBox(height: 3),
                    Text(p.desc, style: const TextStyle(fontSize: 10, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400)),
                    const SizedBox(height: 3),
                    Text(p.rate, style: TextStyle(fontSize: 12, color: p.color, fontWeight: FontWeight.w600)),
                  ])),
                  Icon(LucideIcons.chevronRight, color: const Color(0xFFCFD3D8), size: 20),
                ])),
            )).toList(),
            const SizedBox(height: 24),
            // My Investments
            const Text('MY INVESTMENTS', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: Color(0xFF9EA7B1), letterSpacing: 0.5)),
            const SizedBox(height: 12),
            Container(decoration: BoxDecoration(color: Colors.white, border: Border.all(color: const Color(0xFFEDEFFA)), borderRadius: BorderRadius.circular(16),
              boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 8, offset: const Offset(0, 2))]),
              child: Column(children: _myInvestments.asMap().entries.map((e) {
                final inv = e.value;
                return Column(children: [
                  Padding(padding: const EdgeInsets.all(14), child: Row(children: [
                    Container(width: 44, height: 44, decoration: BoxDecoration(color: inv.color.withOpacity(0.08), borderRadius: BorderRadius.circular(12)),
                      child: Icon(inv.icon, color: inv.color, size: 20)),
                    const SizedBox(width: 12),
                    Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text(inv.name, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 12, color: Color(0xFF121212))),
                      const SizedBox(height: 2),
                      Text(inv.detail, style: const TextStyle(fontSize: 10, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400)),
                      const SizedBox(height: 3),
                      Text(_fmt(inv.currentValue), style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Color(0xFF121212))),
                    ])),
                    Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
                      Container(padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3), decoration: BoxDecoration(color: const Color(0xFFDCFCE7), borderRadius: BorderRadius.circular(6)),
                        child: Text('+${inv.gainPct.toStringAsFixed(2)}%', style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: Color(0xFF16A34A)))),
                      const SizedBox(height: 4),
                      Text('+${_fmt(inv.gain)}', style: const TextStyle(fontSize: 11, color: Color(0xFF16A34A), fontWeight: FontWeight.w500)),
                    ]),
                  ])),
                  if (e.key < _myInvestments.length - 1) Container(height: 1, color: const Color(0xFFF5F5F5), margin: const EdgeInsets.only(left: 70)),
                ]);
              }).toList()),
            ),
          ]),
        )),
      ]),
    );
  }
}
