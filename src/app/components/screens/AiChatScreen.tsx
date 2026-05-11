import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Send, Sparkles, RefreshCw } from "lucide-react";
import { BgHeader } from "../BgHeader";

type ChatMsg = { from: "ai" | "user"; text: string; time: string; typing?: boolean };

const AI_SUGGESTIONS = [
  "Check my balance",
  "Recent transactions",
  "Transfer money",
  "Savings options",
];

const AI_REPLIES: Record<string, string> = {
  default: "I'm here to help! You can ask me about your balance, transactions, transfers, savings, investments, and more.",
  balance: "Your current wallet balance is ₦2,905,215.23. You've received ₦200,000.00 and spent ₦22,800.00 this month.",
  transfer: "You can transfer money instantly via the Transfers tab. Would you like me to walk you through the steps?",
  transaction: "Your last 3 transactions are: +₦150,000 from Timothy Campbell, -₦8,500 for Electricity Bill, and +₦50,000 from Samuel Darasimi.",
  saving: "Moore offers Target Savings (up to 12% p.a.), Fixed Deposits (up to 15% p.a.), and Flex Save with instant withdrawal. Want to know more?",
  invest: "You can invest in Mutual Funds, Stocks, Treasury Bills, and FGN Bonds — all from the Invest tab. Rates start at 10% p.a.",
  airtime: "You can buy airtime and data instantly from the Home screen quick actions or via the Airtime tab. All major networks supported.",
  card: "Your Moore virtual card is active and ready for online payments. Visit the Cards tab to see your card details.",
  help: "Sure! I can help with balance enquiries, transfer guidance, savings advice, investment info, bill payments, and account management. What do you need?",
};

function getAiReply(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("balance") || m.includes("how much"))    return AI_REPLIES.balance;
  if (m.includes("transfer") || m.includes("send"))       return AI_REPLIES.transfer;
  if (m.includes("transaction") || m.includes("recent") || m.includes("history")) return AI_REPLIES.transaction;
  if (m.includes("sav"))                                  return AI_REPLIES.saving;
  if (m.includes("invest") || m.includes("stock") || m.includes("bond")) return AI_REPLIES.invest;
  if (m.includes("airtime") || m.includes("data"))        return AI_REPLIES.airtime;
  if (m.includes("card"))                                 return AI_REPLIES.card;
  if (m.includes("help") || m.includes("what can"))       return AI_REPLIES.help;
  return AI_REPLIES.default;
}

function nowTime() {
  const d = new Date();
  return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
}

const INITIAL_MESSAGES: ChatMsg[] = [
  {
    from: "ai",
    text: "Hey there! 👋 I'm Moore AI, your personal financial assistant. I can help you with balance checks, transfers, savings, investments, and anything else about your account.",
    time: "09:00",
  },
  {
    from: "ai",
    text: "What can I help you with today?",
    time: "09:00",
  },
];

