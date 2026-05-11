import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, Edit3, Camera, ChevronRight, Copy, ArrowRight,
  Key, Lock, Fingerprint, Bell, ImageIcon, SlidersHorizontal,
  Trash2, LogOut,
} from "lucide-react";
import { BgHeader } from "../BgHeader";
import svgPaths from "../../../imports/svg-uu8ymsueqx";

/* ─── Data ─────────────────────────────────────────────────── */
const PERSONAL_DETAILS = [
  { label: "Tier",                   value: "Tier 2",          isTier: true  },
  { label: "Full Name",              value: "Tomike Campbell",  hasCopy: false },
  { label: "Moore to Moore Account", value: "0017256409",       hasCopy: true  },
  { label: "Phone Number",           value: "2347035241324",    hasCopy: false },
  { label: "Email",                  value: "campbelltom@gmail.com", hasCopy: false },
  { label: "Gender",                 value: "Male",             hasCopy: false },
  { label: "Referral code",          value: "2347035241324",    hasCopy: true  },
];

const SETTINGS_ITEMS = [
  { key: "pin",           Icon: Key,              color: "#4361EE", title: "Reset PIN",             subtitle: "Reset your 4-digit transaction PIN easily for enhanced account security" },
  { key: "password",      Icon: Lock,             color: "#4361EE", title: "Change Password",       subtitle: "Securely update your password for enhanced account protection" },
  { key: "biometric",     Icon: Fingerprint,      color: "#4361EE", title: "Biometric Settings",    subtitle: "Streamline biometric settings for secure authentication" },
  { key: "notifications", Icon: Bell,             color: "#4361EE", title: "Notification Settings", subtitle: "Optimize your experience with personalized alerts" },
  { key: "background",    Icon: ImageIcon,        color: "#4361EE", title: "Background Change",     subtitle: "Easily customize your desired background style" },
  { key: "limits",        Icon: SlidersHorizontal,color: "#4361EE", title: "Limit Management",      subtitle: "Set your transfer limits to effectively manage your transactions" },
  { key: "delete",        Icon: Trash2,           color: "#E71D36", title: "Delete Account",        subtitle: "Permanently remove your account information by deleting your account" },
  { key: "logout",        Icon: LogOut,           color: "#4361EE", title: "Logout",                subtitle: "Safely sign out of your Moore account" },
];

/* ─── Tier badge SVG ────────────────────────────────────────── */
function TierBadge({ variant }: { variant: "light" | "dark" }) {
  const borderColor = variant === "light" ? "rgba(255,255,255,0.7)" : "#4361EE";
  const textColor   = variant === "light" ? "#fff" : "#4361EE";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4, border: `1px solid ${borderColor}`, borderRadius: 34, padding: "2px 7px 2px 3px", height: 17 }}>
      <svg width="10" height="10" viewBox="0 0 15 15" fill="none">
        <path d={svgPaths.p2a190600} fill="#D89D06" />
        <path d={svgPaths.pba32e00}  fill={variant === "light" ? "#F9F9F9" : "#F9F9F9"} />
      </svg>
      <span style={{ color: textColor, fontSize: 7.5, fontWeight: 500 }}>Tier 2</span>
    </div>
  );
}

