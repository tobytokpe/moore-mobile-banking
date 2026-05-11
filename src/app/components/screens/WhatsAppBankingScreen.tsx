import React from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, CheckCircle, MessageCircle, ExternalLink } from "lucide-react";
import { BgHeader } from "../BgHeader";

const FEATURES = [
  { title: "Check Balance",       desc: "Get your account balance instantly via WhatsApp" },
  { title: "Transfer Funds",      desc: "Send money to any bank account with simple commands" },
  { title: "Buy Airtime & Data",  desc: "Top up your phone or loved ones without opening the app" },
  { title: "Pay Bills",           desc: "Pay electricity, DSTV, water bills on the go" },
  { title: "Transaction History", desc: "View your last 5 transactions at any time" },
  { title: "Block Your Card",     desc: "Instantly freeze your debit card via chat" },
];

const COMMANDS = [
  { cmd: "BAL",     label: "Check Balance" },
  { cmd: "SEND",    label: "Transfer Money" },
  { cmd: "AIRTIME", label: "Buy Airtime" },
  { cmd: "HISTORY", label: "Last Transactions" },
  { cmd: "HELP",    label: "View All Commands" },
];

export function WhatsAppBankingScreen() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", background: "#F7F8FC", minHeight: "100%", display: "flex", flexDirection: "column" }}>

      {/* Header */}
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 48, paddingLeft: 20, paddingRight: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <button
              onClick={() => navigate("/more")}
              style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}
            >
              <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            </button>
            <span style={{ fontWeight: 600, fontSize: 18, color: "#fff", flex: 1 }}>WhatsApp Banking</span>
          </div>

          {/* Hero frosted card */}
          <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "18px", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#fff", marginBottom: 4 }}>Bank on WhatsApp</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.75)", fontWeight: 500, lineHeight: 1.5 }}>
                Manage your finances without opening the Moore app — right in WhatsApp.
              </div>
            </div>
          </div>
        </div>
      </BgHeader>

      {/* White sheet panel */}
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 20px 100px", background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, position: "relative", zIndex: 10 }}>

        {/* Features */}
        <div style={{ fontSize: 11, fontWeight: 600, color: "#9EA7B1", marginBottom: 12, letterSpacing: 0.5 }}>WHAT YOU CAN DO</div>
        <div style={{ background: "#fff", borderRadius: 18, overflow: "hidden", border: "1px solid #F0F0F0", marginBottom: 24, boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
          {FEATURES.map((f, i) => (
            <div key={f.title}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px" }}>
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <CheckCircle size={20} color="#4361EE" strokeWidth={2} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{f.title}</div>
                  <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500, marginTop: 2 }}>{f.desc}</div>
                </div>
              </div>
              {i < FEATURES.length - 1 && <div style={{ height: 1, background: "#F5F7FA", marginLeft: 70 }} />}
            </div>
          ))}
        </div>

        {/* Quick commands */}
        <div style={{ fontSize: 11, fontWeight: 600, color: "#9EA7B1", marginBottom: 12, letterSpacing: 0.5 }}>QUICK COMMANDS</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
          {COMMANDS.map((c) => (
            <div key={c.cmd} style={{ background: "#fff", border: "1px solid #EDEFFA", borderRadius: 12, padding: "8px 14px", display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontWeight: 600, fontSize: 11, color: "#25D366" }}>{c.cmd}</span>
              <span style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500 }}>{c.label}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          style={{
            width: "100%", height: 50, background: "#25D366", color: "#fff",
            borderRadius: 14, border: "none", cursor: "pointer",
            fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 15,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            boxShadow: "0 4px 15px rgba(37,211,102,0.25)",
          }}
        >
          <div style={{ display: "flex" }}><MessageCircle size={20} color="#fff" strokeWidth={2} /></div>
          Chat on WhatsApp
          <div style={{ display: "flex" }}><ExternalLink size={14} color="rgba(255,255,255,0.7)" strokeWidth={2} /></div>
        </button>
        <p style={{ textAlign: "center", fontSize: 10, color: "#C4C9D4", fontWeight: 500, marginTop: 10 }}>
          Text <strong style={{ color: "#25D366" }}>START</strong> to +234 800 MOORE to activate
        </p>

      </div>
    </div>
  );
}
