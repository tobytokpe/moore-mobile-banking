import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  Search, CreditCard, History, ArrowDownCircle, Box, TrendingUp,
  HelpCircle, MessageCircle, ChevronRight, X, User, BookOpen,
} from "lucide-react";

const MENU_ITEMS = [
  { key: "profile",    icon: User,            title: "My Profile",           subtitle: "View and manage your personal details and settings",      path: "/profile",     color: "#4361EE" },
  { key: "cards",      icon: CreditCard,      title: "Cards",                subtitle: "Manage your credit and debit cards seamlessly",            path: "/cards",       color: "#4361EE" },
  { key: "history",    icon: History,         title: "Transaction History",  subtitle: "View a detailed record of your debits and credits",        path: "/history",     color: "#4361EE" },
  { key: "save",       icon: ArrowDownCircle, title: "Save",                 subtitle: "Grow your wealth with smart savings plans and goals",       path: "/save",        color: "#4361EE" },
  { key: "invest",     icon: TrendingUp,      title: "Invest",               subtitle: "Stocks, mutual funds, T-Bills, and bonds in one place",    path: "/invest",      color: "#16a34a" },
  { key: "chit",       icon: Box,             title: "Chit Fund (Ajo)",      subtitle: "Participate in community savings and borrowing with ease",  path: "/chit-fund",   color: "#4361EE" },
  { key: "support",    icon: HelpCircle,      title: "Support",              subtitle: "Get the help you need, right at your fingertips",          path: "/support",     color: "#4361EE" },
  { key: "whatsapp",   icon: MessageCircle,   title: "WhatsApp Banking",     subtitle: "Effortlessly manage your finances via WhatsApp",           path: "/whatsapp",    color: "#4361EE" },
  { key: "guidelines", icon: BookOpen,        title: "Design Guidelines",    subtitle: "Color tokens, typography, components & patterns",          path: "/guidelines",  color: "#7C3AED" },
];

export function MoreScreen() {
  const navigate = useNavigate();
  const [showWA, setShowWA] = useState(true);

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", background: "#fff", minHeight: "100%" }}>
      {/* Header */}
      <div style={{ paddingTop: 52, paddingBottom: 12, paddingLeft: 20, paddingRight: 20 }}>
        <div style={{ fontWeight: 600, fontSize: 20, color: "#131C44", textAlign: "center", marginBottom: 16 }}>More Services</div>

        {/* Search */}
        <div style={{ border: "1px solid #E5E7EB", borderRadius: 14, display: "flex", alignItems: "center", gap: 8, padding: "11px 14px", background: "#FAFAFA" }}>
          <Search size={24} color="#9EA7B1" strokeWidth={2} />
          <input
            placeholder="Search"
            style={{ flex: 1, border: "none", outline: "none", fontSize: 14, color: "#121212", fontFamily: "'Montserrat', sans-serif", fontWeight: 500, background: "transparent" }}
          />
        </div>
      </div>

      <div style={{ paddingLeft: 20, paddingRight: 20, paddingBottom: 100 }}>
        {/* WhatsApp Banner */}
        {showWA && (
          <div style={{ background: "#F4F6FF", border: "0.5px solid #A3B3FF", borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 20, position: "relative" }}>
            <div style={{ width: 52, height: 52, borderRadius: 12, background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <div style={{ flex: 1, paddingRight: 20 }}>
              <div style={{ fontWeight: 600, fontSize: 12, color: "#040738", marginBottom: 4 }}>WhatsApp Banking</div>
              <div style={{ fontSize: 10, color: "#424242", lineHeight: 1.5 }}>Manage your banking effortlessly! Check your balance, transfer funds, and purchase airtime directly through WhatsApp.</div>
            </div>
            <button
              onClick={() => setShowWA(false)}
              style={{ position: "absolute", top: 10, right: 10, background: "transparent", border: "none", cursor: "pointer" }}
            >
              <X size={24} color="#040738" strokeWidth={2} />
            </button>
          </div>
        )}

        {/* Menu Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {MENU_ITEMS.map(({ key, icon: Icon, title, subtitle, path, color }, i) => (
            <div key={key}>
              <button
                onClick={() => navigate(path)}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "12px 0", background: "transparent", textAlign: "left", fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer" }}
              >
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={24} color="#4361EE" strokeWidth={2} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 2 }}>{title}</div>
                  <div style={{ fontSize: 10, color: "#9EA7B1", lineHeight: 1.4, fontWeight: 400 }}>{subtitle}</div>
                </div>
                <ChevronRight size={24} color="#CFD3D8" strokeWidth={2} />
              </button>
              {i < MENU_ITEMS.length - 1 && <div style={{ height: 1, background: "#F5F5F5" }} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}