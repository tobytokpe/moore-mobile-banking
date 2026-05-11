import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

// ── Types & Data ──────────────────────────────────────────
enum AirtimeStep { phone, amount, plan, review, pin, success }
enum NetworkKey { mtn, airtel, glo, mobile9 }

class Network {
  final NetworkKey key;
  final String name;
  final Color color;
  final Color textColor;
  const Network(this.key, this.name, this.color, this.textColor);
}

const networks = {
  NetworkKey.mtn: Network(NetworkKey.mtn, "MTN", Color(0xFFFFCC02), Color(0xFF1A1A1A)),
  NetworkKey.airtel: Network(NetworkKey.airtel, "Airtel", Color(0xFFE40000), Colors.white),
  NetworkKey.glo: Network(NetworkKey.glo, "Glo", Color(0xFF00A651), Colors.white),
  NetworkKey.mobile9: Network(NetworkKey.mobile9, "9mobile", Color(0xFF006E51), Colors.white),
};

class DataPlan {
  final String size, duration, price;
  final double raw;
  const DataPlan(this.size, this.duration, this.price, this.raw);
}

const dataPlans = {
  "Daily": [
    DataPlan("100MB", "1 Day", "₦100", 100),
    DataPlan("200MB", "3 Days", "₦200", 200),
    DataPlan("1GB", "1 Day", "₦300", 300),
  ],
  "Weekly": [
    DataPlan("500MB", "7 Days", "₦300", 300),
    DataPlan("1GB", "7 Days", "₦500", 500),
    DataPlan("2GB", "7 Days", "₦800", 800),
  ],
  "Monthly": [
    DataPlan("1GB", "30 Days", "₦1,000", 1000),
    DataPlan("2GB", "30 Days", "₦1,500", 1500),
    DataPlan("5GB", "30 Days", "₦2,500", 2500),
    DataPlan("10GB", "30 Days", "₦4,000", 4000),
  ],
};

class AirtimeDataScreen extends StatefulWidget {
  final bool isData;
  const AirtimeDataScreen({Key? key, this.isData = false}) : super(key: key);

  @override
  State<AirtimeDataScreen> createState() => _AirtimeDataScreenState();
}

class _AirtimeDataScreenState extends State<AirtimeDataScreen> {
  AirtimeStep _step = AirtimeStep.phone;
  String _phone = "";
  NetworkKey? _network;
  String _amount = "";
  DataPlan? _selectedPlan;
  String _duration = "Monthly";
  String _pin = "";

  void _onKey(String k) {
    if (_step == AirtimeStep.amount) {
      if (k == '⌫') {
        setState(() => _amount = _amount.isEmpty ? "" : _amount.substring(0, _amount.length - 1));
      } else {
        if (_amount.length < 7) setState(() => _amount += k);
      }
    } else if (_step == AirtimeStep.pin) {
      if (k == '⌫') {
        setState(() => _pin = _pin.isEmpty ? "" : _pin.substring(0, _pin.length - 1));
      } else {
        if (_pin.length < 4) {
          setState(() => _pin += k);
          if (_pin.length == 4) {
            Future.delayed(const Duration(milliseconds: 300), () => setState(() => _step = AirtimeStep.success));
          }
        }
      }
    }
  }

