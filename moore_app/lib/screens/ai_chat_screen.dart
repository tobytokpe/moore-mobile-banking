import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

String _getAiReply(String msg) {
  final m = msg.toLowerCase();
  if (m.contains('balance') || m.contains('how much')) return 'Your current wallet balance is ₦2,905,215.23. You\'ve received ₦200,000.00 and spent ₦22,800.00 this month.';
  if (m.contains('transfer') || m.contains('send')) return 'You can transfer money instantly via the Transfers tab. Would you like me to walk you through the steps?';
  if (m.contains('transaction') || m.contains('recent') || m.contains('history')) return 'Your last 3 transactions are: +₦150,000 from Timothy Campbell, -₦8,500 for Electricity Bill, and +₦50,000 from Samuel Darasimi.';
  if (m.contains('sav')) return 'Moore offers Target Savings (up to 12% p.a.), Fixed Deposits (up to 15% p.a.), and Flex Save with instant withdrawal. Want to know more?';
  if (m.contains('invest') || m.contains('stock') || m.contains('bond')) return 'You can invest in Mutual Funds, Stocks, Treasury Bills, and FGN Bonds — all from the Invest tab. Rates start at 10% p.a.';
  if (m.contains('airtime') || m.contains('data')) return 'You can buy airtime and data instantly from the Home screen quick actions or via the Airtime tab. All major networks supported.';
  if (m.contains('card')) return 'Your Moore virtual card is active and ready for online payments. Visit the Cards tab to see your card details.';
  if (m.contains('help') || m.contains('what can')) return 'Sure! I can help with balance enquiries, transfer guidance, savings advice, investment info, bill payments, and account management. What do you need?';
  return "I'm here to help! You can ask me about your balance, transactions, transfers, savings, investments, and more.";
}

class AiChatScreen extends StatefulWidget {
  const AiChatScreen({Key? key}) : super(key: key);
  @override
  State<AiChatScreen> createState() => _AiChatScreenState();
}

class _AiChatScreenState extends State<AiChatScreen> {
  final TextEditingController _ctrl = TextEditingController();
  final ScrollController _scrollCtrl = ScrollController();
  bool _isTyping = false;

  static const _suggestions = ['Check my balance', 'Recent transactions', 'Transfer money', 'Savings options'];

  List<Map<String, String>> _messages = [
    {'from': 'ai', 'text': "Hey there! 👋 I'm Moore AI, your personal financial assistant. I can help you with balance checks, transfers, savings, investments, and anything else about your account.", 'time': '09:00'},
    {'from': 'ai', 'text': 'What can I help you with today?', 'time': '09:00'},
  ];

  String _nowTime() {
    final now = TimeOfDay.now();
    return '${now.hour.toString().padLeft(2, '0')}:${now.minute.toString().padLeft(2, '0')}';
  }

  void _sendMessage([String? presetText]) {
    final text = (presetText ?? _ctrl.text).trim();
    if (text.isEmpty) return;
    final time = _nowTime();
    setState(() {
      _messages = [..._messages, {'from': 'user', 'text': text, 'time': time}];
      _ctrl.clear();
      _isTyping = true;
    });
    Future.delayed(const Duration(milliseconds: 900), () {
      if (!mounted) return;
      setState(() {
        _isTyping = false;
        _messages = [..._messages, {'from': 'ai', 'text': _getAiReply(text), 'time': _nowTime()}];
      });
      Future.delayed(const Duration(milliseconds: 100), () {
        if (_scrollCtrl.hasClients) _scrollCtrl.animateTo(_scrollCtrl.position.maxScrollExtent, duration: const Duration(milliseconds: 300), curve: Curves.easeOut);
      });
    });
  }

