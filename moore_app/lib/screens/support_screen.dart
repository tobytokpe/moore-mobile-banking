import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

class _Ticket {
  final String id, issue, date, status;
  final Color statusColor, bg;
  const _Ticket(this.id, this.issue, this.date, this.status, this.statusColor, this.bg);
}

class SupportScreen extends StatefulWidget {
  const SupportScreen({Key? key}) : super(key: key);
  @override
  State<SupportScreen> createState() => _SupportScreenState();
}

class _SupportScreenState extends State<SupportScreen> {
  String _tab = 'chat';
  int? _expandedFaq;
  bool _showDisputeForm = false;
  final TextEditingController _chatCtrl = TextEditingController();
  final ScrollController _scrollCtrl = ScrollController();

  final List<Map<String, String>> _messages = [
    {'from': 'agent', 'text': 'Hello! Welcome to Moore Support. How can I help you today? 😊', 'time': '09:00'},
    {'from': 'user',  'text': 'I have an issue with a failed transaction',                       'time': '09:01'},
    {'from': 'agent', 'text': "I'm sorry to hear that! Could you please provide your transaction reference number?", 'time': '09:01'},
  ];

  static const _faqs = [
    {'q': 'How do I reset my transaction PIN?',      'a': 'Go to Settings > Security > Change PIN to reset your transaction PIN securely.'},
    {'q': 'Why was my transfer declined?',           'a': 'Transfers may fail due to insufficient funds, daily limits, or network issues. Check your balance and try again.'},
    {'q': 'How long does inter-bank transfer take?', 'a': 'Inter-bank transfers typically complete within 30 minutes. During peak hours it may take up to 2 hours.'},
    {'q': 'How do I upgrade my account tier?',       'a': 'Visit a Moore agent or upload required BVN documents in Settings > Account Upgrade.'},
  ];

  static const List<_Ticket> _tickets = [
    _Ticket('TKT-001', 'Failed debit on Netflix subscription',  '05 Mar 2026', 'Resolved',    Color(0xFF16A34A), Color(0xFFDCFCE7)),
    _Ticket('TKT-002', 'Double charge for airtime purchase',    '28 Feb 2026', 'In Progress', Color(0xFFF97316), Color(0xFFFFF7ED)),
    _Ticket('TKT-003', 'Unable to access virtual card',         '20 Feb 2026', 'Resolved',    Color(0xFF16A34A), Color(0xFFDCFCE7)),
  ];

