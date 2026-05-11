import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, PiggyBank, Lock, ChevronRight, Plus,
  Check, Clock, CreditCard, Smartphone, Building2,
  ArrowUpRight, ArrowDownLeft, Zap, type LucideIcon,
} from "lucide-react";
import { BgHeader } from "../BgHeader";

/* ─── Types ────────────────────────────────────────────── */
type ProductKey = "target" | "fixed" | "flex";
type MainView = "home" | "product-flow" | "saving-detail";

interface SaveProduct {
  key: ProductKey;
  icon: LucideIcon;
  color: string;
  title: string;
  desc: string;
  rate: string;
  badge: string;
  badgeColor: string;
}
interface MySaving {
  id: number;
  name: string;
  target: number;
  saved: number;
  color: string;
  icon: LucideIcon;
  type: ProductKey;
  rate: string;
  nextDate: string;
  frequency: string;
}
interface TxItem {
  id: string;
  date: string;
  type: "credit" | "debit";
  amount: number;
  desc: string;
}

/* ─── Static Data ──────────────────────────────────────── */
const SAVE_PRODUCTS: SaveProduct[] = [
  { key: "target", icon: PiggyBank, color: "#4361EE", title: "Target Savings",  desc: "Set a savings goal and automate deposits",    rate: "12% p.a.",      badge: "Popular",   badgeColor: "#4361EE" },
  { key: "fixed",  icon: Lock,      color: "#7C3AED", title: "Fixed Deposit",   desc: "Lock funds for higher guaranteed returns",   rate: "Up to 18% p.a.", badge: "Best Rate", badgeColor: "#7C3AED" },
  { key: "flex",   icon: Zap,       color: "#F97316", title: "Flex Save",       desc: "Earn interest daily, withdraw anytime",      rate: "8% p.a.",        badge: "Flexible",  badgeColor: "#F97316" },
];

const MY_SAVINGS: MySaving[] = [
  { id: 1, name: "iPhone 15 Fund",    target: 450000,  saved: 312000, color: "#4361EE", icon: PiggyBank, type: "target", rate: "12% p.a.", nextDate: "10 Apr 2026", frequency: "Weekly"  },
  { id: 2, name: "Emergency Fund",    target: 1000000, saved: 640000, color: "#7C3AED", icon: Lock,      type: "fixed",  rate: "18% p.a.", nextDate: "01 Jun 2026", frequency: "Monthly" },
  { id: 3, name: "Holiday Trip 2026", target: 300000,  saved: 95000,  color: "#F97316", icon: Zap,       type: "flex",   rate: "8% p.a.",  nextDate: "Anytime",     frequency: "Manual"  },
];

const SAVING_HISTORY: Record<number, TxItem[]> = {
  1: [
    { id: "s1t1", date: "10 Mar 2026", type: "credit", amount: 10000, desc: "Auto-save"     },
    { id: "s1t2", date: "03 Mar 2026", type: "credit", amount: 10000, desc: "Auto-save"     },
    { id: "s1t3", date: "24 Feb 2026", type: "credit", amount: 15000, desc: "Manual top-up" },
    { id: "s1t4", date: "17 Feb 2026", type: "credit", amount: 10000, desc: "Auto-save"     },
    { id: "s1t5", date: "10 Feb 2026", type: "credit", amount: 10000, desc: "Auto-save"     },
  ],
  2: [
    { id: "s2t1", date: "01 Mar 2026", type: "credit", amount: 50000,  desc: "Monthly deposit"  },
    { id: "s2t2", date: "01 Feb 2026", type: "credit", amount: 50000,  desc: "Monthly deposit"  },
    { id: "s2t3", date: "01 Jan 2026", type: "credit", amount: 50000,  desc: "Monthly deposit"  },
    { id: "s2t4", date: "15 Dec 2025", type: "credit", amount: 100000, desc: "Initial deposit"  },
  ],
  3: [
    { id: "s3t1", date: "08 Mar 2026", type: "credit", amount: 25000, desc: "Manual top-up"    },
    { id: "s3t2", date: "15 Feb 2026", type: "credit", amount: 25000, desc: "Manual top-up"    },
    { id: "s3t3", date: "01 Feb 2026", type: "credit", amount: 20000, desc: "Auto-save"        },
    { id: "s3t4", date: "10 Jan 2026", type: "credit", amount: 25000, desc: "Initial deposit"  },
  ],
};

/* ─── Utils ────────────────────────────────────────────── */
function fmt(n: number) { return "₦" + n.toLocaleString(); }
function formatAmount(raw: string): string {
  if (!raw || raw === ".") return "₦0";
  if (raw.includes(".")) {
    const [whole, dec] = raw.split(".");
    return `₦${parseInt(whole || "0", 10).toLocaleString()}.${dec}`;
  }
  return `₦${parseInt(raw, 10).toLocaleString()}`;
}
function maturityDateStr(days: number) {
  const d = new Date(); d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

/* ─── Constants ────────────────────────────────────────── */
const KEYPAD  = ["1","2","3","4","5","6","7","8","9",".","0","⌫"];
const PIN_PAD = ["1","2","3","4","5","6","7","8","9","","0","⌫"];

/* ═══════════════════════════════════════════════════════
   SHARED MICRO-COMPONENTS
═══════════════════════════════════════════════════════ */
function BackBtn({ onBack, label }: { onBack: () => void; label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
      <button onClick={onBack} style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}>
        <ArrowLeft size={24} color="#fff" strokeWidth={2} />
      </button>
      <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>{label}</span>
      <div style={{ width: 34 }} />
    </div>
  );
}

function PrimaryBtn({ label, onClick, disabled }: { label: string; onClick?: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{ width: "100%", background: disabled ? "#A3B3FF" : "#4361EE", color: "#fff", borderRadius: 14, height: 50, fontWeight: 600, fontSize: 15, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: disabled ? "default" : "pointer", boxShadow: disabled ? "none" : "0 4px 15px rgba(67,97,238,0.25)" }}>
      {label}
    </button>
  );
}

function ReviewCard({ rows }: { rows: Array<{ label: string; value: string; valueColor?: string }> }) {
  return (
    <div style={{ background: "#F9FAFB", borderRadius: 16, padding: "4px 16px", marginBottom: 24 }}>
      {rows.map((r, i, a) => (
        <div key={r.label}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0" }}>
            <span style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400 }}>{r.label}</span>
            <span style={{ fontSize: 13, color: r.valueColor || "#121212", fontWeight: 600 }}>{r.value}</span>
          </div>
          {i < a.length - 1 && <div style={{ height: 1, background: "#F0F0F0" }} />}
        </div>
      ))}
    </div>
  );
}

