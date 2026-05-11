import React, { useState } from "react";
import {
  Zap, Trophy, Users, Brain, RotateCw,
  ArrowRight, Download, ArrowLeft, ChevronDown, ChevronUp, Shield, Check, Clock, X,
} from "lucide-react";
import { BgHeader } from "../BgHeader";
import imgOnboarding from "figma:asset/17dc7f79d8b13388492474727215ac30daf4b22f.png";

/* ─────────────────────────── Types ─────────────────────────── */
type GameStep   = "list" | "sport" | "predict";
type MatchTab   = "Upcoming" | "Live" | "Predictions";
type OverlayStep = null | "confirm" | "success";

interface Team  { name: string; abbr: string; color: string; textColor: string; }
interface Match {
  id: string; home: Team; away: Team;
  date: string; day: string; time: string;
  stake: number; prize: string; players: number;
  status: "Open" | "Live" | "Closed";
}
interface League { name: string; matches: Match[]; }
interface Outcome { id: string; label: string; }

interface LiveMatch {
  id: string; league: string;
  home: Team; away: Team;
  homeScore: number; awayScore: number;
  minute: string; halfTime?: boolean;
  myPrediction?: string;
}

interface MyPrediction {
  id: string; league: string;
  home: Team; away: Team;
  date: string; myOutcome: string;
  stake: number; prize: string;
  result: "Won" | "Lost" | "Pending";
  winnings?: string; ref: string;
}

/* ─────────────────────────── Data ──────────────────────────── */
const GAMES = [
  { id: 1, title: "Sport Games",              subtitle: "Predict match outcomes and win big",     icon: Zap,    tag: "Live",   key: "sport"  },
  { id: 2, title: "Ultimate Friend Challenge", subtitle: "Challenge your friends and see who wins", icon: Users,  tag: "Social", key: null     },
  { id: 3, title: "Transfer Trivia",           subtitle: "Answer finance questions to win cashback", icon: Brain,  tag: "New",    key: null     },
  { id: 4, title: "Spin & Win",                subtitle: "Spin the wheel for instant cash prizes",  icon: RotateCw, tag: "Hot",  key: null     },
];

const LEADERBOARD = [
  { rank: 1, name: "Adewale O.",  points: "₦48,200", badge: "🥇" },
  { rank: 2, name: "Ngozi E.",    points: "₦36,100", badge: "🥈" },
  { rank: 3, name: "Emeka B.",    points: "₦28,500", badge: "🥉" },
  { rank: 4, name: "You",         points: "₦12,450", badge: "⭐", isYou: true },
  { rank: 5, name: "Funke A.",    points: "₦10,200", badge: "4" },
];

const LEAGUES: League[] = [
  {
    name: "Premier League",
    matches: [
      {
        id: "pl1",
        home:   { name: "Man United",  abbr: "MU",  color: "#DA291C", textColor: "#fff" },
        away:   { name: "Liverpool",   abbr: "LFC", color: "#C8102E", textColor: "#fff" },
        date: "17/01", day: "Saturday", time: "20:00",
        stake: 200, prize: "₦50,000", players: 1234, status: "Open",
      },
      {
        id: "pl2",
        home:   { name: "Arsenal",     abbr: "ARS", color: "#EF0107", textColor: "#fff" },
        away:   { name: "Chelsea",     abbr: "CFC", color: "#034694", textColor: "#fff" },
        date: "18/01", day: "Sunday",   time: "16:30",
        stake: 200, prize: "₦50,000", players: 987, status: "Open",
      },
    ],
  },
  {
    name: "La Liga",
    matches: [
      {
        id: "ll1",
        home:   { name: "Real Madrid", abbr: "RM",  color: "#1A1A3C", textColor: "#fff" },
        away:   { name: "Barcelona",   abbr: "FCB", color: "#A50044", textColor: "#fff" },
        date: "17/01", day: "Saturday", time: "21:00",
        stake: 200, prize: "₦50,000", players: 1234, status: "Open",
      },
    ],
  },
  {
    name: "Bundesliga",
    matches: [
      {
        id: "bl1",
        home:   { name: "Bayern Munich",       abbr: "FCB", color: "#DC052D", textColor: "#fff" },
        away:   { name: "Borussia Dortmund",   abbr: "BVB", color: "#FDE100", textColor: "#222" },
        date: "17/01", day: "Saturday", time: "17:30",
        stake: 200, prize: "₦50,000", players: 892, status: "Open",
      },
    ],
  },
];

const LIVE_MATCHES: LiveMatch[] = [
  {
    id: "lv1", league: "Premier League",
    home: { name: "Chelsea",    abbr: "CFC", color: "#034694", textColor: "#fff" },
    away: { name: "Man United", abbr: "MU",  color: "#DA291C", textColor: "#fff" },
    homeScore: 2, awayScore: 1, minute: "67'",
    myPrediction: "Chelsea to Win",
  },
  {
    id: "lv2", league: "La Liga",
    home: { name: "Real Madrid", abbr: "RM",  color: "#1A1A3C", textColor: "#fff" },
    away: { name: "Atlético",    abbr: "ATM", color: "#CB3524", textColor: "#fff" },
    homeScore: 0, awayScore: 0, minute: "45'+2", halfTime: true,
  },
];