  void _sendMessage() {
    final text = _chatCtrl.text.trim();
    if (text.isEmpty) return;
    final now = TimeOfDay.now();
    final time = '${now.hour.toString().padLeft(2, '0')}:${now.minute.toString().padLeft(2, '0')}';
    setState(() {
      _messages.add({'from': 'user', 'text': text, 'time': time});
      _chatCtrl.clear();
    });
    Future.delayed(const Duration(milliseconds: 800), () {
      setState(() => _messages.add({'from': 'agent', 'text': 'Thank you! Our team will review your request and get back to you within 24 hours.', 'time': time}));
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: CustomScrollView(slivers: [
        SliverToBoxAdapter(
          child: BgHeader(
            child: Padding(
              padding: const EdgeInsets.only(top: 52, bottom: 48, left: 20, right: 20),
              child: Column(children: [
                Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                  _circleBtn(LucideIcons.arrowLeft, () => Navigator.maybePop(context)),
                  const Text('Help & Support', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 17)),
                  const SizedBox(width: 34),
                ]),
                const SizedBox(height: 18),
                Row(children: [
                  Expanded(child: _contactCard(LucideIcons.phone, 'Call Us', '0800-MOORE-01', const Color(0xFF25D366), const Color(0x3325D366))),
                  const SizedBox(width: 10),
                  Expanded(child: _contactCard(LucideIcons.mail, 'Email Support', 'help@moore.ng', const Color(0xFF60A5FA), const Color(0x3360A5FA))),
                ]),
              ]),
            ),
          ),
        ),
        SliverToBoxAdapter(
          child: Container(
            transform: Matrix4.translationValues(0.0, -24.0, 0.0),
            decoration: const BoxDecoration(color: Colors.white, borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24))),
            padding: const EdgeInsets.fromLTRB(20, 20, 20, 100),
            child: Column(children: [
              // Tabs
              Container(
                padding: const EdgeInsets.all(2),
                decoration: BoxDecoration(color: const Color(0xFFF4F6FF), borderRadius: BorderRadius.circular(50)),
                margin: const EdgeInsets.only(bottom: 20),
                child: Row(children: [
                  _tabBtn('Live Chat', 'chat'),
                  _tabBtn('FAQ', 'faq'),
                  _tabBtn('Disputes', 'disputes'),
                ]),
              ),
              if (_tab == 'chat') _buildChat(),
              if (_tab == 'faq') _buildFaq(),
              if (_tab == 'disputes') _buildDisputes(),
            ]),
          ),
        ),
      ]),
    );
  }

  Widget _buildChat() {
    return Column(children: [
      // Messages
      ..._messages.map((msg) {
        final isUser = msg['from'] == 'user';
        return Padding(
          padding: const EdgeInsets.only(bottom: 12),
          child: Row(
            mainAxisAlignment: isUser ? MainAxisAlignment.end : MainAxisAlignment.start,
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              if (!isUser) ...[
                Container(width: 30, height: 30, decoration: const BoxDecoration(color: Color(0xFF3F46D6), shape: BoxShape.circle),
                  alignment: Alignment.center, child: const Text('m', style: TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.w600))),
                const SizedBox(width: 8),
              ],
              Flexible(
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                  decoration: BoxDecoration(
                    color: isUser ? const Color(0xFF3F46D6) : const Color(0xFFF4F6FF),
                    borderRadius: BorderRadius.only(
                      topLeft: const Radius.circular(18), topRight: const Radius.circular(18),
                      bottomLeft: Radius.circular(isUser ? 18 : 4),
                      bottomRight: Radius.circular(isUser ? 4 : 18),
                    ),
                  ),
                  child: Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
                    Text(msg['text']!, style: TextStyle(color: isUser ? Colors.white : const Color(0xFF121212), fontSize: 12, height: 1.5, fontWeight: FontWeight.w500)),
                    const SizedBox(height: 4),
                    Text(msg['time']!, style: TextStyle(fontSize: 9, color: isUser ? Colors.white.withOpacity(0.55) : const Color(0xFF9EA7B1))),
                  ]),
                ),
              ),
            ],
          ),
        );
      }).toList(),
      const SizedBox(height: 16),
      // Input
      Row(children: [
        Expanded(
          child: TextField(
            controller: _chatCtrl,
            style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w500),
            decoration: InputDecoration(
              hintText: 'Type your message...', hintStyle: const TextStyle(color: Color(0xFF9EA7B1), fontSize: 13),
              filled: true, fillColor: const Color(0xFFFAFAFA),
              border: OutlineInputBorder(borderRadius: BorderRadius.circular(14), borderSide: const BorderSide(color: Color(0xFFE0E0E0))),
              enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(14), borderSide: const BorderSide(color: Color(0xFFE0E0E0))),
              focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(14), borderSide: const BorderSide(color: Color(0xFF4361EE))),
              contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
            ),
            onSubmitted: (_) => _sendMessage(),
          ),
        ),
        const SizedBox(width: 8),
        GestureDetector(
          onTap: _sendMessage,
          child: Container(width: 46, height: 46, decoration: BoxDecoration(color: const Color(0xFF3F46D6), borderRadius: BorderRadius.circular(14)),
            child: const Icon(LucideIcons.send, color: Colors.white, size: 20)),
        ),
      ]),
    ]);
  }

  Widget _buildFaq() {
    return Column(children: _faqs.asMap().entries.map((e) {
      final isExpanded = _expandedFaq == e.key;
      return Container(
        margin: const EdgeInsets.only(bottom: 8),
        decoration: BoxDecoration(border: Border.all(color: const Color(0xFFE5E7EB)), borderRadius: BorderRadius.circular(14)),
        child: Column(children: [
          InkWell(
            onTap: () => setState(() => _expandedFaq = isExpanded ? null : e.key),
            borderRadius: BorderRadius.circular(14),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
              child: Row(children: [
                Expanded(child: Text(e.value['q']!, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Color(0xFF121212), height: 1.4))),
                const SizedBox(width: 8),
                Text(isExpanded ? '−' : '+', style: const TextStyle(color: Color(0xFF3F46D6), fontSize: 20, fontWeight: FontWeight.w300)),
              ]),
            ),
          ),
          if (isExpanded)
            Container(
              width: double.infinity, padding: const EdgeInsets.fromLTRB(16, 0, 16, 14),
              decoration: const BoxDecoration(color: Color(0xFFFAFAFA), borderRadius: BorderRadius.only(bottomLeft: Radius.circular(14), bottomRight: Radius.circular(14))),
              child: Text(e.value['a']!, style: const TextStyle(fontSize: 12, color: Color(0xFF424242), height: 1.6, fontWeight: FontWeight.w500)),
            ),
        ]),
      );
    }).toList());
  }

  Widget _buildDisputes() {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      GestureDetector(
        onTap: () => setState(() => _showDisputeForm = !_showDisputeForm),
        child: Container(
          width: double.infinity, padding: const EdgeInsets.all(14),
          margin: const EdgeInsets.only(bottom: 20),
          decoration: BoxDecoration(color: const Color(0xFFF4F6FF), borderRadius: BorderRadius.circular(14), border: Border.all(color: const Color(0xFF3F46D6), style: BorderStyle.solid, width: 1.5)),
          child: Row(mainAxisAlignment: MainAxisAlignment.center, children: const [
            Icon(LucideIcons.plus, color: Color(0xFF3F46D6), size: 24),
            SizedBox(width: 8),
            Text('Log New Dispute', style: TextStyle(color: Color(0xFF3F46D6), fontWeight: FontWeight.w600, fontSize: 14)),
          ]),
        ),
      ),
      if (_showDisputeForm) ...[
        Container(
          padding: const EdgeInsets.all(16), margin: const EdgeInsets.only(bottom: 20),
          decoration: BoxDecoration(color: const Color(0xFFFAFAFA), borderRadius: BorderRadius.circular(18), border: Border.all(color: const Color(0xFFE0E0E0))),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            const Text('Report a Dispute', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14, color: Color(0xFF121212))),
            const SizedBox(height: 14),
            _disputeInput('Transaction Reference (e.g. TRF-001234)'),
            const SizedBox(height: 10),
            _disputeInput('Amount Disputed (₦)'),
            const SizedBox(height: 10),
            TextField(maxLines: 3, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w500),
              decoration: _inputDec('Describe your issue in detail...')),
            const SizedBox(height: 10),
            SizedBox(width: double.infinity, child: ElevatedButton(
              onPressed: () => setState(() => _showDisputeForm = false),
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF3F46D6), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)), padding: const EdgeInsets.symmetric(vertical: 13)),
              child: const Text('Submit Dispute', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 13)),
            )),
          ]),
        ),
      ],
      const Text('My Disputes', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14, color: Color(0xFF121212))),
      const SizedBox(height: 12),
      Column(children: _tickets.asMap().entries.map((e) {
        final t = e.value;
        return Column(children: [
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 13),
            child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Container(width: 42, height: 42, decoration: const BoxDecoration(color: Color(0xFFF4F6FF), shape: BoxShape.circle),
                child: const Icon(LucideIcons.triangleAlert, color: Color(0xFF4361EE), size: 22)),
              const SizedBox(width: 12),
              Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(t.issue, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 12, color: Color(0xFF121212), height: 1.4)),
                const SizedBox(height: 3),
                Text('${t.id} · ${t.date}', style: const TextStyle(fontSize: 10, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400)),
                const SizedBox(height: 6),
                Container(padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3), decoration: BoxDecoration(color: t.bg, borderRadius: BorderRadius.circular(6)),
                  child: Text(t.status, style: TextStyle(fontSize: 9, fontWeight: FontWeight.w600, color: t.statusColor))),
              ])),
              const Icon(LucideIcons.chevronRight, size: 24, color: Color(0xFFCFD3D8)),
            ]),
          ),
          if (e.key < _tickets.length - 1) Container(height: 1, color: const Color(0xFFF5F5F5)),
        ]);
      }).toList()),
    ]);
  }

  Widget _contactCard(IconData icon, String label, String sub, Color iconColor, Color bgColor) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(color: Colors.black.withOpacity(0.15), border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5), borderRadius: BorderRadius.circular(18)),
      child: Column(children: [
        Container(width: 38, height: 38, decoration: BoxDecoration(color: bgColor, shape: BoxShape.circle),
          child: Icon(icon, color: iconColor, size: 20)),
        const SizedBox(height: 8),
        Text(label, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 12)),
        const SizedBox(height: 2),
        Text(sub, style: TextStyle(color: Colors.white.withOpacity(0.55), fontSize: 10, fontWeight: FontWeight.w400)),
      ]),
    );
  }

  Widget _tabBtn(String label, String key) {
    final isActive = _tab == key;
    return Expanded(child: GestureDetector(
      onTap: () => setState(() => _tab = key),
      child: Container(
        height: 28, alignment: Alignment.center,
        decoration: BoxDecoration(
          color: isActive ? Colors.white : Colors.transparent, borderRadius: BorderRadius.circular(25),
          boxShadow: isActive ? [BoxShadow(color: Colors.black.withOpacity(0.16), blurRadius: 2, offset: const Offset(0, 1))] : null,
        ),
        child: Text(label, style: TextStyle(fontWeight: FontWeight.w500, fontSize: 11, color: isActive ? const Color(0xFF3F46D6) : const Color(0xFF10315D))),
      ),
    ));
  }

  Widget _circleBtn(IconData icon, VoidCallback onTap) => GestureDetector(
    onTap: onTap,
    child: Container(width: 34, height: 34,
      decoration: BoxDecoration(color: Colors.white.withOpacity(0.12), shape: BoxShape.circle),
      child: Icon(icon, color: Colors.white, size: 20)),
  );

  Widget _disputeInput(String hint) => TextField(
    style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w500),
    decoration: _inputDec(hint),
  );

  InputDecoration _inputDec(String hint) => InputDecoration(
    hintText: hint, hintStyle: const TextStyle(color: Color(0xFF9EA7B1), fontSize: 13),
    filled: true, fillColor: Colors.white,
    border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: Color(0xFFE0E0E0))),
    enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: Color(0xFFE0E0E0))),
    focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: Color(0xFF4361EE))),
    contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
  );
}
