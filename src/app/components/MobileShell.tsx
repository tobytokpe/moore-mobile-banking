import React from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import { Home, ArrowLeftRight, Gift, Gamepad2, MoreHorizontal } from "lucide-react";
import { useBackground } from "../contexts/BackgroundContext";
import { BackgroundPicker } from "./BackgroundPicker";
import { TransactionDetailModal } from "./TransactionDetailModal";

const NAV_ITEMS = [
  { label: "Home", path: "/", Icon: Home },
  { label: "Transfers", path: "/transfers", Icon: ArrowLeftRight },
  { label: "Rewards", path: "/rewards", Icon: Gift },
  { label: "Games", path: "/games", Icon: Gamepad2 },
  { label: "More", path: "/more", Icon: MoreHorizontal },
];

export function MobileShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const hasDarkHeader = true;
  const { showPicker, selectedTx } = useBackground();

  return (
    <div
      style={{
        width: 390,
        height: 844,
        borderRadius: 40,
        boxShadow: "0 40px 120px rgba(0,0,0,0.4)",
        fontFamily: "'Montserrat', sans-serif",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#fff",
        position: "relative",
      }}
    >
      {/* Status bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 24px 6px",
          flexShrink: 0,
          zIndex: 50,
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
        }}
      >
        <span style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 14, color: hasDarkHeader ? "#fff" : "#131C44" }}>
          9:41
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {/* Signal bars */}
          <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
            <rect x="0" y="7" width="3" height="4" rx="0.8" fill={hasDarkHeader ? "#fff" : "#131C44"} opacity="0.4" />
            <rect x="4.5" y="4.5" width="3" height="6.5" rx="0.8" fill={hasDarkHeader ? "#fff" : "#131C44"} opacity="0.6" />
            <rect x="9" y="2" width="3" height="9" rx="0.8" fill={hasDarkHeader ? "#fff" : "#131C44"} opacity="0.8" />
            <rect x="13.5" y="0" width="3" height="11" rx="0.8" fill={hasDarkHeader ? "#fff" : "#131C44"} />
          </svg>
          {/* Wifi */}
          <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
            <path d="M7.5 8.5C8.05 8.5 8.5 8.95 8.5 9.5C8.5 10.05 8.05 10.5 7.5 10.5C6.95 10.5 6.5 10.05 6.5 9.5C6.5 8.95 6.95 8.5 7.5 8.5Z" fill={hasDarkHeader ? "#fff" : "#131C44"} />
            <path d="M7.5 5.5C9 5.5 10.3 6.1 11.3 7.1L12.4 5.9C11.1 4.6 9.4 3.8 7.5 3.8C5.6 3.8 3.9 4.6 2.6 5.9L3.7 7.1C4.7 6.1 6 5.5 7.5 5.5Z" fill={hasDarkHeader ? "#fff" : "#131C44"} opacity="0.7" />
            <path d="M7.5 2C10.1 2 12.4 3.1 14 4.9L15 3.7C13.1 1.7 10.4 0.5 7.5 0.5C4.6 0.5 1.9 1.7 0 3.7L1 4.9C2.6 3.1 4.9 2 7.5 2Z" fill={hasDarkHeader ? "#fff" : "#131C44"} opacity="0.4" />
          </svg>
          {/* Battery */}
          <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
            <rect x="0.5" y="0.5" width="20" height="10" rx="2.5" stroke={hasDarkHeader ? "#fff" : "#131C44"} opacity="0.35" />
            <rect x="2" y="2" width="16" height="7" rx="1.5" fill={hasDarkHeader ? "#fff" : "#131C44"} />
            <path d="M21.5 3.8V7.2C22.3 6.8 23 6.1 23 5.5C23 4.9 22.3 4.2 21.5 3.8Z" fill={hasDarkHeader ? "#fff" : "#131C44"} opacity="0.4" />
          </svg>
        </div>
      </div>

      {/* Screen content */}
      <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden", scrollbarWidth: "none" }}>
        <Outlet />
      </div>

      {/* Bottom Nav */}
      <div
        style={{
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          padding: "10px 8px 20px",
          background: "#fff",
          borderTop: "1px solid rgba(0,0,0,0.06)",
          boxShadow: "0 -4px 20px rgba(0,0,0,0.06)",
        }}
      >
        {NAV_ITEMS.map(({ label, path, Icon }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={label}
              onClick={() => navigate(path)}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, minWidth: 56, background: "transparent", border: "none", cursor: "pointer" }}
            >
              <Icon
                size={24}
                color={isActive ? "#3F46D6" : "#9EA7B1"}
                strokeWidth={2}
              />
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: isActive ? 700 : 500,
                  fontSize: 10,
                  color: isActive ? "#3F46D6" : "#9EA7B1",
                }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Background Picker overlay — rendered at shell level so it covers everything */}
      {showPicker && <BackgroundPicker />}

      {/* Transaction Detail overlay — rendered at shell level above scroll container */}
      {selectedTx && <TransactionDetailModal />}
    </div>
  );
}