const MY_PREDICTIONS: MyPrediction[] = [
  {
    id: "p1", league: "Premier League",
    home: { name: "Chelsea",    abbr: "CFC", color: "#034694", textColor: "#fff" },
    away: { name: "Man United", abbr: "MU",  color: "#DA291C", textColor: "#fff" },
    date: "Today · In Progress", myOutcome: "Chelsea to Win",
    stake: 200, prize: "₦50,000", result: "Pending",
    ref: "SCP-10294857",
  },
  {
    id: "p2", league: "Champions League",
    home: { name: "Barcelona", abbr: "FCB", color: "#A50044", textColor: "#fff" },
    away: { name: "Sevilla",   abbr: "SEV", color: "#C8102E", textColor: "#fff" },
    date: "14/01 · Full Time", myOutcome: "Barcelona to Win",
    stake: 200, prize: "₦50,000", result: "Won", winnings: "₦8,500",
    ref: "SCP-98237641",
  },
  {
    id: "p3", league: "Ligue 1",
    home: { name: "PSG",    abbr: "PSG", color: "#004170", textColor: "#fff" },
    away: { name: "Monaco", abbr: "ASM", color: "#D4AC6E", textColor: "#222" },
    date: "12/01 · Full Time", myOutcome: "PSG to Win",
    stake: 200, prize: "₦50,000", result: "Lost",
    ref: "SCP-77421093",
  },
  {
    id: "p4", league: "Premier League",
    home: { name: "Arsenal",   abbr: "ARS", color: "#EF0107", textColor: "#fff" },
    away: { name: "Tottenham", abbr: "THF", color: "#132257", textColor: "#fff" },
    date: "10/01 · Full Time", myOutcome: "Arsenal to Win",
    stake: 200, prize: "₦50,000", result: "Won", winnings: "₦6,200",
    ref: "SCP-44019283",
  },
  {
    id: "p5", league: "Bundesliga",
    home: { name: "Bayern Munich",    abbr: "FCB", color: "#DC052D", textColor: "#fff" },
    away: { name: "Bayer Leverkusen", abbr: "B04", color: "#E32221", textColor: "#fff" },
    date: "08/01 · Full Time", myOutcome: "Draw",
    stake: 200, prize: "₦50,000", result: "Lost",
    ref: "SCP-31100482",
  },
];

function getOutcomes(match: Match): Outcome[] {
  return [
    { id: "home_win",        label: `${match.home.name} to Win` },
    { id: "away_win",        label: `${match.away.name} to Win` },
    { id: "draw",            label: "Draw" },
    { id: "home_score_first", label: `${match.home.name} to Score First` },
    { id: "away_score_first", label: `${match.away.name} to Score First` },
  ];
}

/* ─────────────────────────── Sub-components ────────────────── */
function TeamBadge({ team, size = 40 }: { team: Team; size?: number }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: team.color, display: "flex", alignItems: "center",
      justifyContent: "center", flexShrink: 0,
      boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
    }}>
      <span style={{ color: team.textColor, fontWeight: 600, fontSize: Math.floor(size * 0.26), fontFamily: "'Montserrat', sans-serif", letterSpacing: -0.3 }}>
        {team.abbr.slice(0, 3)}
      </span>
    </div>
  );
}

function MatchMiniCard({ match }: { match: Match }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0", borderTop: "1px solid #F0F3FF", borderBottom: "1px solid #F0F3FF", marginBottom: 12 }}>
      <TeamBadge team={match.home} size={36} />
      <div style={{ flex: 1, textAlign: "center" }}>
        <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500 }}>{match.date}</div>
        <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 400 }}>{match.day}</div>
        <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{match.time}</div>
      </div>
      <TeamBadge team={match.away} size={36} />
    </div>
  );
}

