import React, { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Plus, Users, ChevronRight } from "lucide-react";
import { BgHeader } from "../BgHeader";
import { GROUPS_DATA } from "./chitFundData";

export function ChitFundScreen() {
  const navigate = useNavigate();
  const [groupTab, setGroupTab] = useState<"active" | "inactive">("active");

  const activeGroups   = GROUPS_DATA.filter(g => g.status === "active");
  const inactiveGroups = GROUPS_DATA.filter(g => g.status === "completed");
  const visibleGroups  = groupTab === "active" ? activeGroups : inactiveGroups;

  const totalBalance = activeGroups.reduce((s, g) => s + g.totalBalance, 0);
  const totalMembers = activeGroups.reduce((s, g) => s + g.filledSlots, 0);
  const nextPayout   = "15 Mar 2026";

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>
          {/* Nav */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <button
              onClick={() => navigate("/more")}
              style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
            >
              <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            </button>
            <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>Ajo (Chit Fund)</span>
            <button
              onClick={() => navigate("/chit-fund/new")}
              style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
            >
              <Plus size={24} color="#fff" strokeWidth={2} />
            </button>
          </div>

          {/* Summary card */}
          <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 22, padding: "18px 20px" }}>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 10, fontWeight: 600, letterSpacing: 0.5, marginBottom: 4 }}>TOTAL ACROSS ALL GROUPS</div>
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 30, marginBottom: 16, letterSpacing: -0.5 }}>
              ₦{totalBalance.toLocaleString()}.00
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
              <div style={{ flex: 1 }}>
                <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 9, fontWeight: 600, letterSpacing: 0.3 }}>ACTIVE GROUPS</div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 18, marginTop: 3 }}>{GROUPS_DATA.length}</div>
              </div>
              <div style={{ width: 1, height: 32, background: "rgba(255,255,255,0.2)" }} />
              <div style={{ flex: 1, paddingLeft: 16 }}>
                <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 9, fontWeight: 600, letterSpacing: 0.3 }}>TOTAL MEMBERS</div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 18, marginTop: 3 }}>{totalMembers}</div>
              </div>
              <div style={{ width: 1, height: 32, background: "rgba(255,255,255,0.2)" }} />
              <div style={{ flex: 1, paddingLeft: 16 }}>
                <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 9, fontWeight: 600, letterSpacing: 0.3 }}>NEXT PAYOUT</div>
                <div style={{ color: "#FFD700", fontWeight: 600, fontSize: 13, marginTop: 3 }}>{nextPayout}</div>
              </div>
            </div>
          </div>
        </div>
      </BgHeader>

      {/* White sheet */}
      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, flex: 1, paddingTop: 24, paddingBottom: 100, position: "relative", zIndex: 10 }}>

        {/* Section header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: 20, paddingRight: 20, marginBottom: 14 }}>
          <span style={{ fontWeight: 600, fontSize: 15, color: "#121212" }}>My Groups</span>
          <div style={{ background: "#EEF0FF", borderRadius: 20, padding: "4px 10px" }}>
            <span style={{ fontSize: 11, color: "#4361EE", fontWeight: 600 }}>{activeGroups.length} active</span>
          </div>
        </div>

        {/* Tab toggle */}
        <div style={{ paddingLeft: 16, paddingRight: 16, marginBottom: 16 }}>
          <div style={{ background: "#F4F6FF", borderRadius: 50, padding: 2, display: "flex", alignItems: "center" }}>
            {(["active", "inactive"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setGroupTab(tab)}
                style={{
                  flex: 1,
                  height: 32,
                  borderRadius: 25,
                  fontWeight: 500,
                  fontSize: 12,
                  background: groupTab === tab ? "#fff" : "transparent",
                  color: groupTab === tab ? "#3F46D6" : "#9EA7B1",
                  boxShadow: groupTab === tab ? "0 1px 2px rgba(0,0,0,0.16)" : "none",
                  fontFamily: "'Montserrat', sans-serif",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}{" "}
                <span style={{ opacity: 0.6 }}>
                  ({tab === "active" ? activeGroups.length : inactiveGroups.length})
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Groups list */}
        <div style={{ paddingLeft: 16, paddingRight: 16, marginBottom: 16 }}>
          {visibleGroups.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>🪣</div>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 6 }}>
                {groupTab === "active" ? "No active groups yet" : "No completed groups"}
              </div>
              <div style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400 }}>
                {groupTab === "active" ? "Tap + to create your first Ajo group" : "Completed groups will appear here"}
              </div>
            </div>
          ) : (
            <div style={{ background: "#fff", border: "1px solid #EDEFFA", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 8px rgba(67,97,238,0.04)" }}>
              {visibleGroups.map((group, i) => (
                <div key={group.id}>
                  <button
                    onClick={() => navigate(`/chit-fund/${group.id}`)}
                    style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: "transparent", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif", textAlign: "left" }}
                  >
                    {/* Icon */}
                    <div style={{ width: 46, height: 46, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Users size={22} color="#4361EE" strokeWidth={2} />
                    </div>

                    {/* Text */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                        <span style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{group.name}</span>
                        {group.isAdmin && (
                          <span style={{ background: "#EEF0FF", borderRadius: 20, padding: "2px 6px", fontSize: 9, color: "#4361EE", fontWeight: 600, flexShrink: 0 }}>Admin</span>
                        )}
                        {groupTab === "inactive" && (
                          <span style={{ background: "#F0F0F0", borderRadius: 20, padding: "2px 6px", fontSize: 9, color: "#9EA7B1", fontWeight: 600, flexShrink: 0 }}>Completed</span>
                        )}
                      </div>
                      <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginBottom: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {group.description}
                      </div>
                      <div style={{ fontSize: 11, color: groupTab === "inactive" ? "#9EA7B1" : "#4361EE", fontWeight: 600 }}>
                        ₦{group.amount.toLocaleString()}/{group.frequency === "Monthly" ? "mo" : "wk"} · {group.filledSlots} members
                      </div>
                    </div>

                    {/* Chevron */}
                    <div style={{ flexShrink: 0 }}>
                      <ChevronRight size={18} color="#CFD3D8" strokeWidth={2} />
                    </div>
                  </button>
                  {i < visibleGroups.length - 1 && <div style={{ height: 1, background: "#F5F7FA", marginLeft: 76 }} />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Create Group CTA */}
        <div style={{ paddingLeft: 16, paddingRight: 16 }}>
          <button
            onClick={() => navigate("/chit-fund/new")}
            style={{ width: "100%", background: "#fff", border: "1.5px dashed #4361EE", borderRadius: 20, padding: "18px 16px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer", fontFamily: "'Montserrat', sans-serif" }}
          >
            <div style={{ width: 46, height: 46, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Plus size={22} color="#4361EE" strokeWidth={2} />
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: "#4361EE" }}>Create New Group</div>
              <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>Start a new Ajo savings circle</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}