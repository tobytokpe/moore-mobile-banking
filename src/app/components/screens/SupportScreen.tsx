import React, { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Phone, Mail, AlertTriangle, Plus, ChevronRight, TrendingUp, TrendingDown, Send } from "lucide-react";
import { BgHeader } from "../BgHeader";

const FAQS = [
  { q: "How do I reset my transaction PIN?", a: "Go to Settings > Security > Change PIN to reset your transaction PIN securely." },
  { q: "Why was my transfer declined?", a: "Transfers may fail due to insufficient funds, daily limits, or network issues. Check your balance and try again." },
  { q: "How long does inter-bank transfer take?", a: "Inter-bank transfers typically complete within 30 minutes. During peak hours it may take up to 2 hours." },
  { q: "How do I upgrade my account tier?", a: "Visit a Moore agent or upload required BVN documents in Settings > Account Upgrade." },
];

const TICKETS = [
  { id: "TKT-001", issue: "Failed debit on Netflix subscription", date: "05 Mar 2026", status: "Resolved", statusColor: "#16a34a", bg: "#DCFCE7" },
  { id: "TKT-002", issue: "Double charge for airtime purchase", date: "28 Feb 2026", status: "In Progress", statusColor: "#F97316", bg: "#FFF7ED" },
  { id: "TKT-003", issue: "Unable to access virtual card", date: "20 Feb 2026", status: "Resolved", statusColor: "#16a34a", bg: "#DCFCE7" },
];

type ChatMsg = { from: "agent" | "user"; text: string; time: string };