  void _back() {
    if (_step == AirtimeStep.phone) {
      Navigator.pop(context);
    } else if (_step == AirtimeStep.amount || _step == AirtimeStep.plan) {
      setState(() => _step = AirtimeStep.phone);
    } else if (_step == AirtimeStep.review) {
      setState(() => _step = widget.isData ? AirtimeStep.plan : AirtimeStep.amount);
    } else if (_step == AirtimeStep.pin) {
      setState(() => _step = AirtimeStep.review);
    } else {
      setState(() {
        _step = AirtimeStep.phone;
        _phone = "";
        _amount = "";
        _pin = "";
        _network = null;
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
    String title = widget.isData ? "Buy Data" : "Buy Airtime";
    if (_step == AirtimeStep.review) title = "Review Order";
    if (_step == AirtimeStep.pin) title = "Enter PIN";
    if (_step == AirtimeStep.success) title = "Success";

    return BgHeader(
      height: _step == AirtimeStep.phone ? 200 : 240,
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
          if (_step == AirtimeStep.amount || _step == AirtimeStep.plan || _step == AirtimeStep.review) ...[
            const SizedBox(height: 16),
            _buildNetworkCard(),
          ],
        ],
      ),
    );
  }

  Widget _buildNetworkCard() {
    final net = _network != null ? networks[_network!] : null;
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.1),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.white.withOpacity(0.2)),
      ),
      child: Row(
        children: [
          if (net != null)
            Container(
              width: 40, height: 40,
              decoration: BoxDecoration(color: net.color, shape: BoxShape.circle),
              child: Center(child: Text(net.name[0], style: TextStyle(color: net.textColor, fontWeight: FontWeight.bold))),
            ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(net?.name ?? "Select Network", style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
                Text(_phone, style: TextStyle(color: Colors.white.withOpacity(0.7), fontSize: 12)),
              ],
            ),
          ),
          if (_step != AirtimeStep.review)
            TextButton(
              onPressed: () => setState(() => _step = AirtimeStep.phone),
              child: const Text("Change", style: TextStyle(color: Colors.white, fontSize: 12)),
            ),
        ],
      ),
    );
  }

  Widget _buildBody() {
    switch (_step) {
      case AirtimeStep.phone: return _buildPhoneStep();
      case AirtimeStep.amount: return _buildAmountStep();
      case AirtimeStep.plan: return _buildPlanStep();
      case AirtimeStep.review: return _buildReviewStep();
      case AirtimeStep.pin: return _buildPinStep();
      case AirtimeStep.success: return _buildSuccessStep();
    }
  }

  Widget _buildPhoneStep() {
    return Padding(
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text("Phone Number", style: TextStyle(fontWeight: FontWeight.w600, color: Color(0xFF10315D))),
          const SizedBox(height: 8),
          TextField(
            onChanged: (v) {
              setState(() {
                _phone = v;
                if (v.startsWith("0803") || v.startsWith("0703")) _network = NetworkKey.mtn;
                else if (v.startsWith("0802") || v.startsWith("0902")) _network = NetworkKey.airtel;
                else if (v.startsWith("0805") || v.startsWith("0705")) _network = NetworkKey.glo;
                else if (v.startsWith("0809") || v.startsWith("0909")) _network = NetworkKey.mobile9;
              });
            },
            keyboardType: TextInputType.phone,
            decoration: InputDecoration(
              hintText: "Enter phone number",
              prefixIcon: _network != null ? Padding(
                padding: const EdgeInsets.all(8.0),
                child: CircleAvatar(backgroundColor: networks[_network!]!.color, radius: 12),
              ) : null,
              border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: Color(0xFFE0E0E0))),
            ),
          ),
          const SizedBox(height: 24),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: _phone.length >= 10 && _network != null ? () {
                setState(() => _step = widget.isData ? AirtimeStep.plan : AirtimeStep.amount);
              } : null,
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFF4361EE),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                padding: const EdgeInsets.symmetric(vertical: 16),
              ),
              child: const Text("Continue", style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildAmountStep() {
    return Column(
      children: [
        const SizedBox(height: 40),
        Text(_amount.isEmpty ? "₦0" : "₦$_amount", style: const TextStyle(fontSize: 40, fontWeight: FontWeight.bold, color: Color(0xFF121212))),
        const Text("Enter Amount", style: TextStyle(color: Color(0xFF9EA7B1))),
        const Spacer(),
        _buildKeypad(),
        Padding(
          padding: const EdgeInsets.all(20),
          child: SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: _amount.isNotEmpty ? () => setState(() => _step = AirtimeStep.review) : null,
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF4361EE), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)), padding: const EdgeInsets.symmetric(vertical: 16)),
              child: const Text("Continue", style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildPlanStep() {
    return Padding(
      padding: const EdgeInsets.all(20),
      child: Column(
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: ["Daily", "Weekly", "Monthly"].map((d) => GestureDetector(
              onTap: () => setState(() => _duration = d),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
                decoration: BoxDecoration(color: _duration == d ? const Color(0xFF4361EE) : Colors.transparent, borderRadius: BorderRadius.circular(20)),
                child: Text(d, style: TextStyle(color: _duration == d ? Colors.white : Colors.grey, fontWeight: FontWeight.bold)),
              ),
            )).toList(),
          ),
          const SizedBox(height: 20),
          Expanded(
            child: ListView.builder(
              itemCount: dataPlans[_duration]!.length,
              itemBuilder: (context, i) {
                final p = dataPlans[_duration]![i];
                final isSel = _selectedPlan == p;
                return GestureDetector(
                  onTap: () => setState(() => _selectedPlan = p),
                  child: Container(
                    margin: const EdgeInsets.only(bottom: 12),
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: isSel ? const Color(0xFFF4F6FF) : Colors.white,
                      border: Border.all(color: isSel ? const Color(0xFF4361EE) : const Color(0xFFE0E0E0)),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Text(p.size, style: const TextStyle(fontWeight: FontWeight.bold)),
                          Text(p.duration, style: const TextStyle(color: Colors.grey, fontSize: 12)),
                        ]),
                        Text(p.price, style: const TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF4361EE))),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: _selectedPlan != null ? () => setState(() => _step = AirtimeStep.review) : null,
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
          _buildReviewRow("Transaction", widget.isData ? "Data Bundle" : "Airtime"),
          _buildReviewRow("Network", networks[_network!]!.name),
          _buildReviewRow("Phone", _phone),
          if (widget.isData) _buildReviewRow("Plan", _selectedPlan!.size),
          _buildReviewRow("Amount", widget.isData ? _selectedPlan!.price : "₦$_amount"),
          const Spacer(),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: () => setState(() => _step = AirtimeStep.pin),
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF4361EE), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)), padding: const EdgeInsets.symmetric(vertical: 16)),
              child: const Text("Confirm Payment", style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildReviewRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 12),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: const TextStyle(color: Colors.grey)),
          Text(value, style: const TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF10315D))),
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
          const Text("Success!", style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Text("You have successfully purchased ${widget.isData ? 'data' : 'airtime'} for $_phone", textAlign: TextAlign.center, style: const TextStyle(color: Colors.grey)),
          const SizedBox(height: 40),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: () => Navigator.pop(context),
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF4361EE), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)), padding: const EdgeInsets.symmetric(vertical: 16)),
              child: const Text("Back to Home", style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildKeypad() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 10),
      child: GridView.builder(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 3, childAspectRatio: 1.5, mainAxisSpacing: 10, crossAxisSpacing: 10),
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
