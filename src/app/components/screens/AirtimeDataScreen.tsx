import React, { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router";
import { ArrowLeft, ChevronDown, Check, X, Search } from "lucide-react";
import { BgHeader } from "../BgHeader";
import imgOnboarding from "figma:asset/17dc7f79d8b13388492474727215ac30daf4b22f.png";
import imgKeylock from "figma:asset/1793825f41b414890b3ddd50353bed477df3e6ad.png";

/* ─────────────────────────── Types ─────────────────────────── */
type FlowStep = "phone" | "amount" | "plan" | "review" | "pin" | "success";
type NetworkKey = "mtn" | "airtel" | "glo" | "9mobile";
type DataDuration = "Daily" | "Weekly" | "Monthly" | "2-Months";

interface Network { key: NetworkKey; name: string; color: string; textColor: string; }
interface DataPlan { size: string; duration: string; price: string; raw: number; }

/* ─────────────────────────── Data ──────────────────────────── */
const NETWORKS: Record<NetworkKey, Network> = {
  mtn:      { key: "mtn",      name: "MTN",      color: "#FFCC02", textColor: "#1a1a1a" },
  airtel:   { key: "airtel",   name: "Airtel",   color: "#E40000", textColor: "#fff"    },
  glo:      { key: "glo",      name: "Glo",      color: "#00A651", textColor: "#fff"    },
  "9mobile":{ key: "9mobile",  name: "9mobile",  color: "#006E51", textColor: "#fff"    },
};

const ALL_NETWORKS: Network[] = Object.values(NETWORKS);

const DATA_PLANS: Record<DataDuration, DataPlan[]> = {
  "Daily": [
    { size: "100MB",  duration: "1 Day",   price: "₦100",    raw: 100   },
    { size: "200MB",  duration: "3 Days",  price: "₦200",    raw: 200   },
    { size: "1GB",    duration: "1 Day",   price: "₦300",    raw: 300   },
    { size: "2.5GB",  duration: "2 Days",  price: "₦500",    raw: 500   },
    { size: "3GB",    duration: "3 Days",  price: "₦700",    raw: 700   },
    { size: "4GB",    duration: "2 Days",  price: "₦1,000",  raw: 1000  },
  ],
  "Weekly": [
    { size: "500MB",  duration: "7 Days",  price: "₦300",    raw: 300   },
    { size: "1GB",    duration: "7 Days",  price: "₦500",    raw: 500   },
    { size: "2GB",    duration: "7 Days",  price: "₦800",    raw: 800   },
    { size: "3GB",    duration: "7 Days",  price: "₦1,200",  raw: 1200  },
    { size: "5GB",    duration: "7 Days",  price: "₦2,000",  raw: 2000  },
    { size: "10GB",   duration: "7 Days",  price: "₦3,500",  raw: 3500  },
  ],
  "Monthly": [
    { size: "1GB",    duration: "30 Days", price: "₦1,000",  raw: 1000  },
    { size: "2GB",    duration: "30 Days", price: "₦1,500",  raw: 1500  },
    { size: "5GB",    duration: "30 Days", price: "₦2,500",  raw: 2500  },
    { size: "10GB",   duration: "30 Days", price: "₦4,000",  raw: 4000  },
    { size: "20GB",   duration: "30 Days", price: "₦6,000",  raw: 6000  },
    { size: "50GB",   duration: "30 Days", price: "₦12,000", raw: 12000 },
  ],
  "2-Months": [
    { size: "5GB",    duration: "60 Days", price: "₦5,000",  raw: 5000  },
    { size: "10GB",   duration: "60 Days", price: "₦8,000",  raw: 8000  },
    { size: "20GB",   duration: "60 Days", price: "₦15,000", raw: 15000 },
    { size: "50GB",   duration: "60 Days", price: "₦25,000", raw: 25000 },
    { size: "100GB",  duration: "60 Days", price: "₦40,000", raw: 40000 },
  ],
};

const AIRTIME_QUICK = ["100", "200", "500", "1000", "2000", "5000"];

const RECENT_CONTACTS = [
  { initials: "TC", name: "Tomike",   phone: "08067892567", network: "mtn"      as NetworkKey },
  { initials: "AD", name: "Adewale",  phone: "08023456789", network: "airtel"   as NetworkKey },
  { initials: "NE", name: "Ngozi E.", phone: "08057891234", network: "glo"      as NetworkKey },
  { initials: "EB", name: "Emeka B.", phone: "08097654321", network: "9mobile"  as NetworkKey },
  { initials: "FO", name: "Funke O.", phone: "08143219876", network: "mtn"      as NetworkKey },
];

const KEYPAD = ["1","2","3","4","5","6","7","8","9","","0","⌫"];
const PIN_PAD = ["1","2","3","4","5","6","7","8","9","","0","⌫"];
const DURATIONS: DataDuration[] = ["Daily","Weekly","Monthly","2-Months"];

/* ─────────────────────────── Helpers ───────────────────────── */
function detectNetwork(phone: string): NetworkKey | null {
  const p = phone.replace(/\D/g, "").replace(/^234/, "0");
  const pfx = p.slice(0, 4);
  const MTN      = ["0703","0706","0803","0806","0810","0813","0814","0816","0903","0906","0913","0916","0811"];
  const AIRTEL   = ["0701","0708","0802","0808","0812","0901","0902","0904","0907","0912"];
  const GLO      = ["0705","0805","0807","0815","0905","0915"];
  const NINEMOB  = ["0809","0817","0818","0908","0909"];
  if (MTN.includes(pfx))     return "mtn";
  if (AIRTEL.includes(pfx))  return "airtel";
  if (GLO.includes(pfx))     return "glo";
  if (NINEMOB.includes(pfx)) return "9mobile";
  return null;
}

const formatPhone = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 4)  return d;
  if (d.length <= 7)  return `${d.slice(0,4)} ${d.slice(4)}`;
  return `${d.slice(0,4)} ${d.slice(4,7)} ${d.slice(7)}`;
};

