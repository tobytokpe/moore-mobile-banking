import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, BarChart2, TrendingUp, FileText, Landmark, ChevronRight, Plus,
  Check, Clock, CreditCard, Smartphone, Building2, ArrowUpRight, ArrowDownLeft,
  type LucideIcon,
} from "lucide-react";
import { BgHeader } from "../BgHeader";

/* ─── Types ─────────────────────────────────────────────── */
type ProductKey  = "mutual-fund" | "stocks" | "tbills" | "bonds";
type MainView    = "home" | "product-flow" | "invest-detail";

interface InvestProduct {
  key: ProductKey;
  icon: LucideIcon;
  color: string;
  title: string;
  desc: string;
  rate: string;
  badge: string;
  badgeColor: string;
}
interface MyInvestment {
  id: number;
  name: string;
  type: ProductKey;
  invested: number;
  currentValue: number;
  gain: number;
  gainPct: number;
  color: string;
  icon: LucideIcon;
  detail: string;
}
interface TxItem {
  id: string; date: string; type: "credit" | "debit"; amount: number; desc: string;
}

/* ─── Static Data ────────────────────────────────────────── */
const INVEST_PRODUCTS: InvestProduct[] = [
  { key:"mutual-fund", icon:BarChart2,  color:"#4361EE", title:"Mutual Funds",    desc:"Diversified portfolios — money market, balanced & equity",  rate:"12–28% p.a.",    badge:"Popular",      badgeColor:"#4361EE" },
  { key:"stocks",      icon:TrendingUp, color:"#16a34a", title:"Stocks (NGX)",    desc:"Buy & sell shares listed on the Nigerian Exchange",         rate:"Variable",       badge:"High Potential",badgeColor:"#16a34a" },
  { key:"tbills",      icon:FileText,   color:"#7C3AED", title:"Treasury Bills",  desc:"Short-term government securities, low risk",                rate:"Up to 22% p.a.", badge:"Gov't Backed",  badgeColor:"#7C3AED" },
  { key:"bonds",       icon:Landmark,   color:"#F97316", title:"FGN Bonds",       desc:"Long-term government bonds with fixed coupon payments",     rate:"14–17% p.a.",    badge:"Fixed Income",  badgeColor:"#F97316" },
];

const MY_INVESTMENTS: MyInvestment[] = [
  { id:1, name:"Stanbic IBTC Money Market", type:"mutual-fund", invested:250000, currentValue:287500, gain:37500,  gainPct:15.0,  color:"#4361EE", icon:BarChart2,  detail:"Money Market Fund" },
  { id:2, name:"GT Holdings (GTCO)",        type:"stocks",      invested:22750,  currentValue:24650,  gain:1900,   gainPct:8.35,  color:"#16a34a", icon:TrendingUp, detail:"500 units @ ₦45.50"  },
  { id:3, name:"91-Day T-Bills",            type:"tbills",      invested:100000, currentValue:104625, gain:4625,   gainPct:4.625, color:"#7C3AED", icon:FileText,   detail:"Due 10 Jun 2026"      },
];

const INVEST_HISTORY: Record<number, TxItem[]> = {
  1: [
    { id:"i1t1", date:"01 Mar 2026", type:"credit", amount:50000,  desc:"Monthly top-up"    },
    { id:"i1t2", date:"01 Feb 2026", type:"credit", amount:50000,  desc:"Monthly top-up"    },
    { id:"i1t3", date:"01 Jan 2026", type:"credit", amount:50000,  desc:"Monthly top-up"    },
    { id:"i1t4", date:"30 Nov 2025", type:"credit", amount:100000, desc:"Initial investment" },
  ],
  2: [
    { id:"i2t1", date:"10 Mar 2026", type:"credit", amount:11375, desc:"Buy 250 units GTCO @ ₦45.50" },
    { id:"i2t2", date:"22 Feb 2026", type:"credit", amount:11375, desc:"Buy 250 units GTCO @ ₦45.50" },
  ],
  3: [
    { id:"i3t1", date:"11 Mar 2026", type:"credit", amount:100000, desc:"T-Bill purchase — 91 days" },
  ],
};

const FUNDS = [
  { key:"money-market", name:"Money Market Fund", risk:"Low Risk",    rate:"12–14% p.a.", desc:"Short-term instruments. Stable, liquid returns.",        color:"#4361EE" },
  { key:"balanced",     name:"Balanced Fund",     risk:"Medium Risk", rate:"16–20% p.a.", desc:"Mix of bonds and equities. Growth + stability.",         color:"#7C3AED" },
  { key:"equity",       name:"Equity Fund",       risk:"High Risk",   rate:"20–28% p.a.", desc:"Stock market investments. Higher growth potential.",     color:"#16a34a" },
];

const NGX_STOCKS = [
  { ticker:"DANGCEM",   name:"Dangote Cement",   price:350.00, change:+2.34, pct:+0.67 },
  { ticker:"GTCO",      name:"GT Holdings",       price:45.50,  change:+0.80, pct:+1.79 },
  { ticker:"ZENITH",    name:"Zenith Bank",       price:38.10,  change:-0.40, pct:-1.04 },
  { ticker:"MTNN",      name:"MTN Nigeria",       price:250.00, change:+5.00, pct:+2.04 },
  { ticker:"AIRTELAFRI",name:"Airtel Africa",     price:2150.00,change:-25.0, pct:-1.15 },
  { ticker:"BUACEMENT", name:"BUA Cement",        price:115.50, change:+1.50, pct:+1.31 },
];

const TENORS = [
  { days:91,  label:"91 Days",  rate:"18.5%", matDays:91  },
  { days:182, label:"182 Days", rate:"19.2%", matDays:182 },
  { days:364, label:"364 Days", rate:"21.5%", matDays:364 },
];

const BOND_LIST = [
  { key:"fgn-2027", name:"FGN Apr 2027 Bond", coupon:"14.25%", maturity:"Apr 2027", minAmt:50000  },
  { key:"fgn-2029", name:"FGN Jun 2029 Bond", coupon:"15.50%", maturity:"Jun 2029", minAmt:50000  },
  { key:"fgn-2032", name:"FGN Mar 2032 Bond", coupon:"16.75%", maturity:"Mar 2032", minAmt:100000 },
];

/* ─── Utils ──────────────────────────────────────────────── */
function fmt(n: number) { return "₦" + n.toLocaleString(); }
function formatAmount(raw: string): string {
  if (!raw || raw === ".") return "₦0";
  if (raw.includes(".")) {
    const [whole, dec] = raw.split(".");
    return `₦${parseInt(whole||"0",10).toLocaleString()}.${dec}`;
  }
  return `₦${parseInt(raw,10).toLocaleString()}`;
}
function matDate(days: number) {
  const d = new Date(); d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"});
}

/* ─── Constants ──────────────────────────────────────────── */
const KEYPAD  = ["1","2","3","4","5","6","7","8","9",".","0","⌫"];
const PIN_PAD = ["1","2","3","4","5","6","7","8","9","","0","⌫"];

/* ═══════════════════════════════════════════════════════════
   SHARED COMPONENTS
═══════════════════════════════════════════════════════════ */
function BackBtn({ onBack, label }: { onBack: () => void; label: string }) {
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
      <button onClick={onBack} style={{ width:34, height:34, borderRadius:"50%", background:"rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center", border:"none", cursor:"pointer" }}>
        <ArrowLeft size={24} color="#fff" strokeWidth={2} />
      </button>
      <span style={{ color:"#fff", fontWeight:600, fontSize:17 }}>{label}</span>
      <div style={{ width:34 }} />
    </div>
  );
}

function PrimaryBtn({ label, onClick, disabled }: { label: string; onClick?: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{ width:"100%", background:disabled?"#A3B3FF":"#4361EE", color:"#fff", borderRadius:14, height:50, fontWeight:600, fontSize:15, fontFamily:"'Montserrat',sans-serif", border:"none", cursor:disabled?"default":"pointer", boxShadow:disabled?"none":"0 4px 15px rgba(67,97,238,0.25)" }}>
      {label}
    </button>
  );
}

