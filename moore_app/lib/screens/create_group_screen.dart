import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

class CreateGroupScreen extends StatefulWidget {
  const CreateGroupScreen({Key? key}) : super(key: key);

  @override
  State<CreateGroupScreen> createState() => _CreateGroupScreenState();
}

class _CreateGroupScreenState extends State<CreateGroupScreen> {
  String _groupType = "Public";
  final TextEditingController _nameController = TextEditingController();
  final TextEditingController _descController = TextEditingController();
  final TextEditingController _amountController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF7F8FC),
      body: Column(
        children: [
          BgHeader(
            height: 160,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                IconButton(onPressed: () => Navigator.pop(context), icon: const Icon(LucideIcons.arrowLeft, color: Colors.white)),
                const Text("Create Ajo Group", style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w600)),
                const SizedBox(width: 48),
              ],
            ),
          ),
          Expanded(
            child: Container(
              transform: Matrix4.translationValues(0, -24, 0),
              decoration: const BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24)),
              ),
              child: SingleChildScrollView(
                padding: const EdgeInsets.all(20),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    _buildSectionTitle("GROUP BASICS"),
                    const SizedBox(height: 16),
                    _buildTextField("Group Name", "e.g. Family Savings", _nameController),
                    const SizedBox(height: 16),
                    _buildTextField("Description", "What is this group for?", _descController, maxLines: 3),
                    const SizedBox(height: 24),
                    _buildSectionTitle("CONTRIBUTION DETAILS"),
                    const SizedBox(height: 16),
                    _buildTextField("Contribution Amount (₦)", "e.g. 50,000", _amountController, keyboardType: TextInputType.number),
                    const SizedBox(height: 16),
                    const Text("Contribution Frequency", style: TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF10315D), fontSize: 13)),
                    const SizedBox(height: 8),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 12),
                      decoration: BoxDecoration(border: Border.all(color: const Color(0xFFE0E0E0)), borderRadius: BorderRadius.circular(12)),
                      child: DropdownButtonHideUnderline(
                        child: DropdownButton<String>(
                          value: "Monthly",
                          isExpanded: true,
                          items: ["Weekly", "Bi-Weekly", "Monthly"].map((s) => DropdownMenuItem(value: s, child: Text(s))).toList(),
                          onChanged: (v) {},
                        ),
                      ),
                    ),
                    const SizedBox(height: 24),
                    _buildSectionTitle("PRIVACY"),
                    const SizedBox(height: 16),
                    Row(
                      children: ["Public", "Private"].map((t) => Expanded(
                        child: GestureDetector(
                          onTap: () => setState(() => _groupType = t),
                          child: Container(
                            margin: EdgeInsets.only(right: t == "Public" ? 12 : 0),
                            padding: const EdgeInsets.all(16),
                            decoration: BoxDecoration(
                              color: _groupType == t ? const Color(0xFF4361EE).withOpacity(0.05) : Colors.white,
                              border: Border.all(color: _groupType == t ? const Color(0xFF4361EE) : const Color(0xFFEDEFFA)),
                              borderRadius: BorderRadius.circular(12),
                            ),
                            child: Column(
                              children: [
                                Icon(t == "Public" ? LucideIcons.globe : LucideIcons.lock, color: _groupType == t ? const Color(0xFF4361EE) : Colors.grey),
                                const SizedBox(height: 8),
                                Text(t, style: TextStyle(fontWeight: FontWeight.bold, color: _groupType == t ? const Color(0xFF4361EE) : Colors.grey)),
                              ],
                            ),
                          ),
                        ),
                      )).toList(),
                    ),
                    const SizedBox(height: 40),
                    SizedBox(
                      width: double.infinity,
                      child: ElevatedButton(
                        onPressed: () => Navigator.pop(context),
                        style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF4361EE), shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)), padding: const EdgeInsets.symmetric(vertical: 16)),
                        child: const Text("Create Group", style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSectionTitle(String title) {
    return Text(title, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Color(0xFF9EA7B1), letterSpacing: 0.5));
  }

  Widget _buildTextField(String label, String hint, TextEditingController controller, {int maxLines = 1, TextInputType keyboardType = TextInputType.text}) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(label, style: const TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF10315D), fontSize: 13)),
        const SizedBox(height: 8),
        TextField(
          controller: controller,
          maxLines: maxLines,
          keyboardType: keyboardType,
          decoration: InputDecoration(
            hintText: hint,
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: Color(0xFFE0E0E0))),
            contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          ),
        ),
      ],
    );
  }
}
