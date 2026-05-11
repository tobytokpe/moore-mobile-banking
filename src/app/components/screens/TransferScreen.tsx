import React, { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Search, ChevronDown, Check, Download, Share2, X } from "lucide-react";
import { BgHeader } from "../BgHeader";
import imgOnboarding from "figma:asset/17dc7f79d8b13388492474727215ac30daf4b22f.png";
import imgKeylock from "figma:asset/1793825f41b414890b3ddd50353bed477df3e6ad.png";

type FlowStep = "recipient" | "amount" | "review" | "pin" | "success";

interface Recipient {
  initials: string;
  name: string;
  bank: string;
  accountNo: string;
  color: string;
}

const BENEFICIARIES: Recipient[] = [
  { initials: "TC", name: "Tomike",    bank: "Moore",  accountNo: "0017256409", color: "#4361EE" },
  { initials: "AD", name: "Adewale",   bank: "Moore",  accountNo: "0023415678", color: "#718096" },
  { initials: "NE", name: "Ngozi E.",  bank: "Zenith", accountNo: "2098765432", color: "#00BCD4" },
  { initials: "EB", name: "Emeka B.",  bank: "Access", accountNo: "0045678901", color: "#FFC107" },
  { initials: "TO", name: "Tomike C.", bank: "GTBank", accountNo: "0011234567", color: "#212121" },
  { initials: "FO", name: "Funke O.",  bank: "UBA",    accountNo: "2034567890", color: "#E91E63" },
];

const MOCK_LOOKUP: Record<string, string> = {
  "0017256409": "Timothy Campbell",
  "2098765432": "Amanda Ibandia",
  "0023415678": "Adewale Okafor",
};

const formatAmount = (raw: string): string => {
  if (!raw || raw === ".") return "₦0";
  if (raw.includes(".")) {
    const [whole, dec] = raw.split(".");
    return `₦${parseInt(whole || "0", 10).toLocaleString()}.${dec}`;
  }
  return `₦${parseInt(raw, 10).toLocaleString()}`;
};

const KEYPAD = ["1","2","3","4","5","6","7","8","9",".","0","⌫"];
const PIN_PAD = ["1","2","3","4","5","6","7","8","9","","0","⌫"];