function ReviewCard({ rows }: { rows: Array<{label:string; value:string; valueColor?:string}> }) {
  return (
    <div style={{ background:"#F9FAFB", borderRadius:16, padding:"4px 16px", marginBottom:24 }}>
      {rows.map((r,i,a) => (
        <div key={r.label}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0" }}>
            <span style={{ fontSize:12, color:"#9EA7B1", fontWeight:400 }}>{r.label}</span>
            <span style={{ fontSize:13, color:r.valueColor||"#121212", fontWeight:600 }}>{r.value}</span>
          </div>
          {i < a.length-1 && <div style={{ height:1, background:"#F0F0F0" }} />}
        </div>
      ))}
    </div>
  );
}

function PaymentMethods({ selected, onSelect }: { selected:"moore"|"bank"|"card"; onSelect:(m:"moore"|"bank"|"card")=>void }) {
  const opts = [
    { key:"moore" as const, Icon:Smartphone, label:"Moore Account Balance", sub:"Available: ₦482,300.00" },
    { key:"bank"  as const, Icon:Building2,  label:"Bank Transfer",          sub:"GT Bank ··· 4521"       },
    { key:"card"  as const, Icon:CreditCard, label:"Debit Card",             sub:"Mastercard ··· 8843"    },
  ];
  return (
    <div>
      {opts.map(({key,Icon,label,sub}) => (
        <button key={key} onClick={()=>onSelect(key)} style={{ width:"100%", display:"flex", alignItems:"center", gap:14, padding:"14px 16px", background:selected===key?"#F4F6FF":"#FAFAFA", border:selected===key?"1.5px solid #4361EE":"1px solid #EDEFFA", borderRadius:14, marginBottom:10, cursor:"pointer", fontFamily:"'Montserrat',sans-serif", textAlign:"left" }}>
          <div style={{ width:42, height:42, borderRadius:12, background:selected===key?"#EEF0FF":"#F0F0F0", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <Icon size={20} color={selected===key?"#4361EE":"#9EA7B1"} strokeWidth={2} />
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:600, fontSize:13, color:"#121212" }}>{label}</div>
            <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:400, marginTop:2 }}>{sub}</div>
          </div>
          <div style={{ width:20, height:20, borderRadius:"50%", border:selected===key?"none":"2px solid #D1D5DB", background:selected===key?"#4361EE":"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            {selected===key && <Check size={12} color="#fff" strokeWidth={3} />}
          </div>
        </button>
      ))}
    </div>
  );
}

const BsIcon = () => (
  <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
    <path d="M8 1L1 8L8 15" stroke="#121212" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M1 8H21" stroke="#121212" strokeWidth="2" strokeLinecap="round"/>
    <path d="M14 5L19 10M19 5L14 10" stroke="#121212" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

function NumKeypad({ onPress }: { onPress:(k:string)=>void }) {
  return (
    <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8 }}>
      {KEYPAD.map((k,i) => (
        <button key={i} onClick={()=>onPress(k)} style={{ height:56, borderRadius:14, background:k==="⌫"?"transparent":"#F4F6FF", border:"none", cursor:"pointer", fontFamily:"'Montserrat',sans-serif", fontWeight:600, fontSize:18, color:"#121212", display:"flex", alignItems:"center", justifyContent:"center" }}>
          {k==="⌫" ? <BsIcon/> : k}
        </button>
      ))}
    </div>
  );
}

function AmountDisplay({ amount, label="AMOUNT", sublabel }: { amount:string; label?:string; sublabel?:string }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", marginBottom:20 }}>
      <div style={{ fontSize:9, color:"#9EA7B1", fontWeight:600, letterSpacing:0.5, marginBottom:6 }}>{label}</div>
      <div style={{ fontSize:38, fontWeight:600, color:amount?"#121212":"#D1D5DB", letterSpacing:-1, marginBottom:sublabel?4:16 }}>{amount?formatAmount(amount):"₦0"}</div>
      {sublabel && <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:500, marginBottom:16 }}>{sublabel}</div>}
    </div>
  );
}

function PinEntry({ pin, onPress }: { pin:string; onPress:(k:string)=>void }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", paddingTop:20 }}>
      <div style={{ fontWeight:600, fontSize:16, color:"#121212", marginBottom:6 }}>Enter your PIN</div>
      <div style={{ fontSize:12, color:"#9EA7B1", fontWeight:400, marginBottom:32 }}>4-digit transaction PIN</div>
      <div style={{ display:"flex", gap:16, marginBottom:40 }}>
        {[0,1,2,3].map(i=>(
          <div key={i} style={{ width:14, height:14, borderRadius:"50%", background:i<pin.length?"#4361EE":"#E8EAF6", border:i<pin.length?"none":"2px solid #C4C9D4", transition:"all 0.15s" }}/>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, width:"100%" }}>
        {PIN_PAD.map((k,idx) => (
          <button key={idx} onClick={()=>k&&onPress(k)} style={{ height:58, borderRadius:14, background:k===""?"transparent":"#F4F6FF", border:"none", cursor:k?"pointer":"default", fontFamily:"'Montserrat',sans-serif", fontWeight:600, fontSize:20, color:"#121212", display:"flex", alignItems:"center", justifyContent:"center" }}>
            {k==="⌫"?<BsIcon/>:k}
          </button>
        ))}
      </div>
    </div>
  );
}

function InfoBox({ emoji, text, bg, textColor }: { emoji:string; text:string; bg:string; textColor:string }) {
  return (
    <div style={{ background:bg, borderRadius:14, padding:"12px 16px", display:"flex", gap:10, alignItems:"flex-start", marginBottom:24 }}>
      <div style={{ fontSize:18, flexShrink:0 }}>{emoji}</div>
      <div style={{ fontSize:11, color:textColor, fontWeight:500, lineHeight:1.5 }}>{text}</div>
    </div>
  );
}

function AmountHeaderCard({ amount, label, sublabel }: { amount:string; label:string; sublabel?:string }) {
  return (
    <div style={{ backdropFilter:"blur(25px)", WebkitBackdropFilter:"blur(25px)", background:"rgba(0,0,0,0.15)", border:"0.5px solid rgba(255,255,255,0.5)", borderRadius:20, padding:"16px 20px", textAlign:"center" }}>
      <div style={{ color:"rgba(255,255,255,0.6)", fontSize:10, fontWeight:600, letterSpacing:0.3, marginBottom:6 }}>{label}</div>
      <div style={{ color:"#fff", fontWeight:600, fontSize:32, letterSpacing:-1 }}>{amount?formatAmount(amount):<span style={{ opacity:0.4 }}>₦0</span>}</div>
      {sublabel && <div style={{ color:"rgba(255,255,255,0.65)", fontSize:12, marginTop:4 }}>{sublabel}</div>}
    </div>
  );
}