  void _resetChat() => setState(() {
    _messages = [
      {'from': 'ai', 'text': "Hey there! 👋 I'm Moore AI, your personal financial assistant. I can help you with balance checks, transfers, savings, investments, and anything else about your account.", 'time': '09:00'},
      {'from': 'ai', 'text': 'What can I help you with today?', 'time': '09:00'},
    ];
    _isTyping = false;
    _ctrl.clear();
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF7F8FC),
      body: Column(children: [
        BgHeader(
          child: Padding(
            padding: const EdgeInsets.only(top: 52, bottom: 48, left: 20, right: 20),
            child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
              _circleBtn(LucideIcons.arrowLeft, () => Navigator.maybePop(context)),
              Row(children: [
                Container(
                  width: 36, height: 36,
                  decoration: BoxDecoration(color: Colors.white.withOpacity(0.2), shape: BoxShape.circle, border: Border.all(color: Colors.white.withOpacity(0.4), width: 1.5)),
                  child: const Icon(LucideIcons.sparkles, color: Colors.white, size: 18),
                ),
                const SizedBox(width: 10),
                Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  const Text('Moore AI', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 15)),
                  Row(children: [
                    Container(width: 6, height: 6, margin: const EdgeInsets.only(right: 4), decoration: const BoxDecoration(color: Color(0xFF4ADE80), shape: BoxShape.circle)),
                    Text('Always available', style: TextStyle(color: Colors.white.withOpacity(0.7), fontSize: 10, fontWeight: FontWeight.w400)),
                  ]),
                ]),
              ]),
              _circleBtn(LucideIcons.refreshCw, _resetChat),
            ]),
          ),
        ),
        Expanded(
          child: Container(
            transform: Matrix4.translationValues(0.0, -24.0, 0.0),
            decoration: const BoxDecoration(color: Colors.white, borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24))),
            child: Column(children: [
              Expanded(
                child: ListView(
                  controller: _scrollCtrl,
                  padding: const EdgeInsets.fromLTRB(16, 20, 16, 12),
                  children: [
                    ..._messages.map((msg) {
                      final isUser = msg['from'] == 'user';
                      return Padding(
                        padding: const EdgeInsets.only(bottom: 12),
                        child: Row(
                          mainAxisAlignment: isUser ? MainAxisAlignment.end : MainAxisAlignment.start,
                          crossAxisAlignment: CrossAxisAlignment.end,
                          children: [
                            if (!isUser) ...[
                              Container(width: 28, height: 28, decoration: const BoxDecoration(color: Color(0xFF4361EE), shape: BoxShape.circle),
                                child: const Icon(LucideIcons.sparkles, color: Colors.white, size: 13)),
                              const SizedBox(width: 8),
                            ],
                            Flexible(
                              child: Container(
                                padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                                decoration: BoxDecoration(
                                  color: isUser ? const Color(0xFF4361EE) : const Color(0xFFF4F6FF),
                                  borderRadius: BorderRadius.only(
                                    topLeft: const Radius.circular(18), topRight: const Radius.circular(18),
                                    bottomLeft: Radius.circular(isUser ? 18 : 4),
                                    bottomRight: Radius.circular(isUser ? 4 : 18),
                                  ),
                                ),
                                child: Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
                                  Text(msg['text']!, style: TextStyle(color: isUser ? Colors.white : const Color(0xFF121212), fontSize: 12, height: 1.55, fontWeight: FontWeight.w500)),
                                  const SizedBox(height: 4),
                                  Text(msg['time']!, style: TextStyle(fontSize: 9, color: isUser ? Colors.white.withOpacity(0.55) : const Color(0xFF9EA7B1))),
                                ]),
                              ),
                            ),
                          ],
                        ),
                      );
                    }).toList(),
                    if (_isTyping)
                      Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
                        Container(width: 28, height: 28, decoration: const BoxDecoration(color: Color(0xFF4361EE), shape: BoxShape.circle),
                          child: const Icon(LucideIcons.sparkles, color: Colors.white, size: 13)),
                        const SizedBox(width: 8),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                          decoration: const BoxDecoration(color: Color(0xFFF4F6FF), borderRadius: BorderRadius.only(topLeft: Radius.circular(18), topRight: Radius.circular(18), bottomRight: Radius.circular(18), bottomLeft: Radius.circular(4))),
                          child: Row(mainAxisSize: MainAxisSize.min, children: List.generate(3, (i) => Container(
                            width: 6, height: 6, margin: const EdgeInsets.symmetric(horizontal: 2),
                            decoration: const BoxDecoration(color: Color(0xFFA3B3FF), shape: BoxShape.circle),
                          ))),
                        ),
                      ]),
                  ],
                ),
              ),
              // Suggestions
              SizedBox(
                height: 38,
                child: ListView(scrollDirection: Axis.horizontal, padding: const EdgeInsets.symmetric(horizontal: 16), children: _suggestions.map((s) =>
                  GestureDetector(
                    onTap: () => _sendMessage(s),
                    child: Container(
                      margin: const EdgeInsets.only(right: 6),
                      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                      decoration: BoxDecoration(color: const Color(0xFFF4F6FF), border: Border.all(color: const Color(0xFFEDEFFA)), borderRadius: BorderRadius.circular(20)),
                      child: Text(s, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: Color(0xFF4361EE))),
                    ),
                  )).toList()),
              ),
              const SizedBox(height: 10),
              // Input bar
              Container(
                padding: const EdgeInsets.fromLTRB(16, 8, 16, 28),
                decoration: const BoxDecoration(border: Border(top: BorderSide(color: Color(0xFFF0F0F0)))),
                child: Row(children: [
                  Expanded(
                    child: TextField(
                      controller: _ctrl,
                      style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w500),
                      decoration: InputDecoration(
                        hintText: 'Ask Moore AI anything...', hintStyle: const TextStyle(color: Color(0xFF9EA7B1), fontSize: 13),
                        filled: true, fillColor: const Color(0xFFF9FAFB),
                        border: OutlineInputBorder(borderRadius: BorderRadius.circular(14), borderSide: const BorderSide(color: Color(0xFFEDEFFA), width: 1.5)),
                        enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(14), borderSide: const BorderSide(color: Color(0xFFEDEFFA), width: 1.5)),
                        focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(14), borderSide: const BorderSide(color: Color(0xFF4361EE), width: 1.5)),
                        contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                      ),
                      onSubmitted: (_) => _sendMessage(),
                    ),
                  ),
                  const SizedBox(width: 8),
                  ValueListenableBuilder<TextEditingValue>(
                    valueListenable: _ctrl,
                    builder: (_, val, __) {
                      final hasText = val.text.trim().isNotEmpty;
                      return GestureDetector(
                        onTap: _sendMessage,
                        child: AnimatedContainer(
                          duration: const Duration(milliseconds: 200),
                          width: 46, height: 46,
                          decoration: BoxDecoration(color: hasText ? const Color(0xFF4361EE) : const Color(0xFFA3B3FF), borderRadius: BorderRadius.circular(14)),
                          child: const Icon(LucideIcons.send, color: Colors.white, size: 20),
                        ),
                      );
                    },
                  ),
                ]),
              ),
            ]),
          ),
        ),
      ]),
    );
  }

  Widget _circleBtn(IconData icon, VoidCallback onTap) => GestureDetector(
    onTap: onTap,
    child: Container(width: 34, height: 34, decoration: BoxDecoration(color: Colors.white.withOpacity(0.15), shape: BoxShape.circle),
      child: Icon(icon, color: Colors.white, size: 18)),
  );
}