const formatAmount = (raw: string) => {
  if (!raw) return "₦0";
  return `₦${parseInt(raw, 10).toLocaleString()}`;
};

const BackspaceIcon = ({ color }: { color: string }) => (
  <svg width="20" height="14" viewBox="0 0 22 16" fill="none">
    <path d="M8 1L1 8L8 15M1 8H21" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 5L19 10M19 5L14 10" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* ─────────────────────────── Network Logo ───────────────────── */
function NetworkBadge({ nk, size = 40 }: { nk: NetworkKey; size?: number }) {
  const n = NETWORKS[nk];
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: n.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 2px 8px rgba(0,0,0,0.18)" }}>
      <span style={{ color: n.textColor, fontWeight: 600, fontSize: size * 0.28, fontFamily: "'Montserrat', sans-serif", letterSpacing: -0.5 }}>{n.name.slice(0, 3)}</span>
    </div>
  );
}

/* ─────────────────────────── Toggle ────────────────────────── */
function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      style={{ width: 44, height: 24, borderRadius: 12, background: on ? "#4361EE" : "#D0D5DD", border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0 }}
    >
      <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: on ? 23 : 3, transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN SCREEN
═══════════════════════════════════════════════════════════════ */
export function AirtimeDataScreen() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const mode      = location.pathname === "/data" ? "data" : "airtime";

  const [step, setStep]           = useState<FlowStep>("phone");
  const [phone, setPhone]         = useState("");
  const [networkKey, setNetworkKey] = useState<NetworkKey | null>(null);
  const [showNetworkPicker, setShowNetworkPicker] = useState(false);
  const [amount, setAmount]       = useState("");
  const [selectedPlan, setSelectedPlan] = useState<DataPlan | null>(null);
  const [duration, setDuration]   = useState<DataDuration>("Daily");
  const [schedule, setSchedule]   = useState(false);
  const [pin, setPin]             = useState("");

  const network = networkKey ? NETWORKS[networkKey] : null;
  const rawPhone = phone.replace(/\s/g, "");

  /* Detect network as user types */
  const handlePhoneChange = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 11);
    setPhone(formatPhone(digits));
    const detected = detectNetwork(digits);
    setNetworkKey(detected);
  };

  const canProceedPhone = rawPhone.length === 11 && networkKey !== null;

  const handlePhoneProceed = () => {
    if (!canProceedPhone) return;
    setStep(mode === "airtime" ? "amount" : "plan");
  };

  const selectContact = (c: typeof RECENT_CONTACTS[0]) => {
    setPhone(formatPhone(c.phone));
    setNetworkKey(c.network);
    setTimeout(() => setStep(mode === "airtime" ? "amount" : "plan"), 80);
  };

  const handleAmountKey = (key: string) => {
    if (key === "⌫") { setAmount(p => p.slice(0, -1)); return; }
    if (key === "") return;
    if (amount.length >= 6) return;
    setAmount(p => p + key);
  };

  const handlePinKey = (key: string) => {
    if (key === "⌫") { setPin(p => p.slice(0, -1)); return; }
    if (key === "") return;
    if (pin.length >= 4) return;
    const next = pin + key;
    setPin(next);
    if (next.length === 4) setTimeout(() => setStep("success"), 350);
  };

  const handleBack = () => {
    if (step === "phone")   navigate(-1);
    else if (step === "amount" || step === "plan") setStep("phone");
    else if (step === "review") setStep(mode === "airtime" ? "amount" : "plan");
    else if (step === "pin")    setStep("review");
    else if (step === "success") resetFlow();
  };

  const resetFlow = () => {
    setStep("phone"); setPhone(""); setNetworkKey(null);
    setAmount(""); setSelectedPlan(null); setPin("");
    setSchedule(false);
  };

  const isSlimHeader = ["pin", "success"].includes(step);
  const isPhoneStep  = step === "phone";

  const stepTitles: Record<FlowStep, string> = {
    phone:   mode === "airtime" ? "Buy Airtime" : "Buy Data",
    amount:  "Enter Amount",
    plan:    "Select Plan",
    review:  "Review Order",
    pin:     "Payment PIN",
    success: mode === "airtime" ? "Airtime Sent!" : "Data Activated!",
  };

  const reviewAmount = mode === "airtime"
    ? formatAmount(amount)
    : selectedPlan?.price ?? "₦0";

  const now = new Date();
  const dateStr = `${now.getDate().toString().padStart(2,"0")} ${now.toLocaleString("en-US",{month:"short"})} ${now.getFullYear()} ${now.getHours().toString().padStart(2,"0")}:${now.getMinutes().toString().padStart(2,"0")}`;

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>

      {/* ── Header ── */}
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: isSlimHeader ? 20 : 56, paddingLeft: 20, paddingRight: 20 }}>

          {/* Back + title */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: isPhoneStep || step === "review" ? 20 : (isSlimHeader ? 0 : 20) }}>
            <button
              onClick={handleBack}
              style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
            >
              <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            </button>
            <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>{stepTitles[step]}</span>
            <div style={{ width: 34 }} />
          </div>

          {/* Phone step — account pill */}
          {step === "phone" && (
            <button style={{ display: "flex", alignItems: "center", gap: 10, background: "transparent", border: "none", cursor: "pointer" }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>m</span>
              </div>
              <div style={{ textAlign: "left" }}>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>Current Account</div>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 11, fontWeight: 400 }}>Balance: ₦2,000,000</div>
              </div>
              <ChevronDown size={24} color="rgba(255,255,255,0.8)" strokeWidth={2} />
            </button>
          )}

          {/* Amount / Plan step — network frosted card */}
          {(step === "amount" || step === "plan") && network && (
            <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
              <NetworkBadge nk={networkKey!} size={40} />
              <div style={{ flex: 1 }}>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{network.name}</div>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 11, fontWeight: 400 }}>{rawPhone}</div>
              </div>
              <button
                onClick={() => setShowNetworkPicker(true)}
                style={{ background: "rgba(255,255,255,0.15)", border: "0.5px solid rgba(255,255,255,0.4)", borderRadius: 8, padding: "4px 10px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}
              >
                <span style={{ color: "#fff", fontSize: 10, fontWeight: 600 }}>Change</span>
                <ChevronDown size={11} color="#fff" strokeWidth={2} />
              </button>
            </div>
          )}

          {/* Review step — network frosted card with amount */}
          {step === "review" && network && (
            <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
              <NetworkBadge nk={networkKey!} size={40} />
              <div style={{ flex: 1 }}>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{network.name}</div>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 11, fontWeight: 400 }}>{rawPhone}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2 }}>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>{reviewAmount}</span>
                <span style={{ color: "rgba(255,255,255,0.65)", fontSize: 10 }}>Amount</span>
              </div>
            </div>
          )}
        </div>
      </BgHeader>

      {/* Network picker overlay */}
      {showNetworkPicker && (
        <div
          style={{ position: "absolute", inset: 0, zIndex: 50, background: "rgba(4,7,56,0.55)", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}
          onClick={() => setShowNetworkPicker(false)}
        >
          <div
            style={{ background: "#fff", borderRadius: "24px 24px 0 0", padding: "20px 20px 44px" }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E5E7EB", margin: "0 auto 20px" }} />
            <div style={{ fontWeight: 600, fontSize: 15, color: "#121212", marginBottom: 18 }}>Select Network</div>
            {ALL_NETWORKS.map(n => (
              <button
                key={n.key}
                onClick={() => { setNetworkKey(n.key); setShowNetworkPicker(false); }}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "13px 0", background: "transparent", border: "none", cursor: "pointer", borderBottom: "1px solid #F5F5F5", fontFamily: "'Montserrat', sans-serif" }}
              >
                <NetworkBadge nk={n.key} size={40} />
                <span style={{ flex: 1, fontWeight: 600, fontSize: 14, color: "#121212", textAlign: "left" }}>{n.name}</span>
                {networkKey === n.key && (
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#4361EE", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Check size={12} color="#fff" strokeWidth={3} />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── White card ── */}
      <div style={step === "pin" ? {
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 25, overflow: "hidden",
      } : {
        background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24,
        position: "relative", zIndex: 10, flex: 1,
      }}>

        {/* ══════════════ STEP 1 : PHONE ══════════════ */}
        {step === "phone" && (
          <div style={{ padding: "20px 20px 100px" }}>

            {/* Phone input row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontWeight: 600, fontSize: 14, color: "#10315D" }}>Phone number</span>
              <button style={{ color: "#4361EE", fontSize: 13, fontWeight: 600, background: "transparent", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif" }}>
                Find Beneficiary
              </button>
            </div>

            {/* Input + network badge */}
            <div style={{ border: "1px solid #E0E0E0", borderRadius: 12, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, marginBottom: 16, background: "#FAFAFA" }}>
              {networkKey && <NetworkBadge nk={networkKey} size={28} />}
              <input
                value={phone}
                onChange={e => handlePhoneChange(e.target.value)}
                placeholder="Enter phone number"
                inputMode="numeric"
                style={{ flex: 1, border: "none", outline: "none", fontSize: 14, color: "#121212", fontFamily: "'Montserrat', sans-serif", fontWeight: 500, background: "transparent" }}
              />
              {phone.length > 0 && (
                <button onClick={() => { setPhone(""); setNetworkKey(null); }} style={{ background: "transparent", border: "none", cursor: "pointer", padding: 2 }}>
                  <X size={14} color="#9EA7B1" strokeWidth={2} />
                </button>
              )}
            </div>

            {/* Network detected pill */}
            {networkKey && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#F0F3FF", borderRadius: 10, padding: "8px 12px", marginBottom: 20, border: "1px solid #4361EE20" }}>
                <NetworkBadge nk={networkKey} size={22} />
                <span style={{ fontSize: 12, fontWeight: 600, color: "#4361EE" }}>{NETWORKS[networkKey].name} detected</span>
                <button
                  onClick={() => setShowNetworkPicker(true)}
                  style={{ marginLeft: "auto", fontSize: 11, color: "#9EA7B1", fontWeight: 500, background: "transparent", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif" }}
                >
                  Change
                </button>
              </div>
            )}

            {/* My number shortcut */}
            <div
              onClick={() => handlePhoneChange("09067892567")}
              style={{ border: "1px solid #E0E0E0", borderRadius: 12, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, marginBottom: 24, cursor: "pointer", background: "#F4F6FF" }}
            >
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#4361EE", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>TC</span>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: "#10315D" }}>your phone number</div>
                <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400 }}>09067892567 · MTN</div>
              </div>
            </div>

            {/* Recent contacts */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 14 }}>Recent Transactions</div>
              <div style={{ display: "flex", gap: 14, overflowX: "auto", paddingBottom: 8 }}>
                {RECENT_CONTACTS.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => selectContact(c)}
                    style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minWidth: 58, background: "transparent", border: "none", cursor: "pointer", padding: 0 }}
                  >
                    <div style={{ position: "relative" }}>
                      <div style={{ width: 54, height: 54, borderRadius: "50%", background: "#4361EE", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid #fff", boxShadow: "0 4px 14px rgba(0,0,0,0.15)" }}>
                        <span style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>{c.initials}</span>
                      </div>
                      {/* Network badge overlay */}
                      <div style={{ position: "absolute", bottom: 0, right: 0, width: 20, height: 20, borderRadius: "50%", background: NETWORKS[c.network].color, display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid #fff" }}>
                        <span style={{ fontSize: 6, fontWeight: 900, color: NETWORKS[c.network].textColor }}>{NETWORKS[c.network].name.slice(0,3)}</span>
                      </div>
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 600, color: "#424242", textAlign: "center" }}>{c.name}</span>
                    <span style={{ fontSize: 9, fontWeight: 400, color: "#9EA7B1" }}>{c.phone.slice(0, 8)}…</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handlePhoneProceed}
              disabled={!canProceedPhone}
              style={{ width: "100%", background: canProceedPhone ? "#4361EE" : "#D0D5DD", color: "#fff", borderRadius: 12, height: 48, fontWeight: 600, fontSize: 16, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: canProceedPhone ? "pointer" : "not-allowed", transition: "background 0.2s" }}
            >
              Continue
            </button>
          </div>
        )}

        {/* ══════════════ STEP 2A : AIRTIME AMOUNT ══════════════ */}
        {step === "amount" && (
          <div style={{ display: "flex", flexDirection: "column", padding: "24px 20px 20px" }}>

            {/* Amount display */}
            <div style={{ textAlign: "center", marginBottom: 14 }}>
              <div style={{ fontSize: amount.length > 5 ? 34 : 44, fontWeight: 600, color: amount ? "#121212" : "#D0D5DD", letterSpacing: -1, lineHeight: 1.1, transition: "font-size 0.15s" }}>
                {amount ? formatAmount(amount) : "₦0"}
              </div>
              <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 6 }}>How much Airtime are you buying?</div>
            </div>

            {/* Quick amount pills */}
            <div style={{ display: "flex", gap: 7, justifyContent: "center", marginBottom: 16, flexWrap: "wrap" }}>
              {AIRTIME_QUICK.map(a => (
                <button
                  key={a}
                  onClick={() => setAmount(a)}
                  style={{ padding: "7px 13px", borderRadius: 20, border: amount === a ? "1.5px solid #4361EE" : "1.5px solid #E0E0E0", fontSize: 12, fontWeight: 600, color: "#4361EE", background: amount === a ? "#EEF0FF" : "#F4F6FF", fontFamily: "'Montserrat', sans-serif", cursor: "pointer", transition: "all 0.15s" }}
                >
                  ₦{parseInt(a).toLocaleString()}
                </button>
              ))}
            </div>

            {/* Schedule toggle */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#F4F6FF", borderRadius: 14, padding: "12px 16px", marginBottom: 14 }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>Schedule Airtime</div>
                <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>Set a future date & time</div>
              </div>
              <Toggle on={schedule} onToggle={() => setSchedule(s => !s)} />
            </div>

            {/* Keypad */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 4, marginBottom: 14 }}>
              {KEYPAD.map((key, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAmountKey(key)}
                  style={{ height: 56, borderRadius: 12, background: key === "⌫" ? "#FEF2F2" : key === "" ? "transparent" : "#FAFAFA", border: key === "" ? "none" : "1px solid #F0F0F0", cursor: key === "" ? "default" : "pointer", fontSize: 22, fontWeight: 500, color: key === "⌫" ? "#EF4444" : "#121212", fontFamily: "'Montserrat', sans-serif", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  {key === "⌫" ? <BackspaceIcon color="#EF4444" /> : key}
                </button>
              ))}
            </div>

            <button
              onClick={() => { if (amount && parseInt(amount) > 0) setStep("review"); }}
              disabled={!amount || parseInt(amount) <= 0}
              style={{ width: "100%", background: amount && parseInt(amount) > 0 ? "#4361EE" : "#D0D5DD", color: "#fff", borderRadius: 12, height: 48, fontWeight: 600, fontSize: 16, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: amount && parseInt(amount) > 0 ? "pointer" : "not-allowed", transition: "background 0.2s" }}
            >
              Proceed
            </button>
          </div>
        )}

        {/* ══════════════ STEP 2B : DATA PLAN ══════════════ */}
        {step === "plan" && (
          <div style={{ display: "flex", flexDirection: "column", padding: "20px 20px 20px" }}>

            {/* Duration tabs */}
            <div style={{ background: "#F4F6FF", borderRadius: 50, padding: 2, display: "flex", alignItems: "center", marginBottom: 20 }}>
              {DURATIONS.map(d => (
                <button
                  key={d}
                  onClick={() => { setDuration(d); setSelectedPlan(null); }}
                  style={{ flex: 1, height: 30, borderRadius: 25, fontSize: 11, fontWeight: 500, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer", background: duration === d ? "#fff" : "#F4F6FF", color: duration === d ? "#4361EE" : "#10315D", boxShadow: duration === d ? "0px 1px 2px rgba(0,0,0,0.16)" : "none", transition: "all 0.2s", whiteSpace: "nowrap" }}
                >
                  {d}
                </button>
              ))}
            </div>

            {/* Plans grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
              {DATA_PLANS[duration].map((plan, i) => {
                const selected = selectedPlan?.size === plan.size && selectedPlan?.duration === plan.duration;
                return (
                  <button
                    key={i}
                    onClick={() => setSelectedPlan(plan)}
                    style={{ padding: "12px 8px", borderRadius: 14, border: selected ? "1.5px solid #4361EE" : "1.5px solid #E0E0E0", background: selected ? "#EEF0FF" : "#FAFAFA", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, transition: "all 0.15s", fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <span style={{ fontWeight: 600, fontSize: 14, color: selected ? "#4361EE" : "#121212" }}>{plan.size}</span>
                    <span style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500 }}>{plan.duration}</span>
                    <span style={{ fontWeight: 600, fontSize: 11, color: selected ? "#4361EE" : "#424242", marginTop: 3 }}>{plan.price}</span>
                  </button>
                );
              })}
            </div>

            {/* Schedule toggle */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#F4F6FF", borderRadius: 14, padding: "12px 16px", marginBottom: 14 }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>Schedule Data</div>
                <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>Set a future date & time</div>
              </div>
              <Toggle on={schedule} onToggle={() => setSchedule(s => !s)} />
            </div>

            <button
              onClick={() => { if (selectedPlan) setStep("review"); }}
              disabled={!selectedPlan}
              style={{ width: "100%", background: selectedPlan ? "#4361EE" : "#D0D5DD", color: "#fff", borderRadius: 12, height: 48, fontWeight: 600, fontSize: 16, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: selectedPlan ? "pointer" : "not-allowed", transition: "background 0.2s" }}
            >
              Proceed
            </button>
          </div>
        )}

        {/* ══════════════ STEP 3 : REVIEW ══════════════ */}
        {step === "review" && (
          <div style={{ padding: "24px 20px 100px", background: "#fff" }}>

            <div style={{ display: "flex", flexDirection: "column" }}>
              {(mode === "airtime"
                ? [
                    { label: "Transaction Type",  value: "Airtime Purchase" },
                    { label: "Network",           value: network?.name ?? "" },
                    { label: "Phone Number",      value: rawPhone },
                    { label: "Amount",            value: formatAmount(amount) },
                    { label: "Transaction Date",  value: dateStr },
                    { label: "Scheduled",         value: schedule ? "Yes" : "No" },
                  ]
                : [
                    { label: "Transaction Type",  value: "Data Bundle" },
                    { label: "Network",           value: network?.name ?? "" },
                    { label: "Phone Number",      value: rawPhone },
                    { label: "Data Plan",         value: `${selectedPlan?.size} · ${selectedPlan?.duration}` },
                    { label: "Amount",            value: selectedPlan?.price ?? "" },
                    { label: "Transaction Date",  value: dateStr },
                    { label: "Scheduled",         value: schedule ? "Yes" : "No" },
                  ]
              ).map((row, i, arr) => (
                <div key={row.label} style={{ marginBottom: i < arr.length - 1 ? 12 : 0 }}>
                  <div style={{ marginBottom: 3 }}>
                    <span style={{ fontSize: 10, color: "#6774B0", fontWeight: 400 }}>{row.label}</span>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#10315D" }}>{row.value}</div>
                  {i < arr.length - 1 && <div style={{ height: 1, background: "#EDEFFA", marginTop: 12 }} />}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 20, marginBottom: 20 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
              <span style={{ fontSize: 12, color: "#22c55e", fontWeight: 500 }}>No processing fee</span>
            </div>

            <button
              onClick={() => { setPin(""); setStep("pin"); }}
              style={{ width: "100%", background: "#4361EE", color: "#fff", borderRadius: 12, height: 48, fontWeight: 600, fontSize: 16, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer", boxShadow: "0px 4px 15px rgba(0,0,0,0.10)" }}
            >
              Confirm Purchase
            </button>
          </div>
        )}

        {/* ══════════════ STEP 4 : PIN ══════════════ */}
        {step === "pin" && (
          <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
            <img src={imgOnboarding} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.32)", pointerEvents: "none" }} />

            <div style={{ position: "relative", zIndex: 1, flex: 1, display: "flex", flexDirection: "column", paddingTop: 52 }}>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", marginBottom: 16 }}>
                <button onClick={handleBack} style={{ background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", padding: 4 }}>
                  <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
                    <path d="M17 6H1M1 6L6 1M1 6L6 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div style={{ background: "#F4F6FF", borderRadius: 6, width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontWeight: 900, fontSize: 12, color: "#4361EE" }}>m</span>
                  </div>
                  <span style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>Moore</span>
                </div>
              </div>

              <div style={{ padding: "0 20px", marginBottom: 20 }}>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 20, lineHeight: "32px" }}>Enter Payment PIN</span>
              </div>

              <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
                <img src={imgKeylock} alt="" style={{ width: 100, height: 100, objectFit: "contain" }} />
              </div>

              <div style={{ display: "flex", justifyContent: "center", gap: 18, marginBottom: 40 }}>
                {[0,1,2,3].map(i => (
                  <div key={i} style={{ width: 15, height: 15, borderRadius: "50%", background: i < pin.length ? "#5470F0" : "#D9D9D9", transition: "background 0.15s", boxShadow: i < pin.length ? "0 0 0 3px rgba(84,112,240,0.30)" : "none" }} />
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "center" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 67px)", columnGap: 16, rowGap: 16 }}>
                  {PIN_PAD.map((key, idx) => (
                    <button
                      key={idx}
                      onClick={() => key && handlePinKey(key)}
                      style={{ width: 67, height: 67, borderRadius: 12, background: key === "" ? "transparent" : "rgba(0,0,0,0.15)", backdropFilter: key === "" ? "none" : "blur(25px)", WebkitBackdropFilter: key === "" ? "none" : "blur(25px)", border: key === "" ? "none" : "0.5px solid rgba(255,255,255,0.5)", cursor: key ? "pointer" : "default", color: "#fff", fontFamily: "'Montserrat', sans-serif", fontSize: 29, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", outline: "none" }}
                    >
                      {key === "⌫" ? <BackspaceIcon color="#fff" /> : key}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "center", paddingTop: 20, paddingBottom: 44 }}>
                <button style={{ background: "transparent", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif" }}>
                  <span style={{ color: "#F4F6FF", fontSize: 16, fontWeight: 600 }}>Forgot Payment PIN?</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════ STEP 5 : SUCCESS ══════════════ */}
        {step === "success" && (
          <div style={{ position: "absolute", inset: 0, zIndex: 30, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            <div onClick={resetFlow} style={{ position: "absolute", top: -500, left: 0, right: 0, bottom: 0, background: "rgba(4,7,56,0.55)" }} />
            <div style={{ position: "relative", zIndex: 1, background: "#fff", borderRadius: "24px 24px 0 0", padding: "0 20px 36px", boxShadow: "0 -8px 40px rgba(0,0,0,0.18)" }}>
              <div style={{ display: "flex", justifyContent: "center", paddingTop: 10, marginBottom: 14 }}>
                <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E5E7EB" }} />
              </div>

              <div style={{ fontSize: 58, marginBottom: 8, textAlign: "center", lineHeight: 1 }}>
                {mode === "airtime" ? "📱" : "🌐"}
              </div>
              <div style={{ fontWeight: 600, fontSize: 20, color: "#121212", marginBottom: 4, textAlign: "center" }}>
                {mode === "airtime" ? "Airtime Sent!" : "Data Activated!"}
              </div>
              <div style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400, marginBottom: 18, textAlign: "center" }}>
                {mode === "airtime"
                  ? "Your airtime has been delivered successfully"
                  : "Your data bundle is now active on the recipient's line"}
              </div>

              <div style={{ background: "#F4F6FF", borderRadius: 18, padding: "16px", marginBottom: 14, border: "1px solid #ECF0FF" }}>
                <div style={{ textAlign: "center", marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #E5E7EB" }}>
                  <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500, marginBottom: 3 }}>Amount Paid</div>
                  <div style={{ fontWeight: 600, fontSize: 26, color: "#3F46D6", letterSpacing: -0.5 }}>
                    {mode === "airtime" ? formatAmount(amount) : selectedPlan?.price}
                  </div>
                </div>
                {[
                  { label: "Network",  value: network?.name ?? "" },
                  { label: "To",       value: rawPhone },
                  ...(mode === "data" ? [{ label: "Plan", value: `${selectedPlan?.size} · ${selectedPlan?.duration}` }] : []),
                  { label: "Date",     value: dateStr },
                ].map((row, i, arr) => (
                  <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < arr.length - 1 ? "1px solid #EDEFFA" : "none" }}>
                    <span style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500 }}>{row.label}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#10315D" }}>{row.value}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={resetFlow}
                  style={{ flex: 1, height: 48, background: "#F4F6FF", color: "#4361EE", border: "none", borderRadius: 12, fontWeight: 600, fontSize: 14, fontFamily: "'Montserrat', sans-serif", cursor: "pointer" }}
                >
                  Buy Again
                </button>
                <button
                  onClick={() => navigate("/")}
                  style={{ flex: 1, height: 48, background: "#4361EE", color: "#fff", border: "none", borderRadius: 12, fontWeight: 600, fontSize: 14, fontFamily: "'Montserrat', sans-serif", cursor: "pointer", boxShadow: "0px 4px 15px rgba(0,0,0,0.10)" }}
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}