function PaymentMethods({ selected, onSelect }: { selected: "moore"|"bank"|"card"; onSelect: (m: "moore"|"bank"|"card") => void }) {
  const opts = [
    { key: "moore" as const, Icon: Smartphone, label: "Moore Account Balance", sub: "Available: ₦482,300.00" },
    { key: "bank"  as const, Icon: Building2,  label: "Bank Transfer",          sub: "GT Bank ··· 4521"       },
    { key: "card"  as const, Icon: CreditCard, label: "Debit Card",             sub: "Mastercard ··· 8843"    },
  ];
  return (
    <div>
      {opts.map(({ key, Icon, label, sub }) => (
        <button key={key} onClick={() => onSelect(key)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: selected === key ? "#F4F6FF" : "#FAFAFA", border: selected === key ? "1.5px solid #4361EE" : "1px solid #EDEFFA", borderRadius: 14, marginBottom: 10, cursor: "pointer", fontFamily: "'Montserrat', sans-serif", textAlign: "left" }}>
          <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon size={20} color="#4361EE" strokeWidth={2} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{label}</div>
            <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>{sub}</div>
          </div>
          <div style={{ width: 20, height: 20, borderRadius: "50%", border: selected === key ? "none" : "2px solid #D1D5DB", background: selected === key ? "#4361EE" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            {selected === key && <Check size={12} color="#fff" strokeWidth={3} />}
          </div>
        </button>
      ))}
    </div>
  );
}

const BackspaceIcon = () => (
  <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
    <path d="M8 1L1 8L8 15" stroke="#121212" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M1 8H21" stroke="#121212" strokeWidth="2" strokeLinecap="round" />
    <path d="M14 5L19 10M19 5L14 10" stroke="#121212" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

function NumKeypad({ onPress }: { onPress: (k: string) => void }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
      {KEYPAD.map((k, i) => (
        <button key={i} onClick={() => onPress(k)} style={{ height: 56, borderRadius: 14, background: k === "⌫" ? "transparent" : "#F4F6FF", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 18, color: "#121212", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {k === "⌫" ? <BackspaceIcon /> : k}
        </button>
      ))}
    </div>
  );
}

function AmountDisplay({ amount, label = "AMOUNT", sublabel }: { amount: string; label?: string; sublabel?: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 20 }}>
      <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600, letterSpacing: 0.5, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 38, fontWeight: 600, color: amount ? "#121212" : "#D1D5DB", letterSpacing: -1, marginBottom: sublabel ? 4 : 16 }}>
        {amount ? formatAmount(amount) : "₦0"}
      </div>
      {sublabel && <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500, marginBottom: 16 }}>{sublabel}</div>}
    </div>
  );
}

function PinEntry({ pin, onPress }: { pin: string; onPress: (k: string) => void }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 20 }}>
      <div style={{ fontWeight: 600, fontSize: 16, color: "#121212", marginBottom: 6 }}>Enter your PIN</div>
      <div style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400, marginBottom: 32 }}>4-digit transaction PIN</div>
      <div style={{ display: "flex", gap: 16, marginBottom: 40 }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{ width: 14, height: 14, borderRadius: "50%", background: i < pin.length ? "#4361EE" : "#E8EAF6", border: i < pin.length ? "none" : "2px solid #C4C9D4", transition: "all 0.15s" }} />
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, width: "100%" }}>
        {PIN_PAD.map((k, idx) => (
          <button key={idx} onClick={() => k && onPress(k)} style={{ height: 58, borderRadius: 14, background: k === "" ? "transparent" : "#F4F6FF", border: "none", cursor: k ? "pointer" : "default", fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 20, color: "#121212", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {k === "⌫" ? <BackspaceIcon /> : k}
          </button>
        ))}
      </div>
    </div>
  );
}

function InfoBox({ emoji, text, bg, textColor }: { emoji: string; text: string; bg: string; textColor: string }) {
  return (
    <div style={{ background: bg, borderRadius: 14, padding: "12px 16px", display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 24 }}>
      <div style={{ fontSize: 18, flexShrink: 0 }}>{emoji}</div>
      <div style={{ fontSize: 11, color: textColor, fontWeight: 500, lineHeight: 1.5 }}>{text}</div>
    </div>
  );
}

function FrostedHeaderCard({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 20, padding: "16px 20px", textAlign: "center" }}>
      {children}
    </div>
  );
}

function AmountHeaderCard({ amount, label, sublabel }: { amount: string; label: string; sublabel?: string }) {
  return (
    <FrostedHeaderCard>
      <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 10, fontWeight: 600, letterSpacing: 0.3, marginBottom: 6 }}>{label}</div>
      <div style={{ color: "#fff", fontWeight: 600, fontSize: 32, letterSpacing: -1 }}>
        {amount ? formatAmount(amount) : <span style={{ opacity: 0.4 }}>₦0</span>}
      </div>
      {sublabel && <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, marginTop: 4 }}>{sublabel}</div>}
    </FrostedHeaderCard>
  );
}

function WhiteSheet({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, flex: 1, padding: "24px 20px 40px", zIndex: 10, position: "relative", overflowY: "auto" }}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   TARGET SAVINGS FLOW
   steps: setup → amount → auto → review → pin → success
═══════════════════════════════════════════════════════ */
type TargetStep = "setup" | "amount" | "auto" | "review" | "pin" | "success";
const GOAL_EMOJIS = ["🎯","📱","🏠","🚗","✈️","💍","📚","🎮","👶","💰"];
const DEADLINES   = ["Jun 2026","Sep 2026","Dec 2026","Mar 2027","Jun 2027","Dec 2027"];
const FREQS       = ["Daily","Weekly","Monthly"];

