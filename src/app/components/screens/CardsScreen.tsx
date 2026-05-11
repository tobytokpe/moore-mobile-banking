import React, { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Eye, Lock, Settings, CreditCard, Plus, TrendingDown, Gift } from "lucide-react";
import { BgHeader } from "../BgHeader";

const CARDS = [
  {
    id: 1,
    type: "Virtual",
    number: "**** **** **** 4523",
    holder: "Oluwabunmi Adeyemi",
    expiry: "09/28",
    bg: "linear-gradient(135deg, #040738 0%, #1a1a8c 50%, #3F46D6 100%)",
    scheme: "Verve",
    balance: "₦250,000",
    currency: "NGN",
    chipColor: "#FFD700",
  },
  {
    id: 2,
    type: "Physical",
    number: "**** **** **** 7891",
    holder: "Oluwabunmi Adeyemi",
    expiry: "12/27",
    bg: "linear-gradient(135deg, #0d3b2e 0%, #166534 60%, #22c55e 100%)",
    scheme: "Mastercard",
    balance: "₦2,650,000",
    currency: "NGN",
    chipColor: "#FFA000",
  },
  {
    id: 3,
    type: "Dollar",
    number: "**** **** **** 2341",
    holder: "Oluwabunmi Adeyemi",
    expiry: "03/29",
    bg: "linear-gradient(135deg, #7c2d12 0%, #b91c1c 60%, #f97316 100%)",
    scheme: "Visa",
    balance: "$1,450",
    currency: "USD",
    chipColor: "#E0E0E0",
  },
];

const CARD_ACTIONS = [
  { icon: Eye, label: "View Details", color: "#3F46D6" },
  { icon: Lock, label: "Block Card", color: "#EF4444" },
  { icon: Settings, label: "Preference", color: "#F97316" },
  { icon: CreditCard, label: "Fund Card", color: "#16a34a" },
];

export function CardsScreen() {
  const navigate = useNavigate();
  const [activeCard, setActiveCard] = useState(0);
  const card = CARDS[activeCard];

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%" }}>
      {/* Header */}
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <button
              onClick={() => navigate("/more")}
              style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
            >
              <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            </button>
            <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>My Cards</span>
            <button style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}>
              <Plus size={24} color="#fff" strokeWidth={2} />
            </button>
          </div>

          {/* Card Visual */}
          <div>
            <div
              style={{
                background: card.bg,
                borderRadius: 24,
                padding: "22px 24px",
                height: 196,
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
              }}
            >
              {/* Decorative circles on card */}
              <div style={{ position: "absolute", top: -40, right: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
              <div style={{ position: "absolute", bottom: -50, left: -20, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />

              {/* Top row */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, position: "relative", zIndex: 2 }}>
                <span style={{ background: "rgba(255,255,255,0.18)", color: "#fff", fontSize: 10, fontWeight: 600, padding: "4px 12px", borderRadius: 8 }}>
                  {card.type} · {card.currency}
                </span>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 16, letterSpacing: 1 }}>{card.scheme}</span>
              </div>

              {/* Chip */}
              <div style={{ width: 34, height: 26, background: `linear-gradient(135deg, ${card.chipColor}, ${card.chipColor}AA)`, borderRadius: 5, marginBottom: 18, opacity: 0.9, position: "relative", zIndex: 2 }} />

              {/* Card Number */}
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 16, letterSpacing: 3, marginBottom: 16, position: "relative", zIndex: 2 }}>
                {card.number}
              </div>

              {/* Bottom row */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative", zIndex: 2 }}>
                <div>
                  <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 9, fontWeight: 600, marginBottom: 2, letterSpacing: 0.5 }}>CARD HOLDER</div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 11 }}>{card.holder}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 9, fontWeight: 600, marginBottom: 2, letterSpacing: 0.5 }}>EXPIRES</div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 11 }}>{card.expiry}</div>
                </div>
              </div>
            </div>

            {/* Pagination dots */}
            <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 16 }}>
              {CARDS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveCard(i)}
                  style={{ width: i === activeCard ? 22 : 7, height: 7, borderRadius: 3.5, background: i === activeCard ? "#fff" : "rgba(255,255,255,0.35)", transition: "all 0.25s", border: "none", cursor: "pointer" }}
                />
              ))}
            </div>
          </div>
        </div>
      </BgHeader>

      {/* White content */}
      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, position: "relative", zIndex: 10, padding: "20px 20px" }}>
        {/* Balance */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ color: "#9EA7B1", fontSize: 12, fontWeight: 500, marginBottom: 4 }}>Card Balance</div>
          <div style={{ color: "#121212", fontWeight: 600, fontSize: 28, letterSpacing: -0.5 }}>{card.balance}</div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 26 }}>
          {CARD_ACTIONS.map(({ icon: Icon, label, color }) => (
            <button key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, background: "transparent", border: "none", cursor: "pointer" }}>
              <div style={{ width: 54, height: 54, borderRadius: 18, background: color + "12", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${color}25` }}>
                <Icon size={24} color={color} strokeWidth={2} />
              </div>
              <span style={{ fontSize: 10, fontWeight: 600, color: "#424242", textAlign: "center", lineHeight: 1.2 }}>{label}</span>
            </button>
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "#F5F5F5", marginBottom: 20 }} />

        {/* Recent Transactions */}
        <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 14 }}>Card Transactions</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {[
            { name: "Netflix Subscription", date: "08 Mar 2026", amount: "-$15.99", positive: false, emoji: "🎬" },
            { name: "Amazon Purchase", date: "07 Mar 2026", amount: "-$45.00", positive: false, emoji: "🛒" },
            { name: "Cashback Reward", date: "05 Mar 2026", amount: "+₦1,200", positive: true, emoji: "💰" },
            { name: "POS Transaction", date: "03 Mar 2026", amount: "-₦12,500", positive: false, emoji: "🏪" },
          ].map((tx, i, arr) => (
            <div key={tx.name}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 0" }}>
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                  {tx.emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{tx.name}</div>
                  <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>{tx.date}</div>
                </div>
                <span style={{ fontWeight: 600, fontSize: 13, color: tx.positive ? "#16a34a" : "#EF4444" }}>{tx.amount}</span>
              </div>
              {i < arr.length - 1 && <div style={{ height: 1, background: "#F5F5F5" }} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}