/* ─── Screen ────────────────────────────────────────────────── */
export function ProfileScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"details" | "settings">("details");

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>

      {/* ── Gradient Header (BgHeader = app's background image) ── */}
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 48, paddingLeft: 20, paddingRight: 20 }}>

          {/* Nav row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <button
              onClick={() => navigate(-1)}
              style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
            >
              <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            </button>
            <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>My Profile</span>
            <button
              style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
            >
              <Edit3 size={24} color="#fff" strokeWidth={2} />
            </button>
          </div>

        </div>
      </BgHeader>

      {/* ── White bottom sheet ── */}
      <div style={{
        background: "#fff",
        borderRadius: "24px 24px 0 0",
        marginTop: -24,
        position: "relative",
        zIndex: 10,
        flex: 1,
        paddingBottom: 100,
        paddingTop: 24,
      }}>
        {/* Avatar — sits at the top of the white sheet above the name */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
          <div style={{ position: "relative" }}>
            <div style={{
              width: 76, height: 76, borderRadius: "50%",
              background: "#4361EE",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: "4px solid #F4F6FF",
            }}>
              <span style={{ color: "#fff", fontWeight: 600, fontSize: 28 }}>TC</span>
            </div>
            <button style={{
              position: "absolute", bottom: 0, right: 0,
              width: 22, height: 22, borderRadius: "50%",
              background: "#4361EE", border: "2px solid #F4F6FF",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
            }}>
              <Camera size={10} color="#fff" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Name + email under avatar */}
        <div style={{ textAlign: "center", marginBottom: 16, paddingLeft: 20, paddingRight: 20 }}>
          
          
        </div>

        {/* Tab Toggle */}
        <div style={{ padding: "0 20px" }}>
          <div style={{ background: "#F4F6FF", borderRadius: 50, padding: 2, display: "flex", alignItems: "center", marginBottom: 20 }}>
            {([
              { key: "details",  label: "Personal Details" },
              { key: "settings", label: "Settings" },
            ] as const).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                style={{
                  flex: 1,
                  height: 28,
                  borderRadius: 25,
                  background: activeTab === key ? "#fff" : "transparent",
                  boxShadow: activeTab === key ? "0px 1px 2px rgba(0,0,0,0.16)" : "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 500,
                  fontSize: 12,
                  color: activeTab === key ? "#3F46D6" : "#10315D",
                  transition: "background 0.2s",
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ paddingLeft: 20, paddingRight: 20 }}>

          {/* ── Personal Details tab ── */}
          {activeTab === "details" && (
            <>
              {/* Account details card */}
              <div style={{ background: "#fff", border: "1px solid #EDEFFA", borderRadius: 16, overflow: "hidden", marginBottom: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
                {PERSONAL_DETAILS.map((item, i) => (
                  <div key={item.label}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 16px" }}>
                      <span style={{ color: "#9EA7B1", fontSize: 12, fontWeight: 400 }}>
                        {item.label}
                      </span>
                      {item.isTier ? (
                        <TierBadge variant="dark" />
                      ) : item.hasCopy ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ color: "#121212", fontSize: 13, fontWeight: 600 }}>{item.value}</span>
                          <div style={{ width: 28, height: 28, borderRadius: 8, background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Copy size={13} color="#4361EE" strokeWidth={2} />
                          </div>
                        </div>
                      ) : (
                        <span style={{ color: "#121212", fontSize: 13, fontWeight: 600 }}>{item.value}</span>
                      )}
                    </div>
                    {i < PERSONAL_DETAILS.length - 1 && (
                      <div style={{ height: 1, background: "#F5F7FA", marginLeft: 16 }} />
                    )}
                  </div>
                ))}
              </div>

              {/* Tier Info Card */}
              <div style={{ border: "0.5px solid #EDEFFA", borderRadius: 10, padding: 20, marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <TierBadge variant="dark" />
                  <div style={{
                    background: "#4361EE", borderRadius: 50,
                    display: "flex", alignItems: "center", gap: 4,
                    padding: "3px 7px 3px 4px",
                  }}>
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                      <path d={svgPaths.p27d19e80} stroke="#F9F9F9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </svg>
                    <span style={{ color: "#fff", fontSize: 10, fontWeight: 400 }}>Current tier</span>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ color: "#131C44", fontSize: 10, fontWeight: 400 }}>Daily transaction limit</span>
                  <span style={{ color: "#10315D", fontSize: 13, fontWeight: 600 }}>₦50,000.00</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ color: "#131C44", fontSize: 10, fontWeight: 400 }}>Maximum account balance</span>
                  <span style={{ color: "#10315D", fontSize: 13, fontWeight: 600 }}>₦300,000.00</span>
                </div>
                <div style={{ height: 1, background: "#EDEFFA", marginBottom: 10 }} />
                <button style={{
                  width: "100%", background: "transparent", border: "none", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: 0, fontFamily: "'Montserrat', sans-serif",
                }}>
                  <span style={{ color: "#10315D", fontSize: 14, fontWeight: 400 }}>See all tiers</span>
                  <ArrowRight size={24} color="#4361EE" strokeWidth={2} />
                </button>
              </div>

              {/* Upgrade account button */}
              <button style={{
                width: "100%", background: "#4361ee", color: "#fff",
                borderRadius: 12, height: 48,
                fontWeight: 600, fontSize: 16,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0px 4px 15px 0px rgba(0,0,0,0.10)",
                fontFamily: "'Montserrat', sans-serif",
                border: "none", cursor: "pointer",
              }}>
                Upgrade account
              </button>
            </>
          )}

          {/* ── Settings tab ── */}
          {activeTab === "settings" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {SETTINGS_ITEMS.map(({ key, Icon, color, title, subtitle }, i) => (
                <div key={key}>
                  <button style={{
                    width: "100%",
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "12px 0",
                    background: "transparent", textAlign: "left",
                    fontFamily: "'Montserrat', sans-serif",
                    border: "none", cursor: "pointer",
                  }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: "50%",
                      background: color + "12",
                      border: `1px solid ${color}25`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <Icon size={24} color={color} strokeWidth={2} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: key === "delete" ? "#E71D36" : "#121212", marginBottom: 2 }}>
                        {title}
                      </div>
                      <div style={{ fontSize: 10, color: "#9EA7B1", lineHeight: 1.4, fontWeight: 400 }}>
                        {subtitle}
                      </div>
                    </div>
                    <ChevronRight size={24} color="#CFD3D8" strokeWidth={2} />
                  </button>
                  {i < SETTINGS_ITEMS.length - 1 && (
                    <div style={{ height: 1, background: "#F5F5F5" }} />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}