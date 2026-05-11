import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../core/widgets/bg_header.dart';

class GameItem {
  final String title, subtitle, tag;
  final IconData icon;
  final Color tagColor, tagBg;
  GameItem(this.title, this.subtitle, this.icon, this.tag, this.tagColor, this.tagBg);
}

class PlayerRanking {
  final int rank;
  final String name, points, badge;
  final bool isYou;
  PlayerRanking(this.rank, this.name, this.points, this.badge, {this.isYou = false});
}

class GamesScreen extends StatefulWidget {
  const GamesScreen({Key? key}) : super(key: key);

  @override
  State<GamesScreen> createState() => _GamesScreenState();
}

class _GamesScreenState extends State<GamesScreen> {
  String _activeSection = "games";

  static final List<GameItem> _games = [
    GameItem("Sport Games", "Predict match outcomes and win big", LucideIcons.zap, "Live", const Color(0xFF16A34A), const Color(0xFFDCFCE7)),
    GameItem("Ultimate Friend Challenge", "Challenge your friends and see who wins", LucideIcons.users, "Social", const Color(0xFF4361EE), const Color(0xFFEEF0FF)),
    GameItem("Transfer Trivia", "Answer finance questions to win cashback", LucideIcons.brain, "New", const Color(0xFF4361EE), const Color(0xFFEEF0FF)),
    GameItem("Spin & Win", "Spin the wheel for instant cash prizes", LucideIcons.rotateCw, "Hot", const Color(0xFFD97706), const Color(0xFFFEF3C7)),
  ];