function WhiteSheet({ children }: { children:React.ReactNode }) {
  return (
    <div style={{ background:"#fff", borderRadius:"24px 24px 0 0", marginTop:-24, flex:1, padding:"24px 20px 40px", zIndex:10, position:"relative", overflowY:"auto" }}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MUTUAL FUNDS FLOW  ·  amount → fund → review → pin → success
═══════════════════════════════════════════════════════════ */
type MFStep = "amount" | "fund" | "review" | "pin" | "success";

function MutualFundsFlow({ onBack, onDone }: { onBack:()=>void; onDone:()=>void }) {
  const [step, setStep]           = useState<MFStep>("amount");
  const [amount, setAmount]       = useState("");
  const [fund, setFund]           = useState(FUNDS[0]);
  const [payMethod, setPayMethod] = useState<"moore"|"bank"|"card">("moore");
  const [pin, setPin]             = useState("");

  const onAmt = (k:string) => {
    if (k==="⌫"){ setAmount(p=>p.slice(0,-1)); return; }
    if (k==="."&&amount.includes(".")) return;
    if (amount.replace(".","").length>=10) return;
    setAmount(p=>p+k);
  };
  const onPin = (k:string) => {
    if (k==="⌫"){ setPin(p=>p.slice(0,-1)); return; }
    if (pin.length>=4) return;
    const n=pin+k; setPin(n);
    if (n.length===4) setTimeout(()=>setStep("success"),350);
  };
  const back = () => {
    if (step==="amount") onBack();
    else if (step==="fund")   setStep("amount");
    else if (step==="review") setStep("fund");
    else if (step==="pin")    setStep("review");
    else onDone();
  };
  const titles: Record<MFStep,string> = { amount:"Mutual Funds", fund:"Choose Fund", review:"Review", pin:"Payment PIN", success:"" };

  if (step==="success") return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", background:"#fff", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px", textAlign:"center" }}>
      <div style={{ fontSize:80, marginBottom:16 }}>📈</div>
      <div style={{ fontSize:20, fontWeight:600, color:"#121212", marginBottom:8 }}>Investment Active!</div>
      <div style={{ fontSize:13, color:"#9EA7B1", fontWeight:400, marginBottom:32, lineHeight:1.6 }}>
        <span style={{ color:"#16a34a", fontWeight:600 }}>{formatAmount(amount)}</span> invested in<br/>
        <span style={{ color:"#121212", fontWeight:600 }}>{fund.name}</span>.
      </div>
      <ReviewCard rows={[
        { label:"Amount",          value:formatAmount(amount) },
        { label:"Fund",            value:fund.name },
        { label:"Risk Level",      value:fund.risk },
        { label:"Expected Returns",value:fund.rate },
        { label:"Status",          value:"✓ Active", valueColor:"#16a34a" },
      ]}/>
      <PrimaryBtn label="Done" onClick={onDone}/>
    </div>
  );

  return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom:step==="pin"?20:56, paddingLeft:20, paddingRight:20 }}>
          <BackBtn onBack={back} label={titles[step]}/>
          {step!=="pin" && <AmountHeaderCard amount={amount} label="INVESTMENT AMOUNT" sublabel={`${fund.name} · ${fund.rate}`}/>}
        </div>
      </BgHeader>
      <WhiteSheet>
        {step==="amount" && (
          <div>
            <AmountDisplay amount={amount} label="AMOUNT TO INVEST" sublabel="Minimum ₦5,000"/>
            <NumKeypad onPress={onAmt}/>
            <div style={{ marginTop:20, marginBottom:4 }}>
              <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:600, marginBottom:10 }}>PAYMENT METHOD</div>
              <PaymentMethods selected={payMethod} onSelect={setPayMethod}/>
            </div>
            <PrimaryBtn label="Choose Fund" onClick={()=>setStep("fund")} disabled={!amount||parseFloat(amount)<5000}/>
          </div>
        )}
        {step==="fund" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Select Fund Type</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:24 }}>
              {FUNDS.map(f=>(
                <button key={f.key} onClick={()=>setFund(f)} style={{ display:"flex", alignItems:"flex-start", gap:14, padding:"14px 16px", background:fund.key===f.key?"#F4F6FF":"#FAFAFA", border:fund.key===f.key?`1.5px solid ${f.color}`:"1px solid #EDEFFA", borderRadius:14, cursor:"pointer", fontFamily:"'Montserrat',sans-serif", textAlign:"left" }}>
                  <div style={{ width:42, height:42, borderRadius:12, background:f.color+"18", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2 }}>
                    <BarChart2 size={20} color={f.color} strokeWidth={2}/>
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:3 }}>
                      <span style={{ fontWeight:600, fontSize:13, color:"#121212" }}>{f.name}</span>
                      <span style={{ fontSize:8, fontWeight:600, color:f.color, background:f.color+"18", padding:"2px 7px", borderRadius:6 }}>{f.risk}</span>
                    </div>
                    <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:400, marginBottom:4 }}>{f.desc}</div>
                    <div style={{ fontSize:12, color:f.color, fontWeight:600 }}>{f.rate}</div>
                  </div>
                  <div style={{ width:20, height:20, borderRadius:"50%", border:fund.key===f.key?"none":"2px solid #D1D5DB", background:fund.key===f.key?f.color:"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:4 }}>
                    {fund.key===f.key && <Check size={12} color="#fff" strokeWidth={3}/>}
                  </div>
                </button>
              ))}
            </div>
            <PrimaryBtn label="Review Investment" onClick={()=>setStep("review")}/>
          </div>
        )}
        {step==="review" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Review Investment</div>
            <ReviewCard rows={[
              { label:"Amount",           value:formatAmount(amount) },
              { label:"Fund",             value:fund.name },
              { label:"Risk Level",       value:fund.risk },
              { label:"Expected Returns", value:fund.rate },
              { label:"Payment Method",   value:payMethod==="moore"?"Moore Balance":payMethod==="bank"?"Bank Transfer":"Debit Card" },
            ]}/>
            <InfoBox emoji="📊" text="Returns are estimates and not guaranteed. Mutual fund investments are subject to market risk." bg="#F0FDF4" textColor="#166534"/>
            <PrimaryBtn label="Confirm & Enter PIN" onClick={()=>setStep("pin")}/>
          </div>
        )}
        {step==="pin" && <PinEntry pin={pin} onPress={onPin}/>}
      </WhiteSheet>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STOCKS FLOW  ·  stock → qty → method → review → pin → success
═══════════════════════════════════════════════════════════ */
type StockStep = "stock" | "qty" | "method" | "review" | "pin" | "success";

