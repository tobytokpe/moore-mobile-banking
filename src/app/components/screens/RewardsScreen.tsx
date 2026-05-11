import React from "react";
import { ArrowRight, Star, Download, Percent, UserPlus, Zap, ArrowDownLeft, Trophy } from "lucide-react";
import { useNavigate } from "react-router";
import { BgHeader } from "../BgHeader";

export const OFFERS = [
  { id: 1, slug: "cashback",      title: "Cashback",        subtitle: "Earn cash back on every eligible transaction",             icon: Percent,       color: "#4361EE" },
  { id: 2, slug: "refer-earn",    title: "Refer & Earn",    subtitle: "Invite friends and earn ₦500 per referral",                icon: UserPlus,      color: "#4361EE" },
  { id: 3, slug: "transact-earn", title: "Transact & Earn", subtitle: "Earn reward points on every transfer you make",            icon: Zap,           color: "#4361EE" },
  { id: 4, slug: "receive-earn",  title: "Receive & Earn",  subtitle: "Get rewarded each time money lands in your account",      icon: ArrowDownLeft, color: "#4361EE" },
  { id: 5, slug: "earn-moore",    title: "Earn Moore",      subtitle: "Earn a revenue share from every transaction your referrals make", icon: Trophy,  color: "#4361EE" },
];

export function RewardsScreen() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%" }}>
      {/* Header */}
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>
          <div style={{ marginBottom: 20, textAlign: "center" }}>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, fontWeight: 500, marginBottom: 4 }}>Total Rewards Earned</div>
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 30, marginBottom: 10, letterSpacing: -0.5 }}>₦3,450.00</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center" }}>
              <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "5px 14px", display: "flex", alignItems: "center", gap: 5 }}>
                <Star size={24} color="#FFD700" fill="#FFD700" />
                <span style={{ color: "#fff", fontSize: 11, fontWeight: 600 }}>2,450 Points</span>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "14px 8px", display: "flex", gap: 0 }}>
            {[
              { label: "This Month", value: "₦850" },
              { label: "Lifetime",   value: "₦12,400" },
              { label: "Rank",       value: "🥇 Gold" },
            ].map((s, i) => (
              <div key={s.label} style={{ flex: 1, textAlign: "center", borderRight: i < 2 ? "1px solid rgba(255,255,255,0.15)" : "none" }}>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{s.value}</div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 10, fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Withdraw pill */}
          <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}>
            <button
              style={{
                backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)",
                background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)",
                borderRadius: 18, padding: "4px 14px", display: "flex", alignItems: "center",
                gap: 5, cursor: "pointer", height: 28, fontFamily: "'Montserrat', sans-serif",
              }}
            >
              <Download size={16} color="#fff" strokeWidth={2} />
              <span style={{ color: "#fff", fontSize: 11, fontWeight: 500 }}>Withdraw Rewards</span>
            </button>
          </div>
        </div>
      </BgHeader>

      {/* White content */}
      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, position: "relative", zIndex: 10, padding: "20px 20px" }}>
        {/* Section label */}
        <div style={{ fontWeight: 600, fontSize: 11, color: "#9EA7B1", marginBottom: 4, letterSpacing: 0.5 }}>YOUR REWARDS</div>

        {/* Offers list */}
        <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
          {OFFERS.map((offer, i) => {
            const Icon = offer.icon;
            return (
              <div key={offer.id}>
                <div
                  onClick={() => navigate(`/rewards/${offer.slug}`)}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", cursor: "pointer" }}
                >
                  {/* Icon circle */}
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={22} color="#4361EE" strokeWidth={2} />
                  </div>

                  {/* Title + subtitle */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {offer.title}
                    </div>
                    <div style={{ marginTop: 3 }}>
                      <span style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {offer.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div style={{ display: "flex" }}>
                    <ArrowRight size={24} color="#CFD3D8" strokeWidth={2} />
                  </div>
                </div>
                {i < OFFERS.length - 1 && (
                  <div style={{ height: 1, background: "#F5F7FA", marginLeft: 72 }} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}