function TargetSavingsFlow({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const [step, setStep]           = useState<TargetStep>("setup");
  const [planName, setPlanName]   = useState("");
  const [emoji, setEmoji]         = useState("🎯");
  const [targetAmt, setTargetAmt] = useState("");
  const [deadline, setDeadline]   = useState("Dec 2026");
  const [autoSave, setAutoSave]   = useState(true);
  const [frequency, setFrequency] = useState("Weekly");
  const [autoAmt, setAutoAmt]     = useState("10000");
  const [payMethod, setPayMethod] = useState<"moore"|"bank"|"card">("moore");
  const [pin, setPin]             = useState("");

  const handleAmtPress = (k: string) => {
    if (k === "⌫") { setTargetAmt(p => p.slice(0,-1)); return; }
    if (k === "." && targetAmt.includes(".")) return;
    if (targetAmt.replace(".","").length >= 10) return;
    setTargetAmt(p => p + k);
  };
  const handlePinPress = (k: string) => {
    if (k === "⌫") { setPin(p => p.slice(0,-1)); return; }
    if (pin.length >= 4) return;
    const next = pin + k;
    setPin(next);
    if (next.length === 4) setTimeout(() => setStep("success"), 350);
  };
  const handleBack = () => {
    if (step === "setup")   onBack();
    else if (step === "amount") setStep("setup");
    else if (step === "auto")   setStep("amount");
    else if (step === "review") setStep("auto");
    else if (step === "pin")    setStep("review");
    else                        onDone();
  };

  const stepLabel: Record<TargetStep,string> = { setup:"Target Savings", amount:"Set Target", auto:"Auto-Save", review:"Review Plan", pin:"Payment PIN", success:"" };

  if (step === "success") return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", background:"#fff", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px", textAlign:"center" }}>
      <div style={{ fontSize:80, marginBottom:16 }}>🎯</div>
      <div style={{ fontSize:20, fontWeight:600, color:"#121212", marginBottom:8 }}>Savings Plan Created!</div>
      <div style={{ fontSize:13, color:"#9EA7B1", fontWeight:400, marginBottom:32, lineHeight:1.6 }}>
        Your <span style={{ color:"#4361EE", fontWeight:600 }}>{planName || "Savings Goal"}</span> plan is live.<br/>First auto-save starts tomorrow.
      </div>
      <ReviewCard rows={[
        { label:"Plan Name",      value:`${emoji} ${planName || "Savings Goal"}` },
        { label:"Target Amount",  value:formatAmount(targetAmt) },
        { label:"Deadline",       value:deadline },
        { label:"Auto-Save",      value:autoSave ? `${fmt(parseInt(autoAmt||"0"))} / ${frequency}` : "Off" },
        { label:"Interest Rate",  value:"12% p.a." },
        { label:"Status",         value:"✓ Active", valueColor:"#16a34a" },
      ]} />
      <PrimaryBtn label="Done" onClick={onDone} />
    </div>
  );

  return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom: step === "pin" ? 20 : 56, paddingLeft:20, paddingRight:20 }}>
          <BackBtn onBack={handleBack} label={stepLabel[step]} />
          {step !== "pin" && (
            <AmountHeaderCard amount={targetAmt} label="TARGET AMOUNT" sublabel={planName ? `${emoji} ${planName}` : undefined} />
          )}
        </div>
      </BgHeader>

      <WhiteSheet>
        {/* SETUP */}
        {step === "setup" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>What are you saving for?</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:20 }}>
              {GOAL_EMOJIS.map(e => (
                <button key={e} onClick={() => setEmoji(e)} style={{ width:44, height:44, borderRadius:12, fontSize:22, background: emoji===e ? "#EEF0FF" : "#F9FAFB", border: emoji===e ? "2px solid #4361EE" : "1.5px solid #F0F0F0", cursor:"pointer" }}>{e}</button>
              ))}
            </div>
            <div style={{ marginBottom:24 }}>
              <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:600, marginBottom:8 }}>PLAN NAME</div>
              <input value={planName} onChange={e => setPlanName(e.target.value)} placeholder="e.g. iPhone 16, House Rent…" style={{ width:"100%", height:48, borderRadius:14, border:"1.5px solid #EDEFFA", background:"#F9FAFB", paddingLeft:16, paddingRight:16, fontSize:14, fontFamily:"'Montserrat',sans-serif", fontWeight:500, color:"#121212", outline:"none", boxSizing:"border-box" }} />
            </div>
            <PrimaryBtn label="Continue" onClick={() => setStep("amount")} disabled={!planName.trim()} />
          </div>
        )}

        {/* AMOUNT */}
        {step === "amount" && (
          <div>
            <AmountDisplay amount={targetAmt} label="TARGET AMOUNT" sublabel="How much do you want to save?" />
            <NumKeypad onPress={handleAmtPress} />
            <div style={{ marginTop:20, marginBottom:24 }}>
              <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:600, marginBottom:10 }}>TARGET DEADLINE</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {DEADLINES.map(d => (
                  <button key={d} onClick={() => setDeadline(d)} style={{ padding:"8px 14px", borderRadius:20, fontSize:12, fontWeight:600, fontFamily:"'Montserrat',sans-serif", cursor:"pointer", background: deadline===d ? "#4361EE" : "#F4F6FF", color: deadline===d ? "#fff" : "#121212", border:"none" }}>{d}</button>
                ))}
              </div>
            </div>
            <PrimaryBtn label="Continue" onClick={() => setStep("auto")} disabled={!targetAmt || parseFloat(targetAmt) < 100} />
          </div>
        )}

        {/* AUTO-SAVE */}
        {step === "auto" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Auto-Save Settings</div>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", background:"#F9FAFB", borderRadius:14, padding:"14px 16px", marginBottom:14 }}>
              <div>
                <div style={{ fontWeight:600, fontSize:13, color:"#121212" }}>Enable Auto-Save</div>
                <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:400, marginTop:2 }}>Automatically save on a schedule</div>
              </div>
              <button onClick={() => setAutoSave(p => !p)} style={{ width:48, height:28, borderRadius:14, background: autoSave ? "#4361EE" : "#D1D5DB", border:"none", cursor:"pointer", position:"relative", transition:"background 0.2s" }}>
                <div style={{ width:22, height:22, borderRadius:"50%", background:"#fff", position:"absolute", top:3, left: autoSave ? 23 : 3, transition:"left 0.2s", boxShadow:"0 1px 3px rgba(0,0,0,0.2)" }} />
              </button>
            </div>
            {autoSave && (
              <>
                <div style={{ marginBottom:14 }}>
                  <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:600, marginBottom:10 }}>FREQUENCY</div>
                  <div style={{ display:"flex", gap:8 }}>
                    {FREQS.map(f => (
                      <button key={f} onClick={() => setFrequency(f)} style={{ flex:1, height:40, borderRadius:12, fontSize:12, fontWeight:600, fontFamily:"'Montserrat',sans-serif", cursor:"pointer", background: frequency===f ? "#4361EE" : "#F4F6FF", color: frequency===f ? "#fff" : "#121212", border:"none" }}>{f}</button>
                    ))}
                  </div>
                </div>
                <div style={{ marginBottom:14 }}>
                  <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:600, marginBottom:8 }}>AUTO-SAVE AMOUNT (₦)</div>
                  <input type="number" value={autoAmt} onChange={e => setAutoAmt(e.target.value)} placeholder="Enter amount" style={{ width:"100%", height:48, borderRadius:14, border:"1.5px solid #EDEFFA", background:"#F9FAFB", paddingLeft:16, paddingRight:16, fontSize:16, fontFamily:"'Montserrat',sans-serif", fontWeight:600, color:"#121212", outline:"none", boxSizing:"border-box" }} />
                </div>
                <div style={{ marginBottom:14 }}>
                  <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:600, marginBottom:10 }}>PAYMENT METHOD</div>
                  <PaymentMethods selected={payMethod} onSelect={setPayMethod} />
                </div>
              </>
            )}
            <PrimaryBtn label="Review Plan" onClick={() => setStep("review")} />
          </div>
        )}

        {/* REVIEW */}
        {step === "review" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Review Your Plan</div>
            <ReviewCard rows={[
              { label:"Plan Name",       value:`${emoji} ${planName}` },
              { label:"Target Amount",   value:formatAmount(targetAmt) },
              { label:"Deadline",        value:deadline },
              { label:"Auto-Save",       value:autoSave ? `${fmt(parseInt(autoAmt||"0"))} / ${frequency}` : "Off" },
              ...(autoSave ? [{ label:"Payment Method", value:payMethod==="moore" ? "Moore Balance" : payMethod==="bank" ? "Bank Transfer" : "Debit Card" }] : []),
              { label:"Interest Rate",   value:"12% p.a." },
            ]} />
            <InfoBox emoji="ℹ️" text="You'll earn 12% p.a. on your balance. Interest is credited monthly and compounded automatically." bg="#EEF0FF" textColor="#4361EE" />
            <PrimaryBtn label="Confirm & Enter PIN" onClick={() => setStep("pin")} />
          </div>
        )}

        {/* PIN */}
        {step === "pin" && <PinEntry pin={pin} onPress={handlePinPress} />}
      </WhiteSheet>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   FIXED DEPOSIT FLOW
   steps: amount → duration → review → pin → success