function StocksFlow({ onBack, onDone }: { onBack:()=>void; onDone:()=>void }) {
  const [step, setStep]           = useState<StockStep>("stock");
  const [stock, setStock]         = useState(NGX_STOCKS[1]);
  const [qty, setQty]             = useState("");
  const [payMethod, setPayMethod] = useState<"moore"|"bank"|"card">("moore");
  const [pin, setPin]             = useState("");

  const totalValue = qty ? stock.price * parseInt(qty||"0") : 0;

  const onQtyPress = (k:string) => {
    if (k==="⌫"){ setQty(p=>p.slice(0,-1)); return; }
    if (k===".") return; // no decimals for qty
    if (qty.length>=5) return;
    setQty(p=>p+k);
  };
  const onPin = (k:string) => {
    if (k==="⌫"){ setPin(p=>p.slice(0,-1)); return; }
    if (pin.length>=4) return;
    const n=pin+k; setPin(n);
    if (n.length===4) setTimeout(()=>setStep("success"),350);
  };
  const back = () => {
    if (step==="stock")  onBack();
    else if (step==="qty")    setStep("stock");
    else if (step==="method") setStep("qty");
    else if (step==="review") setStep("method");
    else if (step==="pin")    setStep("review");
    else onDone();
  };
  const titles: Record<StockStep,string> = { stock:"Stocks (NGX)", qty:"Enter Quantity", method:"Payment Method", review:"Review Order", pin:"Payment PIN", success:"" };

  if (step==="success") return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", background:"#fff", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px", textAlign:"center" }}>
      <div style={{ fontSize:80, marginBottom:16 }}>🚀</div>
      <div style={{ fontSize:20, fontWeight:600, color:"#121212", marginBottom:8 }}>Order Placed!</div>
      <div style={{ fontSize:13, color:"#9EA7B1", fontWeight:400, marginBottom:32, lineHeight:1.6 }}>
        Your order for <span style={{ color:"#16a34a", fontWeight:600 }}>{qty} units</span> of<br/>
        <span style={{ color:"#121212", fontWeight:600 }}>{stock.name} ({stock.ticker})</span> has been placed.
      </div>
      <ReviewCard rows={[
        { label:"Stock",         value:`${stock.name} (${stock.ticker})` },
        { label:"Quantity",      value:`${parseInt(qty).toLocaleString()} units` },
        { label:"Price/Unit",    value:fmt(stock.price) },
        { label:"Total Value",   value:fmt(totalValue), valueColor:"#16a34a" },
        { label:"Payment",       value:payMethod==="moore"?"Moore Balance":payMethod==="bank"?"Bank Transfer":"Debit Card" },
        { label:"Status",        value:"✓ Submitted", valueColor:"#16a34a" },
      ]}/>
      <PrimaryBtn label="Done" onClick={onDone}/>
    </div>
  );

  return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom:step==="pin"?20:56, paddingLeft:20, paddingRight:20 }}>
          <BackBtn onBack={back} label={titles[step]}/>
          {step!=="pin" && (
            <div style={{ backdropFilter:"blur(25px)", WebkitBackdropFilter:"blur(25px)", background:"rgba(0,0,0,0.15)", border:"0.5px solid rgba(255,255,255,0.5)", borderRadius:20, padding:"16px 20px" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div>
                  <div style={{ color:"rgba(255,255,255,0.6)", fontSize:10, fontWeight:600, letterSpacing:0.3, marginBottom:4 }}>SELECTED STOCK</div>
                  <div style={{ color:"#fff", fontWeight:600, fontSize:16 }}>{stock.ticker}</div>
                  <div style={{ color:"rgba(255,255,255,0.65)", fontSize:11, marginTop:2 }}>{stock.name}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ color:"#fff", fontWeight:600, fontSize:20 }}>{fmt(stock.price)}</div>
                  <div style={{ fontSize:12, color:stock.change>=0?"#4ADE80":"#F87171", fontWeight:600, marginTop:2 }}>
                    {stock.change>=0?"+":""}{stock.change.toFixed(2)} ({stock.change>=0?"+":""}{stock.pct.toFixed(2)}%)
                  </div>
                </div>
              </div>
              {qty && <div style={{ marginTop:12, paddingTop:12, borderTop:"1px solid rgba(255,255,255,0.15)", display:"flex", justifyContent:"space-between" }}>
                <span style={{ color:"rgba(255,255,255,0.6)", fontSize:11 }}>Order Value</span>
                <span style={{ color:"#fff", fontWeight:600, fontSize:13 }}>{fmt(totalValue)}</span>
              </div>}
            </div>
          )}
        </div>
      </BgHeader>
      <WhiteSheet>
        {/* STOCK PICKER */}
        {step==="stock" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Select a Stock</div>
            <div style={{ display:"flex", flexDirection:"column", gap:0, background:"#fff", border:"1px solid #F0F0F0", borderRadius:16, overflow:"hidden" }}>
              {NGX_STOCKS.map((s,i)=>(
                <div key={s.ticker}>
                  <button onClick={()=>{setStock(s);setStep("qty");}} style={{ width:"100%", display:"flex", alignItems:"center", gap:12, padding:"14px 16px", background:stock.ticker===s.ticker?"#F4F6FF":"transparent", border:"none", cursor:"pointer", fontFamily:"'Montserrat',sans-serif", textAlign:"left" }}>
                    <div style={{ width:42, height:42, borderRadius:12, background:"#16a34a18", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <TrendingUp size={20} color="#16a34a" strokeWidth={2}/>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:600, fontSize:13, color:"#121212" }}>{s.name}</div>
                      <div style={{ fontSize:10, color:"#9EA7B1", fontWeight:400, marginTop:1 }}>{s.ticker} · NGX</div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontWeight:600, fontSize:13, color:"#121212" }}>{fmt(s.price)}</div>
                      <div style={{ fontSize:11, fontWeight:600, color:s.change>=0?"#16a34a":"#ef4444", marginTop:2 }}>
                        {s.change>=0?"+":""}{s.pct.toFixed(2)}%
                      </div>
                    </div>
                  </button>
                  {i<NGX_STOCKS.length-1 && <div style={{ height:1, background:"#F5F7FA", marginLeft:70 }}/>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* QTY */}
        {step==="qty" && (
          <div>
            <AmountDisplay amount={qty ? fmt(parseInt(qty)*stock.price) : ""} label="ORDER VALUE" sublabel={`${qty||"0"} units × ${fmt(stock.price)}`}/>
            <div style={{ textAlign:"center", marginBottom:20 }}>
              <div style={{ fontSize:9, color:"#9EA7B1", fontWeight:600, letterSpacing:0.5, marginBottom:4 }}>QUANTITY (UNITS)</div>
              <div style={{ fontSize:42, fontWeight:600, color:qty?"#121212":"#D1D5DB", letterSpacing:-1 }}>{qty||"0"}</div>
            </div>
            <NumKeypad onPress={onQtyPress}/>
            <div style={{ marginTop:20 }}>
              <PrimaryBtn label="Select Payment Method" onClick={()=>setStep("method")} disabled={!qty||parseInt(qty)===0}/>
            </div>
          </div>
        )}

        {/* METHOD */}
        {step==="method" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:14 }}>Payment Method</div>
            <PaymentMethods selected={payMethod} onSelect={setPayMethod}/>
            <div style={{ marginTop:16 }}>
              <PrimaryBtn label="Review Order" onClick={()=>setStep("review")}/>
            </div>
          </div>
        )}

        {/* REVIEW */}
        {step==="review" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Review Order</div>
            <ReviewCard rows={[
              { label:"Stock",        value:`${stock.name} (${stock.ticker})` },
              { label:"Order Type",   value:"Market Buy" },
              { label:"Quantity",     value:`${parseInt(qty).toLocaleString()} units` },
              { label:"Price/Unit",   value:fmt(stock.price) },
              { label:"Total Value",  value:fmt(totalValue), valueColor:"#16a34a" },
              { label:"Payment",      value:payMethod==="moore"?"Moore Balance":payMethod==="bank"?"Bank Transfer":"Debit Card" },
            ]}/>
            <InfoBox emoji="📉" text="Stock prices fluctuate. The final execution price may differ slightly from the current market price shown." bg="#F0FDF4" textColor="#166534"/>
            <PrimaryBtn label="Confirm & Enter PIN" onClick={()=>setStep("pin")}/>
          </div>
        )}
        {step==="pin" && <PinEntry pin={pin} onPress={onPin}/>}
      </WhiteSheet>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   TREASURY BILLS FLOW  ·  amount → tenor → review → pin → success
═══════════════════════════════════════════════════════════ */
type TBillStep = "amount" | "tenor" | "review" | "pin" | "success";