function GameRulesCard({ expanded, onToggle }: { expanded: boolean; onToggle: () => void }) {
  return (
    <div
      onClick={onToggle}
      style={{ background: "#4361EE0F", border: "1px solid #4361EE22", borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", marginBottom: 16 }}
    >
      <div style={{ width: 34, height: 34, borderRadius: 10, background: "#4361EE", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Shield size={24} color="#fff" strokeWidth={2} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 13, color: "#4361EE" }}>Game Rules & Rewards</div>
        <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, marginTop: 1 }}>Tap to view details</div>
      </div>
      {expanded
        ? <ChevronUp size={24} color="#4361EE" strokeWidth={2} />
        : <ChevronDown size={24} color="#4361EE" strokeWidth={2} />}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN SCREEN
═══════════════════════════════════════════════════════════════ */
export function GamesScreen() {
  const [activeSection, setActiveSection]   = useState<"games" | "leaderboard">("games");
  const [gameStep, setGameStep]             = useState<GameStep>("list");
  const [matchTab, setMatchTab]             = useState<MatchTab>("Upcoming");
  const [selectedMatch, setSelectedMatch]   = useState<Match | null>(null);
  const [selectedOutcome, setSelectedOutcome] = useState<string | null>(null);
  const [overlay, setOverlay]               = useState<OverlayStep>(null);
  const [rulesExpanded, setRulesExpanded]   = useState(false);
  const [submittedRef]                      = useState(`SCP-${Math.floor(10000000 + Math.random() * 90000000)}`);

  const handleBack = () => {
    if (overlay) { setOverlay(null); return; }
    if (gameStep === "predict") { setGameStep("sport"); setSelectedMatch(null); setSelectedOutcome(null); }
    else if (gameStep === "sport") setGameStep("list");
  };

  const openPredict = (match: Match) => {
    setSelectedMatch(match);
    setSelectedOutcome(null);
    setRulesExpanded(false);
    setGameStep("predict");
  };

  const now = new Date();
  const submittedDate = `Submitted ${now.toLocaleString("en-US", { month: "short" })} ${now.getDate()}`;

  const selectedOutcomeLabel = selectedMatch && selectedOutcome
    ? getOutcomes(selectedMatch).find(o => o.id === selectedOutcome)?.label ?? ""
    : "";

  /* ── Determine prize for selected match ── */
  const matchPrize = selectedMatch?.prize ?? "₦0";

  /* ════════════════════════════════════════
     STEP: LIST (existing games list)
  ════════════════════════════════════════ */
  if (gameStep === "list") {
    return (
      <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%" }}>
        <BgHeader>
          <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>
            <div style={{ marginBottom: 20, textAlign: "center" }}>
              <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, fontWeight: 500, marginBottom: 4 }}>Game Wallet Balance</div>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 30, marginBottom: 10, letterSpacing: -0.5 }}>₦12,450.00</div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center" }}>
                <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "5px 14px", display: "flex", alignItems: "center", gap: 5 }}>
                  <Trophy size={12} color="#FFD700" fill="#FFD700" />
                  <span style={{ color: "#fff", fontSize: 11, fontWeight: 600 }}>Rank #4</span>
                </div>
              </div>
            </div>
            <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "14px 8px", display: "flex", gap: 0 }}>
              {[
                { label: "This Month", value: "₦4,200" },
                { label: "Total Wins",  value: "24 🎯"  },
                { label: "Streak",      value: "🔥 5 days" },
              ].map((s, i) => (
                <div key={s.label} style={{ flex: 1, textAlign: "center", borderRight: i < 2 ? "1px solid rgba(255,255,255,0.15)" : "none" }}>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{s.value}</div>
                  <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 10, fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}>
              <button style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "4px 14px", display: "flex", alignItems: "center", gap: 5, cursor: "pointer", height: 28, fontFamily: "'Montserrat', sans-serif" }}>
                <Download size={11} color="#fff" strokeWidth={2} />
                <span style={{ color: "#fff", fontSize: 11, fontWeight: 500 }}>Withdraw Winnings</span>
              </button>
            </div>
          </div>
        </BgHeader>

        <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, position: "relative", zIndex: 10, padding: "20px 20px" }}>
          {/* Section Toggle */}
          <div style={{ background: "#F4F6FF", borderRadius: 50, padding: 2, display: "flex", alignItems: "center", marginBottom: 20 }}>
            {["games", "leaderboard"].map((s) => (
              <button
                key={s}
                onClick={() => setActiveSection(s as "games" | "leaderboard")}
                style={{ flex: 1, height: 28, borderRadius: 25, fontWeight: 500, fontSize: 12, background: activeSection === s ? "#fff" : "#F4F6FF", color: activeSection === s ? "#3F46D6" : "#10315D", boxShadow: activeSection === s ? "0px 1px 2px 0px rgba(0,0,0,0.16)" : "none", textTransform: "capitalize", fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer", transition: "all 0.2s" }}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>

          {activeSection === "games" ? (
            <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
              {GAMES.map((game, i) => {
                const Icon = game.icon;
                return (
                  <div key={game.id}>
                    <div
                      onClick={() => game.key === "sport" && setGameStep("sport")}
                      style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", cursor: game.key ? "pointer" : "default" }}
                    >
                      {/* Icon circle */}
                      <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Icon size={22} color="#4361EE" strokeWidth={2} />
                      </div>

                      {/* Title + subtitle */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {game.title}
                        </div>
                        <div style={{ marginTop: 3 }}>
                          <span style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {game.subtitle}
                          </span>
                        </div>
                      </div>

                      {/* Tag + Arrow */}
                      <div style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 6 }}>
                        <div style={{ background: game.tag === "Live" ? "#DCFCE7" : game.tag === "Hot" ? "#FEF3C7" : "#EEF0FF", borderRadius: 20, padding: "2px 8px" }}>
                          <span style={{ fontSize: 9, fontWeight: 600, color: game.tag === "Live" ? "#16a34a" : game.tag === "Hot" ? "#D97706" : "#4361EE" }}>{game.tag}</span>
                        </div>
                        <div style={{ display: "flex" }}><ArrowRight size={24} color="#CFD3D8" strokeWidth={2} /></div>
                      </div>
                    </div>
                    {i < GAMES.length - 1 && <div style={{ height: 1, background: "#F5F7FA", marginLeft: 72 }} />}
                  </div>
                );
              })}
            </div>
          ) : (
            <div>
              <div style={{ fontWeight: 600, fontSize: 15, color: "#121212", marginBottom: 16 }}>Top Players This Month 🏆</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {LEADERBOARD.map((player, i) => (
                  <div key={player.rank}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 12px", background: player.isYou ? "#EEF0FF" : "transparent", borderRadius: player.isYou ? 14 : 0 }}>
                      <span style={{ fontSize: 24 }}>{player.badge}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 13, color: player.isYou ? "#3F46D6" : "#121212" }}>
                          {player.name}{" "}
                          {player.isYou && <span style={{ fontSize: 10, fontWeight: 500, color: "#3F46D6", background: "#EEF0FF", padding: "1px 6px", borderRadius: 6, border: "1px solid #C7D2FE" }}>You</span>}
                        </div>
                        <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>Rank #{player.rank}</div>
                      </div>
                      <span style={{ fontWeight: 600, fontSize: 14, color: "#16a34a" }}>{player.points}</span>
                    </div>
                    {i < LEADERBOARD.length - 1 && !LEADERBOARD[i].isYou && <div style={{ height: 1, background: "#F5F5F5", margin: "0 12px" }} />}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ════════════════════════════════════════
     STEP: SPORT GAMES LANDING
  ════════════════════════════════════════ */
  if (gameStep === "sport") {
    return (
      <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>
        <BgHeader>
          <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>
            {/* Nav row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
              <button onClick={handleBack} style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}>
                <ArrowLeft size={24} color="#fff" strokeWidth={2} />
              </button>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ background: "#F4F6FF", borderRadius: 6, width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontWeight: 900, fontSize: 11, color: "#4361EE" }}>m</span>
                </div>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>Moore</span>
              </div>
            </div>

            {/* Title block */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 22, lineHeight: "1.2", marginBottom: 4 }}>Sport Games</div>
              <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, fontWeight: 500 }}>Predict & Win Big</div>
            </div>

            {/* Stats row frosted card */}
            <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "12px 8px", display: "flex", alignItems: "center", gap: 0 }}>
              <div style={{ flex: 1, textAlign: "center", borderRight: "1px solid rgba(255,255,255,0.15)", paddingRight: 8 }}>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 9, fontWeight: 500, marginBottom: 2 }}>Total Winnings</div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>₦0.00</div>
              </div>
              <div style={{ flex: 1, textAlign: "center", borderRight: "1px solid rgba(255,255,255,0.15)", padding: "0 8px" }}>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 9, fontWeight: 500, marginBottom: 2 }}>Total Staked</div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>₦1.1k</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 8, fontWeight: 400 }}>5 predictions</div>
              </div>
              <div style={{ flex: 1, textAlign: "center", paddingLeft: 8 }}>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 9, fontWeight: 500, marginBottom: 2 }}>Cashback</div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>₦50</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 8, fontWeight: 400 }}>From losses</div>
              </div>
            </div>
          </div>
        </BgHeader>

        {/* White content */}
        <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, position: "relative", zIndex: 10, flex: 1, padding: "20px 20px 100px" }}>

          {/* Game Rules & Rewards */}
          <GameRulesCard expanded={rulesExpanded} onToggle={() => setRulesExpanded(v => !v)} />
          {rulesExpanded && (
            <div style={{ background: "#F4F6FF", borderRadius: 12, padding: "12px 14px", marginTop: -8, marginBottom: 16, fontSize: 11, color: "#424242", lineHeight: 1.7, fontWeight: 400 }}>
              <div style={{ fontWeight: 600, color: "#10315D", marginBottom: 6, fontSize: 12 }}>How It Works</div>
              • Stake ₦200 per prediction<br />
              • Pick the correct outcome to win the prize pool<br />
              • 5% cashback on all losses<br />
              • Winnings credited instantly after match ends
            </div>
          )}

          {/* Match tabs */}
          <div style={{ background: "#F4F6FF", borderRadius: 50, padding: 2, display: "flex", alignItems: "center", marginBottom: 20 }}>
            {(["Upcoming", "Live", "Predictions"] as MatchTab[]).map((t) => (
              <button
                key={t}
                onClick={() => setMatchTab(t)}
                style={{ flex: 1, height: 28, borderRadius: 25, fontWeight: 500, fontSize: 11, background: matchTab === t ? "#fff" : "#F4F6FF", color: matchTab === t ? "#3F46D6" : "#10315D", boxShadow: matchTab === t ? "0px 1px 2px 0px rgba(0,0,0,0.16)" : "none", fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}
              >
                {t === "Live" && (
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#EF4444", flexShrink: 0, boxShadow: matchTab === "Live" ? "0 0 0 2px rgba(239,68,68,0.25)" : "none" }} />
                )}
                {t}
                {t === "Predictions" && (
                  <div style={{ background: matchTab === "Predictions" ? "#4361EE" : "#C4C9D4", borderRadius: 20, minWidth: 14, height: 14, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 4px" }}>
                    <span style={{ fontSize: 8, fontWeight: 600, color: "#fff", lineHeight: 1 }}>5</span>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* League match cards */}
          {matchTab === "Upcoming" && LEAGUES.map(league => (
            <div key={league.name} style={{ marginBottom: 20 }}>
              {/* League header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontWeight: 600, fontSize: 12, color: "#10315D" }}>{league.name}</span>
                <div style={{ background: "#DCFCE7", borderRadius: 20, padding: "2px 10px" }}>
                  <span style={{ fontSize: 9, fontWeight: 600, color: "#16a34a" }}>Open</span>
                </div>
              </div>

              {league.matches.map(match => (
                <div
                  key={match.id}
                  style={{ border: "1px solid #EDEFFA", borderRadius: 18, padding: "16px 16px 14px", marginBottom: 10, background: "#FAFBFF" }}
                >
                  {/* Teams row */}
                  <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
                    {/* Home */}
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                      <TeamBadge team={match.home} size={40} />
                      <span style={{ fontSize: 10, fontWeight: 600, color: "#121212", textAlign: "center" }}>{match.home.name}</span>
                    </div>

                    {/* Centre info */}
                    <div style={{ flex: 1, textAlign: "center" }}>
                      <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 400 }}>{match.date}</div>
                      <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 400, marginBottom: 2 }}>{match.day}</div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "#121212" }}>{match.time}</div>
                    </div>

                    {/* Away */}
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                      <TeamBadge team={match.away} size={40} />
                      <span style={{ fontSize: 10, fontWeight: 600, color: "#121212", textAlign: "center" }}>{match.away.name}</span>
                    </div>
                  </div>

                  {/* Stats row */}
                  <div style={{ display: "flex", alignItems: "center", borderTop: "1px solid #EDEFFA", paddingTop: 10, marginBottom: 12 }}>
                    <div style={{ flex: 1, textAlign: "center" }}>
                      <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 400 }}>Stake</div>
                      <div style={{ fontWeight: 600, fontSize: 12, color: "#10315D" }}>₦{match.stake.toLocaleString()}</div>
                    </div>
                    <div style={{ width: 1, height: 24, background: "#EDEFFA" }} />
                    <div style={{ flex: 1, textAlign: "center" }}>
                      <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 400 }}>Prize</div>
                      <div style={{ fontWeight: 600, fontSize: 12, color: "#16a34a" }}>{match.prize}</div>
                    </div>
                    <div style={{ width: 1, height: 24, background: "#EDEFFA" }} />
                    <div style={{ flex: 1, textAlign: "center" }}>
                      <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 400 }}>Players</div>
                      <div style={{ fontWeight: 600, fontSize: 12, color: "#10315D" }}>{match.players.toLocaleString()}</div>
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => openPredict(match)}
                    style={{ width: "100%", height: 40, background: "transparent", border: "1.5px solid #4361EE", borderRadius: 10, color: "#4361EE", fontWeight: 600, fontSize: 13, fontFamily: "'Montserrat', sans-serif", cursor: "pointer", transition: "all 0.2s" }}
                  >
                    Make Prediction
                  </button>
                </div>
              ))}
            </div>
          ))}

          {matchTab === "Live" && (
            <div>
              {/* Live banner */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#EF4444", boxShadow: "0 0 0 3px rgba(239,68,68,0.22)" }} />
                  <span style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>Live Now</span>
                </div>
                <span style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400 }}>{LIVE_MATCHES.length} matches in progress</span>
              </div>

              {LIVE_MATCHES.map(lm => {
                const homeWinning = lm.homeScore > lm.awayScore;
                const awayWinning = lm.awayScore > lm.homeScore;
                const isDraw      = lm.homeScore === lm.awayScore;
                return (
                  <div key={lm.id} style={{ border: "1.5px solid #EDEFFA", borderRadius: 18, marginBottom: 14, overflow: "hidden", background: "#FAFBFF" }}>
                    {/* League + minute row */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px 0" }}>
                      <span style={{ fontSize: 10, fontWeight: 600, color: "#9EA7B1" }}>{lm.league}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        {lm.halfTime && (
                          <div style={{ background: "#FEF3C7", borderRadius: 20, padding: "2px 8px" }}>
                            <span style={{ fontSize: 9, fontWeight: 600, color: "#D97706" }}>Half Time</span>
                          </div>
                        )}
                        <div style={{ display: "flex", alignItems: "center", gap: 4, background: "#FEE2E2", borderRadius: 20, padding: "2px 8px" }}>
                          <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#EF4444" }} />
                          <span style={{ fontSize: 9, fontWeight: 600, color: "#EF4444" }}>{lm.minute}</span>
                        </div>
                      </div>
                    </div>

                    {/* Teams + score */}
                    <div style={{ display: "flex", alignItems: "center", padding: "14px 14px 12px" }}>
                      {/* Home */}
                      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                        <TeamBadge team={lm.home} size={38} />
                        <span style={{ fontSize: 10, fontWeight: 600, color: homeWinning ? "#121212" : "#9EA7B1", textAlign: "center" }}>{lm.home.name}</span>
                      </div>

                      {/* Score */}
                      <div style={{ flex: 1.2, textAlign: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                          <span style={{ fontWeight: 600, fontSize: 28, color: homeWinning ? "#121212" : isDraw ? "#10315D" : "#C4C9D4", lineHeight: 1 }}>{lm.homeScore}</span>
                          <span style={{ fontWeight: 500, fontSize: 18, color: "#C4C9D4", lineHeight: 1 }}>–</span>
                          <span style={{ fontWeight: 600, fontSize: 28, color: awayWinning ? "#121212" : isDraw ? "#10315D" : "#C4C9D4", lineHeight: 1 }}>{lm.awayScore}</span>
                        </div>
                        {isDraw && (
                          <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>Draw</div>
                        )}
                      </div>

                      {/* Away */}
                      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                        <TeamBadge team={lm.away} size={38} />
                        <span style={{ fontSize: 10, fontWeight: 600, color: awayWinning ? "#121212" : "#9EA7B1", textAlign: "center" }}>{lm.away.name}</span>
                      </div>
                    </div>

                    {/* Footer: tracking or closed */}
                    <div style={{ background: lm.myPrediction ? "#F0F3FF" : "#F9FAFB", borderTop: "1px solid #EDEFFA", padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      {lm.myPrediction ? (
                        <>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#4361EE18", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <Check size={10} color="#4361EE" strokeWidth={2.5} />
                            </div>
                            <span style={{ fontSize: 10, fontWeight: 500, color: "#6B7A99" }}>Your pick:</span>
                            <span style={{ fontSize: 10, fontWeight: 600, color: "#4361EE" }}>{lm.myPrediction}</span>
                          </div>
                          <div style={{ background: "#4361EE18", borderRadius: 20, padding: "3px 10px" }}>
                            <span style={{ fontSize: 9, fontWeight: 600, color: "#4361EE" }}>Tracking</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                            <X size={11} color="#9EA7B1" strokeWidth={2} />
                            <span style={{ fontSize: 10, fontWeight: 500, color: "#9EA7B1" }}>Predictions closed</span>
                          </div>
                          <span style={{ fontSize: 10, fontWeight: 400, color: "#C4C9D4" }}>You didn't predict</span>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {matchTab === "Predictions" && (
            <div>
              {/* Summary strip */}
              <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
                {[
                  { label: "Total Staked", value: "₦1,000", color: "#10315D" },
                  { label: "Won",          value: "₦14,700", color: "#16a34a" },
                  { label: "Lost",         value: "₦400",    color: "#EF4444" },
                ].map(s => (
                  <div key={s.label} style={{ flex: 1, background: "#F4F6FF", borderRadius: 12, padding: "10px 8px", textAlign: "center", border: "1px solid #EDEFFA" }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: s.color }}>{s.value}</div>
                    <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Prediction cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {MY_PREDICTIONS.map(p => {
                  const rm = p.result === "Won"
                    ? { bg: "#ECFDF5", border: "#BBF7D0", color: "#16a34a", icon: <Check size={10} color="#16a34a" strokeWidth={2.5} />, label: "Won" }
                    : p.result === "Lost"
                    ? { bg: "#FEF2F2", border: "#FECACA", color: "#EF4444", icon: <X size={10} color="#EF4444" strokeWidth={2.5} />, label: "Lost" }
                    : { bg: "#FFFBEB", border: "#FDE68A", color: "#D97706", icon: <Clock size={10} color="#D97706" strokeWidth={2} />, label: "Pending" };

                  return (
                    <div key={p.id} style={{ border: "1px solid #EDEFFA", borderRadius: 18, overflow: "hidden", background: "#FAFBFF" }}>
                      {/* League + result badge */}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px 0" }}>
                        <span style={{ fontSize: 10, fontWeight: 600, color: "#9EA7B1" }}>{p.league}</span>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, background: rm.bg, borderRadius: 20, padding: "3px 8px", border: `1px solid ${rm.border}` }}>
                          {rm.icon}
                          <span style={{ fontSize: 9, fontWeight: 600, color: rm.color, marginLeft: 3 }}>{rm.label}</span>
                        </div>
                      </div>

                      {/* Teams */}
                      <div style={{ display: "flex", alignItems: "center", padding: "12px 14px 10px" }}>
                        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 7 }}>
                          <TeamBadge team={p.home} size={28} />
                          <span style={{ fontSize: 11, fontWeight: 600, color: "#121212" }}>{p.home.name}</span>
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600, color: "#C4C9D4", padding: "0 6px" }}>vs</span>
                        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 7 }}>
                          <span style={{ fontSize: 11, fontWeight: 600, color: "#121212", textAlign: "right" }}>{p.away.name}</span>
                          <TeamBadge team={p.away} size={28} />
                        </div>
                      </div>

                      {/* Stats footer */}
                      <div style={{ background: "#F4F6FF", borderTop: "1px solid #EDEFFA", padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 400, marginBottom: 2 }}>Your pick</div>
                          <div style={{ fontSize: 11, fontWeight: 600, color: "#10315D", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.myOutcome}</div>
                        </div>
                        <div style={{ textAlign: "center", flexShrink: 0 }}>
                          <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 400, marginBottom: 2 }}>Stake</div>
                          <div style={{ fontSize: 11, fontWeight: 600, color: "#10315D" }}>₦{p.stake.toLocaleString()}</div>
                        </div>
                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                          {p.result === "Won" ? (
                            <>
                              <div style={{ fontSize: 9, color: "#16a34a", fontWeight: 400, marginBottom: 2 }}>Winnings</div>
                              <div style={{ fontSize: 11, fontWeight: 600, color: "#16a34a" }}>{p.winnings}</div>
                            </>
                          ) : p.result === "Lost" ? (
                            <>
                              <div style={{ fontSize: 9, color: "#EF4444", fontWeight: 400, marginBottom: 2 }}>5% Back</div>
                              <div style={{ fontSize: 11, fontWeight: 600, color: "#EF4444" }}>₦{Math.round(p.stake * 0.05)}</div>
                            </>
                          ) : (
                            <>
                              <div style={{ fontSize: 9, color: "#D97706", fontWeight: 400, marginBottom: 2 }}>Prize</div>
                              <div style={{ fontSize: 11, fontWeight: 600, color: "#D97706" }}>{p.prize}</div>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Ref + date */}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "7px 14px" }}>
                        <span style={{ fontSize: 9, color: "#C4C9D4", fontWeight: 400 }}>{p.date}</span>
                        <span style={{ fontSize: 9, color: "#C4C9D4", fontWeight: 400 }}>{p.ref}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ════════════════════════════════════════
     STEP: PREDICT (outcome selection)
  ════════════════════════════════════════ */
  if (gameStep === "predict" && selectedMatch) {
    const match    = selectedMatch;
    const outcomes = getOutcomes(match);

    return (
      <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>

        {/* Header */}
        <BgHeader>
          <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <button onClick={handleBack} style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}>
                <ArrowLeft size={24} color="#fff" strokeWidth={2} />
              </button>
              <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>Predict</span>
              <div style={{ width: 34 }} />
            </div>

            {/* Match frosted card */}
            <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "14px 20px" }}>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", fontWeight: 500, marginBottom: 10, textAlign: "center" }}>{LEAGUES.find(l => l.matches.some(m => m.id === match.id))?.name}</div>
              <div style={{ display: "flex", alignItems: "center" }}>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                  <TeamBadge team={match.home} size={36} />
                  <span style={{ fontSize: 10, fontWeight: 600, color: "#fff" }}>{match.home.name}</span>
                </div>
                <div style={{ flex: 1, textAlign: "center" }}>
                  <div style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", fontWeight: 400 }}>{match.date}</div>
                  <div style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", fontWeight: 400 }}>{match.day}</div>
                  <div style={{ fontWeight: 600, fontSize: 15, color: "#fff" }}>{match.time}</div>
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                  <TeamBadge team={match.away} size={36} />
                  <span style={{ fontSize: 10, fontWeight: 600, color: "#fff" }}>{match.away.name}</span>
                </div>
              </div>
            </div>
          </div>
        </BgHeader>

        {/* White content */}
        <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, position: "relative", zIndex: 10, flex: 1, padding: "20px 20px 40px" }}>

          {/* Game Rules & Rewards */}
          <GameRulesCard expanded={rulesExpanded} onToggle={() => setRulesExpanded(v => !v)} />
          {rulesExpanded && (
            <div style={{ background: "#F4F6FF", borderRadius: 12, padding: "12px 14px", marginTop: -8, marginBottom: 16, fontSize: 11, color: "#424242", lineHeight: 1.7, fontWeight: 400 }}>
              • Stake ₦{match.stake} per prediction<br />
              • Pick the correct outcome to win the prize pool<br />
              • 5% cashback on all losses<br />
              • Winnings credited instantly after match ends
            </div>
          )}

          {/* Select label */}
          <div style={{ fontWeight: 600, fontSize: 14, color: "#10315D", marginBottom: 12 }}>Select</div>

          {/* Outcome options */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {outcomes.map((o, i) => (
              <div key={o.id}>
                <button
                  onClick={() => setSelectedOutcome(o.id)}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "15px 0", background: "transparent", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif", textAlign: "left" }}
                >
                  {/* Radio */}
                  <div style={{ width: 20, height: 20, borderRadius: "50%", border: selectedOutcome === o.id ? "2px solid #4361EE" : "2px solid #D0D5DD", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "border 0.15s" }}>
                    {selectedOutcome === o.id && <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#4361EE" }} />}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: selectedOutcome === o.id ? 600 : 500, color: selectedOutcome === o.id ? "#4361EE" : "#424242", transition: "color 0.15s" }}>
                    {o.label}
                  </span>
                </button>
                {i < outcomes.length - 1 && <div style={{ height: 1, background: "#F5F5F5", marginLeft: 34 }} />}
              </div>
            ))}
          </div>

          {/* Submit button */}
          <div style={{ marginTop: 20 }}>
            <button
              onClick={() => { if (selectedOutcome) setOverlay("confirm"); }}
              disabled={!selectedOutcome}
              style={{ width: "100%", height: 48, background: selectedOutcome ? "#4361EE" : "#D0D5DD", color: "#fff", borderRadius: 12, fontWeight: 600, fontSize: 15, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: selectedOutcome ? "pointer" : "not-allowed", transition: "background 0.2s", boxShadow: selectedOutcome ? "0px 4px 15px rgba(67,97,238,0.25)" : "none" }}
            >
              Submit Prediction (₦{match.stake.toLocaleString()})
            </button>
          </div>
        </div>

        {/* ── Confirm overlay ── */}
        {overlay === "confirm" && (
          <div
            style={{ position: "absolute", inset: 0, zIndex: 50, background: "rgba(4,7,56,0.55)", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}
            onClick={() => setOverlay(null)}
          >
            <div
              style={{ background: "#fff", borderRadius: "24px 24px 0 0", padding: "0 20px 40px", boxShadow: "0 -8px 40px rgba(0,0,0,0.18)" }}
              onClick={e => e.stopPropagation()}
            >
              <div style={{ display: "flex", justifyContent: "center", paddingTop: 10, marginBottom: 20 }}>
                <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E5E7EB" }} />
              </div>

              {/* Icon */}
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: "#EEF0FF", border: "1.5px solid #4361EE30", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Shield size={24} color="#4361EE" strokeWidth={2} />
                </div>
              </div>

              <div style={{ textAlign: "center", marginBottom: 4 }}>
                <div style={{ fontWeight: 600, fontSize: 18, color: "#121212" }}>Confirm Prediction</div>
              </div>
              <div style={{ textAlign: "center", fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginBottom: 20 }}>
                Please review your prediction before submitting
              </div>

              {/* Match mini card */}
              <MatchMiniCard match={match} />

              {/* Details */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500 }}>Your Prediction</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#10315D" }}>{selectedOutcomeLabel}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 14, borderBottom: "1px solid #F0F3FF", marginBottom: 14 }}>
                <span style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500 }}>Stake</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#10315D" }}>₦{match.stake.toLocaleString()}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ECFDF5", borderRadius: 10, padding: "10px 14px", marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Trophy size={14} color="#16a34a" strokeWidth={2} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#16a34a" }}>Prize</span>
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#16a34a" }}>{matchPrize}</span>
              </div>

              <button
                onClick={() => setOverlay("success")}
                style={{ width: "100%", height: 48, background: "#4361EE", color: "#fff", borderRadius: 12, fontWeight: 600, fontSize: 15, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer", boxShadow: "0px 4px 15px rgba(67,97,238,0.25)", marginBottom: 14 }}
              >
                Confirm
              </button>
              <button
                onClick={() => setOverlay(null)}
                style={{ width: "100%", background: "transparent", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif" }}
              >
                <span style={{ color: "#4361EE", fontSize: 14, fontWeight: 600 }}>Cancel</span>
              </button>
            </div>
          </div>
        )}

        {/* ── Success overlay ── */}
        {overlay === "success" && (
          <div style={{ position: "absolute", inset: 0, zIndex: 50, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            <img src={imgOnboarding} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(2px)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", inset: 0, background: "rgba(4,7,56,0.62)", pointerEvents: "none" }} />
            <div style={{ position: "relative", zIndex: 1, background: "#fff", borderRadius: "24px 24px 0 0", padding: "0 20px 44px", boxShadow: "0 -8px 40px rgba(0,0,0,0.22)" }}>
              <div style={{ display: "flex", justifyContent: "center", paddingTop: 10, marginBottom: 8 }}>
                <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E5E7EB" }} />
              </div>

              <div style={{ fontSize: 52, textAlign: "center", lineHeight: 1, marginBottom: 10 }}>😊</div>

              <div style={{ textAlign: "center", marginBottom: 4 }}>
                <div style={{ fontWeight: 600, fontSize: 18, color: "#121212" }}>Prediction Submitted!</div>
              </div>
              <div style={{ textAlign: "center", fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginBottom: 18 }}>
                Your prediction has been successfully recorded
              </div>

              {/* Summary card */}
              <div style={{ background: "#F4F6FF", borderRadius: 18, padding: "16px", marginBottom: 16, border: "1px solid #ECF0FF" }}>
                {/* Teams */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #E5E7EB" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <TeamBadge team={match.home} size={30} />
                    <span style={{ fontSize: 9, fontWeight: 600, color: "#10315D" }}>{match.home.name}</span>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 400 }}>{match.date}</div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{match.time}</div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <TeamBadge team={match.away} size={30} />
                    <span style={{ fontSize: 9, fontWeight: 600, color: "#10315D" }}>{match.away.name}</span>
                  </div>
                </div>

                {[
                  { label: "Your Prediction", value: selectedOutcomeLabel },
                  { label: "Stake",            value: `₦${match.stake.toLocaleString()}` },
                ].map((row, i, arr) => (
                  <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: i < arr.length - 1 ? "1px solid #EDEFFA" : "none" }}>
                    <span style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500 }}>{row.label}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#10315D" }}>{row.value}</span>
                  </div>
                ))}

                {/* Prize row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderTop: "1px solid #EDEFFA" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <Trophy size={12} color="#16a34a" strokeWidth={2} />
                    <span style={{ fontSize: 11, color: "#16a34a", fontWeight: 600 }}>Prize</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#16a34a" }}>{matchPrize}</span>
                </div>

                {/* Ref row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, marginTop: 4, borderTop: "1px solid #EDEFFA" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Check size={11} color="#9EA7B1" strokeWidth={2} />
                    <span style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400 }}>{submittedDate}</span>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 500, color: "#9EA7B1" }}>{submittedRef}</span>
                </div>
              </div>

              <button
                onClick={() => { setOverlay(null); setGameStep("sport"); setSelectedMatch(null); setSelectedOutcome(null); }}
                style={{ width: "100%", height: 48, background: "#4361EE", color: "#fff", borderRadius: 12, fontWeight: 600, fontSize: 15, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer", boxShadow: "0px 4px 15px rgba(67,97,238,0.25)" }}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}