═══════════════════════════════════════════════════════ */
type FixedStep = "amount" | "duration" | "review" | "pin" | "success";
const DURATIONS = [
  { days:30,  label:"30 Days",  rate:"14%" },
  { days:60,  label:"60 Days",  rate:"15%" },
  { days:90,  label:"90 Days",  rate:"16%" },
  { days:180, label:"6 Months", rate:"17%" },
  { days:365, label:"1 Year",   rate:"18%" },
];

function FixedDepositFlow({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const [step, setStep]           = useState<FixedStep>("amount");
  const [amount, setAmount]       = useState("");
  const [duration, setDuration]   = useState(DURATIONS[2]);
  const [payMethod, setPayMethod] = useState<"moore"|"bank"|"card">("moore");
  const [pin, setPin]             = useState("");

  const handleAmtPress = (k: string) => {
    if (k === "⌫") { setAmount(p => p.slice(0,-1)); return; }
    if (k === "." && amount.includes(".")) return;
    if (amount.replace(".","").length >= 10) return;
    setAmount(p => p + k);
  };
  const handlePinPress = (k: string) => {
    if (k === "⌫") { setPin(p => p.slice(0,-1)); return; }
    if (pin.length >= 4) return;
    const next = pin + k; setPin(next);
    if (next.length === 4) setTimeout(() => setStep("success"), 350);
  };
  const handleBack = () => {
    if (step === "amount")   onBack();
    else if (step === "duration") setStep("amount");
    else if (step === "review")   setStep("duration");
    else if (step === "pin")      setStep("review");
    else                          onDone();
  };

  const returns = () => {
    const p = parseFloat(amount||"0");
    return fmt(Math.round(p * parseFloat(duration.rate)/100 * (duration.days/365)));
  };

  const stepLabel: Record<FixedStep,string> = { amount:"Fixed Deposit", duration:"Select Duration", review:"Review", pin:"Payment PIN", success:"" };

  if (step === "success") return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", background:"#fff", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px", textAlign:"center" }}>
      <div style={{ fontSize:80, marginBottom:16 }}>🔒</div>
      <div style={{ fontSize:20, fontWeight:600, color:"#121212", marginBottom:8 }}>Deposit Locked In!</div>
      <div style={{ fontSize:13, color:"#9EA7B1", fontWeight:400, marginBottom:32, lineHeight:1.6 }}>
        Your fixed deposit of <span style={{ color:"#7C3AED", fontWeight:600 }}>{formatAmount(amount)}</span> is now active.
      </div>
      <ReviewCard rows={[
        { label:"Amount",           value:formatAmount(amount) },
        { label:"Duration",         value:duration.label },
        { label:"Interest Rate",    value:`${duration.rate} p.a.` },
        { label:"Maturity Date",    value:maturityDateStr(duration.days) },
        { label:"Expected Returns", value:returns(), valueColor:"#16a34a" },
        { label:"Status",           value:"✓ Active", valueColor:"#16a34a" },
      ]} />
      <PrimaryBtn label="Done" onClick={onDone} />
    </div>
  );

  return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom: step==="pin" ? 20 : 56, paddingLeft:20, paddingRight:20 }}>
          <BackBtn onBack={handleBack} label={stepLabel[step]} />
          {step !== "pin" && (
            <AmountHeaderCard amount={amount} label="DEPOSIT AMOUNT" sublabel={`${duration.label} · ${duration.rate} p.a.`} />
          )}
        </div>
      </BgHeader>

      <WhiteSheet>
        {/* AMOUNT */}
        {step === "amount" && (
          <div>
            <AmountDisplay amount={amount} label="DEPOSIT AMOUNT" sublabel="Minimum ₦10,000" />
            <NumKeypad onPress={handleAmtPress} />
            <div style={{ marginTop:20, marginBottom:4 }}>
              <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:600, marginBottom:10 }}>PAYMENT METHOD</div>
              <PaymentMethods selected={payMethod} onSelect={setPayMethod} />
            </div>
            <PrimaryBtn label="Choose Duration" onClick={() => setStep("duration")} disabled={!amount || parseFloat(amount) < 10000} />
          </div>
        )}

        {/* DURATION */}
        {step === "duration" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Select Duration & Rate</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:24 }}>
              {DURATIONS.map(d => (
                <button key={d.days} onClick={() => setDuration(d)} style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 16px", background: duration.days===d.days ? "#F4F6FF" : "#FAFAFA", border: duration.days===d.days ? "1.5px solid #7C3AED" : "1px solid #EDEFFA", borderRadius:14, cursor:"pointer", fontFamily:"'Montserrat',sans-serif", textAlign:"left" }}>
                  <div style={{ width:42, height:42, borderRadius:12, background: duration.days===d.days ? "#F3F0FF" : "#F0F0F0", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <Clock size={20} color={duration.days===d.days ? "#7C3AED" : "#9EA7B1"} strokeWidth={2} />
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, fontSize:13, color:"#121212" }}>{d.label}</div>
                    <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:400, marginTop:2 }}>Matures {maturityDateStr(d.days)}</div>
                  </div>
                  <div style={{ textAlign:"right", marginRight:8 }}>
                    <div style={{ fontWeight:600, fontSize:16, color:"#7C3AED" }}>{d.rate}</div>
                    <div style={{ fontSize:9, color:"#9EA7B1", fontWeight:500 }}>p.a.</div>
                  </div>
                  <div style={{ width:20, height:20, borderRadius:"50%", border: duration.days===d.days ? "none" : "2px solid #D1D5DB", background: duration.days===d.days ? "#7C3AED" : "transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    {duration.days===d.days && <Check size={12} color="#fff" strokeWidth={3} />}
                  </div>
                </button>
              ))}
            </div>
            <PrimaryBtn label="Continue" onClick={() => setStep("review")} />
          </div>
        )}

        {/* REVIEW */}
        {step === "review" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Review Fixed Deposit</div>
            <ReviewCard rows={[
              { label:"Deposit Amount",   value:formatAmount(amount) },
              { label:"Duration",         value:duration.label },
              { label:"Interest Rate",    value:`${duration.rate} p.a.` },
              { label:"Maturity Date",    value:maturityDateStr(duration.days) },
              { label:"Expected Returns", value:returns(), valueColor:"#16a34a" },
              { label:"Payment Method",   value:payMethod==="moore" ? "Moore Balance" : payMethod==="bank" ? "Bank Transfer" : "Debit Card" },
            ]} />
            <InfoBox emoji="⚠️" text="Funds will be locked until the maturity date. Early withdrawal attracts a 2% penalty." bg="#FFF8F0" textColor="#92400E" />
            <PrimaryBtn label="Confirm & Enter PIN" onClick={() => setStep("pin")} />
          </div>
        )}

        {/* PIN */}
        {step === "pin" && <PinEntry pin={pin} onPress={handlePinPress} />}
      </WhiteSheet>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   FLEX SAVE FLOW
   steps: amount → review → pin → success
