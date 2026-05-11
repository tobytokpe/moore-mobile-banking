import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

class WhatsAppBankingScreen extends StatelessWidget {
  const WhatsAppBankingScreen({Key? key}) : super(key: key);

  static const _features = [
    {'title': 'Check Balance',       'desc': 'Get your account balance instantly via WhatsApp'},
    {'title': 'Transfer Funds',      'desc': 'Send money to any bank account with simple commands'},
    {'title': 'Buy Airtime & Data',  'desc': 'Top up your phone or loved ones without opening the app'},
    {'title': 'Pay Bills',           'desc': 'Pay electricity, DSTV, water bills on the go'},
    {'title': 'Transaction History', 'desc': 'View your last 5 transactions at any time'},
    {'title': 'Block Your Card',     'desc': 'Instantly freeze your debit card via chat'},
  ];

  static const _commands = [
    {'cmd': 'BAL',     'label': 'Check Balance'},
    {'cmd': 'SEND',    'label': 'Transfer Money'},
    {'cmd': 'AIRTIME', 'label': 'Buy Airtime'},
    {'cmd': 'HISTORY', 'label': 'Last Transactions'},
    {'cmd': 'HELP',    'label': 'View All Commands'},
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF7F8FC),
      body: CustomScrollView(slivers: [
        SliverToBoxAdapter(
          child: BgHeader(
            child: Padding(
              padding: const EdgeInsets.only(top: 52, bottom: 48, left: 20, right: 20),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(children: [
                  GestureDetector(
                    onTap: () => Navigator.maybePop(context),
                    child: Container(width: 36, height: 36, decoration: BoxDecoration(color: Colors.white.withOpacity(0.15), borderRadius: BorderRadius.circular(10)),
                      child: const Icon(LucideIcons.arrowLeft, color: Colors.white, size: 24)),
                  ),
                  const SizedBox(width: 12),
                  const Text('WhatsApp Banking', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 18)),
                ]),
                const SizedBox(height: 20),
                // Hero frosted card
                Container(
                  padding: const EdgeInsets.all(18),
                  decoration: BoxDecoration(color: Colors.black.withOpacity(0.15), border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5), borderRadius: BorderRadius.circular(18)),
                  child: Row(children: [
                    Container(
                      width: 56, height: 56,
                      decoration: BoxDecoration(color: const Color(0xFF25D366), borderRadius: BorderRadius.circular(16)),
                      child: const Padding(
                        padding: EdgeInsets.all(12),
                        child: _WhatsAppIcon(),
                      ),
                    ),
                    const SizedBox(width: 14),
                    Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      const Text('Bank on WhatsApp', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 14)),
                      const SizedBox(height: 4),
                      Text('Manage your finances without opening the Moore app — right in WhatsApp.', style: TextStyle(color: Colors.white.withOpacity(0.75), fontSize: 10, fontWeight: FontWeight.w500, height: 1.5)),
                    ])),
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
            padding: const EdgeInsets.fromLTRB(20, 24, 20, 100),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              // Features
              const Text('WHAT YOU CAN DO', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: Color(0xFF9EA7B1), letterSpacing: 0.5)),
              const SizedBox(height: 12),
              Container(
                decoration: BoxDecoration(color: Colors.white, border: Border.all(color: const Color(0xFFF0F0F0)), borderRadius: BorderRadius.circular(18),
                  boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 10, offset: const Offset(0, 2))]),
                child: Column(children: _features.asMap().entries.map((e) {
                  final f = e.value;
                  return Column(children: [
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 13),
                      child: Row(children: [
                        Container(width: 42, height: 42, decoration: const BoxDecoration(color: Color(0xFFF4F6FF), shape: BoxShape.circle),
                          child: const Icon(LucideIcons.circleCheck, color: Color(0xFF4361EE), size: 20)),
                        const SizedBox(width: 12),
                        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Text(f['title']!, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Color(0xFF121212))),
                          const SizedBox(height: 2),
                          Text(f['desc']!, style: const TextStyle(fontSize: 10, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w500)),
                        ])),
                      ]),
                    ),
                    if (e.key < _features.length - 1) Container(height: 1, color: const Color(0xFFF5F7FA), margin: const EdgeInsets.only(left: 70)),
                  ]);
                }).toList()),
              ),
              const SizedBox(height: 24),
              // Quick commands
              const Text('QUICK COMMANDS', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: Color(0xFF9EA7B1), letterSpacing: 0.5)),
              const SizedBox(height: 12),
              Wrap(spacing: 8, runSpacing: 8, children: _commands.map((c) => Container(
                padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                decoration: BoxDecoration(color: Colors.white, border: Border.all(color: const Color(0xFFEDEFFA)), borderRadius: BorderRadius.circular(12)),
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                  Text(c['cmd']!, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 11, color: Color(0xFF25D366))),
                  const SizedBox(height: 2),
                  Text(c['label']!, style: const TextStyle(fontSize: 9, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w500)),
                ]),
              )).toList()),
              const SizedBox(height: 28),
              // CTA
              SizedBox(
                width: double.infinity, height: 50,
                child: ElevatedButton(
                  onPressed: () {},
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF25D366), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                    shadowColor: const Color(0xFF25D366).withOpacity(0.4), elevation: 4,
                  ),
                  child: const Row(mainAxisAlignment: MainAxisAlignment.center, children: [
                    Icon(LucideIcons.messageCircle, color: Colors.white, size: 20),
                    SizedBox(width: 10),
                    Text('Chat on WhatsApp', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 15)),
                    SizedBox(width: 6),
                    Icon(LucideIcons.externalLink, color: Color(0xB3FFFFFF), size: 14),
                  ]),
                ),
              ),
              const SizedBox(height: 10),
              const Center(
                child: Text.rich(TextSpan(text: 'Text ', style: TextStyle(fontSize: 10, color: Color(0xFFC4C9D4), fontWeight: FontWeight.w500),
                  children: [TextSpan(text: 'START', style: TextStyle(color: Color(0xFF25D366), fontWeight: FontWeight.w700)),
                    TextSpan(text: ' to +234 800 MOORE to activate')])),
              ),
            ]),
          ),
        ),
      ]),
    );
  }
}

class _WhatsAppIcon extends StatelessWidget {
  const _WhatsAppIcon();
  @override
  Widget build(BuildContext context) {
    return CustomPaint(painter: _WaPainter(), size: const Size(32, 32));
  }
}

class _WaPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()..color = Colors.white..style = PaintingStyle.fill;
    final path = Path();
    // Simplified WhatsApp icon path (phone bubble shape)
    path.addOval(Rect.fromLTWH(size.width * 0.1, size.height * 0.1, size.width * 0.8, size.height * 0.8));
    canvas.drawPath(path, paint);
    final inner = Paint()..color = const Color(0xFF25D366)..style = PaintingStyle.fill;
    final innerPath = Path();
    // Phone icon inside
    innerPath.moveTo(size.width * 0.35, size.height * 0.3);
    innerPath.lineTo(size.width * 0.65, size.height * 0.3);
    innerPath.lineTo(size.width * 0.65, size.height * 0.7);
    innerPath.lineTo(size.width * 0.35, size.height * 0.7);
    innerPath.close();
    canvas.drawPath(innerPath, inner);
  }
  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
