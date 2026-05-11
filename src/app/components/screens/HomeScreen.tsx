import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Search, MoreVertical, Eye, EyeOff, X, ArrowRight, Sparkles, ArrowDownLeft, ArrowUpRight, Image as ImageIcon, ArrowLeft, Copy, Check, Building2, Smartphone, ChevronRight } from "lucide-react";
import imgOnboarding from "figma:asset/17dc7f79d8b13388492474727215ac30daf4b22f.png";
import svgPaths from "../../../imports/svg-v66fdp3rz7";
import { BgHeader } from "../BgHeader";
import { useBackground } from "../../contexts/BackgroundContext";

const CATEGORY_COLORS: Record<string, string> = {
  Transfer:     "#4361EE",
  Bills:        "#4361EE",
  Income:       "#4361EE",
  Shopping:     "#4361EE",
  Subscription: "#4361EE",
  Rewards:      "#4361EE",
  Savings:      "#4361EE",
  Transport:    "#4361EE",
  Food:         "#4361EE",
};

const TRANSACTIONS = [
  { id: 1, name: "Timothy Campbell",  amount: "+₦150,000.00", type: "credit" as const, category: "Transfer",  date: "12 Sep 2023", initials: "TC", color: "#4361EE" },
  { id: 2, name: "Samuel Darasimi",   amount: "+₦50,000.00",  type: "credit" as const, category: "Income",    date: "Today, 14:22", initials: "SD", color: "#4361EE" },
  { id: 3, name: "Electricity Bill",  amount: "-₦8,500.00",   type: "debit"  as const, category: "Bills",     date: "10 Sep 2023", initials: "EB", color: "#4361EE" },
  { id: 4, name: "Shoprite Purchase", amount: "-₦14,300.00",  type: "debit"  as const, category: "Shopping",  date: "08 Sep 2023", initials: "SH", color: "#4361EE" },
  { id: 5, name: "Moore Rewards",     amount: "+₦1,250.00",   type: "credit" as const, category: "Rewards",   date: "05 Sep 2023", initials: "MR", color: "#4361EE" },
  { id: 6, name: "Chidinma Okafor",   amount: "-₦50,000.00",  type: "debit"  as const, category: "Transfer",  date: "03 Sep 2023", initials: "CO", color: "#4361EE" },
];

const QUICK_ACTIONS = [
  {
    label: "Add Money",
    path: svgPaths.p375d2000,
  },
  {
    label: "Airtime",
    path: svgPaths.p2e04de00,
  },
  {
    label: "Data",
    path: svgPaths.p3ddf6f00,
  },
  {
    label: "Bills",
    path: svgPaths.p29953f00,
  },
];