═══════════════════════════════════════════════════════ */
type FlexStep = "amount" | "review" | "pin" | "success";

function FlexSaveFlow({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const [step, setStep]           = useState<FlexStep>("amount");
  const [amount, setAmount]       = useState("");
  const [payMethod, setPayMethod] = useState<"moore"|"bank"|"card">("moore");
  const [pin, setPin]             = useState("");

  const handleAmtPress = (k: string) => {
    if (k === "⌫") { setAmount(p => p.slice(0,-1)); return; }
    if (k === "." && amount.includes(".")) return;
    if (amount.replace(".","").length >= 10) return;
    setAmount(p => p + k);
  };
  const handlePinPress = (k: string) => {
    if (k === "⌫") { setPin(p => p.slice(0,-1)); return; }
    if (pin.length >= 4) return;
    const next = pin + k; setPin(next);
    if (next.length === 4) setTimeout(() => setStep("success"), 350);
  };
  const handleBack = () => {
    if (step === "amount") onBack();
    else if (step === "review") setStep("amount");
    else if (step === "pin")    setStep("review");
    else                        onDone();
  };
  const stepLabel: Record<FlexStep,string> = { amount:"Flex Save", review:"Review", pin:"Payment PIN", success:"" };

  if (step === "success") return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", background:"#fff", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px", textAlign:"center" }}>
      <div style={{ fontSize:80, marginBottom:16 }}>⚡</div>
      <div style={{ fontSize:20, fontWeight:600, color:"#121212", marginBottom:8 }}>Savings Added!</div>
      <div style={{ fontSize:13, color:"#9EA7B1", fontWeight:400, marginBottom:32, lineHeight:1.6 }}>
        <span style={{ color:"#F97316", fontWeight:600 }}>{formatAmount(amount)}</span> added to Flex Save.<br/>Earning 8% p.a. starting now.
      </div>
      <ReviewCard rows={[
        { label:"Amount Saved",  value:formatAmount(amount) },
        { label:"Daily Interest", value:`~${fmt(Math.round(parseFloat(amount||"0") * 0.08 / 365))} /day` },
        { label:"Rate",          value:"8% p.a." },
        { label:"Availability",  value:"Withdraw Anytime" },
        { label:"Status",        value:"✓ Active", valueColor:"#16a34a" },
      ]} />
      <PrimaryBtn label="Done" onClick={onDone} />
    </div>
  );

  return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom: step==="pin" ? 20 : 56, paddingLeft:20, paddingRight:20 }}>
          <BackBtn onBack={handleBack} label={stepLabel[step]} />
          {step !== "pin" && (
            <AmountHeaderCard amount={amount} label="FLEX SAVE AMOUNT" sublabel="8% p.a. · Daily Interest" />
          )}
        </div>
      </BgHeader>

      <WhiteSheet>
        {step === "amount" && (
          <div>
            <AmountDisplay amount={amount} label="AMOUNT TO SAVE" sublabel="Minimum ₦100 · Withdraw anytime" />
            <NumKeypad onPress={handleAmtPress} />
            <div style={{ marginTop:20, marginBottom:4 }}>
              <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:600, marginBottom:10 }}>PAYMENT METHOD</div>
              <PaymentMethods selected={payMethod} onSelect={setPayMethod} />
            </div>
            <PrimaryBtn label="Review" onClick={() => setStep("review")} disabled={!amount || parseFloat(amount) < 100} />
          </div>
        )}

        {step === "review" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Review Flex Save</div>
            <ReviewCard rows={[
              { label:"Amount",        value:formatAmount(amount) },
              { label:"Daily Interest", value:`~${fmt(Math.round(parseFloat(amount||"0") * 0.08 / 365))} /day` },
              { label:"Rate",          value:"8% p.a." },
              { label:"Payment Method", value:payMethod==="moore" ? "Moore Balance" : payMethod==="bank" ? "Bank Transfer" : "Debit Card" },
              { label:"Withdrawal",    value:"Anytime, no penalty" },
            ]} />
            <InfoBox emoji="⚡" text="Interest is calculated daily and credited to your Flex Save balance at the end of each month." bg="#FFF4ED" textColor="#9A3412" />
            <PrimaryBtn label="Confirm & Enter PIN" onClick={() => setStep("pin")} />
          </div>
        )}

        {step === "pin" && <PinEntry pin={pin} onPress={handlePinPress} />}
      </WhiteSheet>
    </div>
  );
}