function TBillsFlow({ onBack, onDone }: { onBack:()=>void; onDone:()=>void }) {
  const [step, setStep]           = useState<TBillStep>("amount");
  const [amount, setAmount]       = useState("");
  const [tenor, setTenor]         = useState(TENORS[0]);
  const [payMethod, setPayMethod] = useState<"moore"|"bank"|"card">("moore");
  const [pin, setPin]             = useState("");

  const onAmt = (k:string) => {
    if (k==="⌫"){ setAmount(p=>p.slice(0,-1)); return; }
    if (k==="."&&amount.includes(".")) return;
    if (amount.replace(".","").length>=10) return;
    setAmount(p=>p+k);
  };
  const onPin = (k:string) => {
    if (k==="⌫"){ setPin(p=>p.slice(0,-1)); return; }
    if (pin.length>=4) return;
    const n=pin+k; setPin(n);
    if (n.length===4) setTimeout(()=>setStep("success"),350);
  };
  const back = () => {
    if (step==="amount") onBack();
    else if (step==="tenor")  setStep("amount");
    else if (step==="review") setStep("tenor");
    else if (step==="pin")    setStep("review");
    else onDone();
  };
  const yieldAmt = () => {
    const p=parseFloat(amount||"0");
    const r=parseFloat(tenor.rate)/100;
    return fmt(Math.round(p*r*(tenor.days/365)));
  };
  const titles: Record<TBillStep,string> = { amount:"Treasury Bills", tenor:"Select Tenor", review:"Review", pin:"Payment PIN", success:"" };

  if (step==="success") return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", background:"#fff", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px", textAlign:"center" }}>
      <div style={{ fontSize:80, marginBottom:16 }}>🏛️</div>
      <div style={{ fontSize:20, fontWeight:600, color:"#121212", marginBottom:8 }}>T-Bill Purchased!</div>
      <div style={{ fontSize:13, color:"#9EA7B1", fontWeight:400, marginBottom:32, lineHeight:1.6 }}>
        Your <span style={{ color:"#7C3AED", fontWeight:600 }}>{tenor.label}</span> Treasury Bill worth<br/>
        <span style={{ color:"#121212", fontWeight:600 }}>{formatAmount(amount)}</span> is now active.
      </div>
      <ReviewCard rows={[
        { label:"Face Value",    value:formatAmount(amount) },
        { label:"Tenor",         value:tenor.label },
        { label:"Rate",          value:`${tenor.rate} p.a.` },
        { label:"Maturity Date", value:matDate(tenor.days) },
        { label:"Yield",         value:yieldAmt(), valueColor:"#16a34a" },
        { label:"Status",        value:"✓ Active", valueColor:"#16a34a" },
      ]}/>
      <PrimaryBtn label="Done" onClick={onDone}/>
    </div>
  );

  return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom:step==="pin"?20:56, paddingLeft:20, paddingRight:20 }}>
          <BackBtn onBack={back} label={titles[step]}/>
          {step!=="pin" && <AmountHeaderCard amount={amount} label="FACE VALUE" sublabel={`${tenor.label} · ${tenor.rate} p.a.`}/>}
        </div>
      </BgHeader>
      <WhiteSheet>
        {step==="amount" && (
          <div>
            <AmountDisplay amount={amount} label="FACE VALUE" sublabel="Minimum ₦50,000"/>
            <NumKeypad onPress={onAmt}/>
            <div style={{ marginTop:20, marginBottom:4 }}>
              <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:600, marginBottom:10 }}>PAYMENT METHOD</div>
              <PaymentMethods selected={payMethod} onSelect={setPayMethod}/>
            </div>
            <PrimaryBtn label="Select Tenor" onClick={()=>setStep("tenor")} disabled={!amount||parseFloat(amount)<50000}/>
          </div>
        )}
        {step==="tenor" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Select Tenor</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:24 }}>
              {TENORS.map(t=>(
                <button key={t.days} onClick={()=>setTenor(t)} style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 16px", background:tenor.days===t.days?"#F4F6FF":"#FAFAFA", border:tenor.days===t.days?"1.5px solid #7C3AED":"1px solid #EDEFFA", borderRadius:14, cursor:"pointer", fontFamily:"'Montserrat',sans-serif", textAlign:"left" }}>
                  <div style={{ width:42, height:42, borderRadius:12, background:tenor.days===t.days?"#F3F0FF":"#F0F0F0", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <Clock size={20} color={tenor.days===t.days?"#7C3AED":"#9EA7B1"} strokeWidth={2}/>
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, fontSize:13, color:"#121212" }}>{t.label}</div>
                    <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:400, marginTop:2 }}>Matures {matDate(t.days)}</div>
                  </div>
                  <div style={{ textAlign:"right", marginRight:8 }}>
                    <div style={{ fontWeight:600, fontSize:16, color:"#7C3AED" }}>{t.rate}</div>
                    <div style={{ fontSize:9, color:"#9EA7B1" }}>p.a.</div>
                  </div>
                  <div style={{ width:20, height:20, borderRadius:"50%", border:tenor.days===t.days?"none":"2px solid #D1D5DB", background:tenor.days===t.days?"#7C3AED":"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    {tenor.days===t.days && <Check size={12} color="#fff" strokeWidth={3}/>}
                  </div>
                </button>
              ))}
            </div>
            <PrimaryBtn label="Review" onClick={()=>setStep("review")}/>
          </div>
        )}
        {step==="review" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Review T-Bill Purchase</div>
            <ReviewCard rows={[
              { label:"Face Value",    value:formatAmount(amount) },
              { label:"Tenor",         value:tenor.label },
              { label:"Rate",          value:`${tenor.rate} p.a.` },
              { label:"Maturity Date", value:matDate(tenor.days) },
              { label:"Yield",         value:yieldAmt(), valueColor:"#16a34a" },
              { label:"Payment",       value:payMethod==="moore"?"Moore Balance":payMethod==="bank"?"Bank Transfer":"Debit Card" },
            ]}/>
            <InfoBox emoji="🏛️" text="Treasury Bills are backed by the Federal Government of Nigeria (FGN). Funds are locked until maturity." bg="#F3F0FF" textColor="#5B21B6"/>
            <PrimaryBtn label="Confirm & Enter PIN" onClick={()=>setStep("pin")}/>
          </div>
        )}
        {step==="pin" && <PinEntry pin={pin} onPress={onPin}/>}
      </WhiteSheet>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   FGN BONDS FLOW  ·  amount → bond → review → pin → success
═══════════════════════════════════════════════════════════ */
type BondStep = "amount" | "bond" | "review" | "pin" | "success";