export function HomeScreen() {
  const navigate = useNavigate();
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [showWABanner, setShowWABanner] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const { setShowPicker, setSelectedTx } = useBackground();

  const [addMoneyStep, setAddMoneyStep] = useState<null | "select" | "banks" | "moore">(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", height: "100%", position: "relative", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* ── Scrollable screen content ── */}
      <div style={{ flex: 1, overflowY: "auto", scrollbarWidth: "none" }}>
        {/* ── Gradient Header ── */}
        <BgHeader>
          <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>

            {/* Top row: Avatar | Name + Badge | Icons */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 40 }}>
              {/* Left: avatar + name */}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button
                  onClick={() => navigate("/profile")}
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "50%",
                    background: "#3F46D6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "2px solid rgba(255,255,255,0.5)",
                    flexShrink: 0,
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  <span style={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>TC</span>
                </button>
                <div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>Hi, Oluwabunmi</div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 3,
                      background: "rgba(67,97,238,0.35)",
                      border: "1px solid rgba(255,255,255,0.3)",
                      borderRadius: 20,
                      padding: "2px 8px",
                      marginTop: 3,
                    }}
                  >
                    <svg width="9" height="9" viewBox="0 0 10 10" fill="#4DD0E1">
                      <polygon points="5,0 6.12,3.45 9.76,3.45 6.88,5.56 7.99,9.01 5,6.9 2.01,9.01 3.12,5.56 0.24,3.45 3.88,3.45" />
                    </svg>
                    <span style={{ color: "#fff", fontSize: 9, fontWeight: 600 }}>Tier 1</span>
                  </div>
                </div>
              </div>

              {/* Right: icon buttons */}
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {/* AI button */}
                <button
                  onClick={() => navigate("/ai-chat")}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 9,
                    background: "rgba(255,255,255,0.15)",
                    border: "0.5px solid rgba(255,255,255,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <Sparkles size={20} color="#fff" strokeWidth={2} />
                </button>
                {/* Search */}
                <button
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 9,
                    background: "rgba(255,255,255,0.15)",
                    border: "0.5px solid rgba(255,255,255,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <Search size={24} color="#fff" strokeWidth={2} />
                </button>
                {/* More dots */}
                <div style={{ position: "relative" }}>
                  <button
                    onClick={() => setShowMenu(v => !v)}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      background: showMenu ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.15)",
                      border: "0.5px solid rgba(255,255,255,0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <MoreVertical size={24} color="#fff" strokeWidth={2} />
                  </button>

                  {/* Dropdown menu */}
                  {showMenu && (
                    <>
                      {/* Tap-away dismiss */}
                      <div
                        onClick={() => setShowMenu(false)}
                        style={{ position: "fixed", inset: 0, zIndex: 98 }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: 40,
                          right: 0,
                          background: "rgba(255,255,255,0.97)",
                          backdropFilter: "blur(20px)",
                          WebkitBackdropFilter: "blur(20px)",
                          borderRadius: 16,
                          padding: 6,
                          minWidth: 200,
                          boxShadow: "0 10px 40px rgba(0,0,0,0.28)",
                          zIndex: 99,
                          border: "0.5px solid rgba(0,0,0,0.08)",
                        }}
                      >
                        <button
                          onClick={() => { setShowMenu(false); setShowPicker(true); }}
                          style={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "10px 12px",
                            background: "transparent",
                            border: "none",
                            cursor: "pointer",
                            borderRadius: 10,
                            fontFamily: "'Montserrat', sans-serif",
                            textAlign: "left",
                          }}
                        >
                          <div
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: 10,
                              background: "#4361EE15",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <ImageIcon size={18} color="#4361EE" strokeWidth={2} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 1 }}>Background</div>
                            <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400 }}>Customise your header image</div>
                          </div>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Center content: Switch Account → Balance → Actions */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>

              {/* Switch Account pill */}
              <button
                style={{
                  backdropFilter: "blur(25px)",
                  WebkitBackdropFilter: "blur(25px)",
                  background: "rgba(0,0,0,0.15)",
                  border: "0.5px solid rgba(255,255,255,0.5)",
                  borderRadius: 18,
                  padding: "4px 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  cursor: "pointer",
                  height: 24,
                }}
              >
                <span style={{ color: "#fff", fontSize: 10, fontWeight: 400 }}>Switch Account</span>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path
                    d="M2 4L5 7L8 4"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Balance row */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    style={{
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: 32,
                      letterSpacing: -1,
                      lineHeight: 1.2,
                    }}
                  >
                    {balanceHidden ? "₦ ••••••••" : "₦2,905,215.23"}
                  </span>
                  <button
                    onClick={() => setBalanceHidden(!balanceHidden)}
                    style={{ background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", padding: 0 }}
                  >
                    {balanceHidden ? (
                      <svg width="20" height="20" viewBox="0 0 20.33 20.33" fill="none">
                        <path d={svgPaths.pf494500} stroke="#F9F9F9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </svg>
                    ) : (
                      <Eye size={24} color="#F9F9F9" strokeWidth={2} />
                    )}
                  </button>
                </div>
                <span style={{ color: "#F9F9F9", fontSize: 10, fontWeight: 400, opacity: 0.8 }}>Wallet Account</span>
              </div>

              {/* Quick Actions frosted glass card */}
              <div
                style={{
                  backdropFilter: "blur(25px)",
                  WebkitBackdropFilter: "blur(25px)",
                  background: "rgba(0,0,0,0.15)",
                  border: "0.5px solid rgba(255,255,255,0.5)",
                  borderRadius: 18,
                  height: 66,
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 16,
                  paddingRight: 16,
                  gap: 5,
                  width: "100%",
                  maxWidth: 335,
                  boxSizing: "border-box",
                }}
              >
                {QUICK_ACTIONS.map(({ label, path }) => {
                  const routeMap: Record<string, string> = {
                    "Airtime": "/airtime",
                    "Data":    "/data",
                    "Bills":   "/bills",
                  };
                  return (
                    <button
                      key={label}
                      onClick={() => {
                        if (label === "Add Money") {
                          setAddMoneyStep("select");
                        } else if (routeMap[label]) {
                          navigate(routeMap[label]);
                        }
                      }}
                      style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 3,
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        padding: "5px 10px",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 24, height: 24 }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <g>
                            <path d={path} fill="white" />
                          </g>
                        </svg>
                      </div>
                      <span
                        style={{
                          color: "#E7E9EB",
                          fontSize: 10,
                          fontWeight: 600,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </BgHeader>

        {/* ── White Bottom Sheet ── */}
        <div
          style={{
            background: "#fff",
            borderRadius: "24px 24px 0 0",
            marginTop: -24,
            position: "relative",
            zIndex: 10,
            paddingBottom: 100,
            overflow: "hidden",
          }}
        >
          {/* Handle bar */}
          <div
            style={{
              width: 43,
              height: 4,
              borderRadius: 50,
              background: "#E7E9EB",
              margin: "10px auto 0",
            }}
          />

          {/* WhatsApp Banking Banner */}
          {showWABanner && (
            <div
              style={{
                margin: "14px 20px 0",
                background: "#fff",
                border: "1px solid #EBEBEB",
                borderRadius: 14,
                padding: "14px",
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                position: "relative",
              }}
            >
              {/* WhatsApp icon */}
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 14,
                  background: "#25D366",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="34" height="34" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>

              {/* Text */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: 12,
                    color: "#040738",
                    marginBottom: 6,
                  }}
                >
                  WhatsApp Banking
                </div>
                <p
                  style={{
                    fontSize: 10,
                    color: "#424242",
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  Manage your banking effortlessly! Check your balance, transfer funds, and purchase airtime directly through WhatsApp.
                </p>
              </div>

              {/* Dismiss */}
              <button
                onClick={() => setShowWABanner(false)}
                style={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 0,
                }}
              >
                <X size={18} color="#040738" strokeWidth={2} />
              </button>
            </div>
          )}

          {/* Dot indicators */}
          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 14 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                style={{
                  width: i === 0 ? 18 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: i === 0 ? "#4361ee" : "#D9DBF1",
                  transition: "width 0.2s",
                }}
              />
            ))}
          </div>

          {/* Swipe hint */}
          <p
            style={{
              textAlign: "center",
              fontSize: 10,
              color: "#9EA7B1",
              fontWeight: 500,
              marginTop: 12,
              marginBottom: 0,
            }}
          >
            Swipe up to view more transactions
          </p>

          {/* Transactions */}
          <div style={{ marginTop: 14, paddingLeft: 20, paddingRight: 20 }}>
            {TRANSACTIONS.map((tx, i) => {
              const catColor = CATEGORY_COLORS[tx.category] ?? "#9EA7B1";
              return (
                <div key={tx.id}>
                  <div
                    onClick={() => setSelectedTx({
                      id: tx.id,
                      name: tx.name,
                      amount: tx.amount,
                      type: tx.type,
                      category: tx.category,
                      date: tx.date,
                      initials: tx.initials,
                      color: tx.color,
                    })}
                    style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 0", cursor: "pointer" }}
                  >

                    {/* Avatar + direction badge */}
                    <div style={{ position: "relative", flexShrink: 0 }}>
                      <div style={{ width: 44, height: 44, borderRadius: "50%", background: tx.color + "18", border: `1.5px solid ${tx.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ color: tx.color, fontWeight: 600, fontSize: 13 }}>{tx.initials}</span>
                      </div>
                      <div style={{ position: "absolute", bottom: -1, right: -1, width: 16, height: 16, borderRadius: "50%", background: tx.type === "credit" ? "#DCFCE7" : "#FEE2E2", display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid #fff" }}>
                        {tx.type === "credit"
                          ? <ArrowDownLeft size={9} color="#16a34a" strokeWidth={2.5} />
                          : <ArrowUpRight  size={9} color="#EF4444" strokeWidth={2.5} />
                        }
                      </div>
                    </div>

                    {/* Name + category + date */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {tx.name}
                      </div>
                      <div style={{ marginTop: 3 }}>
                        <span style={{ fontSize: 10, color: "#C4C9D4", fontWeight: 500 }}>{tx.date}</span>
                      </div>
                    </div>

                    {/* Amount */}
                    <span style={{ fontWeight: 600, fontSize: 13, color: tx.type === "credit" ? "#16a34a" : "#EF4444", flexShrink: 0 }}>
                      {tx.amount}
                    </span>
                  </div>
                  {i < TRANSACTIONS.length - 1 && (
                    <div style={{ height: 1, background: "#F5F5F5", marginLeft: 70 }} />
                  )}
                </div>
              );
            })}
          </div>

          {/* See all Transactions button */}
          <div style={{ padding: "16px 20px 0" }}>
            <button
              onClick={() => navigate("/history")}
              style={{
                width: "100%",
                height: 48,
                background: "#4361ee",
                color: "#fff",
                borderRadius: 12,
                boxShadow: "0px 4px 15px 0px rgba(0,0,0,0.10)",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              See all Transactions
            </button>
          </div>
        </div>
      </div>{/* end scroll wrapper */}

      {/* ── ADD MONEY OVERLAYS ── */}
      {addMoneyStep !== null && (
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 844,
          zIndex: 30, overflow: "hidden",
        }}>

          {/* ── SELECT SHEET ── */}
          {addMoneyStep === "select" && (
            <>
              {/* Scrim */}
              <div
                onClick={() => setAddMoneyStep(null)}
                style={{ position: "absolute", inset: 0, background: "rgba(4,7,56,0.55)", zIndex: 1 }}
              />
              {/* Sheet */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 2,
                background: "#fff", borderRadius: "24px 24px 0 0",
                boxShadow: "0 -8px 40px rgba(0,0,0,0.18)",
                padding: "0 20px 96px",
                fontFamily: "'Montserrat', sans-serif",
              }}>
                {/* Drag handle */}
                <div style={{ display: "flex", justifyContent: "center", paddingTop: 10, marginBottom: 20 }}>
                  <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E5E7EB" }} />
                </div>

                <div style={{ fontWeight: 600, fontSize: 18, color: "#121212", marginBottom: 16 }}>Add Money</div>

                {/* Info box */}
                <div style={{
                  background: "#F4F6FF", borderRadius: 14, padding: "12px 16px", marginBottom: 20,
                  display: "flex", gap: 10, alignItems: "flex-start",
                }}>
                  <span style={{ fontSize: 16, flexShrink: 0 }}>ℹ️</span>
                  <div style={{ fontSize: 11, color: "#10315D", fontWeight: 500, lineHeight: 1.5 }}>
                    You can fund your Moore account from any of the options below
                  </div>
                </div>

                {/* Options */}
                {([
                  { key: "banks" as const, Icon: Building2, label: "Fund with Other Banks",  sub: "Add money from an external bank account" },
                  { key: "moore" as const, Icon: Smartphone, label: "Fund with Moore",        sub: "Receive funds from other Moore users"   },
                ]).map(({ key, Icon, label: optLabel, sub }, i, arr) => (
                  <div key={key}>
                    <button
                      onClick={() => { setCopied(false); setAddMoneyStep(key); }}
                      style={{
                        width: "100%", display: "flex", alignItems: "center", gap: 14,
                        padding: "14px 0", background: "transparent", border: "none",
                        cursor: "pointer", textAlign: "left", fontFamily: "'Montserrat', sans-serif",
                      }}
                    >
                      <div style={{
                        width: 46, height: 46, borderRadius: "50%", background: "#F4F6FF",
                        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                      }}>
                        <Icon size={22} color="#4361EE" strokeWidth={2} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 2 }}>{optLabel}</div>
                        <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400 }}>{sub}</div>
                      </div>
                      <div style={{ display: "flex" }}>
                        <ChevronRight size={20} color="#C4C9D4" strokeWidth={2} />
                      </div>
                    </button>
                    {i < arr.length - 1 && <div style={{ height: 1, background: "#F5F7FA", marginLeft: 60 }} />}
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ── DETAIL VIEWS ── */}
          {(addMoneyStep === "banks" || addMoneyStep === "moore") && (() => {
            const isBanks      = addMoneyStep === "banks";
            const screenTitle  = isBanks ? "Fund With Other Banks" : "Fund With Moore";
            const bankName     = isBanks ? "Xpresswallet" : "Moore";
            const numLabel     = isBanks ? "Xpresswallet Number" : "Moore Wallet Number";
            const accountNum   = "009 352 2625";
            const accountName  = "Oluwatobi Olowu";

            return (
              <div style={{
                width: "100%", height: "100%",
                background: "#F7F8FC", display: "flex", flexDirection: "column",
                fontFamily: "'Montserrat', sans-serif",
              }}>
                {/* BgHeader */}
                <BgHeader>
                  <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>
                    {/* Back row — centered title */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                      <button
                        onClick={() => setAddMoneyStep("select")}
                        style={{
                          width: 34, height: 34, borderRadius: "50%",
                          background: "rgba(255,255,255,0.15)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          border: "none", cursor: "pointer",
                        }}
                      >
                        <ArrowLeft size={20} color="#fff" strokeWidth={2} />
                      </button>
                      <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>{screenTitle}</span>
                      <div style={{ width: 34 }} />
                    </div>

                    {/* Frosted summary card */}
                    <div style={{
                      backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)",
                      background: "rgba(0,0,0,0.15)",
                      border: "0.5px solid rgba(255,255,255,0.5)",
                      borderRadius: 18, padding: "16px 18px",
                    }}>
                      <div style={{ fontSize: 9, color: "rgba(255,255,255,0.65)", fontWeight: 600, letterSpacing: 0.5, marginBottom: 10, textTransform: "uppercase" }}>
                        {isBanks ? "Virtual Bank Account" : "Moore Wallet"}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{
                          width: 42, height: 42, borderRadius: "50%",
                          background: "rgba(255,255,255,0.2)",
                          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                        }}>
                          {isBanks
                            ? <Building2 size={20} color="#fff" strokeWidth={2} />
                            : <Smartphone size={20} color="#fff" strokeWidth={2} />}
                        </div>
                        <div>
                          <div style={{ fontSize: 17, color: "#fff", fontWeight: 600 }}>{bankName}</div>
                          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 400, marginTop: 2, letterSpacing: 0.5 }}>{accountNum}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </BgHeader>

                {/* White sheet */}
                <div style={{
                  background: "#fff", borderRadius: "24px 24px 0 0",
                  marginTop: -24, flex: 1,
                  padding: "24px 20px 40px",
                  zIndex: 10, position: "relative", overflowY: "auto",
                }}>
                  {/* Account detail rows */}
                  <div style={{ background: "#F9FAFB", borderRadius: 16, padding: "4px 16px", marginBottom: 20 }}>
                    {([
                      { label: isBanks ? "Bank" : "Wallet",   value: bankName,     hasCopy: false },
                      { label: numLabel,                        value: accountNum,   hasCopy: true  },
                      { label: "Account Name",                  value: accountName,  hasCopy: false },
                    ] as { label: string; value: string; hasCopy: boolean }[]).map((row, i, arr) => (
                      <div key={row.label}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 0" }}>
                          <span style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400 }}>{row.label}</span>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{ fontSize: 13, color: "#121212", fontWeight: 600 }}>{row.value}</span>
                            {row.hasCopy && (
                              <button
                                onClick={() => handleCopy(row.value)}
                                style={{
                                  display: "flex", alignItems: "center", gap: 4,
                                  background: copied ? "#F0FDF4" : "#F4F6FF",
                                  border: "none", borderRadius: 8, padding: "4px 10px",
                                  cursor: "pointer", fontFamily: "'Montserrat', sans-serif",
                                }}
                              >
                                <div style={{ display: "flex" }}>
                                  {copied
                                    ? <Check size={12} color="#16a34a" strokeWidth={2.5} />
                                    : <Copy  size={12} color="#4361EE" strokeWidth={2}   />}
                                </div>
                                <span style={{ fontSize: 11, fontWeight: 600, color: copied ? "#16a34a" : "#4361EE" }}>
                                  {copied ? "Copied!" : "Copy"}
                                </span>
                              </button>
                            )}
                          </div>
                        </div>
                        {i < arr.length - 1 && <div style={{ height: 1, background: "#F0F0F0" }} />}
                      </div>
                    ))}
                  </div>

                  {/* Info box */}
                  <div style={{
                    background: "#F4F6FF", borderRadius: 14, padding: "12px 16px", marginBottom: 28,
                    display: "flex", gap: 10, alignItems: "flex-start",
                  }}>
                    <span style={{ fontSize: 16, flexShrink: 0 }}>ℹ️</span>
                    <div style={{ fontSize: 11, color: "#10315D", fontWeight: 500, lineHeight: 1.6 }}>
                      Share this account number with anyone to fund your Moore wallet. Funds are credited instantly.
                    </div>
                  </div>

                  {/* CTA buttons */}
                  <button
                    onClick={() => handleCopy(accountNum)}
                    style={{
                      width: "100%", background: "#4361EE", color: "#fff",
                      borderRadius: 14, height: 50, fontWeight: 600, fontSize: 15,
                      fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer",
                      boxShadow: "0 4px 15px rgba(67,97,238,0.25)", marginBottom: 10,
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    }}
                  >
                    <div style={{ display: "flex" }}>
                      {copied
                        ? <Check size={18} color="#fff" strokeWidth={2.5} />
                        : <Copy  size={18} color="#fff" strokeWidth={2}   />}
                    </div>
                    {copied ? "Account Number Copied!" : "Copy Account Number"}
                  </button>

                  <button style={{
                    width: "100%", background: "#F9FAFB", color: "#121212",
                    borderRadius: 14, height: 50, fontWeight: 600, fontSize: 15,
                    fontFamily: "'Montserrat', sans-serif",
                    border: "1.5px solid #EDEFFA", cursor: "pointer",
                  }}>
                    Share Account Details
                  </button>
                </div>
              </div>
            );
          })()}

        </div>
      )}

    </div>
  );
}