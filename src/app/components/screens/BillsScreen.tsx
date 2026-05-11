import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, ChevronDown, Check, X,
  Zap, Tv, Wifi, Target, GraduationCap, MoreHorizontal, ChevronRight,
} from "lucide-react";
import { BgHeader } from "../BgHeader";
import imgOnboarding from "figma:asset/17dc7f79d8b13388492474727215ac30daf4b22f.png";
import imgKeylock from "figma:asset/1793825f41b414890b3ddd50353bed477df3e6ad.png";

/* ─────────────────────────── Types ─────────────────────────── */
type FlowStep = "categories" | "form" | "review" | "pin" | "success";
type ServiceType = "prepaid" | "postpaid";

interface BillProvider {
  key: string;
  name: string;
  description: string;
  initials: string;
  color: string;
  packages?: BillPackage[];
}

interface BillPackage {
  name: string;
  price: string;
  raw: number;
}

interface BillCategory {
  key: string;
  title: string;
  description: string;
  Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  idLabel: string;
  idPlaceholder: string;
  minAmount: number;
  hasServiceType: boolean;
  hasPackages: boolean;
  quickAmounts: number[];
  providers: BillProvider[];
}

/* ─────────────────────────── Bill Data ─────────────────────── */
const BILL_CATEGORIES: BillCategory[] = [
  {
    key: "electricity",
    title: "Electricity",
    description: "Conveniently pay your electricity bills",
    Icon: Zap,
    idLabel: "Meter Number",
    idPlaceholder: "Enter meter number",
    minAmount: 1000,
    hasServiceType: true,
    hasPackages: false,
    quickAmounts: [1000, 2000, 5000, 10000, 20000],
    providers: [
      { key: "eko",   name: "Eko Electricity",  description: "EKEDC — Lagos Island & Environs",         initials: "EK", color: "#4361EE" },
      { key: "ikeja", name: "Ikeja Electric",    description: "IKEDC — Ikeja & Mainland Lagos",          initials: "IE", color: "#F4A261" },
      { key: "aedc",  name: "AEDC",              description: "Abuja Electricity Distribution Company",  initials: "AE", color: "#2A9D8F" },
      { key: "phed",  name: "PHED",              description: "Port Harcourt Electricity Distribution",  initials: "PH", color: "#E63946" },
      { key: "eedc",  name: "EEDC",              description: "Enugu Electricity Distribution Company",  initials: "ED", color: "#457B9D" },
      { key: "jed",   name: "JED",               description: "Jos Electricity Distribution Company",    initials: "JE", color: "#6A4C93" },
    ],
  },
  {
    key: "cable",
    title: "Cable TV",
    description: "Manage your cable TV subscriptions easily",
    Icon: Tv,
    idLabel: "Smartcard Number",
    idPlaceholder: "Enter smartcard number",
    minAmount: 900,
    hasServiceType: false,
    hasPackages: true,
    quickAmounts: [],
    providers: [
      {
        key: "dstv", name: "DSTV", description: "Premium African cable TV subscription", initials: "DS", color: "#003DA5",
        packages: [
          { name: "Padi",       price: "₦2,500",  raw: 2500  },
          { name: "Yanga",      price: "₦3,500",  raw: 3500  },
          { name: "Confam",     price: "₦6,200",  raw: 6200  },
          { name: "Compact",    price: "₦9,000",  raw: 9000  },
          { name: "Compact+",   price: "₦14,250", raw: 14250 },
          { name: "Premium",    price: "₦24,750", raw: 24750 },
        ],
      },
      {
        key: "gotv", name: "GOtv", description: "Affordable digital TV for everyone", initials: "GV", color: "#007B3A",
        packages: [
          { name: "Smallie",  price: "₦900",   raw: 900  },
          { name: "Jinja",    price: "₦1,900", raw: 1900 },
          { name: "Jolli",    price: "₦2,800", raw: 2800 },
          { name: "Max",      price: "₦4,200", raw: 4200 },
          { name: "Supa",     price: "₦6,400", raw: 6400 },
          { name: "Supa+",    price: "₦9,600", raw: 9600 },
        ],
      },
      {
        key: "startimes", name: "StarTimes", description: "Digital TV with wide content range", initials: "ST", color: "#C0392B",
        packages: [
          { name: "Nova",     price: "₦900",   raw: 900  },
          { name: "Basic",    price: "₦1,800", raw: 1800 },
          { name: "Smart",    price: "₦2,800", raw: 2800 },
          { name: "Classic",  price: "₦4,900", raw: 4900 },
          { name: "Super",    price: "₦5,800", raw: 5800 },
        ],
      },
      {
        key: "showmax", name: "Showmax", description: "Premium streaming by MultiChoice", initials: "SH", color: "#FF5733",
        packages: [
          { name: "Mobile",   price: "₦2,900", raw: 2900 },
          { name: "Full",     price: "₦5,500", raw: 5500 },
        ],
      },
    ],
  },
  {
    key: "internet",
    title: "Internet Services",
    description: "Stay connected by managing your internet bills",
    Icon: Wifi,
    idLabel: "Account Number",
    idPlaceholder: "Enter account number",
    minAmount: 1000,
    hasServiceType: false,
    hasPackages: false,
    quickAmounts: [1000, 3000, 5000, 10000, 20000],
    providers: [
      { key: "spectranet", name: "Spectranet",           description: "4G LTE broadband internet service",       initials: "SP", color: "#8B1A1A" },
      { key: "swift",      name: "Swift Network",        description: "High-speed fiber internet solutions",      initials: "SW", color: "#0066CC" },
      { key: "ipnx",       name: "IPNX Nigeria",         description: "Reliable broadband for homes & offices",  initials: "IP", color: "#FF6B00" },
      { key: "smile",      name: "Smile Communications", description: "4G LTE with fast connectivity",           initials: "SM", color: "#4CAF50" },
    ],
  },
  {
    key: "betting",
    title: "Betting",
    description: "Fund your betting wallet seamlessly",
    Icon: Target,
    idLabel: "User ID",
    idPlaceholder: "Enter your user ID",
    minAmount: 100,
    hasServiceType: false,
    hasPackages: false,
    quickAmounts: [500, 1000, 2000, 5000, 10000],
    providers: [
      { key: "bet9ja",    name: "Bet9ja",    description: "Nigeria's leading sports betting platform",      initials: "B9", color: "#006600" },
      { key: "sportybet", name: "SportyBet", description: "Fast-paying sports & casino betting",            initials: "SB", color: "#FF4500" },
      { key: "1xbet",     name: "1xBet",     description: "International sports betting platform",          initials: "1X", color: "#1565C0" },
      { key: "betking",   name: "BetKing",   description: "Trusted sports betting in Nigeria",             initials: "BK", color: "#B71C1C" },
      { key: "nairabet",  name: "NairaBet",  description: "Nigeria's first online sports betting service", initials: "NB", color: "#F57F17" },
    ],
  },
  {
    key: "education",
    title: "Education",
    description: "Pay all your educational fees with ease",
    Icon: GraduationCap,
    idLabel: "Registration Number",
    idPlaceholder: "Enter reg. number",
    minAmount: 500,
    hasServiceType: false,
    hasPackages: false,
    quickAmounts: [5000, 10000, 15000, 25000, 40000],
    providers: [
      { key: "jamb",      name: "JAMB",        description: "Joint Admissions & Matriculation Board",   initials: "JB", color: "#006400" },
      { key: "waec",      name: "WAEC",         description: "West African Examinations Council",        initials: "WC", color: "#8B0000" },
      { key: "neco",      name: "NECO",         description: "National Examinations Council Nigeria",    initials: "NC", color: "#00008B" },
      { key: "schoolfee", name: "School Fees",  description: "Pay tuition & school fees directly",      initials: "SF", color: "#4361EE" },
    ],
  },
  {
    key: "others",
    title: "Others",
    description: "More bills you can easily manage and pay",
    Icon: MoreHorizontal,
    idLabel: "Account Number",
    idPlaceholder: "Enter account number",
    minAmount: 500,
    hasServiceType: false,
    hasPackages: false,
    quickAmounts: [1000, 5000, 10000, 20000, 50000],
    providers: [
      { key: "water",     name: "Water Bill",          description: "State water corporation bill payments",  initials: "WB", color: "#00BCD4" },
      { key: "waste",     name: "Waste Management",    description: "Local government waste levy payments",   initials: "WM", color: "#607D8B" },
      { key: "govt",      name: "Government Services", description: "Revenue, levies and government fees",    initials: "GS", color: "#795548" },
      { key: "insurance", name: "Insurance Premium",   description: "Pay your insurance premiums with ease",  initials: "IN", color: "#9C27B0" },
    ],
  },
];

