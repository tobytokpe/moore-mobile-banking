import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

enum TransferStep { recipient, amount, review, pin, success }

class Recipient {
  final String initials, name, bank, accountNo;
  final Color color;
  Recipient(this.initials, this.name, this.bank, this.accountNo, this.color);
}

class TransferScreen extends StatefulWidget {
  const TransferScreen({Key? key}) : super(key: key);
  @override
  State<TransferScreen> createState() => _TransferScreenState();
}

class _TransferScreenState extends State<TransferScreen> {
  TransferStep _step = TransferStep.recipient;
  String _accountInput = '', _amount = '', _pin = '';
  Recipient? _recipient;
  bool _scheduleTransfer = false;

  final List<Recipient> _benefs = [
    Recipient("TC", "Tomike", "Moore", "0017256409", const Color(0xFF4361EE)),
    Recipient("AD", "Adewale", "Moore", "0023415678", const Color(0xFF718096)),
    Recipient("NE", "Ngozi E.", "Zenith", "2098765432", const Color(0xFF00BCD4)),
    Recipient("EB", "Emeka B.", "Access", "0045678901", const Color(0xFFFFC107)),
  ];

  final Map<String, String> _mocks = {
    "0017256409": "Timothy Campbell",
    "2098765432": "Amanda Ibandia",
    "0023415678": "Adewale Okafor",
  };

  Recipient? get _resolved {
    if (_accountInput.length >= 10) {
      final n = _mocks[_accountInput] ?? "Account Holder";
      final inits = n.split(' ').map((e) => e.isNotEmpty ? e[0] : '').join('').substring(0, n.split(' ').length > 1 ? 2 : 1).toUpperCase();
      return Recipient(inits, n, "Moore", _accountInput, const Color(0xFF4361EE));
    }
    return null;
  }

  void _back() => setState(() {
    if (_step == TransferStep.recipient) Navigator.pop(context);
    else if (_step == TransferStep.amount) _step = TransferStep.recipient;
    else if (_step == TransferStep.review) _step = TransferStep.amount;
    else if (_step == TransferStep.pin) _step = TransferStep.review;
    else if (_step == TransferStep.success) {
      _step = TransferStep.recipient; _recipient = null; _amount = ''; _pin = ''; _accountInput = '';
    }
  });

  void _keypad(String k) => setState(() {
    if (k == 'x') { if (_amount.isNotEmpty) _amount = _amount.substring(0, _amount.length - 1); }
    else if (_amount.length < 10) _amount += k;
  });

  void _pinPad(String k) => setState(() {
    if (k == 'x') { if (_pin.isNotEmpty) _pin = _pin.substring(0, _pin.length - 1); }
    else if (_pin.length < 4) {
      _pin += k;
      if (_pin.length == 4) Future.delayed(const Duration(milliseconds: 350), () => setState(() => _step = TransferStep.success));
    }
  });

  String _fmt(String r) {
    if (r.isEmpty) return "₦0";
    try {
      final val = double.parse(r);
      return "₦${val.toStringAsFixed(val.truncateToDouble() == val ? 0 : 2)}";
    } catch (_) { return "₦$r"; }
  }