  static final List<PlayerRanking> _leaderboard = [
    PlayerRanking(1, "Adewale O.", "₦48,200", "🥇"),
    PlayerRanking(2, "Ngozi E.", "₦36,100", "🥈"),
    PlayerRanking(3, "Emeka B.", "₦28,500", "🥉"),
    PlayerRanking(4, "You", "₦12,450", "⭐", isYou: true),
    PlayerRanking(5, "Funke A.", "₦10,200", "4"),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: CustomScrollView(
        slivers: [
          SliverToBoxAdapter(
            child: BgHeader(
              child: Padding(
                padding: const EdgeInsets.only(top: 52, bottom: 56, left: 20, right: 20),
                child: Column(
                  children: [
                    Column(
                      children: [
                        Text('Game Wallet Balance', style: TextStyle(color: Colors.white.withOpacity(0.65), fontSize: 12, fontWeight: FontWeight.w500)),
                        const SizedBox(height: 4),
                        const Text('₦12,450.00', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 30, letterSpacing: -0.5)),
                        const SizedBox(height: 10),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 5),
                          decoration: BoxDecoration(color: Colors.white.withOpacity(0.15), borderRadius: BorderRadius.circular(20)),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: const [
                              Icon(LucideIcons.trophy, color: Color(0xFFFFD700), size: 12),
                              SizedBox(width: 5),
                              Text('Rank #4', style: TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.w600)),
                            ],
                          ),
                        )
                      ],
                    ),
                    const SizedBox(height: 20),
                    Container(
                      padding: const EdgeInsets.symmetric(vertical: 14, horizontal: 8),
                      decoration: BoxDecoration(
                        color: Colors.black.withOpacity(0.15),
                        border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5),
                        borderRadius: BorderRadius.circular(18),
                      ),
                      child: Row(
                        children: [
                          Expanded(child: _buildStat('This Month', '₦4,200', true)),
                          Expanded(child: _buildStat('Total Wins', '24 🎯', true)),
                          Expanded(child: _buildStat('Streak', '🔥 5 days', false)),
                        ],
                      ),
                    ),
                    const SizedBox(height: 14),
                    Container(
                      height: 28,
                      padding: const EdgeInsets.symmetric(horizontal: 14),
                      decoration: BoxDecoration(
                        color: Colors.black.withOpacity(0.15),
                        border: Border.all(color: Colors.white.withOpacity(0.5), width: 0.5),
                        borderRadius: BorderRadius.circular(18),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: const [
                          Icon(LucideIcons.download, color: Colors.white, size: 11),
                          SizedBox(width: 5),
                          Text('Withdraw Winnings', style: TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.w500)),
                        ],
                      ),
                    )
                  ],
                ),
              ),
            ),
          ),
          SliverToBoxAdapter(
            child: Container(
              transform: Matrix4.translationValues(0.0, -24.0, 0.0),
              padding: const EdgeInsets.all(20),
              decoration: const BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.only(topLeft: Radius.circular(24), topRight: Radius.circular(24)),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    decoration: BoxDecoration(color: const Color(0xFFF4F6FF), borderRadius: BorderRadius.circular(50)),
                    padding: const EdgeInsets.all(2),
                    margin: const EdgeInsets.only(bottom: 20),
                    child: Row(
                      children: ["games", "leaderboard"].map((s) {
                        final isActive = _activeSection == s;
                        return Expanded(
                          child: GestureDetector(
                            onTap: () => setState(() => _activeSection = s),
                            child: Container(
                              height: 28,
                              alignment: Alignment.center,
                              decoration: BoxDecoration(
                                color: isActive ? Colors.white : Colors.transparent,
                                borderRadius: BorderRadius.circular(25),
                                boxShadow: isActive ? [BoxShadow(color: Colors.black.withOpacity(0.16), blurRadius: 2, offset: const Offset(0, 1))] : null,
                              ),
                              child: Text(
                                s == "games" ? "Games" : "Leaderboard",
                                style: TextStyle(fontWeight: FontWeight.w500, fontSize: 12, color: isActive ? const Color(0xFF3F46D6) : const Color(0xFF10315D)),
                              ),
                            ),
                          ),
                        );
                      }).toList(),
                    ),
                  ),
                  if (_activeSection == "games")
                    Container(
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(18),
                        border: Border.all(color: const Color(0xFFF0F0F0)),
                        boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 10, offset: const Offset(0, 2))],
                      ),
                      child: Column(
                        children: _games.asMap().entries.map((entry) {
                          final idx = entry.key;
                          final game = entry.value;
                          return Column(
                            children: [
                              InkWell(
                                onTap: () {},
                                borderRadius: BorderRadius.circular(18),
                                child: Padding(
                                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 13),
                                  child: Row(
                                    children: [
                                      Container(
                                        width: 44,
                                        height: 44,
                                        decoration: const BoxDecoration(color: Color(0xFFF4F6FF), shape: BoxShape.circle),
                                        alignment: Alignment.center,
                                        child: Icon(game.icon, color: const Color(0xFF4361EE), size: 22),
                                      ),
                                      const SizedBox(width: 12),
                                      Expanded(
                                        child: Column(
                                          crossAxisAlignment: CrossAxisAlignment.start,
                                          children: [
                                            Text(game.title, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Color(0xFF121212)), maxLines: 1, overflow: TextOverflow.ellipsis),
                                            const SizedBox(height: 3),
                                            Text(game.subtitle, style: const TextStyle(fontSize: 10, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w500), maxLines: 1, overflow: TextOverflow.ellipsis),
                                          ],
                                        ),
                                      ),
                                      const SizedBox(width: 6),
                                      Container(
                                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                                        decoration: BoxDecoration(color: game.tagBg, borderRadius: BorderRadius.circular(20)),
                                        child: Text(game.tag, style: TextStyle(fontSize: 9, fontWeight: FontWeight.w600, color: game.tagColor)),
                                      ),
                                      const SizedBox(width: 6),
                                      const Icon(LucideIcons.arrowRight, size: 24, color: Color(0xFFCFD3D8)),
                                    ],
                                  ),
                                ),
                              ),
                              if (idx < _games.length - 1)
                                Container(height: 1, color: const Color(0xFFF5F7FA), margin: const EdgeInsets.only(left: 72)),
                            ],
                          );
                        }).toList(),
                      ),
                    )
                  else
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Padding(
                          padding: EdgeInsets.only(bottom: 16),
                          child: Text('Top Players This Month 🏆', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 15, color: Color(0xFF121212))),
                        ),
                        ..._leaderboard.asMap().entries.map((entry) {
                          final idx = entry.key;
                          final player = entry.value;
                          return Column(
                            children: [
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 13),
                                decoration: BoxDecoration(
                                  color: player.isYou ? const Color(0xFFEEF0FF) : Colors.transparent,
                                  borderRadius: player.isYou ? BorderRadius.circular(14) : null,
                                ),
                                child: Row(
                                  children: [
                                    Text(player.badge, style: const TextStyle(fontSize: 24)),
                                    const SizedBox(width: 12),
                                    Expanded(
                                      child: Column(
                                        crossAxisAlignment: CrossAxisAlignment.start,
                                        children: [
                                          Row(
                                            children: [
                                              Text(player.name, style: TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: player.isYou ? const Color(0xFF3F46D6) : const Color(0xFF121212))),
                                              if (player.isYou) ...[
                                                const SizedBox(width: 4),
                                                Container(
                                                  padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1),
                                                  decoration: BoxDecoration(color: const Color(0xFFEEF0FF), borderRadius: BorderRadius.circular(6), border: Border.all(color: const Color(0xFFC7D2FE))),
                                                  child: const Text('You', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w500, color: Color(0xFF3F46D6))),
                                                ),
                                              ]
                                            ],
                                          ),
                                          const SizedBox(height: 2),
                                          Text('Rank #${player.rank}', style: const TextStyle(fontSize: 10, color: Color(0xFF9EA7B1), fontWeight: FontWeight.w400)),
                                        ],
                                      ),
                                    ),
                                    Text(player.points, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 14, color: Color(0xFF16A34A))),
                                  ],
                                ),
                              ),
                              if (idx < _leaderboard.length - 1 && !_leaderboard[idx].isYou)
                                Container(height: 1, color: const Color(0xFFF5F5F5), margin: const EdgeInsets.symmetric(horizontal: 12)),
                            ],
                          );
                        }).toList(),
                      ],
                    ),
                ],
              ),
            ),
          )
        ],
      ),
    );
  }

  Widget _buildStat(String label, String value, bool showBorder) {
    return Container(
      decoration: BoxDecoration(
        border: showBorder ? Border(right: BorderSide(color: Colors.white.withOpacity(0.15))) : null,
      ),
      child: Column(
        children: [
          Text(value, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 14)),
          Text(label, style: TextStyle(color: Colors.white.withOpacity(0.6), fontSize: 10, fontWeight: FontWeight.w500)),
        ],
      ),
    );
  }
}
