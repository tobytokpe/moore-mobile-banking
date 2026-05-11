import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

// ── Types & Data ──────────────────────────────────────────
enum BillStep { categories, providers, forms, review, pin, success }

class BillCategory {
  final String id, name, idLabel, idPlaceholder;
  final IconData icon;
  final Color color;
  const BillCategory(this.id, this.name, this.idLabel, this.idPlaceholder, this.icon, this.color);
}

const _categories = [
  BillCategory('electricity', 'Electricity', 'Meter Number', 'Enter 11-digit meter number', LucideIcons.zap, Color(0xFFF97316)),
  BillCategory('internet',    'Internet',    'Account ID',   'Enter account ID or user ID', LucideIcons.wifi, Color(0xFF4361EE)),
  BillCategory('cable',       'Cable TV',     'Smartcard No', 'Enter 10-digit smartcard number', LucideIcons.tv, Color(0xFF7C3AED)),
  BillCategory('water',       'Water',       'Customer ID',  'Enter water account ID', LucideIcons.droplet, Color(0xFF0EA5E9)),
  BillCategory('betting',     'Betting',     'User ID',      'Enter betting account ID', LucideIcons.trophy, Color(0xFF16A34A)),
  BillCategory('education',   'Education',   'Exam Number',  'Enter student or exam number', LucideIcons.graduationCap, Color(0xFFD946EF)),
];

class BillProvider {
  final String id, name, logo;
  const BillProvider(this.id, this.name, this.logo);
}

const _providers = {
  'electricity': [
    BillProvider('ikeja', 'Ikeja Electric', 'IK'),
    BillProvider('eko',   'Eko Electric',   'EK'),
    BillProvider('kano',  'Kano Electric',  'KN'),
  ],
  'internet': [
    BillProvider('smile', 'Smile 4G', 'SM'),
    BillProvider('spectranet', 'Spectranet', 'SP'),
    BillProvider('ipnx', 'ipNX', 'IP'),
  ],
  'cable': [
    BillProvider('dstv', 'DSTV', 'DS'),
    BillProvider('gotv', 'GOTV', 'GO'),
    BillProvider('startimes', 'StarTimes', 'ST'),
  ],
};

class BillsScreen extends StatefulWidget {
  const BillsScreen({Key? key}) : super(key: key);

  @override
  State<BillsScreen> createState() => _BillsScreenState();
}

class _BillsScreenState extends State<BillsScreen> {
  BillStep _step = BillStep.categories;
  BillCategory? _category;
  BillProvider? _provider;
  String _idValue = "";
  String _amount = "";
  String _pin = "";

  void _onKey(String k) {
    if (_step == BillStep.forms) {
      if (k == '⌫') {
        setState(() => _amount = _amount.isEmpty ? "" : _amount.substring(0, _amount.length - 1));
      } else {
        if (_amount.length < 7) setState(() => _amount += k);
      }
    } else if (_step == BillStep.pin) {
      if (k == '⌫') {
        setState(() => _pin = _pin.isEmpty ? "" : _pin.substring(0, _pin.length - 1));
      } else {
        if (_pin.length < 4) {
          setState(() => _pin += k);
          if (_pin.length == 4) {
            Future.delayed(const Duration(milliseconds: 300), () => setState(() => _step = BillStep.success));
          }
        }
      }
    }
  }

  void _back() {
    if (_step == BillStep.categories) {
      Navigator.pop(context);
    } else if (_step == BillStep.providers) {
      setState(() => _step = BillStep.categories);
    } else if (_step == BillStep.forms) {
      setState(() => _step = BillStep.providers);
    } else if (_step == BillStep.review) {
      setState(() => _step = BillStep.forms);
    } else if (_step == BillStep.pin) {
      setState(() => _step = BillStep.review);
    } else {
      setState(() {
        _step = BillStep.categories;
        _category = null;
        _provider = null;
        _idValue = "";
        _amount = "";
        _pin = "";
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF7F8FC),
      body: Column(
        children: [
          _buildHeader(),
          Expanded(
            child: Container(
              transform: Matrix4.translationValues(0, -24, 0),
              decoration: const BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24)),
              ),
              child: _buildBody(),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildHeader() {
    String title = "Pay Bills";
    if (_category != null) title = _category!.name;
    if (_step == BillStep.review) title = "Review Payment";
    if (_step == BillStep.pin) title = "Payment PIN";
    if (_step == BillStep.success) title = "Receipt";

    return BgHeader(
      height: _step == BillStep.categories ? 160 : 220,
      child: Column(
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              IconButton(onPressed: _back, icon: const Icon(LucideIcons.arrowLeft, color: Colors.white)),
              Text(title, style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w600)),
              const SizedBox(width: 48),
            ],
          ),
          if (_step != BillStep.categories && _step != BillStep.success) ...[
            const SizedBox(height: 16),
            _buildSelectionSummary(),
          ],
        ],
      ),
    );
  }