  @override
  Widget build(BuildContext context) {
    final titles = {
      TransferStep.recipient: "Transfer", TransferStep.amount: "Enter Amount",
      TransferStep.review: "Review Transfer", TransferStep.pin: "Payment PIN", TransferStep.success: "Transfer"
    };
    final slim = _step == TransferStep.pin || _step == TransferStep.success;

    return Scaffold(
      backgroundColor: Colors.white,
      body: Column(
        children: [
          BgHeader(
            child: Padding(
              padding: EdgeInsets.only(top: 52, bottom: slim ? 20 : 56, left: 20, right: 20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      GestureDetector(
                        onTap: _back,
                        child: Container(width: 34, height: 34, decoration: BoxDecoration(color: Colors.white.withOpacity(0.12), shape: BoxShape.circle), child: const Icon(LucideIcons.arrowLeft, color: Colors.white, size: 20)),
                      ),
                      Text(titles[_step]!, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 17)),
                      const SizedBox(width: 34),
                    ],
                  ),
                  if (_step == TransferStep.recipient) ...[
                    const SizedBox(height: 20),
                    Row(
                      children: [
                        Container(width: 38, height: 38, decoration: BoxDecoration(color: Colors.white.withOpacity(0.15), shape: BoxShape.circle), alignment: Alignment.center, child: const Text('m', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 14))),
                        const SizedBox(width: 10),
                        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [const Text('Current Account', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 14)), Text('Balance: ₦2,000,000', style: TextStyle(color: Colors.white.withOpacity(0.65), fontSize: 11, fontWeight: FontWeight.w400))])),
                        Icon(LucideIcons.chevronDown, color: Colors.white.withOpacity(0.8), size: 24),
                      ],
                    ),
                  ],
                  if ((_step == TransferStep.amount || _step == TransferStep.review) && _recipient != null) ...[
                    const SizedBox(height: 20),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                      decoration: BoxDecoration(color: Colors.black.withOpacity(0.15), border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5), borderRadius: BorderRadius.circular(18)),
                      child: Row(
                        children: [
                          Container(width: 40, height: 40, decoration: BoxDecoration(color: _recipient!.color, shape: BoxShape.circle), alignment: Alignment.center, child: Text(_recipient!.initials, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 14))),
                          const SizedBox(width: 12),
                          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(_recipient!.name, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 14)), Text('${_recipient!.bank} · ${_recipient!.accountNo}', style: TextStyle(color: Colors.white.withOpacity(0.65), fontSize: 11, fontWeight: FontWeight.w400))])),
                          if (_step == TransferStep.amount) Container(width: 22, height: 22, decoration: const BoxDecoration(color: Color(0xFF22C55E), shape: BoxShape.circle), alignment: Alignment.center, child: const Icon(LucideIcons.check, color: Colors.white, size: 12))
                          else Column(crossAxisAlignment: CrossAxisAlignment.end, children: [Text(_fmt(_amount), style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 15)), Text('Amount', style: TextStyle(color: Colors.white.withOpacity(0.65), fontSize: 10, fontWeight: FontWeight.w400))])
                        ],
                      ),
                    )
                  ]
                ],
              ),
            ),
          ),
          Expanded(
            child: Stack(
              children: [
                if (_step != TransferStep.pin)
                  Container(
                    transform: Matrix4.translationValues(0.0, -24.0, 0.0),
                    decoration: const BoxDecoration(color: Colors.white, borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24))),
                    width: double.infinity,
                    child: _buildStep(),
                  ),
                if (_step == TransferStep.pin) _buildPin(),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildStep() {
    switch (_step) {
      case TransferStep.recipient: return _buildRecipient();
      case TransferStep.amount: return _buildAmount();
      case TransferStep.review: return _buildReview();
      case TransferStep.success: return _buildSuccess();
      default: return const SizedBox.shrink();
    }
  }

  Widget _buildRecipient() {
    return ListView(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 20),
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            const Text('Recipient details', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14, color: Color(0xFF10315D))),
            TextButton(onPressed: () {}, style: TextButton.styleFrom(padding: EdgeInsets.zero, minimumSize: Size.zero, tapTargetSize: MaterialTapTargetSize.shrinkWrap), child: const Text('Find Beneficiary', style: TextStyle(color: Color(0xFF4361EE), fontSize: 13, fontWeight: FontWeight.w600)))
          ],
        ),
        const SizedBox(height: 10),
        if (_resolved != null)
          GestureDetector(
            onTap: () => setState(() { _recipient = _resolved; _step = TransferStep.amount; }),
            child: Container(
              margin: const EdgeInsets.only(bottom: 20), padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
              decoration: BoxDecoration(color: const Color(0xFFF0FDF4), border: Border.all(color: const Color(0xFF22C55E), width: 1.5), borderRadius: BorderRadius.circular(14)),
              child: Row(
                children: [
                  Container(width: 40, height: 40, decoration: BoxDecoration(color: _resolved!.color, shape: BoxShape.circle), alignment: Alignment.center, child: Text(_resolved!.initials, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 13))),
                  const SizedBox(width: 10),
                  Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(_resolved!.name, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Color(0xFF121212))), Text('${_resolved!.bank} · $_accountInput', style: const TextStyle(fontSize: 11, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400))])),
                  Container(width: 22, height: 22, decoration: const BoxDecoration(color: Color(0xFF22C55E), shape: BoxShape.circle), alignment: Alignment.center, child: const Icon(LucideIcons.check, color: Colors.white, size: 12)),
                  const SizedBox(width: 8),
                  GestureDetector(onTap: () => setState(() => _accountInput = ''), child: const Icon(LucideIcons.x, size: 14, color: Color(0xFF9EA7B1)))
                ],
              ),
            ),
          )
        else
          Container(
            margin: const EdgeInsets.only(bottom: 20), padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
            decoration: BoxDecoration(border: Border.all(color: const Color(0xFFE0E0E0)), borderRadius: BorderRadius.circular(12)),
            child: Row(
              children: [
                const Icon(LucideIcons.search, size: 24, color: Color(0xFF9EA7B1)), const SizedBox(width: 8),
                Expanded(child: TextField(onChanged: (val) => setState(() => _accountInput = val), decoration: const InputDecoration(hintText: 'Account no. / Phone number / Email', hintStyle: TextStyle(fontSize: 13, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400), border: InputBorder.none, isDense: true, contentPadding: EdgeInsets.zero))),
                if (_accountInput.isNotEmpty) GestureDetector(onTap: () => setState(() => _accountInput = ''), child: const Icon(LucideIcons.x, size: 13, color: Color(0xFF9EA7B1)))
              ],
            ),
          ),
        const Text('Recent Beneficiaries', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14, color: Color(0xFF121212))),
        const SizedBox(height: 14),
        SizedBox(
          height: 100,
          child: ListView.separated(
            scrollDirection: Axis.horizontal, itemCount: _benefs.length, separatorBuilder: (_, __) => const SizedBox(width: 14),
            itemBuilder: (context, i) {
              final b = _benefs[i];
              return GestureDetector(
                onTap: () => setState(() { _recipient = b; _step = TransferStep.amount; }),
                child: SizedBox(width: 58, child: Column(children: [
                  Stack(clipBehavior: Clip.none, children: [
                    Container(width: 54, height: 54, decoration: BoxDecoration(color: b.color, shape: BoxShape.circle, border: Border.all(color: Colors.white, width: 3), boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.15), blurRadius: 14, offset: const Offset(0, 4))]), alignment: Alignment.center, child: Text(b.initials, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 15))),
                    Positioned(bottom: 0, right: -2, child: Container(width: 18, height: 18, decoration: BoxDecoration(color: Colors.white, shape: BoxShape.circle, border: Border.all(color: const Color(0xFFE0E0E0)), boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.1), blurRadius: 6, offset: const Offset(0, 2))]), alignment: Alignment.center, child: const Text('m', style: TextStyle(fontSize: 7, fontWeight: FontWeight.w900, color: Color(0xFF3F46D6)))))
                  ]),
                  const SizedBox(height: 6), Text(b.name, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: Color(0xFF424242)), textAlign: TextAlign.center, maxLines: 1, overflow: TextOverflow.ellipsis), Text(b.bank, style: const TextStyle(fontSize: 9, fontWeight: FontWeight.w400, color: Color(0xFF9EA7B1)), textAlign: TextAlign.center, maxLines: 1),
                ])),
              );
            },
          ),
        )
      ],
    );
  }

  Widget _buildAmount() {
    final val = double.tryParse(_amount) ?? 0;
    return ListView(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
      children: [
        Center(child: Column(children: [Text(_amount.isEmpty ? '₦0' : _fmt(_amount), style: TextStyle(fontSize: _amount.length > 8 ? 30 : _amount.length > 5 ? 36 : 44, fontWeight: FontWeight.w600, color: _amount.isEmpty ? const Color(0xFFD0D5DD) : const Color(0xFF121212), letterSpacing: -1, height: 1.1)), const SizedBox(height: 6), const Text('Enter transfer amount', style: TextStyle(fontSize: 11, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400))])),
        const SizedBox(height: 20),
        Wrap(spacing: 7, runSpacing: 7, alignment: WrapAlignment.center, children: ['1000', '5000', '10000', '20000', '50000'].map((a) {
          final s = _amount == a;
          return GestureDetector(onTap: () => setState(() => _amount = a), child: Container(padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 7), decoration: BoxDecoration(color: s ? const Color(0xFFEEF0FF) : const Color(0xFFF4F6FF), border: Border.all(color: s ? const Color(0xFF4361EE) : const Color(0xFFE0E0E0), width: 1.5), borderRadius: BorderRadius.circular(20)), child: Text('₦$a', style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: Color(0xFF4361EE)))));
        }).toList()),
        const SizedBox(height: 20),
        Container(padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12), decoration: BoxDecoration(color: const Color(0xFFF4F6FF), borderRadius: BorderRadius.circular(14)), child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [Column(crossAxisAlignment: CrossAxisAlignment.start, children: const [Text('Schedule for transfer', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Color(0xFF121212))), SizedBox(height: 2), Text('Set a future date & time', style: TextStyle(fontSize: 11, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400))]), Switch(value: _scheduleTransfer, onChanged: (v) => setState(() => _scheduleTransfer = v), activeColor: Colors.white, activeTrackColor: const Color(0xFF4361EE), inactiveThumbColor: Colors.white, inactiveTrackColor: const Color(0xFFD0D5DD))])),
        const SizedBox(height: 14),
        GridView.count(crossAxisCount: 3, shrinkWrap: true, physics: const NeverScrollableScrollPhysics(), childAspectRatio: 2, crossAxisSpacing: 4, mainAxisSpacing: 4, children: ['1','2','3','4','5','6','7','8','9','.','0','x'].map((k) => GestureDetector(onTap: () => _keypad(k), child: Container(decoration: BoxDecoration(color: k == 'x' ? const Color(0xFFFEF2F2) : const Color(0xFFFAFAFA), border: Border.all(color: const Color(0xFFF0F0F0)), borderRadius: BorderRadius.circular(12)), alignment: Alignment.center, child: k == 'x' ? const Icon(LucideIcons.delete, color: Color(0xFFEF4444), size: 20) : Text(k, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w500, color: Color(0xFF121212)))))).toList()),
        const SizedBox(height: 14),
        ElevatedButton(onPressed: val > 0 ? () => setState(() => _step = TransferStep.review) : null, style: ElevatedButton.styleFrom(backgroundColor: val > 0 ? const Color(0xFF4361EE) : const Color(0xFFD0D5DD), foregroundColor: Colors.white, minimumSize: const Size(double.infinity, 48), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)), elevation: val > 0 ? 4 : 0), child: const Text('Proceed', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 16)))
      ],
    );
  }

  Widget _buildReview() {
    final now = DateTime.now();
    return ListView(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
      children: [
        _r("Transaction Amount", _fmt(_amount)), _r("Transaction Date", "${now.day}/${now.month}/${now.year}"), _r("Recipient Bank", "${_recipient!.bank} Bank"), _r("Recipient", _recipient!.name), _r("Recipient Account No.", _recipient!.accountNo), _r("Remark", "NXM${_recipient!.accountNo.substring(1, 8)}${_amount.length > 4 ? _amount.substring(0,4) : _amount}", isLast: true),
        Padding(padding: const EdgeInsets.symmetric(vertical: 20), child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [Container(width: 6, height: 6, decoration: const BoxDecoration(color: Color(0xFF22C55E), shape: BoxShape.circle)), const SizedBox(width: 6), const Text('No transfer fee — Moore to Moore', style: TextStyle(fontSize: 12, color: Color(0xFF22C55E), fontWeight: FontWeight.w500))])),
        ElevatedButton(onPressed: () => setState(() { _pin = ''; _step = TransferStep.pin; }), style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF4361EE), foregroundColor: Colors.white, minimumSize: const Size(double.infinity, 48), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)), elevation: 4), child: const Text('Confirm Transfer', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 16)))
      ],
    );
  }

  Widget _r(String l, String v, {bool isLast = false}) {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(l, style: const TextStyle(fontSize: 10, color: Color(0xFF6774B0), fontWeight: FontWeight.w400)), const SizedBox(height: 3), Text(v, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Color(0xFF10315D))), if (!isLast) Container(height: 1, color: const Color(0xFFEDEFFA), margin: const EdgeInsets.only(top: 12, bottom: 12))]);
  }

  Widget _buildPin() {
    return Container(
      color: Colors.white, transform: Matrix4.translationValues(0.0, -24.0, 0.0),
      child: Stack(children: [
        Positioned.fill(child: Container(decoration: const BoxDecoration(gradient: LinearGradient(colors: [Color(0xFF3F46D6), Color(0xFF2C32B8)])))),
        Positioned(top: -68, left: -66, child: Container(width: 200, height: 200, decoration: BoxDecoration(color: const Color(0xFF4285F4).withOpacity(0.25), shape: BoxShape.circle))),
        Positioned.fill(child: Column(children: [
          const Spacer(), const Text('Enter Payment PIN', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 20)), const SizedBox(height: 30),
          Row(mainAxisAlignment: MainAxisAlignment.center, children: List.generate(4, (i) => Container(margin: const EdgeInsets.symmetric(horizontal: 9), width: 15, height: 15, decoration: BoxDecoration(color: i < _pin.length ? const Color(0xFF5470F0) : const Color(0xFFD9D9D9), shape: BoxShape.circle, border: i < _pin.length ? Border.all(color: const Color(0xFF5470F0).withOpacity(0.3), width: 3) : null)))), const SizedBox(height: 40),
          Padding(padding: const EdgeInsets.symmetric(horizontal: 40), child: GridView.count(crossAxisCount: 3, shrinkWrap: true, physics: const NeverScrollableScrollPhysics(), childAspectRatio: 1, crossAxisSpacing: 16, mainAxisSpacing: 16, children: ['1','2','3','4','5','6','7','8','9','','0','x'].map((k) {
            if (k.isEmpty) return const SizedBox.shrink();
            return GestureDetector(onTap: () => _pinPad(k), child: Container(decoration: BoxDecoration(color: Colors.black.withOpacity(0.15), border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5), borderRadius: BorderRadius.circular(12)), alignment: Alignment.center, child: k == 'x' ? const Icon(LucideIcons.delete, color: Colors.white, size: 24) : Text(k, style: const TextStyle(fontSize: 29, fontWeight: FontWeight.w600, color: Colors.white))));
          }).toList())), const Spacer(),
        ]))
      ]),
    );
  }

  Widget _buildSuccess() {
    return Stack(children: [
      GestureDetector(onTap: _back, child: Container(color: const Color(0xFF040738).withOpacity(0.55))),
      Align(alignment: Alignment.bottomCenter, child: Container(padding: const EdgeInsets.fromLTRB(20, 10, 20, 36), decoration: const BoxDecoration(color: Colors.white, borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24))), child: Column(mainAxisSize: MainAxisSize.min, children: [
        Container(width: 36, height: 4, decoration: BoxDecoration(color: const Color(0xFFE5E7EB), borderRadius: BorderRadius.circular(2))), const SizedBox(height: 14), const Text('🎊', style: TextStyle(fontSize: 58, height: 1)), const SizedBox(height: 8), const Text('Transfer Successful!', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 20, color: Color(0xFF121212))), const SizedBox(height: 4), const Text('Your transfer has been processed successfully', style: TextStyle(fontSize: 12, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400)), const SizedBox(height: 18),
        Container(padding: const EdgeInsets.all(16), decoration: BoxDecoration(color: const Color(0xFFF4F6FF), borderRadius: BorderRadius.circular(18), border: Border.all(color: const Color(0xFFECF0FF))), child: Column(children: [
          const Text('Amount Sent', style: TextStyle(fontSize: 11, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w500)), const SizedBox(height: 3), Text(_fmt(_amount), style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 26, color: Color(0xFF3F46D6), letterSpacing: -0.5)), const SizedBox(height: 12), Container(height: 1, color: const Color(0xFFE5E7EB)), const SizedBox(height: 8),
          _sr('To', _recipient!.name), Container(height: 1, color: const Color(0xFFEBEBEB)), _sr('Bank', '${_recipient!.bank} Bank'), Container(height: 1, color: const Color(0xFFEBEBEB)), _sr('Date', 'Today'),
        ])), const SizedBox(height: 14),
        Row(children: [Expanded(child: _ab(LucideIcons.download, 'Download Image')), const SizedBox(width: 10), Expanded(child: _ab(LucideIcons.download, 'Download PDF'))]), const SizedBox(height: 10),
        ElevatedButton.icon(onPressed: () {}, icon: const Icon(LucideIcons.share2, size: 16), label: const Text('Share Receipt', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 15)), style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF4361EE), foregroundColor: Colors.white, minimumSize: const Size(double.infinity, 48), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)))), const SizedBox(height: 10),
        OutlinedButton(onPressed: _back, style: OutlinedButton.styleFrom(backgroundColor: const Color(0xFFF4F6FF), foregroundColor: const Color(0xFF3F46D6), side: const BorderSide(color: Color(0xFFECF0FF), width: 1.5), minimumSize: const Size(double.infinity, 48), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12))), child: const Text('Close', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 15)))
      ])))
    ]);
  }

  Widget _sr(String l, String v) => Padding(padding: const EdgeInsets.symmetric(vertical: 8), child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [Text(l, style: const TextStyle(fontSize: 12, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w500)), Text(v, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Color(0xFF121212)))]));
  Widget _ab(IconData i, String t) => Container(height: 44, decoration: BoxDecoration(color: const Color(0xFFF4F6FF), border: Border.all(color: const Color(0xFFECF0FF), width: 1.5), borderRadius: BorderRadius.circular(12)), alignment: Alignment.center, child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [Icon(i, size: 16, color: const Color(0xFF4361EE)), const SizedBox(width: 6), Text(t, style: const TextStyle(color: Color(0xFF3F46D6), fontSize: 12, fontWeight: FontWeight.w600))]));
}