function BondsFlow({ onBack, onDone }: { onBack:()=>void; onDone:()=>void }) {
  const [step, setStep]           = useState<BondStep>("amount");
  const [amount, setAmount]       = useState("");
  const [bond, setBond]           = useState(BOND_LIST[0]);
  const [payMethod, setPayMethod] = useState<"moore"|"bank"|"card">("moore");
  const [pin, setPin]             = useState("");

  const onAmt = (k:string) => {
    if (k==="⌫"){ setAmount(p=>p.slice(0,-1)); return; }
    if (k==="."&&amount.includes(".")) return;
    if (amount.replace(".","").length>=10) return;
    setAmount(p=>p+k);
  };
  const onPin = (k:string) => {
    if (k==="⌫"){ setPin(p=>p.slice(0,-1)); return; }
    if (pin.length>=4) return;
    const n=pin+k; setPin(n);
    if (n.length===4) setTimeout(()=>setStep("success"),350);
  };
  const back = () => {
    if (step==="amount") onBack();
    else if (step==="bond")   setStep("amount");
    else if (step==="review") setStep("bond");
    else if (step==="pin")    setStep("review");
    else onDone();
  };
  const annualCoupon = () => {
    const p=parseFloat(amount||"0");
    const r=parseFloat(bond.coupon)/100;
    return fmt(Math.round(p*r));
  };
  const titles: Record<BondStep,string> = { amount:"FGN Bonds", bond:"Select Bond", review:"Review", pin:"Payment PIN", success:"" };

  if (step==="success") return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", background:"#fff", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px", textAlign:"center" }}>
      <div style={{ fontSize:80, marginBottom:16 }}>📜</div>
      <div style={{ fontSize:20, fontWeight:600, color:"#121212", marginBottom:8 }}>Bond Purchased!</div>
      <div style={{ fontSize:13, color:"#9EA7B1", fontWeight:400, marginBottom:32, lineHeight:1.6 }}>
        <span style={{ color:"#F97316", fontWeight:600 }}>{formatAmount(amount)}</span> invested in<br/>
        <span style={{ color:"#121212", fontWeight:600 }}>{bond.name}</span>.
      </div>
      <ReviewCard rows={[
        { label:"Amount",          value:formatAmount(amount) },
        { label:"Bond",            value:bond.name },
        { label:"Coupon Rate",     value:bond.coupon },
        { label:"Maturity",        value:bond.maturity },
        { label:"Annual Coupon",   value:annualCoupon(), valueColor:"#16a34a" },
        { label:"Status",          value:"✓ Active", valueColor:"#16a34a" },
      ]}/>
      <PrimaryBtn label="Done" onClick={onDone}/>
    </div>
  );

  return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom:step==="pin"?20:56, paddingLeft:20, paddingRight:20 }}>
          <BackBtn onBack={back} label={titles[step]}/>
          {step!=="pin" && <AmountHeaderCard amount={amount} label="INVESTMENT AMOUNT" sublabel={`${bond.name} · ${bond.coupon}`}/>}
        </div>
      </BgHeader>
      <WhiteSheet>
        {step==="amount" && (
          <div>
            <AmountDisplay amount={amount} label="AMOUNT" sublabel={`Minimum ${fmt(bond.minAmt)}`}/>
            <NumKeypad onPress={onAmt}/>
            <div style={{ marginTop:20, marginBottom:4 }}>
              <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:600, marginBottom:10 }}>PAYMENT METHOD</div>
              <PaymentMethods selected={payMethod} onSelect={setPayMethod}/>
            </div>
            <PrimaryBtn label="Select Bond" onClick={()=>setStep("bond")} disabled={!amount||parseFloat(amount)<bond.minAmt}/>
          </div>
        )}
        {step==="bond" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Select FGN Bond</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:24 }}>
              {BOND_LIST.map(b=>(
                <button key={b.key} onClick={()=>setBond(b)} style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 16px", background:bond.key===b.key?"#FFF4ED":"#FAFAFA", border:bond.key===b.key?"1.5px solid #F97316":"1px solid #EDEFFA", borderRadius:14, cursor:"pointer", fontFamily:"'Montserrat',sans-serif", textAlign:"left" }}>
                  <div style={{ width:42, height:42, borderRadius:12, background:bond.key===b.key?"#FEE2CC":"#F0F0F0", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <Landmark size={20} color={bond.key===b.key?"#F97316":"#9EA7B1"} strokeWidth={2}/>
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, fontSize:13, color:"#121212" }}>{b.name}</div>
                    <div style={{ fontSize:11, color:"#9EA7B1", fontWeight:400, marginTop:2 }}>Matures {b.maturity} · Min {fmt(b.minAmt)}</div>
                  </div>
                  <div style={{ textAlign:"right", marginRight:8 }}>
                    <div style={{ fontWeight:600, fontSize:15, color:"#F97316" }}>{b.coupon}</div>
                    <div style={{ fontSize:9, color:"#9EA7B1" }}>coupon p.a.</div>
                  </div>
                  <div style={{ width:20, height:20, borderRadius:"50%", border:bond.key===b.key?"none":"2px solid #D1D5DB", background:bond.key===b.key?"#F97316":"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    {bond.key===b.key && <Check size={12} color="#fff" strokeWidth={3}/>}
                  </div>
                </button>
              ))}
            </div>
            <PrimaryBtn label="Review" onClick={()=>setStep("review")}/>
          </div>
        )}
        {step==="review" && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:16 }}>Review Bond Purchase</div>
            <ReviewCard rows={[
              { label:"Amount",        value:formatAmount(amount) },
              { label:"Bond",          value:bond.name },
              { label:"Coupon Rate",   value:bond.coupon },
              { label:"Maturity",      value:bond.maturity },
              { label:"Annual Coupon", value:annualCoupon(), valueColor:"#16a34a" },
              { label:"Payment",       value:payMethod==="moore"?"Moore Balance":payMethod==="bank"?"Bank Transfer":"Debit Card" },
            ]}/>
            <InfoBox emoji="📜" text="FGN Bonds are sovereign debt instruments. Coupon payments are semi-annual. Early redemption may be subject to market conditions." bg="#FFF4ED" textColor="#92400E"/>
            <PrimaryBtn label="Confirm & Enter PIN" onClick={()=>setStep("pin")}/>
          </div>
        )}
        {step==="pin" && <PinEntry pin={pin} onPress={onPin}/>}
      </WhiteSheet>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   INVESTMENT DETAIL VIEW
   sub-views: detail | add-funds | redeem
═══════════════════════════════════════════════════════════ */
type DetailSub  = "detail" | "add-funds" | "redeem";
type DetailStep = "amount" | "method" | "pin" | "success";