/* ═══════════════════════════════════════════════════════
   SAVING DETAIL VIEW
   sub-views: detail | topup | withdraw
═══════════════════════════════════════════════════════ */
type DetailSub  = "detail" | "topup" | "withdraw";
type DetailStep = "amount" | "method" | "pin" | "success";

function SavingDetailView({ saving, onBack }: { saving: MySaving; onBack: () => void }) {
  const [sub, setSub]             = useState<DetailSub>("detail");
  const [flowStep, setFlowStep]   = useState<DetailStep>("amount");
  const [amount, setAmount]       = useState("");
  const [payMethod, setPayMethod] = useState<"moore"|"bank"|"card">("moore");
  const [pin, setPin]             = useState("");

  const Icon = saving.icon;
  const pct  = Math.round((saving.saved / saving.target) * 100);
  const txs  = SAVING_HISTORY[saving.id] || [];

  const startFlow = (type: DetailSub) => { setSub(type); setAmount(""); setPin(""); setFlowStep("amount"); };

  const handleAmtPress = (k: string) => {
    if (k === "⌫") { setAmount(p => p.slice(0,-1)); return; }
    if (k === "." && amount.includes(".")) return;
    if (amount.replace(".","").length >= 10) return;
    setAmount(p => p + k);
  };
  const handlePinPress = (k: string) => {
    if (k === "⌫") { setPin(p => p.slice(0,-1)); return; }
    if (pin.length >= 4) return;
    const next = pin + k; setPin(next);
    if (next.length === 4) setTimeout(() => setFlowStep("success"), 350);
  };
  const handleFlowBack = () => {
    if (flowStep === "amount") { setSub("detail"); }
    else if (flowStep === "method") setFlowStep("amount");
    else if (flowStep === "pin")    setFlowStep(sub === "topup" ? "method" : "amount");
    else { setSub("detail"); setAmount(""); setPin(""); }
  };

  const isTopUp = sub === "topup";

  /* ── SUCCESS ── */
  if (sub !== "detail" && flowStep === "success") return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", background:"#fff", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px", textAlign:"center" }}>
      <div style={{ fontSize:80, marginBottom:16 }}>{isTopUp ? "💰" : "✅"}</div>
      <div style={{ fontSize:20, fontWeight:600, color:"#121212", marginBottom:8 }}>{isTopUp ? "Top Up Successful!" : "Withdrawal Successful!"}</div>
      <div style={{ fontSize:13, color:"#9EA7B1", fontWeight:400, marginBottom:32, lineHeight:1.6 }}>
        <span style={{ color:saving.color, fontWeight:600 }}>{formatAmount(amount)}</span> has been {isTopUp ? "added to" : "withdrawn from"}<br/>
        <span style={{ color:"#121212", fontWeight:600 }}>{saving.name}</span>.
      </div>
      <ReviewCard rows={[
        { label:"Plan",                                value:saving.name },
        { label: isTopUp ? "Amount Added" : "Amount Withdrawn", value:formatAmount(amount) },
        ...(isTopUp ? [{ label:"Payment Method", value:payMethod==="moore"?"Moore Balance":payMethod==="bank"?"Bank Transfer":"Debit Card" }] : [{ label:"Credited To", value:"Moore Balance" }]),
        { label:"Date",   value:new Date().toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}) },
        { label:"Status", value:"✓ Confirmed", valueColor:"#16a34a" },
      ]} />
      <PrimaryBtn label="Done" onClick={() => { setSub("detail"); setAmount(""); setPin(""); }} />
    </div>
  );

  /* ── TOP UP / WITHDRAW FLOW ── */
  if (sub !== "detail") return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom: flowStep==="pin" ? 20 : 56, paddingLeft:20, paddingRight:20 }}>
          <BackBtn onBack={handleFlowBack} label={isTopUp ? "Top Up" : "Withdraw"} />
          {flowStep !== "pin" && (
            <AmountHeaderCard amount={amount} label={isTopUp ? "AMOUNT TO ADD" : "AMOUNT TO WITHDRAW"} sublabel={saving.name} />
          )}
        </div>
      </BgHeader>

      <WhiteSheet>
        {flowStep === "amount" && (
          <div>
            <AmountDisplay amount={amount} label={isTopUp ? "AMOUNT TO ADD" : "AMOUNT TO WITHDRAW"} />
            <NumKeypad onPress={handleAmtPress} />
            <div style={{ marginTop:24 }}>
              <PrimaryBtn label="Continue" onClick={() => setFlowStep(isTopUp ? "method" : "pin")} disabled={!amount || parseFloat(amount) < 100} />
            </div>
          </div>
        )}
        {flowStep === "method" && isTopUp && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:14 }}>Select Payment Method</div>
            <PaymentMethods selected={payMethod} onSelect={setPayMethod} />
            <div style={{ marginTop:16 }}>
              <PrimaryBtn label="Continue" onClick={() => setFlowStep("pin")} />
            </div>
          </div>
        )}
        {flowStep === "pin" && <PinEntry pin={pin} onPress={handlePinPress} />}
      </WhiteSheet>
    </div>
  );

  /* ── MAIN DETAIL VIEW ── */
  return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom:56, paddingLeft:20, paddingRight:20 }}>
          <BackBtn onBack={onBack} label={saving.name} />
          <div style={{ backdropFilter:"blur(25px)", WebkitBackdropFilter:"blur(25px)", background:"rgba(0,0,0,0.15)", border:"0.5px solid rgba(255,255,255,0.5)", borderRadius:22, padding:"20px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
              <div style={{ width:44, height:44, borderRadius:14, background:"rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <Icon size={24} color="#fff" strokeWidth={2} />
              </div>
              <div>
                <div style={{ color:"#fff", fontWeight:600, fontSize:15 }}>{saving.name}</div>
                <div style={{ color:"rgba(255,255,255,0.65)", fontSize:11, marginTop:2 }}>{saving.rate} · {saving.frequency}</div>
              </div>
            </div>
            <div style={{ color:"rgba(255,255,255,0.6)", fontSize:9, fontWeight:600, letterSpacing:0.5, marginBottom:4 }}>AMOUNT SAVED</div>
            <div style={{ color:"#fff", fontWeight:600, fontSize:30, letterSpacing:-0.5, marginBottom:12 }}>{fmt(saving.saved)}.00</div>
            <div style={{ height:6, background:"rgba(255,255,255,0.2)", borderRadius:6, overflow:"hidden", marginBottom:8 }}>
              <div style={{ height:"100%", width:`${pct}%`, background:"#fff", borderRadius:6, transition:"width 0.4s" }} />
            </div>
            <div style={{ display:"flex", justifyContent:"space-between" }}>
              <span style={{ color:"rgba(255,255,255,0.65)", fontSize:10, fontWeight:500 }}>{pct}% of goal</span>
              <span style={{ color:"rgba(255,255,255,0.65)", fontSize:10, fontWeight:500 }}>Target: {fmt(saving.target)}</span>
            </div>
          </div>
        </div>
      </BgHeader>

      <div style={{ background:"#fff", borderRadius:"24px 24px 0 0", marginTop:-24, flex:1, overflowY:"auto", paddingBottom:40, zIndex:10, position:"relative" }}>
        {/* Stats */}
        <div style={{ display:"flex", padding:"20px 20px 0", gap:10, marginBottom:20 }}>
          {[
            { label:"INTEREST RATE", value:saving.rate,      color:"#16a34a" },
            { label:"NEXT DATE",     value:saving.nextDate,  color:"#4361EE" },
            { label:"FREQUENCY",     value:saving.frequency, color:"#7C3AED" },
          ].map(s => (
            <div key={s.label} style={{ flex:1, background:"#F9FAFB", borderRadius:14, padding:"12px 10px", textAlign:"center" }}>
              <div style={{ fontSize:8, color:"#9EA7B1", fontWeight:600, letterSpacing:0.3, marginBottom:4 }}>{s.label}</div>
              <div style={{ fontSize:11, color:s.color, fontWeight:600 }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div style={{ display:"flex", gap:10, paddingLeft:20, paddingRight:20, marginBottom:24 }}>
          <button onClick={() => startFlow("topup")} style={{ flex:1, height:46, background:"#4361EE", color:"#fff", borderRadius:14, border:"none", cursor:"pointer", fontFamily:"'Montserrat',sans-serif", fontWeight:600, fontSize:13, display:"flex", alignItems:"center", justifyContent:"center", gap:6, boxShadow:"0 4px 15px rgba(67,97,238,0.25)" }}>
            <div style={{ display:"flex" }}><ArrowUpRight size={18} color="#fff" strokeWidth={2.5} /></div>
            Top Up
          </button>
          <button onClick={() => startFlow("withdraw")} style={{ flex:1, height:46, background:"#F9FAFB", color:"#121212", borderRadius:14, border:"1.5px solid #EDEFFA", cursor:"pointer", fontFamily:"'Montserrat',sans-serif", fontWeight:600, fontSize:13, display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
            <div style={{ display:"flex" }}><ArrowDownLeft size={18} color="#121212" strokeWidth={2.5} /></div>
            Withdraw
          </button>
        </div>

        {/* Transactions */}
        <div style={{ paddingLeft:20, paddingRight:20 }}>
          <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:14 }}>Transaction History</div>
          <div style={{ background:"#fff", border:"1px solid #F0F0F0", borderRadius:16, overflow:"hidden" }}>
            {txs.map((tx, i) => (
              <div key={tx.id}>
                <div style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px" }}>
                  <div style={{ width:38, height:38, borderRadius:12, background: tx.type==="credit" ? "#F0FDF4" : "#FFF4ED", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    {tx.type === "credit"
                      ? <ArrowDownLeft size={18} color="#16a34a" strokeWidth={2} />
                      : <ArrowUpRight  size={18} color="#F97316"  strokeWidth={2} />}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, fontSize:12, color:"#121212" }}>{tx.desc}</div>
                    <div style={{ fontSize:10, color:"#9EA7B1", fontWeight:400, marginTop:2 }}>{tx.date}</div>
                  </div>
                  <div style={{ fontWeight:600, fontSize:13, color: tx.type==="credit" ? "#16a34a" : "#F97316" }}>
                    {tx.type==="credit" ? "+" : "-"}{fmt(tx.amount)}
                  </div>
                </div>
                {i < txs.length-1 && <div style={{ height:1, background:"#F5F7FA", marginLeft:66 }} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN SCREEN
═══════════════════════════════════════════════════════ */
const TABS = ["Products", "My Savings"] as const;
type Tab = typeof TABS[number];

export function SaveInvestScreen() {
  const navigate = useNavigate();
  const [tab, setTab]                     = useState<Tab>("Products");
  const [mainView, setMainView]           = useState<MainView>("home");
  const [activeProduct, setActiveProduct] = useState<ProductKey>("target");
  const [activeSaving, setActiveSaving]   = useState<MySaving | null>(null);

  const openProduct = (key: ProductKey) => { setActiveProduct(key); setMainView("product-flow"); };
  const openSaving  = (s: MySaving)     => { setActiveSaving(s);   setMainView("saving-detail"); };
  const goHome      = ()                => setMainView("home");

  /* ── Route to flow screens ── */
  if (mainView === "product-flow") {
    const props = { onBack: goHome, onDone: goHome };
    if (activeProduct === "target") return <TargetSavingsFlow {...props} />;
    if (activeProduct === "fixed")  return <FixedDepositFlow  {...props} />;
    if (activeProduct === "flex")   return <FlexSaveFlow      {...props} />;
  }
  if (mainView === "saving-detail" && activeSaving) {
    return <SavingDetailView saving={activeSaving} onBack={goHome} />;
  }

  /* ── Home ── */
  return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", background:"#F7F8FC", minHeight:"100%", display:"flex", flexDirection:"column" }}>

      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom:48, paddingLeft:20, paddingRight:20 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
            <button onClick={() => navigate("/more")} style={{ background:"rgba(255,255,255,0.15)", border:"none", borderRadius:10, width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0 }}>
              <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            </button>
            <span style={{ fontWeight:600, fontSize:18, color:"#fff", flex:1 }}>Save</span>
            <button onClick={() => openProduct("target")} style={{ background:"rgba(255,255,255,0.15)", border:"none", borderRadius:10, width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
              <Plus size={24} color="#fff" strokeWidth={2} />
            </button>
          </div>

          {/* Summary */}
          <div style={{ backdropFilter:"blur(25px)", WebkitBackdropFilter:"blur(25px)", background:"rgba(0,0,0,0.15)", border:"0.5px solid rgba(255,255,255,0.5)", borderRadius:18, padding:"16px 18px" }}>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.65)", fontWeight:600, marginBottom:4 }}>TOTAL SAVINGS</div>
            <div style={{ fontSize:26, color:"#fff", fontWeight:600, marginBottom:10 }}>₦1,047,000.00</div>
            <div style={{ display:"flex", gap:10 }}>
              <div style={{ flex:1, background:"rgba(255,255,255,0.1)", borderRadius:10, padding:"8px 10px" }}>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.6)", fontWeight:600 }}>INTEREST EARNED</div>
                <div style={{ fontSize:13, color:"#4ADE80", fontWeight:600, marginTop:2 }}>+₦87,420.00</div>
              </div>
              <div style={{ flex:1, background:"rgba(255,255,255,0.1)", borderRadius:10, padding:"8px 10px" }}>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.6)", fontWeight:600 }}>ACTIVE PLANS</div>
                <div style={{ fontSize:13, color:"#fff", fontWeight:600, marginTop:2 }}>{MY_SAVINGS.length} Plans</div>
              </div>
            </div>
          </div>
        </div>
      </BgHeader>

      {/* Tabs */}
      <div style={{ background:"#fff", borderRadius:"24px 24px 0 0", marginTop:-24, position:"relative", zIndex:10, padding:"12px 20px", borderBottom:"1px solid #F0F0F0" }}>
        <div style={{ background:"#F4F6FF", borderRadius:50, padding:2, display:"flex", alignItems:"center" }}>
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ flex:1, height:28, borderRadius:25, fontSize:12, fontWeight:500, fontFamily:"'Montserrat',sans-serif", border:"none", cursor:"pointer", background: tab===t ? "#fff" : "#F4F6FF", color: tab===t ? "#3F46D6" : "#10315D", boxShadow: tab===t ? "0px 1px 2px 0px rgba(0,0,0,0.16)" : "none", transition:"all 0.2s" }}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex:1, overflowY:"auto", padding:"16px 20px 100px", background:"#fff" }}>

        {tab === "Products" && (
          <div style={{ background:"#fff", borderRadius:18, border:"1px solid #F0F0F0", overflow:"hidden", boxShadow:"0 2px 10px rgba(0,0,0,0.04)" }}>
            {SAVE_PRODUCTS.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={p.key}>
                  <button onClick={() => openProduct(p.key)} style={{ display:"flex", alignItems:"center", gap:14, background:"transparent", border:"none", padding:"14px 16px", cursor:"pointer", textAlign:"left", width:"100%", fontFamily:"'Montserrat',sans-serif" }}>
                    <div style={{ width:46, height:46, borderRadius:"50%", background:"#F4F6FF", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <Icon size={24} color="#4361EE" strokeWidth={2} />
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:3 }}>
                        <span style={{ fontWeight:600, fontSize:13, color:"#121212" }}>{p.title}</span>
                        <span style={{ fontSize:8, fontWeight:600, color:p.badgeColor, background: p.badgeColor+"18", padding:"2px 7px", borderRadius:6 }}>{p.badge}</span>
                      </div>
                      <div style={{ fontSize:10, color:"#9EA7B1", fontWeight:500, marginBottom:3 }}>{p.desc}</div>
                      <div style={{ fontSize:11, color:p.color, fontWeight:600 }}>{p.rate}</div>
                    </div>
                    <ChevronRight size={24} color="#C4C9D4" strokeWidth={2} />
                  </button>
                  {i < SAVE_PRODUCTS.length - 1 && <div style={{ height:1, background:"#F5F7FA", marginLeft:76 }} />}
                </div>
              );
            })}
          </div>
        )}

        {tab === "My Savings" && (
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {MY_SAVINGS.map(s => {
              const pct  = Math.round((s.saved / s.target) * 100);
              const Icon = s.icon;
              return (
                <button key={s.id} onClick={() => openSaving(s)} style={{ background:"#fff", border:"1px solid #F0F0F0", borderRadius:18, padding:"16px", boxShadow:"0 2px 10px rgba(0,0,0,0.04)", width:"100%", textAlign:"left", cursor:"pointer", fontFamily:"'Montserrat',sans-serif" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                    <div style={{ width:40, height:40, borderRadius:"50%", background:"#F4F6FF", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <Icon size={20} color="#4361EE" strokeWidth={2} />
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:600, fontSize:13, color:"#121212" }}>{s.name}</div>
                      <div style={{ fontSize:10, color:"#9EA7B1", fontWeight:500, marginTop:1 }}>{fmt(s.saved)} of {fmt(s.target)}</div>
                    </div>
                    <span style={{ fontWeight:600, fontSize:14, color:"#4361EE" }}>{pct}%</span>
                  </div>
                  <div style={{ height:6, background:"#F4F6FF", borderRadius:6, overflow:"hidden" }}>
                    <div style={{ height:"100%", width:`${pct}%`, background:"#4361EE", borderRadius:6, transition:"width 0.4s" }} />
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", marginTop:8 }}>
                    <span style={{ fontSize:9, color:"#C4C9D4", fontWeight:500 }}>Saved</span>
                    <span style={{ fontSize:9, color:"#C4C9D4", fontWeight:500 }}>Target: {fmt(s.target)}</span>
                  </div>
                </button>
              );
            })}

            <button onClick={() => openProduct("target")} style={{ width:"100%", height:48, background:"#4361EE", color:"#fff", borderRadius:14, border:"none", cursor:"pointer", fontFamily:"'Montserrat',sans-serif", fontWeight:600, fontSize:14, display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginTop:4 }}>
              <Plus size={24} color="#fff" strokeWidth={2.5} />
              New Savings Plan
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