  Widget _buildSelectionSummary() {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.1),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.white.withOpacity(0.2)),
      ),
      child: Row(
        children: [
          Container(
            width: 40, height: 40,
            decoration: BoxDecoration(color: _category!.color, borderRadius: BorderRadius.circular(10)),
            child: Icon(_category!.icon, color: Colors.white, size: 20),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(_provider?.name ?? "Select Provider", style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 14)),
                Text(_category!.name, style: TextStyle(color: Colors.white.withOpacity(0.6), fontSize: 12)),
              ],
            ),
          ),
          if (_step == BillStep.forms || _step == BillStep.providers)
            TextButton(
              onPressed: () => setState(() => _step = BillStep.categories),
              child: const Text("Change", style: TextStyle(color: Colors.white, fontSize: 12)),
            ),
        ],
      ),
    );
  }

  Widget _buildBody() {
    switch (_step) {
      case BillStep.categories: return _buildCategoriesStep();
      case BillStep.providers: return _buildProvidersStep();
      case BillStep.forms: return _buildFormsStep();
      case BillStep.review: return _buildReviewStep();
      case BillStep.pin: return _buildPinStep();
      case BillStep.success: return _buildSuccessStep();
    }
  }

  Widget _buildCategoriesStep() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text("CATEGORIES", style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Color(0xFF9EA7B1), letterSpacing: 0.5)),
          const SizedBox(height: 16),
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2, crossAxisSpacing: 12, mainAxisSpacing: 12, childAspectRatio: 1.4),
            itemCount: _categories.length,
            itemBuilder: (context, i) {
              final cat = _categories[i];
              return InkWell(
                onTap: () => setState(() { _category = cat; _step = BillStep.providers; }),
                child: Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: const Color(0xFFEDEFFA)), boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.03), blurRadius: 8, offset: const Offset(0, 2))]),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Container(padding: const EdgeInsets.all(8), decoration: BoxDecoration(color: cat.color.withOpacity(0.1), borderRadius: BorderRadius.circular(10)), child: Icon(cat.icon, color: cat.color, size: 20)),
                      Text(cat.name, style: const TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF10315D), fontSize: 13)),
                    ],
                  ),
                ),
              );
            },
          ),
        ],
      ),
    );
  }

  Widget _buildProvidersStep() {
    final list = _providers[_category!.id] ?? [];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Padding(
          padding: EdgeInsets.fromLTRB(20, 24, 20, 12),
          child: Text("SELECT PROVIDER", style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Color(0xFF9EA7B1), letterSpacing: 0.5)),
        ),
        Expanded(
          child: ListView.builder(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            itemCount: list.length,
            itemBuilder: (context, i) {
              final p = list[i];
              return Container(
                margin: const EdgeInsets.only(bottom: 10),
                decoration: BoxDecoration(color: Colors.white, border: Border.all(color: const Color(0xFFEDEFFA)), borderRadius: BorderRadius.circular(16)),
                child: ListTile(
                  onTap: () => setState(() { _provider = p; _step = BillStep.forms; }),
                  leading: CircleAvatar(backgroundColor: _category!.color.withOpacity(0.1), child: Text(p.logo, style: TextStyle(color: _category!.color, fontWeight: FontWeight.bold, fontSize: 12))),
                  title: Text(p.name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                  trailing: const Icon(LucideIcons.chevronRight, size: 18, color: Color(0xFFCFD3D8)),
                ),
              );
            },
          ),
        ),
      ],
    );
  }

  Widget _buildFormsStep() {
    return Padding(
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(_category!.idLabel, style: const TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF10315D), fontSize: 13)),
          const SizedBox(height: 8),
          TextField(
            onChanged: (v) => setState(() => _idValue = v),
            decoration: InputDecoration(
              hintText: _category!.idPlaceholder,
              border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: Color(0xFFE0E0E0))),
            ),
          ),
          const SizedBox(height: 24),
          const Text("Amount", style: TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF10315D), fontSize: 13)),
          const SizedBox(height: 8),
          Text(_amount.isEmpty ? "₦0" : "₦$_amount", style: const TextStyle(fontSize: 32, fontWeight: FontWeight.bold)),
          const Spacer(),
          _buildKeypad(),
          const SizedBox(height: 20),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: _idValue.isNotEmpty && _amount.isNotEmpty ? () => setState(() => _step = BillStep.review) : null,
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF4361EE), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)), padding: const EdgeInsets.symmetric(vertical: 16)),
              child: const Text("Continue", style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildReviewStep() {
    return Padding(
      padding: const EdgeInsets.all(20),
      child: Column(
        children: [
          _buildReviewRow("Category", _category!.name),
          _buildReviewRow("Provider", _provider!.name),
          _buildReviewRow(_category!.idLabel, _idValue),
          _buildReviewRow("Amount", "₦$_amount"),
          _buildReviewRow("Transaction Fee", "₦100"),
          const Divider(height: 40),
          _buildReviewRow("Total to Pay", "₦${(int.tryParse(_amount) ?? 0) + 100}", isBold: true),
          const Spacer(),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: () => setState(() => _step = BillStep.pin),
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF4361EE), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)), padding: const EdgeInsets.symmetric(vertical: 16)),
              child: const Text("Confirm & Pay", style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildReviewRow(String label, String value, {bool isBold = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: const TextStyle(color: Colors.grey)),
          Text(value, style: TextStyle(fontWeight: isBold ? FontWeight.bold : FontWeight.w600, color: const Color(0xFF10315D), fontSize: isBold ? 16 : 14)),
        ],
      ),
    );
  }

  Widget _buildPinStep() {
    return Column(
      children: [
        const SizedBox(height: 40),
        const Icon(LucideIcons.lock, size: 48, color: Color(0xFF4361EE)),
        const SizedBox(height: 16),
        const Text("Enter Transaction PIN", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
        const SizedBox(height: 32),
        Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: List.generate(4, (i) => Container(
            margin: const EdgeInsets.symmetric(horizontal: 8),
            width: 16, height: 16,
            decoration: BoxDecoration(shape: BoxShape.circle, color: i < _pin.length ? const Color(0xFF4361EE) : Colors.grey.withOpacity(0.3)),
          )),
        ),
        const Spacer(),
        _buildKeypad(),
      ],
    );
  }

  Widget _buildSuccessStep() {
    return Padding(
      padding: const EdgeInsets.all(40),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(LucideIcons.circleCheck, size: 80, color: Colors.green),
          const SizedBox(height: 24),
          const Text("Payment Successful!", style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Text("You have successfully paid for ${_provider!.name}", textAlign: TextAlign.center, style: const TextStyle(color: Colors.grey)),
          const SizedBox(height: 40),
          _buildReviewRow("Reference", "MOORE-BILL-${DateTime.now().millisecondsSinceEpoch}"),
          _buildReviewRow("Amount", "₦$_amount"),
          const SizedBox(height: 40),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: () => Navigator.pop(context),
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF4361EE), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)), padding: const EdgeInsets.symmetric(vertical: 16)),
              child: const Text("Done", style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildKeypad() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 20),
      child: GridView.builder(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 3, childAspectRatio: 1.6, mainAxisSpacing: 10, crossAxisSpacing: 10),
        itemCount: 12,
        itemBuilder: (context, i) {
          final keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];
          final k = keys[i];
          if (k.isEmpty) return const SizedBox();
          return InkWell(
            onTap: () => _onKey(k),
            child: Center(child: Text(k, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold))),
          );
        },
      ),
    );
  }
}