export function SupportScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"chat" | "faq" | "disputes">("chat");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [showDisputeForm, setShowDisputeForm] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    { from: "agent", text: "Hello! Welcome to Moore Support. How can I help you today? 😊", time: "09:00" },
    { from: "user", text: "I have an issue with a failed transaction", time: "09:01" },
    { from: "agent", text: "I'm sorry to hear that! Could you please provide your transaction reference number?", time: "09:01" },
  ]);
  const [inputText, setInputText] = useState("");

  const sendMessage = () => {
    if (!inputText.trim()) return;
    const now = new Date();
    const time = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
    setChatMessages(prev => [...prev, { from: "user", text: inputText, time }]);
    setInputText("");
    setTimeout(() => {
      setChatMessages(prev => [...prev, { from: "agent", text: "Thank you! Our team will review your request and get back to you within 24 hours.", time }]);
    }, 800);
  };

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 48, paddingLeft: 20, paddingRight: 20 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <button
              onClick={() => navigate("/more")}
              style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
            >
              <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            </button>
            <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>Help &amp; Support</span>
            <div style={{ width: 34 }} />
          </div>

          {/* Quick Contact */}
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { Icon: Phone, label: "Call Us", sub: "0800-MOORE-01", color: "#25D366", bg: "rgba(37,211,102,0.2)" },
              { Icon: Mail, label: "Email Support", sub: "help@moore.ng", color: "#60A5FA", bg: "rgba(96,165,250,0.2)" },
            ].map(({ Icon, label, sub, color, bg }) => (
              <button key={label} style={{ flex: 1, backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "14px 12px", textAlign: "center", cursor: "pointer" }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px" }}>
                  <Icon size={24} color={color} strokeWidth={2} />
                </div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 12 }}>{label}</div>
                <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 10, fontWeight: 400, marginTop: 2 }}>{sub}</div>
              </button>
            ))}
          </div>
        </div>
      </BgHeader>

      {/* White content */}
      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, position: "relative", zIndex: 10, padding: "20px 20px", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Tabs */}
        <div style={{ background: "#F4F6FF", borderRadius: 50, padding: 2, display: "flex", alignItems: "center", marginBottom: 20 }}>
          {[
            { key: "chat", label: "Live Chat" },
            { key: "faq", label: "FAQ" },
            { key: "disputes", label: "Disputes" },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as "chat" | "faq" | "disputes")}
              style={{
                flex: 1,
                height: 28,
                borderRadius: 25,
                fontWeight: 500,
                fontSize: 11,
                background: activeTab === key ? "#fff" : "#F4F6FF",
                color: activeTab === key ? "#3F46D6" : "#10315D",
                boxShadow: activeTab === key ? "0px 1px 2px 0px rgba(0,0,0,0.16)" : "none",
                fontFamily: "'Montserrat', sans-serif",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === "chat" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            {/* Chat messages */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12, marginBottom: 16, overflowY: "auto", minHeight: 200 }}>
              {chatMessages.map((msg, i) => (
                <div key={i} style={{ display: "flex", justifyContent: msg.from === "user" ? "flex-end" : "flex-start" }}>
                  {msg.from === "agent" && (
                    <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#3F46D6", display: "flex", alignItems: "center", justifyContent: "center", marginRight: 8, flexShrink: 0, alignSelf: "flex-end" }}>
                      <span style={{ color: "#fff", fontSize: 10, fontWeight: 600 }}>m</span>
                    </div>
                  )}
                  <div style={{
                    maxWidth: "72%",
                    background: msg.from === "user" ? "#3F46D6" : "#F4F6FF",
                    color: msg.from === "user" ? "#fff" : "#121212",
                    borderRadius: msg.from === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                    padding: "10px 14px",
                    fontSize: 12,
                    lineHeight: 1.5,
                    fontWeight: 500,
                  }}>
                    {msg.text}
                    <div style={{ fontSize: 9, color: msg.from === "user" ? "rgba(255,255,255,0.55)" : "#9EA7B1", marginTop: 4, textAlign: "right" }}>{msg.time}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div style={{ display: "flex", gap: 8 }}>
              <input
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMessage()}
                placeholder="Type your message..."
                style={{ flex: 1, border: "1px solid #E0E0E0", borderRadius: 14, padding: "12px 14px", fontSize: 13, fontFamily: "'Montserrat', sans-serif", fontWeight: 500, outline: "none", background: "#FAFAFA" }}
              />
              <button
                onClick={sendMessage}
                style={{ width: 46, height: 46, borderRadius: 14, background: "#3F46D6", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
              >
                <Send size={24} color="#fff" strokeWidth={2} />
              </button>
            </div>
          </div>
        )}

        {activeTab === "faq" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ border: "1px solid #E5E7EB", borderRadius: 14, overflow: "hidden" }}>
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  style={{ width: "100%", padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left", fontFamily: "'Montserrat', sans-serif", background: "transparent", border: "none", cursor: "pointer" }}
                >
                  <span style={{ fontWeight: 600, fontSize: 13, color: "#121212", flex: 1, paddingRight: 8, lineHeight: 1.4 }}>{faq.q}</span>
                  <span style={{ color: "#3F46D6", fontSize: 20, fontWeight: 300, flexShrink: 0 }}>{expandedFaq === i ? "−" : "+"}</span>
                </button>
                {expandedFaq === i && (
                  <div style={{ padding: "0 16px 14px", fontSize: 12, color: "#424242", lineHeight: 1.6, borderTop: "1px solid #F5F5F5", background: "#FAFAFA", fontWeight: 500 }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === "disputes" && (
          <div>
            <button
              onClick={() => setShowDisputeForm(!showDisputeForm)}
              style={{ width: "100%", border: "1.5px dashed #3F46D6", borderRadius: 14, padding: "14px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 20, background: "#F4F6FF", cursor: "pointer", fontFamily: "'Montserrat', sans-serif" }}
            >
              <Plus size={24} color="#3F46D6" strokeWidth={2} />
              <span style={{ color: "#3F46D6", fontWeight: 600, fontSize: 14 }}>Log New Dispute</span>
            </button>

            {showDisputeForm && (
              <div style={{ border: "1px solid #E0E0E0", borderRadius: 18, padding: "18px 16px", marginBottom: 20, background: "#FAFAFA" }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 14 }}>Report a Dispute</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <input placeholder="Transaction Reference (e.g. TRF-001234)" style={{ border: "1px solid #E0E0E0", borderRadius: 12, padding: "12px 14px", fontSize: 13, fontFamily: "'Montserrat', sans-serif", fontWeight: 500, outline: "none", background: "#fff" }} />
                  <input placeholder="Amount Disputed (₦)" style={{ border: "1px solid #E0E0E0", borderRadius: 12, padding: "12px 14px", fontSize: 13, fontFamily: "'Montserrat', sans-serif", fontWeight: 500, outline: "none", background: "#fff" }} />
                  <textarea
                    placeholder="Describe your issue in detail..."
                    rows={3}
                    style={{ border: "1px solid #E0E0E0", borderRadius: 12, padding: "12px 14px", fontSize: 13, fontFamily: "'Montserrat', sans-serif", fontWeight: 500, outline: "none", resize: "none", background: "#fff" }}
                  />
                  <button
                    style={{ background: "#3F46D6", color: "#fff", borderRadius: 12, padding: "13px", fontWeight: 600, fontSize: 13, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer" }}
                    onClick={() => setShowDisputeForm(false)}
                  >
                    Submit Dispute
                  </button>
                </div>
              </div>
            )}

            <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 12 }}>My Disputes</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {TICKETS.map((ticket, i, arr) => (
                <div key={ticket.id}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "13px 0" }}>
                    <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <AlertTriangle size={24} color="#4361EE" strokeWidth={2} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 12, color: "#121212", marginBottom: 3, lineHeight: 1.4 }}>{ticket.issue}</div>
                      <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, marginBottom: 6 }}>{ticket.id} · {ticket.date}</div>
                      <span style={{ background: ticket.bg, color: ticket.statusColor, fontSize: 9, fontWeight: 600, padding: "3px 9px", borderRadius: 6 }}>
                        {ticket.status}
                      </span>
                    </div>
                    <ChevronRight size={24} color="#CFD3D8" strokeWidth={2} />
                  </div>
                  {i < arr.length - 1 && <div style={{ height: 1, background: "#F5F5F5" }} />}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}