/* ─────────────────────────── Mock customers ────────────────── */
const MOCK_CUSTOMERS: Record<string, string> = {
  "54035245524": "Tomike Campbell",
  "12345678901": "Adewale Okafor",
  "98765432109": "Ngozi Eze",
  "00123456789": "Samuel Darasimi",
};

/* ─────────────────────────── Helpers ───────────────────────── */
const PIN_PAD = ["1","2","3","4","5","6","7","8","9","","0","⌫"];

const BackspaceIcon = ({ color }: { color: string }) => (
  <svg width="20" height="14" viewBox="0 0 22 16" fill="none">
    <path d="M8 1L1 8L8 15M1 8H21" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 5L19 10M19 5L14 10" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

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

function ProviderBadge({ p, size = 40 }: { p: BillProvider; size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: p.color + "22", border: `1.5px solid ${p.color}40`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ fontWeight: 600, fontSize: size * 0.26, color: p.color, fontFamily: "'Montserrat', sans-serif" }}>{p.initials}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN SCREEN
═══════════════════════════════════════════════════════════════ */
export function BillsScreen() {
  const navigate = useNavigate();

  const [step, setStep]                             = useState<FlowStep>("categories");
  const [selectedCategory, setSelectedCategory]     = useState<BillCategory | null>(null);
  const [selectedProvider, setSelectedProvider]     = useState<BillProvider | null>(null);
  const [showProviderSheet, setShowProviderSheet]   = useState(false);
  const [serviceType, setServiceType]               = useState<ServiceType>("prepaid");
  const [customerId, setCustomerId]                 = useState("");
  const [customerName, setCustomerName]             = useState("");
  const [amount, setAmount]                         = useState("");
  const [selectedPackage, setSelectedPackage]       = useState<BillPackage | null>(null);
  const [schedule, setSchedule]                     = useState(false);
  const [pin, setPin]                               = useState("");

  const now = new Date();
  const dateStr = `${now.getDate().toString().padStart(2,"0")} ${now.toLocaleString("en-US",{month:"short"})} ${now.getFullYear()} ${now.getHours().toString().padStart(2,"0")}:${now.getMinutes().toString().padStart(2,"0")}`;

  /* Auto-resolve customer name */
  useEffect(() => {
    const digits = customerId.replace(/\D/g,"");
    if (digits.length >= 10) {
      setCustomerName(MOCK_CUSTOMERS[digits] || `Customer ${digits.slice(-4)}`);
    } else {
      setCustomerName("");
    }
  }, [customerId]);

  /* Reset provider & fields when category changes */
  const handleCategorySelect = (cat: BillCategory) => {
    setSelectedCategory(cat);
    setSelectedProvider(null);
    setCustomerId(""); setCustomerName(""); setAmount("");
    setSelectedPackage(null); setServiceType("prepaid"); setSchedule(false);
    setStep("form");
  };

  const handleProviderSelect = (p: BillProvider) => {
    setSelectedProvider(p);
    setSelectedPackage(null);
    setShowProviderSheet(false);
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
    if (step === "categories") navigate(-1);
    else if (step === "form") setStep("categories");
    else if (step === "review") setStep("form");
    else if (step === "pin") setStep("review");
    else if (step === "success") resetFlow();
  };

  const resetFlow = () => {
    setStep("categories");
    setSelectedCategory(null); setSelectedProvider(null);
    setCustomerId(""); setCustomerName(""); setAmount("");
    setSelectedPackage(null); setPin(""); setSchedule(false);
  };

  const cat = selectedCategory;
  const prov = selectedProvider;
  const parsedAmount = selectedPackage ? selectedPackage.raw : parseFloat(amount.replace(/,/g,"") || "0");
  const displayAmount = selectedPackage ? selectedPackage.price : (parsedAmount > 0 ? `₦${parsedAmount.toLocaleString()}` : "₦0");

  const canProceedForm = !!(
    prov &&
    customerId.length >= 5 &&
    (cat?.hasPackages ? !!selectedPackage : parsedAmount >= (cat?.minAmount ?? 0))
  );

  const isSlimHeader = step === "pin" || step === "success";

  const stepTitles: Record<FlowStep, string> = {
    categories: "Bills",
    form:       cat ? `Pay ${cat.title}` : "Pay Bill",
    review:     "Review Payment",
    pin:        "Payment PIN",
    success:    "Payment Successful",
  };

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>

      {/* ── Header ── */}
      {step !== "pin" && (
        <BgHeader>
          <div style={{ paddingTop: 52, paddingBottom: isSlimHeader ? 20 : (step === "categories" || (step === "form" && !prov) ? 20 : 28), paddingLeft: 20, paddingRight: 20 }}>

            {/* Back + title row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: step === "review" ? 20 : (isSlimHeader ? 0 : 20) }}>
              <button
                onClick={handleBack}
                style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
              >
                <ArrowLeft size={24} color="#fff" strokeWidth={2} />
              </button>
              <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>{stepTitles[step]}</span>
              <div style={{ width: 34 }} />
            </div>

            {/* Form step — frosted provider card (matches Airtime amount/plan step) */}
            {step === "form" && prov && (
              <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                <ProviderBadge p={prov} size={40} />
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{prov.name}</div>
                  <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 11, fontWeight: 400 }}>{cat?.title}</div>
                </div>
                <button
                  onClick={() => setShowProviderSheet(true)}
                  style={{ background: "rgba(255,255,255,0.15)", border: "0.5px solid rgba(255,255,255,0.4)", borderRadius: 8, padding: "4px 10px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}
                >
                  <span style={{ color: "#fff", fontSize: 10, fontWeight: 600 }}>Change</span>
                  <ChevronDown size={11} color="#fff" strokeWidth={2} />
                </button>
              </div>
            )}

            {/* Review step — provider frosted card with amount (matches Airtime review) */}
            {step === "review" && prov && (
              <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                <ProviderBadge p={prov} size={40} />
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{prov.name}</div>
                  <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 11, fontWeight: 400 }}>{cat?.title}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2 }}>
                  <span style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>{displayAmount}</span>
                  <span style={{ color: "rgba(255,255,255,0.65)", fontSize: 10 }}>Amount</span>
                </div>
              </div>
            )}
          </div>
        </BgHeader>
      )}

      {/* ── Provider picker bottom sheet ── */}
      {showProviderSheet && cat && (
        <div
          style={{ position: "absolute", inset: 0, zIndex: 50, background: "rgba(4,7,56,0.55)", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}
          onClick={() => setShowProviderSheet(false)}
        >
          <div
            style={{ background: "#fff", borderRadius: "24px 24px 0 0", padding: "20px 20px 44px", maxHeight: "70%", overflowY: "auto" }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E5E7EB", margin: "0 auto 18px" }} />
            <div style={{ fontWeight: 600, fontSize: 15, color: "#121212", marginBottom: 18 }}>Select Provider</div>
            {cat.providers.map((p) => (
              <button
                key={p.key}
                onClick={() => handleProviderSelect(p)}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "13px 0", background: "transparent", border: "none", cursor: "pointer", borderBottom: "1px solid #F5F5F5", fontFamily: "'Montserrat', sans-serif" }}
              >
                <ProviderBadge p={p} size={42} />
                <div style={{ flex: 1, textAlign: "left" }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 2 }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, lineHeight: 1.4 }}>{p.description}</div>
                </div>
                {prov?.key === p.key && (
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#4361EE", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Check size={12} color="#fff" strokeWidth={3} />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Main white card ── */}
      <div style={step === "pin" ? {
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 25, overflow: "hidden",
      } : {
        background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24,
        position: "relative", zIndex: 10, flex: 1,
      }}>

        {/* ══════════════ CATEGORIES ══════════════ */}
        {step === "categories" && (
          <div style={{ padding: "20px 20px 100px" }}>
            {BILL_CATEGORIES.map((cat, i) => (
              <div key={cat.key}>
                <button
                  onClick={() => handleCategorySelect(cat)}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "14px 0", background: "transparent", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif", textAlign: "left" }}
                >
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <cat.Icon size={24} color="#4361EE" strokeWidth={2} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 3 }}>{cat.title}</div>
                    <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, lineHeight: 1.5 }}>{cat.description}</div>
                  </div>
                  <ChevronRight size={24} color="#CFD3D8" strokeWidth={2} />
                </button>
                {i < BILL_CATEGORIES.length - 1 && <div style={{ height: 1, background: "#F5F5F5" }} />}
              </div>
            ))}
          </div>
        )}

        {/* ══════════════ FORM ══════════════ */}
        {step === "form" && cat && (
          <div style={{ padding: "20px 20px 40px", overflowY: "auto" }}>

            {/* ── Service Provider selector — only shown before a provider is chosen ── */}
            {!prov && (
              <div style={{ marginBottom: 18 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontWeight: 600, fontSize: 14, color: "#10315D" }}>Service Provider</span>
                </div>
                <button
                  onClick={() => setShowProviderSheet(true)}
                  style={{ width: "100%", border: "1.5px solid #E0E0E0", borderRadius: 12, padding: "13px 14px", display: "flex", alignItems: "center", gap: 10, background: "#FAFAFA", cursor: "pointer", fontFamily: "'Montserrat', sans-serif", textAlign: "left" }}
                >
                  <span style={{ flex: 1, fontSize: 14, fontWeight: 400, color: "#9EA7B1" }}>Select a provider</span>
                  <ChevronDown size={16} color="#C4C9D4" strokeWidth={2} />
                </button>
              </div>
            )}

            {/* ── Fields shown only after provider is selected ── */}
            {prov && (
              <>
                {/* Service Type — electricity only */}
                {cat.hasServiceType && (
                  <div style={{ marginBottom: 18 }}>
                    <span style={{ fontWeight: 600, fontSize: 14, color: "#10315D", display: "block", marginBottom: 8 }}>Service Type</span>
                    <div style={{ display: "flex", gap: 10 }}>
                      {(["prepaid", "postpaid"] as ServiceType[]).map(type => (
                        <button
                          key={type}
                          onClick={() => setServiceType(type)}
                          style={{ flex: 1, height: 44, borderRadius: 10, border: serviceType === type ? "1.5px solid #4361EE" : "1.5px solid #E0E0E0", background: serviceType === type ? "#EEF0FF" : "#FAFAFA", display: "flex", alignItems: "center", gap: 8, paddingLeft: 12, cursor: "pointer", fontFamily: "'Montserrat', sans-serif" }}
                        >
                          <div style={{ width: 16, height: 16, borderRadius: "50%", border: serviceType === type ? "2px solid #4361EE" : "2px solid #D0D5DD", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            {serviceType === type && <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#4361EE" }} />}
                          </div>
                          <span style={{ fontSize: 13, fontWeight: serviceType === type ? 600 : 500, color: serviceType === type ? "#4361EE" : "#424242" }}>
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* ID / Meter / Smartcard field */}
                <div style={{ marginBottom: 18 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontWeight: 600, fontSize: 14, color: "#10315D" }}>{cat.idLabel}</span>
                    <button style={{ background: "transparent", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif" }}>
                      <span style={{ color: "#4361EE", fontSize: 13, fontWeight: 600 }}>Find Beneficiary</span>
                    </button>
                  </div>
                  <div style={{ border: `1.5px solid ${customerId ? "#4361EE40" : "#E0E0E0"}`, borderRadius: 12, padding: "13px 14px", background: customerId ? "#fff" : "#FAFAFA", transition: "border 0.2s", display: "flex", alignItems: "center", gap: 8 }}>
                    <input
                      value={customerId}
                      onChange={e => setCustomerId(e.target.value.replace(/\D/g,""))}
                      placeholder={cat.idPlaceholder}
                      inputMode="numeric"
                      style={{ flex: 1, border: "none", outline: "none", fontSize: 14, fontWeight: 500, color: "#121212", fontFamily: "'Montserrat', sans-serif", background: "transparent" }}
                    />
                    {customerId.length > 0 && (
                      <button onClick={() => { setCustomerId(""); setCustomerName(""); }} style={{ background: "transparent", border: "none", cursor: "pointer", padding: 2 }}>
                        <X size={24} color="#9EA7B1" strokeWidth={2} />
                      </button>
                    )}
                  </div>
                  {/* Resolved name chip */}
                  {customerName && (
                    <div style={{ marginTop: 8, background: "#F0F3FF", borderRadius: 10, padding: "9px 13px", border: "1px solid #4361EE20", display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4361EE", flexShrink: 0 }} />
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#4361EE" }}>{customerName}</span>
                    </div>
                  )}
                </div>

                {/* ── Cable TV: Package selection ── */}
                {cat.hasPackages && prov.packages && (
                  <div style={{ marginBottom: 18 }}>
                    <span style={{ fontWeight: 600, fontSize: 14, color: "#10315D", display: "block", marginBottom: 10 }}>Select Package</span>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      {prov.packages.map((pkg) => {
                        const sel = selectedPackage?.name === pkg.name;
                        return (
                          <button
                            key={pkg.name}
                            onClick={() => setSelectedPackage(pkg)}
                            style={{ padding: "12px 10px", borderRadius: 12, border: sel ? "1.5px solid #4361EE" : "1.5px solid #E0E0E0", background: sel ? "#EEF0FF" : "#FAFAFA", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 3, transition: "all 0.15s", fontFamily: "'Montserrat', sans-serif" }}
                          >
                            <span style={{ fontWeight: 600, fontSize: 13, color: sel ? "#4361EE" : "#121212" }}>{prov.name} {pkg.name}</span>
                            <span style={{ fontWeight: 600, fontSize: 12, color: sel ? "#4361EE" : "#6B7A99" }}>{pkg.price}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ── Non-package: Amount input with quick pills ── */}
                {!cat.hasPackages && (
                  <div style={{ marginBottom: 18 }}>
                    <span style={{ fontWeight: 600, fontSize: 14, color: "#10315D", display: "block", marginBottom: 8 }}>Amount</span>
                    <div style={{ border: `1.5px solid ${amount && parsedAmount < cat.minAmount ? "#EF444440" : amount ? "#4361EE40" : "#E0E0E0"}`, borderRadius: 12, padding: "13px 14px", background: amount ? "#fff" : "#FAFAFA", transition: "border 0.2s", display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 15, fontWeight: 600, color: "#9EA7B1" }}>₦</span>
                      <input
                        value={amount}
                        onChange={e => setAmount(e.target.value.replace(/[^0-9.]/g,""))}
                        placeholder="0.00"
                        inputMode="decimal"
                        style={{ flex: 1, border: "none", outline: "none", fontSize: 14, fontWeight: 500, color: "#121212", fontFamily: "'Montserrat', sans-serif", background: "transparent" }}
                      />
                    </div>
                    <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 5 }}>
                      Min: <span style={{ fontWeight: 600, color: amount && parsedAmount < cat.minAmount ? "#EF4444" : "#4361EE" }}>₦{cat.minAmount.toLocaleString()}</span>
                    </div>
                    {/* Quick amount pills */}
                    <div style={{ display: "flex", gap: 7, marginTop: 12, flexWrap: "wrap" }}>
                      {cat.quickAmounts.map(a => (
                        <button
                          key={a}
                          onClick={() => setAmount(String(a))}
                          style={{ padding: "6px 12px", borderRadius: 20, border: amount === String(a) ? "1.5px solid #4361EE" : "1.5px solid #E0E0E0", fontSize: 12, fontWeight: 600, color: "#4361EE", background: amount === String(a) ? "#EEF0FF" : "#F4F6FF", fontFamily: "'Montserrat', sans-serif", cursor: "pointer", transition: "all 0.15s" }}
                        >
                          ₦{a.toLocaleString()}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Schedule toggle */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#F4F6FF", borderRadius: 14, padding: "12px 16px", marginBottom: 20, marginTop: 4 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>Schedule payment</div>
                    <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>Set a future date & time</div>
                  </div>
                  <Toggle on={schedule} onToggle={() => setSchedule(s => !s)} />
                </div>

                <button
                  onClick={() => { if (canProceedForm) setStep("review"); }}
                  disabled={!canProceedForm}
                  style={{ width: "100%", background: canProceedForm ? "#4361EE" : "#D0D5DD", color: "#fff", borderRadius: 12, height: 48, fontWeight: 600, fontSize: 16, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: canProceedForm ? "pointer" : "not-allowed", transition: "background 0.2s", boxShadow: canProceedForm ? "0px 4px 15px rgba(67,97,238,0.25)" : "none" }}
                >
                  Proceed
                </button>
              </>
            )}
          </div>
        )}

        {/* ══════════════ REVIEW ══════════════ */}
        {step === "review" && cat && prov && (
          <div style={{ padding: "24px 20px 100px", background: "#fff" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {[
                { label: "Transaction Type", value: `${cat.title} Payment` },
                { label: "Provider",         value: prov.name },
                ...(cat.hasServiceType ? [{ label: "Service Type", value: serviceType.charAt(0).toUpperCase() + serviceType.slice(1) }] : []),
                { label: cat.idLabel,        value: customerId },
                ...(customerName ? [{ label: "Customer Name", value: customerName }] : []),
                ...(cat.hasPackages && selectedPackage ? [{ label: "Package", value: `${prov.name} ${selectedPackage.name}` }] : []),
                { label: "Amount",           value: displayAmount },
                { label: "Transaction Date", value: dateStr },
                { label: "Scheduled",        value: schedule ? "Yes" : "No" },
              ].map((row, i, arr) => (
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
              Confirm Payment
            </button>
          </div>
        )}

        {/* ══════════════ PIN ══════════════ */}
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

        {/* ══════════════ SUCCESS ══════════════ */}
        {step === "success" && cat && prov && (
          <div style={{ position: "absolute", inset: 0, zIndex: 30, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            <div onClick={resetFlow} style={{ position: "absolute", top: -500, left: 0, right: 0, bottom: 0, background: "rgba(4,7,56,0.55)" }} />
            <div style={{ position: "relative", zIndex: 1, background: "#fff", borderRadius: "24px 24px 0 0", padding: "0 20px 36px", boxShadow: "0 -8px 40px rgba(0,0,0,0.18)" }}>
              <div style={{ display: "flex", justifyContent: "center", paddingTop: 10, marginBottom: 14 }}>
                <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E5E7EB" }} />
              </div>

              <div style={{ fontSize: 58, marginBottom: 8, textAlign: "center", lineHeight: 1 }}>
                {cat.key === "electricity" ? "⚡" : cat.key === "cable" ? "📺" : cat.key === "internet" ? "🌐" : cat.key === "betting" ? "🎯" : cat.key === "education" ? "🎓" : "🧾"}
              </div>
              <div style={{ fontWeight: 600, fontSize: 20, color: "#121212", marginBottom: 4, textAlign: "center" }}>
                Payment Successful!
              </div>
              <div style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400, marginBottom: 18, textAlign: "center" }}>
                Your {cat.title.toLowerCase()} bill has been paid
              </div>

              <div style={{ background: "#F4F6FF", borderRadius: 18, padding: "16px", marginBottom: 14, border: "1px solid #ECF0FF" }}>
                <div style={{ textAlign: "center", marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #E5E7EB" }}>
                  <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500, marginBottom: 3 }}>Amount Paid</div>
                  <div style={{ fontWeight: 600, fontSize: 26, color: "#3F46D6", letterSpacing: -0.5 }}>{displayAmount}</div>
                </div>
                {[
                  { label: "Provider",  value: prov.name },
                  { label: cat.idLabel, value: customerId },
                  ...(customerName ? [{ label: "Customer", value: customerName }] : []),
                  ...(cat.hasPackages && selectedPackage ? [{ label: "Package", value: selectedPackage.name }] : []),
                  { label: "Date",      value: dateStr },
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
                  Pay Again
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