export function AiChatScreen() {
  const navigate = useNavigate();
  const [messages, setMessages]   = useState<ChatMsg[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping]   = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendMessage = (text?: string) => {
    const msg = (text ?? inputText).trim();
    if (!msg) return;
    const time = nowTime();
    setMessages(prev => [...prev, { from: "user", text: msg, time }]);
    setInputText("");
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { from: "ai", text: getAiReply(msg), time: nowTime() }]);
    }, 900);
  };

  const resetChat = () => {
    setMessages(INITIAL_MESSAGES);
    setIsTyping(false);
    setInputText("");
  };

  return (
    <div style={{
      fontFamily: "'Montserrat', sans-serif",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      background: "#F7F8FC",
    }}>
      {/* Header */}
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 48, paddingLeft: 20, paddingRight: 20 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {/* Back */}
            <button
              onClick={() => navigate("/")}
              style={{
                width: 34, height: 34, borderRadius: "50%",
                background: "rgba(255,255,255,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center",
                border: "none", cursor: "pointer",
              }}
            >
              <ArrowLeft size={20} color="#fff" strokeWidth={2} />
            </button>

            {/* Centre: avatar + name + status */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
                border: "1.5px solid rgba(255,255,255,0.4)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Sparkles size={18} color="#fff" strokeWidth={2} />
              </div>
              <div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>Moore AI</div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 1 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ADE80" }} />
                  <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 10, fontWeight: 400 }}>Always available</span>
                </div>
              </div>
            </div>

            {/* Reset */}
            <button
              onClick={resetChat}
              style={{
                width: 34, height: 34, borderRadius: "50%",
                background: "rgba(255,255,255,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center",
                border: "none", cursor: "pointer",
              }}
            >
              <RefreshCw size={16} color="#fff" strokeWidth={2} />
            </button>
          </div>
        </div>
      </BgHeader>

      {/* White chat panel */}
      <div style={{
        background: "#fff",
        borderRadius: "24px 24px 0 0",
        marginTop: -24,
        flex: 1,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        zIndex: 10,
        overflow: "hidden",
      }}>
        {/* Messages scroll area */}
        <div
          ref={scrollRef}
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px 16px 12px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            scrollbarWidth: "none",
          }}
        >
          {messages.map((msg, i) => (
            <div key={i} style={{ display: "flex", justifyContent: msg.from === "user" ? "flex-end" : "flex-start", alignItems: "flex-end", gap: 8 }}>
              {/* AI avatar */}
              {msg.from === "ai" && (
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: "#4361EE",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <Sparkles size={13} color="#fff" strokeWidth={2} />
                </div>
              )}

              {/* Bubble */}
              <div style={{
                maxWidth: "72%",
                background: msg.from === "user" ? "#4361EE" : "#F4F6FF",
                color: msg.from === "user" ? "#fff" : "#121212",
                borderRadius: msg.from === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                padding: "10px 14px",
                fontSize: 12,
                lineHeight: 1.55,
                fontWeight: 500,
                fontFamily: "'Montserrat', sans-serif",
              }}>
                {msg.text}
                <div style={{
                  fontSize: 9, marginTop: 4, textAlign: "right",
                  color: msg.from === "user" ? "rgba(255,255,255,0.55)" : "#9EA7B1",
                }}>
                  {msg.time}
                </div>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%", background: "#4361EE",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <Sparkles size={13} color="#fff" strokeWidth={2} />
              </div>
              <div style={{
                background: "#F4F6FF", borderRadius: "18px 18px 18px 4px",
                padding: "12px 16px", display: "flex", gap: 4, alignItems: "center",
              }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{
                    width: 6, height: 6, borderRadius: "50%", background: "#A3B3FF",
                    animation: `bounce 1.2s ${i * 0.2}s infinite`,
                  }} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick suggestion chips */}
        <div style={{
          padding: "0 16px 10px",
          display: "flex", gap: 6, overflowX: "auto", scrollbarWidth: "none",
        }}>
          {AI_SUGGESTIONS.map(s => (
            <button
              key={s}
              onClick={() => sendMessage(s)}
              style={{
                flexShrink: 0,
                background: "#F4F6FF", border: "1px solid #EDEFFA",
                borderRadius: 20, padding: "6px 12px",
                fontSize: 11, fontWeight: 600, color: "#4361EE",
                fontFamily: "'Montserrat', sans-serif",
                cursor: "pointer", whiteSpace: "nowrap",
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input bar */}
        <div style={{
          padding: "8px 16px 24px",
          borderTop: "1px solid #F0F0F0",
          display: "flex", gap: 8, alignItems: "center",
          background: "#fff",
        }}>
          <input
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder="Ask Moore AI anything..."
            style={{
              flex: 1, border: "1.5px solid #EDEFFA", borderRadius: 14,
              padding: "12px 14px", fontSize: 13,
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 500, outline: "none", background: "#F9FAFB",
              color: "#121212",
            }}
          />
          <button
            onClick={() => sendMessage()}
            style={{
              width: 46, height: 46, borderRadius: 14,
              background: inputText.trim() ? "#4361EE" : "#A3B3FF",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: "none", cursor: inputText.trim() ? "pointer" : "default",
              transition: "background 0.2s",
              flexShrink: 0,
            }}
          >
            <Send size={20} color="#fff" strokeWidth={2} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
}