function InvestDetailView({ investment, onBack }: { investment: MyInvestment; onBack: ()=>void }) {
  const [sub, setSub]             = useState<DetailSub>("detail");
  const [flowStep, setFlowStep]   = useState<DetailStep>("amount");
  const [amount, setAmount]       = useState("");
  const [payMethod, setPayMethod] = useState<"moore"|"bank"|"card">("moore");
  const [pin, setPin]             = useState("");

  const Icon      = investment.icon;
  const isAdding  = sub === "add-funds";
  const txs       = INVEST_HISTORY[investment.id] || [];

  const startFlow = (type: DetailSub) => { setSub(type); setAmount(""); setPin(""); setFlowStep("amount"); };

  const onAmt = (k:string) => {
    if (k==="⌫"){ setAmount(p=>p.slice(0,-1)); return; }
    if (k==="."&&amount.includes(".")) return;
    if (amount.replace(".","").length>=10) return;
    setAmount(p=>p+k);
  };
  const onPin = (k:string) => {
    if (k==="⌫"){ setPin(p=>p.slice(0,-1)); return; }
    if (pin.length>=4) return;
    const n=pin+k; setPin(n);
    if (n.length===4) setTimeout(()=>setFlowStep("success"),350);
  };
  const handleFlowBack = () => {
    if (flowStep==="amount")        setSub("detail");
    else if (flowStep==="method")   setFlowStep("amount");
    else if (flowStep==="pin")      setFlowStep(isAdding?"method":"amount");
    else                            { setSub("detail"); setAmount(""); setPin(""); }
  };

  /* SUCCESS */
  if (sub!=="detail" && flowStep==="success") return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", background:"#fff", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px", textAlign:"center" }}>
      <div style={{ fontSize:80, marginBottom:16 }}>{isAdding?"💰":"✅"}</div>
      <div style={{ fontSize:20, fontWeight:600, color:"#121212", marginBottom:8 }}>{isAdding?"Funds Added!":"Redemption Submitted!"}</div>
      <div style={{ fontSize:13, color:"#9EA7B1", fontWeight:400, marginBottom:32, lineHeight:1.6 }}>
        <span style={{ color:investment.color, fontWeight:600 }}>{formatAmount(amount)}</span> has been {isAdding?"added to":"redeemed from"}<br/>
        <span style={{ color:"#121212", fontWeight:600 }}>{investment.name}</span>.
      </div>
      <ReviewCard rows={[
        { label:"Investment",                    value:investment.name },
        { label:isAdding?"Amount Added":"Amount Redeemed", value:formatAmount(amount) },
        ...(isAdding?[{ label:"Payment", value:payMethod==="moore"?"Moore Balance":payMethod==="bank"?"Bank Transfer":"Debit Card" }]:[{ label:"Credited To", value:"Moore Balance" }]),
        { label:"Date",   value:new Date().toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}) },
        { label:"Status", value:"✓ Confirmed", valueColor:"#16a34a" },
      ]}/>
      <PrimaryBtn label="Done" onClick={()=>{ setSub("detail"); setAmount(""); setPin(""); }}/>
    </div>
  );

  /* ADD FUNDS / REDEEM FLOW */
  if (sub!=="detail") return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom:flowStep==="pin"?20:56, paddingLeft:20, paddingRight:20 }}>
          <BackBtn onBack={handleFlowBack} label={isAdding?"Add Funds":"Redeem"}/>
          {flowStep!=="pin" && <AmountHeaderCard amount={amount} label={isAdding?"AMOUNT TO ADD":"AMOUNT TO REDEEM"} sublabel={investment.name}/>}
        </div>
      </BgHeader>
      <WhiteSheet>
        {flowStep==="amount" && (
          <div>
            <AmountDisplay amount={amount} label={isAdding?"AMOUNT TO ADD":"AMOUNT TO REDEEM"}/>
            <NumKeypad onPress={onAmt}/>
            <div style={{ marginTop:24 }}>
              <PrimaryBtn label="Continue" onClick={()=>setFlowStep(isAdding?"method":"pin")} disabled={!amount||parseFloat(amount)<100}/>
            </div>
          </div>
        )}
        {flowStep==="method" && isAdding && (
          <div>
            <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:14 }}>Payment Method</div>
            <PaymentMethods selected={payMethod} onSelect={setPayMethod}/>
            <div style={{ marginTop:16 }}>
              <PrimaryBtn label="Continue" onClick={()=>setFlowStep("pin")}/>
            </div>
          </div>
        )}
        {flowStep==="pin" && <PinEntry pin={pin} onPress={onPin}/>}
      </WhiteSheet>
    </div>
  );

  /* MAIN DETAIL */
  const gainPositive = investment.gain >= 0;
  return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", minHeight:"100%", display:"flex", flexDirection:"column" }}>
      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom:56, paddingLeft:20, paddingRight:20 }}>
          <BackBtn onBack={onBack} label={investment.name}/>
          <div style={{ backdropFilter:"blur(25px)", WebkitBackdropFilter:"blur(25px)", background:"rgba(0,0,0,0.15)", border:"0.5px solid rgba(255,255,255,0.5)", borderRadius:22, padding:"20px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
              <div style={{ width:44, height:44, borderRadius:14, background:"rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <Icon size={24} color="#fff" strokeWidth={2}/>
              </div>
              <div>
                <div style={{ color:"#fff", fontWeight:600, fontSize:15 }}>{investment.name}</div>
                <div style={{ color:"rgba(255,255,255,0.65)", fontSize:11, marginTop:2 }}>{investment.detail}</div>
              </div>
            </div>
            <div style={{ color:"rgba(255,255,255,0.6)", fontSize:9, fontWeight:600, letterSpacing:0.5, marginBottom:4 }}>CURRENT VALUE</div>
            <div style={{ color:"#fff", fontWeight:600, fontSize:30, letterSpacing:-0.5, marginBottom:12 }}>{fmt(investment.currentValue)}.00</div>
            <div style={{ display:"flex", gap:10 }}>
              <div style={{ flex:1, background:"rgba(255,255,255,0.1)", borderRadius:10, padding:"8px 10px" }}>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.6)", fontWeight:600 }}>TOTAL GAIN</div>
                <div style={{ fontSize:13, color: gainPositive?"#4ADE80":"#F87171", fontWeight:600, marginTop:2 }}>{gainPositive?"+":"-"}{fmt(Math.abs(investment.gain))}</div>
              </div>
              <div style={{ flex:1, background:"rgba(255,255,255,0.1)", borderRadius:10, padding:"8px 10px" }}>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.6)", fontWeight:600 }}>RETURN</div>
                <div style={{ fontSize:13, color: gainPositive?"#4ADE80":"#F87171", fontWeight:600, marginTop:2 }}>{gainPositive?"+":""}{investment.gainPct.toFixed(2)}%</div>
              </div>
            </div>
          </div>
        </div>
      </BgHeader>

      <div style={{ background:"#fff", borderRadius:"24px 24px 0 0", marginTop:-24, flex:1, overflowY:"auto", paddingBottom:40, zIndex:10, position:"relative" }}>
        {/* Stats */}
        <div style={{ display:"flex", padding:"20px 20px 0", gap:10, marginBottom:20 }}>
          {[
            { label:"INVESTED",      value:fmt(investment.invested) },
            { label:"CURRENT VALUE", value:fmt(investment.currentValue), color:investment.color },
            { label:"P&L",           value:`${gainPositive?"+":"-"}${investment.gainPct.toFixed(1)}%`, color:gainPositive?"#16a34a":"#ef4444" },
          ].map(s=>(
            <div key={s.label} style={{ flex:1, background:"#F9FAFB", borderRadius:14, padding:"12px 10px", textAlign:"center" }}>
              <div style={{ fontSize:8, color:"#9EA7B1", fontWeight:600, letterSpacing:0.3, marginBottom:4 }}>{s.label}</div>
              <div style={{ fontSize:11, color:s.color||"#121212", fontWeight:600 }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display:"flex", gap:10, paddingLeft:20, paddingRight:20, marginBottom:24 }}>
          <button onClick={()=>startFlow("add-funds")} style={{ flex:1, height:46, background:"#4361EE", color:"#fff", borderRadius:14, border:"none", cursor:"pointer", fontFamily:"'Montserrat',sans-serif", fontWeight:600, fontSize:13, display:"flex", alignItems:"center", justifyContent:"center", gap:6, boxShadow:"0 4px 15px rgba(67,97,238,0.25)" }}>
            <div style={{ display:"flex" }}><ArrowUpRight size={18} color="#fff" strokeWidth={2.5}/></div>
            Add Funds
          </button>
          <button onClick={()=>startFlow("redeem")} style={{ flex:1, height:46, background:"#F9FAFB", color:"#121212", borderRadius:14, border:"1.5px solid #EDEFFA", cursor:"pointer", fontFamily:"'Montserrat',sans-serif", fontWeight:600, fontSize:13, display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
            <div style={{ display:"flex" }}><ArrowDownLeft size={18} color="#121212" strokeWidth={2.5}/></div>
            Redeem
          </button>
        </div>

        {/* History */}
        <div style={{ paddingLeft:20, paddingRight:20 }}>
          <div style={{ fontWeight:600, fontSize:14, color:"#121212", marginBottom:14 }}>Transaction History</div>
          <div style={{ background:"#fff", border:"1px solid #F0F0F0", borderRadius:16, overflow:"hidden" }}>
            {txs.map((tx,i)=>(
              <div key={tx.id}>
                <div style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px" }}>
                  <div style={{ width:38, height:38, borderRadius:12, background:tx.type==="credit"?"#F0FDF4":"#FFF4ED", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    {tx.type==="credit"
                      ? <ArrowDownLeft size={18} color="#16a34a" strokeWidth={2}/>
                      : <ArrowUpRight  size={18} color="#F97316" strokeWidth={2}/>}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, fontSize:12, color:"#121212" }}>{tx.desc}</div>
                    <div style={{ fontSize:10, color:"#9EA7B1", fontWeight:400, marginTop:2 }}>{tx.date}</div>
                  </div>
                  <div style={{ fontWeight:600, fontSize:13, color:tx.type==="credit"?"#16a34a":"#F97316" }}>
                    {tx.type==="credit"?"+":"-"}{fmt(tx.amount)}
                  </div>
                </div>
                {i<txs.length-1 && <div style={{ height:1, background:"#F5F7FA", marginLeft:66 }}/>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN SCREEN
═══════════════════════════════════════════════════════════ */
const TABS = ["Products", "My Investments"] as const;
type Tab = typeof TABS[number];

export function InvestScreen() {
  const navigate = useNavigate();
  const [tab, setTab]                         = useState<Tab>("Products");
  const [mainView, setMainView]               = useState<MainView>("home");
  const [activeProduct, setActiveProduct]     = useState<ProductKey>("mutual-fund");
  const [activeInvestment, setActiveInvestment] = useState<MyInvestment | null>(null);

  const openProduct    = (key: ProductKey)    => { setActiveProduct(key); setMainView("product-flow"); };
  const openInvestment = (inv: MyInvestment)  => { setActiveInvestment(inv); setMainView("invest-detail"); };
  const goHome         = ()                   => setMainView("home");

  /* ── Flow routing ── */
  if (mainView === "product-flow") {
    const props = { onBack: goHome, onDone: goHome };
    if (activeProduct === "mutual-fund") return <MutualFundsFlow {...props}/>;
    if (activeProduct === "stocks")      return <StocksFlow      {...props}/>;
    if (activeProduct === "tbills")      return <TBillsFlow      {...props}/>;
    if (activeProduct === "bonds")       return <BondsFlow       {...props}/>;
  }
  if (mainView === "invest-detail" && activeInvestment) {
    return <InvestDetailView investment={activeInvestment} onBack={goHome}/>;
  }

  /* ── Total portfolio values ── */
  const totalValue   = MY_INVESTMENTS.reduce((s,i) => s + i.currentValue, 0);
  const totalGain    = MY_INVESTMENTS.reduce((s,i) => s + i.gain, 0);
  const totalInvested = MY_INVESTMENTS.reduce((s,i) => s + i.invested, 0);

  return (
    <div style={{ fontFamily:"'Montserrat',sans-serif", background:"#F7F8FC", minHeight:"100%", display:"flex", flexDirection:"column" }}>

      <BgHeader>
        <div style={{ paddingTop:52, paddingBottom:48, paddingLeft:20, paddingRight:20 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
            <button onClick={()=>navigate("/more")} style={{ background:"rgba(255,255,255,0.15)", border:"none", borderRadius:10, width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0 }}>
              <ArrowLeft size={24} color="#fff" strokeWidth={2}/>
            </button>
            <span style={{ fontWeight:600, fontSize:18, color:"#fff", flex:1 }}>Invest</span>
            <button onClick={()=>openProduct("mutual-fund")} style={{ background:"rgba(255,255,255,0.15)", border:"none", borderRadius:10, width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
              <Plus size={24} color="#fff" strokeWidth={2}/>
            </button>
          </div>

          {/* Portfolio summary */}
          <div style={{ backdropFilter:"blur(25px)", WebkitBackdropFilter:"blur(25px)", background:"rgba(0,0,0,0.15)", border:"0.5px solid rgba(255,255,255,0.5)", borderRadius:18, padding:"16px 18px" }}>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.65)", fontWeight:600, marginBottom:4 }}>TOTAL PORTFOLIO VALUE</div>
            <div style={{ fontSize:26, color:"#fff", fontWeight:600, marginBottom:10 }}>{fmt(totalValue)}.00</div>
            <div style={{ display:"flex", gap:10 }}>
              <div style={{ flex:1, background:"rgba(255,255,255,0.1)", borderRadius:10, padding:"8px 10px" }}>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.6)", fontWeight:600 }}>TOTAL GAIN</div>
                <div style={{ fontSize:13, color:"#4ADE80", fontWeight:600, marginTop:2 }}>+{fmt(totalGain)}</div>
              </div>
              <div style={{ flex:1, background:"rgba(255,255,255,0.1)", borderRadius:10, padding:"8px 10px" }}>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.6)", fontWeight:600 }}>RETURN</div>
                <div style={{ fontSize:13, color:"#4ADE80", fontWeight:600, marginTop:2 }}>+{((totalGain/totalInvested)*100).toFixed(1)}%</div>
              </div>
              <div style={{ flex:1, background:"rgba(255,255,255,0.1)", borderRadius:10, padding:"8px 10px" }}>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.6)", fontWeight:600 }}>ASSETS</div>
                <div style={{ fontSize:13, color:"#fff", fontWeight:600, marginTop:2 }}>{MY_INVESTMENTS.length} Active</div>
              </div>
            </div>
          </div>
        </div>
      </BgHeader>

      {/* Tabs */}
      <div style={{ background:"#fff", borderRadius:"24px 24px 0 0", marginTop:-24, position:"relative", zIndex:10, padding:"12px 20px", borderBottom:"1px solid #F0F0F0" }}>
        <div style={{ background:"#F4F6FF", borderRadius:50, padding:2, display:"flex", alignItems:"center" }}>
          {TABS.map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{ flex:1, height:28, borderRadius:25, fontSize:12, fontWeight:500, fontFamily:"'Montserrat',sans-serif", border:"none", cursor:"pointer", background:tab===t?"#fff":"#F4F6FF", color:tab===t?"#3F46D6":"#10315D", boxShadow:tab===t?"0px 1px 2px 0px rgba(0,0,0,0.16)":"none", transition:"all 0.2s" }}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex:1, overflowY:"auto", padding:"16px 20px 100px", background:"#fff" }}>

        {tab === "Products" && (
          <div style={{ background:"#fff", borderRadius:18, border:"1px solid #F0F0F0", overflow:"hidden", boxShadow:"0 2px 10px rgba(0,0,0,0.04)" }}>
            {INVEST_PRODUCTS.map((p, i)=>{
              const Icon = p.icon;
              return (
                <div key={p.key}>
                  <button onClick={()=>openProduct(p.key)} style={{ display:"flex", alignItems:"center", gap:14, background:"transparent", border:"none", padding:"14px 16px", cursor:"pointer", textAlign:"left", width:"100%", fontFamily:"'Montserrat',sans-serif" }}>
                    <div style={{ width:46, height:46, borderRadius:"50%", background:"#F4F6FF", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <Icon size={24} color="#4361EE" strokeWidth={2}/>
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:3 }}>
                        <span style={{ fontWeight:600, fontSize:13, color:"#121212" }}>{p.title}</span>
                        <span style={{ fontSize:8, fontWeight:600, color:p.badgeColor, background:p.badgeColor+"18", padding:"2px 7px", borderRadius:6 }}>{p.badge}</span>
                      </div>
                      <div style={{ fontSize:10, color:"#9EA7B1", fontWeight:500, marginBottom:3 }}>{p.desc}</div>
                      <div style={{ fontSize:11, color:p.color, fontWeight:600 }}>{p.rate}</div>
                    </div>
                    <ChevronRight size={24} color="#C4C9D4" strokeWidth={2}/>
                  </button>
                  {i < INVEST_PRODUCTS.length - 1 && <div style={{ height:1, background:"#F5F7FA", marginLeft:76 }} />}
                </div>
              );
            })}
          </div>
        )}

        {tab === "My Investments" && (
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {MY_INVESTMENTS.map(inv=>{
              const Icon = inv.icon;
              const isUp = inv.gain >= 0;
              return (
                <button key={inv.id} onClick={()=>openInvestment(inv)} style={{ background:"#fff", border:"1px solid #F0F0F0", borderRadius:18, padding:"16px", boxShadow:"0 2px 10px rgba(0,0,0,0.04)", width:"100%", textAlign:"left", cursor:"pointer", fontFamily:"'Montserrat',sans-serif" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
                    <div style={{ width:40, height:40, borderRadius:"50%", background:"#F4F6FF", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <Icon size={20} color="#4361EE" strokeWidth={2}/>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:600, fontSize:13, color:"#121212" }}>{inv.name}</div>
                      <div style={{ fontSize:10, color:"#9EA7B1", fontWeight:500, marginTop:1 }}>{inv.detail}</div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontWeight:600, fontSize:14, color:"#121212" }}>{fmt(inv.currentValue)}</div>
                      <div style={{ fontSize:11, fontWeight:600, color:isUp?"#16a34a":"#ef4444", marginTop:2 }}>
                        {isUp?"+":"-"}{inv.gainPct.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontSize:10, color:"#9EA7B1", fontWeight:500 }}>Invested: {fmt(inv.invested)}</span>
                    <span style={{ fontSize:10, color:isUp?"#16a34a":"#ef4444", fontWeight:600 }}>
                      {isUp?"+":"-"}{fmt(Math.abs(inv.gain))} gain
                    </span>
                  </div>
                </button>
              );
            })}

            <button onClick={()=>openProduct("mutual-fund")} style={{ width:"100%", height:48, background:"#4361EE", color:"#fff", borderRadius:14, border:"none", cursor:"pointer", fontFamily:"'Montserrat',sans-serif", fontWeight:600, fontSize:14, display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginTop:4 }}>
              <Plus size={24} color="#fff" strokeWidth={2.5}/>
              New Investment
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
