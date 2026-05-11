import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

class _DetailItem {
  final String label, value;
  final bool hasCopy, isTier;
  const _DetailItem(this.label, this.value, {this.hasCopy = false, this.isTier = false});
}

class _SettingsItem {
  final String key, title, subtitle;
  final IconData icon;
  final Color color;
  const _SettingsItem(this.key, this.title, this.subtitle, this.icon, this.color);
}

class ProfileScreen extends StatefulWidget {
  const ProfileScreen({Key? key}) : super(key: key);
  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  String _activeTab = 'details';

  static const List<_DetailItem> _details = [
    _DetailItem('Tier',                   'Tier 2',               isTier: true),
    _DetailItem('Full Name',              'Tomike Campbell'),
    _DetailItem('Moore to Moore Account', '0017256409',           hasCopy: true),
    _DetailItem('Phone Number',           '2347035241324'),
    _DetailItem('Email',                  'campbelltom@gmail.com'),
    _DetailItem('Gender',                 'Male'),
    _DetailItem('Referral code',          '2347035241324',        hasCopy: true),
  ];

  static const List<_SettingsItem> _settings = [
    _SettingsItem('pin',           'Reset PIN',             'Reset your 4-digit transaction PIN easily for enhanced account security',        LucideIcons.key,              Color(0xFF4361EE)),
    _SettingsItem('password',      'Change Password',       'Securely update your password for enhanced account protection',                  LucideIcons.lock,             Color(0xFF4361EE)),
    _SettingsItem('biometric',     'Biometric Settings',    'Streamline biometric settings for secure authentication',                        LucideIcons.scanFace,      Color(0xFF4361EE)),
    _SettingsItem('notifications', 'Notification Settings', 'Optimize your experience with personalized alerts',                              LucideIcons.bell,             Color(0xFF4361EE)),
    _SettingsItem('background',    'Background Change',     'Easily customize your desired background style',                                 LucideIcons.image,            Color(0xFF4361EE)),
    _SettingsItem('limits',        'Limit Management',      'Set your transfer limits to effectively manage your transactions',               LucideIcons.slidersHorizontal,Color(0xFF4361EE)),
    _SettingsItem('delete',        'Delete Account',        'Permanently remove your account information by deleting your account',           LucideIcons.trash2,           Color(0xFFE71D36)),
    _SettingsItem('logout',        'Logout',                'Safely sign out of your Moore account',                                          LucideIcons.logOut,           Color(0xFF4361EE)),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: CustomScrollView(slivers: [
        SliverToBoxAdapter(
          child: BgHeader(
            child: Padding(
              padding: const EdgeInsets.only(top: 52, bottom: 48, left: 20, right: 20),
              child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                _circleBtn(LucideIcons.arrowLeft, () => Navigator.maybePop(context)),
                const Text('My Profile', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 17)),
                _circleBtn(LucideIcons.pencil, () {}),
              ]),
            ),
          ),
        ),
        SliverToBoxAdapter(
          child: Container(
            transform: Matrix4.translationValues(0.0, -24.0, 0.0),
            decoration: const BoxDecoration(color: Colors.white, borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24))),
            child: Column(children: [
              const SizedBox(height: 24),
              // Avatar
              Stack(children: [
                Container(
                  width: 76, height: 76,
                  decoration: BoxDecoration(color: const Color(0xFF4361EE), shape: BoxShape.circle, border: Border.all(color: const Color(0xFFF4F6FF), width: 4)),
                  alignment: Alignment.center,
                  child: const Text('TC', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 28)),
                ),
                Positioned(bottom: 0, right: 0,
                  child: Container(
                    width: 22, height: 22,
                    decoration: BoxDecoration(color: const Color(0xFF4361EE), shape: BoxShape.circle, border: Border.all(color: const Color(0xFFF4F6FF), width: 2)),
                    child: const Icon(LucideIcons.camera, color: Colors.white, size: 10),
                  )),
              ]),
              const SizedBox(height: 16),
              // Tab toggle
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 20),
                child: Container(
                  padding: const EdgeInsets.all(2),
                  decoration: BoxDecoration(color: const Color(0xFFF4F6FF), borderRadius: BorderRadius.circular(50)),
                  child: Row(children: [
                    _tabBtn('Personal Details', 'details'),
                    _tabBtn('Settings', 'settings'),
                  ]),
                ),
              ),
              const SizedBox(height: 20),
              // Tab content
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 20),
                child: _activeTab == 'details' ? _buildDetails() : _buildSettings(),
              ),
              const SizedBox(height: 100),
            ]),
          ),
        ),
      ]),
    );
  }

  Widget _buildDetails() {
    return Column(children: [
      Container(
        decoration: BoxDecoration(color: Colors.white, border: Border.all(color: const Color(0xFFEDEFFA)), borderRadius: BorderRadius.circular(16),
          boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 12, offset: const Offset(0, 2))]),
        child: Column(children: _details.asMap().entries.map((e) {
          final item = e.value;
          return Column(children: [
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 13),
              child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                Text(item.label, style: const TextStyle(color: Color(0xFF9EA7B1), fontSize: 12, fontWeight: FontWeight.w400)),
                if (item.isTier) _tierBadge()
                else if (item.hasCopy) Row(children: [
                  Text(item.value, style: const TextStyle(color: Color(0xFF121212), fontSize: 13, fontWeight: FontWeight.w600)),
                  const SizedBox(width: 8),
                  GestureDetector(
                    onTap: () => Clipboard.setData(ClipboardData(text: item.value)),
                    child: Container(
                      width: 28, height: 28,
                      decoration: BoxDecoration(color: const Color(0xFFF4F6FF), borderRadius: BorderRadius.circular(8)),
                      child: const Icon(LucideIcons.copy, size: 13, color: Color(0xFF4361EE)),
                    ),
                  ),
                ])
                else Text(item.value, style: const TextStyle(color: Color(0xFF121212), fontSize: 13, fontWeight: FontWeight.w600)),
              ]),
            ),
            if (e.key < _details.length - 1) Container(height: 1, color: const Color(0xFFF5F7FA), margin: const EdgeInsets.only(left: 16)),
          ]);
        }).toList()),
      ),
      const SizedBox(height: 16),
      // Tier info card
      Container(
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(border: Border.all(color: const Color(0xFFEDEFFA), width: 0.5), borderRadius: BorderRadius.circular(10)),
        child: Column(children: [
          Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
            _tierBadge(),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
              decoration: BoxDecoration(color: const Color(0xFF4361EE), borderRadius: BorderRadius.circular(50)),
              child: const Text('Current tier', style: TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.w400)),
            ),
          ]),
          const SizedBox(height: 12),
          _tierRow('Daily transaction limit', '₦50,000.00'),
          _tierRow('Maximum account balance', '₦300,000.00'),
          Container(height: 1, color: const Color(0xFFEDEFFA), margin: const EdgeInsets.symmetric(vertical: 10)),
          Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
            const Text('See all tiers', style: TextStyle(color: Color(0xFF10315D), fontSize: 14, fontWeight: FontWeight.w400)),
            const Icon(LucideIcons.arrowRight, color: Color(0xFF4361EE), size: 24),
          ]),
        ]),
      ),
      const SizedBox(height: 20),
      SizedBox(
        width: double.infinity, height: 48,
        child: ElevatedButton(
          onPressed: () {},
          style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF4361EE), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12))),
          child: const Text('Upgrade account', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 16)),
        ),
      ),
    ]);
  }

  Widget _buildSettings() {
    return Column(children: _settings.asMap().entries.map((e) {
      final s = e.value;
      return Column(children: [
        InkWell(
          onTap: () {},
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 12),
            child: Row(children: [
              Container(
                width: 42, height: 42,
                decoration: BoxDecoration(color: s.color.withOpacity(0.07), shape: BoxShape.circle, border: Border.all(color: s.color.withOpacity(0.15))),
                child: Icon(s.icon, color: s.color, size: 22),
              ),
              const SizedBox(width: 12),
              Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(s.title, style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14, color: s.key == 'delete' ? const Color(0xFFE71D36) : const Color(0xFF121212))),
                const SizedBox(height: 2),
                Text(s.subtitle, style: const TextStyle(fontSize: 10, color: Color(0xFF9EA7B1), height: 1.4, fontWeight: FontWeight.w400)),
              ])),
              const Icon(LucideIcons.chevronRight, size: 24, color: Color(0xFFCFD3D8)),
            ]),
          ),
        ),
        if (e.key < _settings.length - 1) Container(height: 1, color: const Color(0xFFF5F5F5)),
      ]);
    }).toList());
  }

  Widget _tabBtn(String label, String key) {
    final isActive = _activeTab == key;
    return Expanded(
      child: GestureDetector(
        onTap: () => setState(() => _activeTab = key),
        child: Container(
          height: 28, alignment: Alignment.center,
          decoration: BoxDecoration(
            color: isActive ? Colors.white : Colors.transparent,
            borderRadius: BorderRadius.circular(25),
            boxShadow: isActive ? [BoxShadow(color: Colors.black.withOpacity(0.16), blurRadius: 2, offset: const Offset(0, 1))] : null,
          ),
          child: Text(label, style: TextStyle(fontWeight: FontWeight.w500, fontSize: 12, color: isActive ? const Color(0xFF3F46D6) : const Color(0xFF10315D))),
        ),
      ),
    );
  }

  Widget _tierBadge() => Container(
    height: 17, padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
    decoration: BoxDecoration(border: Border.all(color: const Color(0xFF4361EE)), borderRadius: BorderRadius.circular(34)),
    child: const Row(mainAxisSize: MainAxisSize.min, children: [
      Text('⭐', style: TextStyle(fontSize: 8)),
      SizedBox(width: 3),
      Text('Tier 2', style: TextStyle(color: Color(0xFF4361EE), fontSize: 7.5, fontWeight: FontWeight.w500)),
    ]),
  );

  Widget _tierRow(String label, String value) => Padding(
    padding: const EdgeInsets.only(bottom: 10),
    child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
      Text(label, style: const TextStyle(color: Color(0xFF131C44), fontSize: 10, fontWeight: FontWeight.w400)),
      Text(value, style: const TextStyle(color: Color(0xFF10315D), fontSize: 13, fontWeight: FontWeight.w600)),
    ]),
  );

  Widget _circleBtn(IconData icon, VoidCallback onTap) => GestureDetector(
    onTap: onTap,
    child: Container(
      width: 34, height: 34,
      decoration: BoxDecoration(color: Colors.white.withOpacity(0.15), shape: BoxShape.circle),
      child: Icon(icon, color: Colors.white, size: 20),
    ),
  );
}