const BackspaceIcon = ({ color }: { color: string }) => (
  <svg width="20" height="14" viewBox="0 0 22 16" fill="none">
    <path d="M8 1L1 8L8 15M1 8H21" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 5L19 10M19 5L14 10" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export function TransferScreen() {
  const navigate = useNavigate();

  const [step, setStep]                 = useState<FlowStep>("recipient");
  const [accountInput, setAccountInput] = useState("");
  const [recipient, setRecipient]       = useState<Recipient | null>(null);
  const [amount, setAmount]             = useState("");
  const [scheduleTransfer, setScheduleTransfer] = useState(false);
  const [pin, setPin]                   = useState("");

  const now = new Date();
  const transferDate = `${now.getDate().toString().padStart(2, "0")} ${now.toLocaleString("en-US", { month: "short" })} ${now.getFullYear()} ${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;

  const resolvedName = accountInput.length >= 10 ? (MOCK_LOOKUP[accountInput] || "Account Holder") : null;
  const resolvedRecipient: Recipient | null = resolvedName
    ? {
        initials: resolvedName.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase(),
        name: resolvedName,
        bank: "Moore",
        accountNo: accountInput,
        color: "#4361EE",
      }
    : null;

  const goToAmount = (r: Recipient) => {
    setRecipient(r);
    setStep("amount");
  };

  const handleBack = () => {
    if (step === "recipient") navigate(-1);
    else if (step === "amount")  setStep("recipient");
    else if (step === "review")  setStep("amount");
    else if (step === "pin")     setStep("review");
    else if (step === "success") { resetFlow(); }
  };

  const resetFlow = () => {
    setStep("recipient");
    setRecipient(null);
    setAmount("");
    setPin("");
    setAccountInput("");
  };

  const handleKeypadPress = (key: string) => {
    if (key === "⌫") { setAmount(p => p.slice(0, -1)); return; }
    if (key === "." && amount.includes(".")) return;
    if (amount.replace(".", "").length >= 10) return;
    setAmount(p => p + key);
  };

  const handlePinPress = (key: string) => {
    if (key === "⌫") { setPin(p => p.slice(0, -1)); return; }
    if (pin.length >= 4) return;
    const next = pin + key;
    setPin(next);
    if (next.length === 4) setTimeout(() => setStep("success"), 350);
  };

  const isSlimHeader = ["pin", "success"].includes(step);

  const stepTitles: Record<FlowStep, string> = {
    recipient: "Transfer",
    amount:    "Enter Amount",
    review:    "Review Transfer",
    pin:       "Payment PIN",
    success:   "Transfer",
  };

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>

      {/* ── Header ── */}
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: isSlimHeader ? 20 : 56, paddingLeft: 20, paddingRight: 20 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: (step === "recipient" || step === "amount" || step === "review") ? 20 : 0 }}>
            <button
              onClick={handleBack}
              style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
            >
              <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            </button>
            <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>{stepTitles[step]}</span>
            <div style={{ width: 34 }} />
          </div>

          {step === "recipient" && (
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

          {step === "amount" && recipient && (
            <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: recipient.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{recipient.initials}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{recipient.name}</div>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 11, fontWeight: 400 }}>{recipient.bank} · {recipient.accountNo}</div>
              </div>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#22c55e", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Check size={12} color="#fff" strokeWidth={3} />
              </div>
            </div>
          )}

          {step === "review" && recipient && (
            <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: recipient.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{recipient.initials}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{recipient.name}</div>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 11, fontWeight: 400 }}>{recipient.bank} · {recipient.accountNo}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2 }}>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>{formatAmount(amount)}</span>
                <span style={{ color: "rgba(255,255,255,0.65)", fontSize: 10, fontWeight: 400 }}>Amount</span>
              </div>
            </div>
          )}
        </div>
      </BgHeader>

      {/* ── White Card ── */}
      <div style={step === "pin" ? {
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        zIndex: 25,
        overflow: "hidden",
      } : {
        background: "#fff",
        borderRadius: "24px 24px 0 0",
        marginTop: -24,
        position: "relative",
        zIndex: 10,
        flex: 1,
      }}>

        {/* ════════════════════════════ STEP 1: Recipient ════════════════════════════ */}
        {step === "recipient" && (
          <div style={{ padding: "20px 20px 100px" }}>

            {/* Recipient header row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontWeight: 600, fontSize: 14, color: "#10315D" }}>Recipient details</span>
              <button style={{ color: "#4361EE", fontSize: 13, fontWeight: 600, background: "transparent", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif" }}>Find Beneficiary</button>
            </div>

            {/* Resolved recipient card — tapping navigates to Amount step */}
            {resolvedRecipient ? (
              <div
                onClick={() => goToAmount(resolvedRecipient)}
                style={{ border: "1.5px solid #22c55e", borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, marginBottom: 20, background: "#f0fdf4", cursor: "pointer" }}
              >
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: resolvedRecipient.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>{resolvedRecipient.initials}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{resolvedRecipient.name}</div>
                  <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400 }}>{resolvedRecipient.bank} · {accountInput}</div>
                </div>
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#22c55e", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Check size={12} color="#fff" strokeWidth={3} />
                </div>
                <button
                  onClick={e => { e.stopPropagation(); setAccountInput(""); }}
                  style={{ background: "transparent", border: "none", cursor: "pointer", padding: 4 }}
                >
                  <X size={14} color="#9EA7B1" strokeWidth={2} />
                </button>
              </div>
            ) : (
              <div style={{ border: "1px solid #E0E0E0", borderRadius: 12, padding: "12px 14px", display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                <Search size={24} color="#9EA7B1" strokeWidth={2} />
                <input
                  value={accountInput}
                  onChange={e => setAccountInput(e.target.value)}
                  placeholder="Account no. / Phone number / Email"
                  style={{ flex: 1, border: "none", outline: "none", fontSize: 13, color: "#121212", fontFamily: "'Montserrat', sans-serif", fontWeight: 400, background: "transparent" }}
                />
                {accountInput.length > 0 && (
                  <button onClick={() => setAccountInput("")} style={{ background: "transparent", border: "none", cursor: "pointer", padding: 2 }}>
                    <X size={13} color="#9EA7B1" strokeWidth={2} />
                  </button>
                )}
              </div>
            )}

            {/* Recent Beneficiaries — tapping navigates directly to Amount step */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 14 }}>Recent Beneficiaries</div>
              <div style={{ display: "flex", gap: 14, overflowX: "auto", paddingBottom: 8 }}>
                {BENEFICIARIES.map((b, i) => (
                  <button
                    key={i}
                    onClick={() => goToAmount(b)}
                    style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minWidth: 58, background: "transparent", border: "none", cursor: "pointer", padding: 0 }}
                  >
                    <div style={{ position: "relative" }}>
                      <div style={{ width: 54, height: 54, borderRadius: "50%", background: b.color, display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid #fff", boxShadow: "0 4px 14px rgba(0,0,0,0.15)" }}>
                        <span style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>{b.initials}</span>
                      </div>
                      <div style={{ position: "absolute", bottom: 0, right: 0, width: 18, height: 18, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #E0E0E0", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
                        <span style={{ fontSize: 7, fontWeight: 900, color: "#3F46D6" }}>m</span>
                      </div>
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 600, color: "#424242", textAlign: "center" }}>{b.name}</span>
                    <span style={{ fontSize: 9, fontWeight: 400, color: "#9EA7B1" }}>{b.bank}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ════════════════════════════ STEP 2: Amount ════════════════════════════ */}
        {step === "amount" && (
          <div style={{ display: "flex", flexDirection: "column", padding: "24px 20px 20px" }}>

            <div style={{ textAlign: "center", marginBottom: 14 }}>
              <div style={{ fontSize: amount.length > 8 ? 30 : amount.length > 5 ? 36 : 44, fontWeight: 600, color: amount ? "#121212" : "#D0D5DD", letterSpacing: -1, lineHeight: 1.1, transition: "font-size 0.15s" }}>
                {amount ? formatAmount(amount) : "₦0"}
              </div>
              <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 6 }}>Enter transfer amount</div>
            </div>

            <div style={{ display: "flex", gap: 7, justifyContent: "center", marginBottom: 14, flexWrap: "wrap" }}>
              {["1000", "5000", "10000", "20000", "50000"].map(a => (
                <button
                  key={a}
                  onClick={() => setAmount(a)}
                  style={{ padding: "7px 13px", borderRadius: 20, border: amount === a ? "1.5px solid #4361EE" : "1.5px solid #E0E0E0", fontSize: 12, fontWeight: 600, color: "#4361EE", background: amount === a ? "#EEF0FF" : "#F4F6FF", fontFamily: "'Montserrat', sans-serif", cursor: "pointer", transition: "all 0.15s" }}
                >
                  ₦{parseInt(a).toLocaleString()}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#F4F6FF", borderRadius: 14, padding: "12px 16px", marginBottom: 14 }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>Schedule for transfer</div>
                <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>Set a future date & time</div>
              </div>
              <button
                onClick={() => setScheduleTransfer(s => !s)}
                style={{ width: 44, height: 24, borderRadius: 12, background: scheduleTransfer ? "#4361EE" : "#D0D5DD", border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0 }}
              >
                <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: scheduleTransfer ? 23 : 3, transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 4, marginBottom: 14 }}>
              {KEYPAD.map(key => (
                <button
                  key={key}
                  onClick={() => handleKeypadPress(key)}
                  style={{ height: 56, borderRadius: 12, background: key === "⌫" ? "#FEF2F2" : "#FAFAFA", border: "1px solid #F0F0F0", cursor: "pointer", fontSize: key === "." ? 22 : key === "⌫" ? 16 : 22, fontWeight: 500, color: key === "⌫" ? "#EF4444" : "#121212", fontFamily: "'Montserrat', sans-serif", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  {key === "⌫" ? <BackspaceIcon color="#EF4444" /> : key}
                </button>
              ))}
            </div>

            <button
              onClick={() => { if (amount && parseFloat(amount) > 0) setStep("review"); }}
              disabled={!amount || parseFloat(amount) <= 0}
              style={{ width: "100%", background: amount && parseFloat(amount) > 0 ? "#4361ee" : "#D0D5DD", color: "#fff", borderRadius: 12, height: 48, fontWeight: 600, fontSize: 16, boxShadow: amount && parseFloat(amount) > 0 ? "0px 4px 15px 0px rgba(0,0,0,0.10)" : "none", fontFamily: "'Montserrat', sans-serif", border: "none", cursor: amount && parseFloat(amount) > 0 ? "pointer" : "not-allowed", transition: "background 0.2s" }}
            >
              Proceed
            </button>
          </div>
        )}

        {/* ════════════════════════════ STEP 3: Review ════════════════════════════ */}
        {step === "review" && recipient && (
          <div style={{ padding: "24px 20px 100px", background: "#fff" }}>

            

            <div style={{ display: "flex", flexDirection: "column" }}>
              {([
                { label: "Transaction Amount",    value: formatAmount(amount) },
                { label: "Transaction Date",      value: `${now.getDate().toString().padStart(2,"0")} ${now.toLocaleString("en-US",{month:"short"})}, ${now.getFullYear()} ${now.getHours().toString().padStart(2,"0")}:${now.getMinutes().toString().padStart(2,"0")}:${now.getSeconds().toString().padStart(2,"0")}` },
                { label: "Recipient Bank",        value: `${recipient.bank} Bank` },
                { label: "Recipient",             value: recipient.name },
                { label: "Recipient Account No.", value: recipient.accountNo },
                { label: "Remark",               value: `NXM${recipient.accountNo.slice(1, 8)}${amount.slice(0, 4).padStart(4, "0")}` },
              ] as { label: string; value: string }[]).map((row, i, arr) => (
                <div key={row.label} style={{ marginBottom: i < arr.length - 1 ? 12 : 0 }}>
                  <div style={{ marginBottom: 3 }}>
                    <span style={{ fontSize: 10, color: "#6774B0", fontWeight: 400, lineHeight: "14px" }}>{row.label}</span>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#10315D", lineHeight: "16px" }}>{row.value}</div>
                  {i < arr.length - 1 && <div style={{ height: 1, background: "#EDEFFA", marginTop: 12 }} />}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 20, marginBottom: 20 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
              <span style={{ fontSize: 12, color: "#22c55e", fontWeight: 500 }}>No transfer fee — Moore to Moore</span>
            </div>

            <button
              onClick={() => { setPin(""); setStep("pin"); }}
              style={{ width: "100%", background: "#4361ee", color: "#fff", borderRadius: 12, height: 48, fontWeight: 600, fontSize: 16, boxShadow: "0px 4px 15px 0px rgba(0,0,0,0.10)", fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer" }}
            >
              Confirm Transfer
            </button>
          </div>
        )}

        {/* ════════════════════════════ STEP 4: PIN ════════════════════════════ */}
        {step === "pin" && (
          <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>

            <img
              src={imgOnboarding}
              alt=""
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }}
            />
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.32)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", top: -68, left: -66, width: 200, height: 200, borderRadius: "50%", background: "rgba(66,133,244,0.25)", pointerEvents: "none" }} />

            <div style={{ position: "relative", zIndex: 1, flex: 1, display: "flex", flexDirection: "column", paddingTop: 52 }}>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", marginBottom: 16 }}>
                <button
                  onClick={handleBack}
                  style={{ background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", padding: 4 }}
                >
                  <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
                    <path d="M17 6H1M1 6L6 1M1 6L6 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div style={{ background: "#F4F6FF", borderRadius: 6, width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontWeight: 900, fontSize: 12, color: "#4361EE", fontFamily: "'Montserrat', sans-serif" }}>m</span>
                  </div>
                  <span style={{ color: "#fff", fontWeight: 600, fontSize: 16, fontFamily: "'Montserrat', sans-serif" }}>Moore</span>
                </div>
              </div>

              <div style={{ padding: "0 20px", marginBottom: 20 }}>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 20, lineHeight: "32px", fontFamily: "'Montserrat', sans-serif" }}>
                  Enter Payment PIN
                </span>
              </div>

              <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
                <img src={imgKeylock} alt="" style={{ width: 100, height: 100, objectFit: "contain" }} />
              </div>

              <div style={{ display: "flex", justifyContent: "center", gap: 18, marginBottom: 40 }}>
                {[0, 1, 2, 3].map(i => (
                  <div
                    key={i}
                    style={{
                      width: 15, height: 15, borderRadius: "50%",
                      background: i < pin.length ? "#5470F0" : "#D9D9D9",
                      transition: "background 0.15s",
                      boxShadow: i < pin.length ? "0 0 0 3px rgba(84,112,240,0.30)" : "none",
                    }}
                  />
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "center" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 67px)", columnGap: 16, rowGap: 16 }}>
                  {PIN_PAD.map((key, idx) => (
                    <button
                      key={idx}
                      onClick={() => key && handlePinPress(key)}
                      style={{
                        width: 67, height: 67, borderRadius: 12,
                        background: key === "" ? "transparent" : "rgba(0,0,0,0.15)",
                        backdropFilter: key === "" ? "none" : "blur(25px)",
                        WebkitBackdropFilter: key === "" ? "none" : "blur(25px)",
                        border: key === "" ? "none" : "0.5px solid rgba(255,255,255,0.5)",
                        cursor: key ? "pointer" : "default",
                        color: "#fff",
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: 29, fontWeight: 600,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        outline: "none",
                        WebkitTapHighlightColor: "transparent",
                      }}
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

        {/* ════════════════════════════ STEP 5: Success ════════════════════════════ */}
        {step === "success" && recipient && (
          <div style={{ position: "absolute", inset: 0, zIndex: 30, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>

            <div
              onClick={resetFlow}
              style={{ position: "absolute", top: -500, left: 0, right: 0, bottom: 0, background: "rgba(4,7,56,0.55)" }}
            />

            <div style={{ position: "relative", zIndex: 1, background: "#fff", borderRadius: "24px 24px 0 0", padding: "0 20px 36px", boxShadow: "0 -8px 40px rgba(0,0,0,0.18)" }}>

              <div style={{ display: "flex", justifyContent: "center", paddingTop: 10, marginBottom: 14 }}>
                <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E5E7EB" }} />
              </div>

              <div style={{ fontSize: 58, marginBottom: 8, textAlign: "center", lineHeight: 1 }}>🎊</div>
              <div style={{ fontWeight: 600, fontSize: 20, color: "#121212", marginBottom: 4, textAlign: "center" }}>Transfer Successful!</div>
              <div style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400, marginBottom: 18, textAlign: "center" }}>Your transfer has been processed successfully</div>

              <div style={{ background: "#F4F6FF", borderRadius: 18, padding: "16px", marginBottom: 14, border: "1px solid #ECF0FF" }}>
                <div style={{ textAlign: "center", marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #E5E7EB" }}>
                  <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500, marginBottom: 3 }}>Amount Sent</div>
                  <div style={{ fontWeight: 600, fontSize: 26, color: "#3F46D6", letterSpacing: -0.5 }}>{formatAmount(amount)}</div>
                </div>
                {[
                  { label: "To",   value: recipient.name },
                  { label: "Bank", value: `${recipient.bank} Bank` },
                  { label: "Date", value: transferDate },
                ].map((row, i, arr) => (
                  <div key={row.label}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0" }}>
                      <span style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 500 }}>{row.label}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#121212" }}>{row.value}</span>
                    </div>
                    {i < arr.length - 1 && <div style={{ height: 1, background: "#EBEBEB" }} />}
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                <button style={{ height: 44, borderRadius: 12, background: "#F4F6FF", border: "1.5px solid #ECF0FF", color: "#3F46D6", fontSize: 12, fontWeight: 600, fontFamily: "'Montserrat', sans-serif", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  <Download size={16} color="#4361EE" strokeWidth={2} /> Download Image
                </button>
                <button style={{ height: 44, borderRadius: 12, background: "#F4F6FF", border: "1.5px solid #ECF0FF", color: "#3F46D6", fontSize: 12, fontWeight: 600, fontFamily: "'Montserrat', sans-serif", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  <Download size={16} color="#4361EE" strokeWidth={2} /> Download PDF
                </button>
              </div>

              <button
                style={{ width: "100%", background: "#4361ee", color: "#fff", borderRadius: 12, height: 48, fontWeight: 600, fontSize: 15, marginBottom: 10, boxShadow: "0px 4px 15px 0px rgba(0,0,0,0.10)", fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
              >
                <Share2 size={16} color="#4361EE" strokeWidth={2} />
                Share Receipt
              </button>
              <button
                onClick={resetFlow}
                style={{ width: "100%", background: "#F4F6FF", color: "#3F46D6", borderRadius: 12, height: 48, fontWeight: 600, fontSize: 15, fontFamily: "'Montserrat', sans-serif", border: "1.5px solid #ECF0FF", cursor: "pointer" }}
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}