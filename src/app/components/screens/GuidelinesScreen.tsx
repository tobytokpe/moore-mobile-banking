import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, Home, Send, Gift, Gamepad2, MoreHorizontal,
  CreditCard, PiggyBank, BarChart2, TrendingUp, Zap, Lock,
  Bell, Search, Check, ChevronRight, Plus, ArrowUpRight,
  ArrowDownLeft, Eye, EyeOff, Smartphone, Building2, FileText,
  Landmark, HelpCircle, User, Box, History, MessageCircle,
} from "lucide-react";
import { BgHeader } from "../BgHeader";

/* ─── Section nav ─────────────────────────────────────── */
const SECTIONS = [
  { id: "brand",      label: "Brand"      },
  { id: "colors",     label: "Colors"     },
  { id: "typography", label: "Type"       },
  { id: "spacing",    label: "Spacing"    },
  { id: "components", label: "Components" },
  { id: "patterns",   label: "Patterns"   },
  { id: "icons",      label: "Icons"      },
];

/* ─── Color tokens ────────────────────────────────────── */
const COLOR_GROUPS = [
  {
    label: "Primary",
    colors: [
      { name: "Primary",       hex: "#4361EE", dark: true  },
      { name: "Primary Hover", hex: "#3A56D4", dark: true  },
      { name: "Primary Light", hex: "#F4F6FF", dark: false },
      { name: "Primary Tint",  hex: "#EEF0FF", dark: false },
      { name: "Primary Mid",   hex: "#A3B3FF", dark: false },
    ],
  },
  {
    label: "Neutrals",
    colors: [
      { name: "Text Primary",  hex: "#121212", dark: true  },
      { name: "Text Secondary",hex: "#10315D", dark: true  },
      { name: "Text Muted",    hex: "#9EA7B1", dark: false },
      { name: "Border",        hex: "#EDEFFA", dark: false },
      { name: "Background",    hex: "#F7F8FC", dark: false },
    ],
  },
  {
    label: "Semantic",
    colors: [
      { name: "Success",       hex: "#16a34a", dark: true  },
      { name: "Success Light", hex: "#F0FDF4", dark: false },
      { name: "Warning",       hex: "#F97316", dark: true  },
      { name: "Warning Light", hex: "#FFF4ED", dark: false },
      { name: "Error",         hex: "#ef4444", dark: true  },
    ],
  },
  {
    label: "Extended",
    colors: [
      { name: "Purple",        hex: "#7C3AED", dark: true  },
      { name: "Purple Light",  hex: "#F3F0FF", dark: false },
      { name: "Green Accent",  hex: "#4ADE80", dark: false },
      { name: "Red Accent",    hex: "#F87171", dark: false },
      { name: "White",         hex: "#FFFFFF", dark: false, border: true },
    ],
  },
];

/* ─── Type tokens ─────────────────────────────────────── */
const TYPE_SCALE = [
  { name: "Display",    size: 32, weight: 600, usage: "Hero figures, large amounts" },
  { name: "Heading 1",  size: 24, weight: 600, usage: "Screen titles"              },
  { name: "Heading 2",  size: 20, weight: 600, usage: "Section headers"            },
  { name: "Heading 3",  size: 18, weight: 600, usage: "Card headings"              },
  { name: "Heading 4",  size: 16, weight: 600, usage: "Sub-headings"               },
  { name: "Heading 5",  size: 15, weight: 600, usage: "Button labels, tags"        },
  { name: "Body Large", size: 14, weight: 500, usage: "Primary body text"          },
  { name: "Body",       size: 13, weight: 400, usage: "Secondary body text"        },
  { name: "Caption",    size: 11, weight: 400, usage: "Descriptions, hints"        },
  { name: "Label",      size: 10, weight: 600, usage: "Uppercase micro labels"     },
  { name: "Micro",      size:  9, weight: 600, usage: "Stat labels, tiny badges"   },
];

/* ─── Spacing tokens ──────────────────────────────────── */
const SPACING = [4, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 52];
const RADII   = [
  { name: "xs",     r: 6,  usage: "Small tags, micro badges"   },
  { name: "sm",     r: 10, usage: "Icon containers, small cards"},
  { name: "md",     r: 12, usage: "List items, chip icons"     },
  { name: "lg",     r: 14, usage: "Inputs, buttons"            },
  { name: "xl",     r: 16, usage: "Cards, sheets"              },
  { name: "2xl",    r: 18, usage: "Summary cards in header"    },
  { name: "brand",  r: 24, usage: "Screen sheets (primary)"    },
  { name: "pill",   r: 50, usage: "Tab selectors, avatars"     },
];

/* ─── Shadow tokens ───────────────────────────────────── */
const SHADOWS = [
  { name: "Soft",    css: "0 2px 10px rgba(0,0,0,0.04)",       usage: "Default cards"         },
  { name: "Medium",  css: "0 4px 15px rgba(67,97,238,0.25)",   usage: "Primary CTAs"          },
  { name: "Deep",    css: "0 4px 20px rgba(0,0,0,0.15)",       usage: "Elevated modals"       },
  { name: "Avatars", css: "0 4px 14px rgba(0,0,0,0.15)",       usage: "Profile avatars"       },
];

/* ─── Icon set ────────────────────────────────────────── */
const ICON_GROUPS = [
  {
    label: "Navigation",
    icons: [
      { Icon: Home,          name: "Home"       },
      { Icon: Send,          name: "Send"        },
      { Icon: Gift,          name: "Rewards"     },
      { Icon: Gamepad2,      name: "Games"       },
      { Icon: MoreHorizontal,name: "More"        },
    ],
  },
  {
    label: "Finance",
    icons: [
      { Icon: PiggyBank,   name: "Save"         },
      { Icon: TrendingUp,  name: "Invest"        },
      { Icon: BarChart2,   name: "Mutual Fund"   },
      { Icon: Zap,         name: "Flex Save"     },
      { Icon: Lock,        name: "Fixed Dep."    },
      { Icon: CreditCard,  name: "Cards"         },
      { Icon: FileText,    name: "T-Bills"       },
      { Icon: Landmark,    name: "Bonds"         },
    ],
  },
  {
    label: "Actions",
    icons: [
      { Icon: ArrowUpRight,   name: "Send/Add"  },
      { Icon: ArrowDownLeft,  name: "Receive"   },
      { Icon: Plus,           name: "Add New"   },
      { Icon: ChevronRight,   name: "Navigate"  },
      { Icon: Check,          name: "Confirm"   },
      { Icon: Search,         name: "Search"    },
      { Icon: Bell,           name: "Notify"    },
      { Icon: Eye,            name: "Show"      },
      { Icon: EyeOff,         name: "Hide"      },
    ],
  },
  {
    label: "Services",
    icons: [
      { Icon: User,           name: "Profile"   },
      { Icon: History,        name: "History"   },
      { Icon: Box,            name: "Chit Fund" },
      { Icon: HelpCircle,     name: "Support"   },
      { Icon: MessageCircle,  name: "WhatsApp"  },
      { Icon: Smartphone,     name: "Mobile Pay"},
      { Icon: Building2,      name: "Bank"      },
    ],
  },
];

/* ─── Shared helpers ──────────────────────────────────── */
function SectionTitle({ label }: { label: string }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 600, color: "#9EA7B1", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 14, marginTop: 4 }}>
      {label}
    </div>
  );
}

function SectionDivider({ title }: { title: string }) {
  return (
    <div id={title.toLowerCase()} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, marginTop: 8 }}>
      <div style={{ width: 3, height: 18, background: "#4361EE", borderRadius: 4 }} />
      <span style={{ fontWeight: 600, fontSize: 16, color: "#121212" }}>{title}</span>
    </div>
  );
}

function Chip({ label, color = "#4361EE", bg }: { label: string; color?: string; bg?: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", padding: "3px 10px", borderRadius: 20, background: bg || (color + "18"), fontSize: 10, fontWeight: 600, color }}>
      {label}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN SCREEN
═══════════════════════════════════════════════════════ */
export function GuidelinesScreen() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("brand");
  const [showPassword, setShowPassword]   = useState(false);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    document.getElementById(`section-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", background: "#F7F8FC", minHeight: "100%", display: "flex", flexDirection: "column" }}>

      {/* ── Header ── */}
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 48, paddingLeft: 20, paddingRight: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <button onClick={() => navigate("/more")} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
              <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            </button>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 18, color: "#fff" }}>Design Guidelines</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", marginTop: 2 }}>Moore Neobank · v2.0</div>
            </div>
          </div>

          {/* Summary frosted card */}
          <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "16px 18px" }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[
                { label: "Primary",    value: "#4361EE" },
                { label: "Font",       value: "Montserrat" },
                { label: "Radius",     value: "24px brand" },
                { label: "Backdrop",   value: "blur(25px)" },
              ].map(t => (
                <div key={t.label} style={{ flex: 1, minWidth: 80, background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: "8px 10px" }}>
                  <div style={{ fontSize: 8, color: "rgba(255,255,255,0.6)", fontWeight: 600, marginBottom: 3 }}>{t.label.toUpperCase()}</div>
                  <div style={{ fontSize: 11, color: "#fff", fontWeight: 600 }}>{t.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </BgHeader>

      {/* ── Section nav ── */}
      <div style={{ background: "#fff", borderBottom: "1px solid #F0F0F0", paddingTop: 10, paddingBottom: 10 }}>
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingLeft: 20, paddingRight: 20 }}>
          {SECTIONS.map(s => (
            <button
              key={s.id}
              onClick={() => scrollToSection(s.id)}
              style={{ flexShrink: 0, height: 28, padding: "0 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer", background: activeSection === s.id ? "#4361EE" : "#F4F6FF", color: activeSection === s.id ? "#fff" : "#10315D", transition: "all 0.2s" }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          SCROLLABLE CONTENT
      ══════════════════════════════════════════════════ */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 20px 100px" }}>

        {/* ── BRAND ── */}
        <div id="section-brand">
          <SectionDivider title="Brand Identity" />

          {/* Wordmark */}
          <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", padding: "28px 20px", textAlign: "center", marginBottom: 12 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, background: "#4361EE", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(67,97,238,0.35)" }}>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 22, letterSpacing: -1 }}>m</span>
              </div>
              <span style={{ fontWeight: 600, fontSize: 28, color: "#121212", letterSpacing: -0.5 }}>moore</span>
            </div>
            <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400 }}>Nigerian Super-App · Neobank Aesthetic</div>
          </div>

          {/* Brand principles */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
            {[
              { emoji: "🎨", title: "Neobank", desc: "Clean, modern, digital-first visual language" },
              { emoji: "📐", title: "Consistent", desc: "24px radius system across all surfaces" },
              { emoji: "✨", title: "Frosted Glass", desc: "backdrop-filter: blur(25px) on header cards" },
              { emoji: "🇳🇬", title: "Nigerian", desc: "₦ Naira, NGX stocks, local context throughout" },
            ].map(p => (
              <div key={p.title} style={{ background: "#fff", borderRadius: 16, border: "1px solid #F0F0F0", padding: "14px 14px" }}>
                <div style={{ fontSize: 22, marginBottom: 8 }}>{p.emoji}</div>
                <div style={{ fontWeight: 600, fontSize: 12, color: "#121212", marginBottom: 4 }}>{p.title}</div>
                <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, lineHeight: 1.5 }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── COLORS ── */}
        <div id="section-colors" style={{ marginTop: 28 }}>
          <SectionDivider title="Color System" />

          {COLOR_GROUPS.map(group => (
            <div key={group.label} style={{ marginBottom: 16 }}>
              <SectionTitle label={group.label} />
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {group.colors.map(c => (
                  <div key={c.hex} style={{ display: "flex", alignItems: "center", gap: 14, background: "#fff", borderRadius: 14, border: "1px solid #F0F0F0", padding: "10px 14px", boxShadow: "0 1px 4px rgba(0,0,0,0.03)" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 12, background: c.hex, flexShrink: 0, border: (c as { border?: boolean }).border ? "1px solid #E5E7EB" : "none", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 12, color: "#121212" }}>{c.name}</div>
                      <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500, marginTop: 1, fontFamily: "monospace" }}>{c.hex}</div>
                    </div>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: c.dark ? "#121212" : "#F0F0F0", border: "1px solid #E5E7EB" }} title={c.dark ? "Dark text on this bg" : "Light text on this bg"} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── TYPOGRAPHY ── */}
        <div id="section-typography" style={{ marginTop: 28 }}>
          <SectionDivider title="Typography" />

          {/* Font info card */}
          <div style={{ background: "#4361EE", borderRadius: 18, padding: "18px 20px", marginBottom: 16 }}>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 10, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>PRIMARY TYPEFACE</div>
            <div style={{ color: "#fff", fontSize: 26, fontWeight: 600, letterSpacing: -0.5, marginBottom: 8 }}>Montserrat</div>
            <div style={{ display: "flex", gap: 8 }}>
              {["400 Regular", "500 Medium", "600 SemiBold"].map(w => (
                <div key={w} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 8, padding: "5px 10px", fontSize: 10, color: "#fff", fontWeight: 500 }}>{w}</div>
              ))}
            </div>
          </div>

          {/* Type scale */}
          <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 12 }}>
            {TYPE_SCALE.map((t, i) => (
              <div key={t.name}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px" }}>
                  <div style={{ width: 52, flexShrink: 0, textAlign: "right" }}>
                    <span style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 600, fontFamily: "monospace" }}>{t.size}px</span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: t.size > 20 ? 20 : t.size, fontWeight: t.weight, color: "#121212", lineHeight: 1.2, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                      {t.name}
                    </div>
                  </div>
                  <div style={{ flexShrink: 0 }}>
                    <Chip label={`${t.weight}`} color="#4361EE" />
                  </div>
                </div>
                {i < TYPE_SCALE.length - 1 && <div style={{ height: 1, background: "#F5F7FA", marginLeft: 80 }} />}
              </div>
            ))}
          </div>

          {/* Weight demos */}
          <SectionTitle label="Weight Specimens" />
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #F0F0F0", padding: "16px", marginBottom: 12 }}>
            {[
              { weight: 600, label: "SemiBold · 600", usage: "Headlines, amounts, CTAs" },
              { weight: 500, label: "Medium · 500",   usage: "Body text, labels, inputs" },
              { weight: 400, label: "Regular · 400",  usage: "Descriptions, subtitles"  },
            ].map((w, i, a) => (
              <div key={w.weight}>
                <div style={{ padding: "10px 0" }}>
                  <div style={{ fontWeight: w.weight, fontSize: 15, color: "#121212", marginBottom: 3 }}>{w.label}</div>
                  <div style={{ fontSize: 10, color: "#9EA7B1" }}>{w.usage}</div>
                </div>
                {i < a.length - 1 && <div style={{ height: 1, background: "#F5F7FA" }} />}
              </div>
            ))}
          </div>
        </div>

        {/* ── SPACING ── */}
        <div id="section-spacing" style={{ marginTop: 28 }}>
          <SectionDivider title="Spacing & Radius" />

          <SectionTitle label="Spacing Scale (px)" />
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #F0F0F0", padding: "16px 16px 8px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 16, display: "flex", flexWrap: "wrap", gap: 8 }}>
            {SPACING.map(s => (
              <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, marginBottom: 8 }}>
                <div style={{ width: s, height: s, background: "#4361EE", borderRadius: 3, maxWidth: 52, maxHeight: 52, minWidth: 4, minHeight: 4, opacity: 0.85 }} />
                <span style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600, fontFamily: "monospace" }}>{s}</span>
              </div>
            ))}
          </div>

          <SectionTitle label="Border Radius Scale" />
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
            {RADII.map(r => (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, background: "#fff", borderRadius: 14, border: "1px solid #F0F0F0", padding: "10px 14px" }}>
                <div style={{ width: 40, height: 40, background: "#F4F6FF", border: "1.5px solid #4361EE", borderRadius: r.r, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 12, color: "#121212" }}>{r.name}</div>
                  <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, marginTop: 1 }}>{r.usage}</div>
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#4361EE", fontFamily: "monospace" }}>{r.r}px</span>
              </div>
            ))}
          </div>

          <SectionTitle label="Elevation / Shadows" />
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {SHADOWS.map(s => (
              <div key={s.name} style={{ background: "#fff", borderRadius: 14, border: "1px solid #F0F0F0", padding: "14px 16px", boxShadow: s.css }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 12, color: "#121212", marginBottom: 3 }}>{s.name}</div>
                    <div style={{ fontSize: 10, color: "#9EA7B1" }}>{s.usage}</div>
                  </div>
                </div>
                <div style={{ marginTop: 8, fontSize: 9, color: "#C4C9D4", fontFamily: "monospace", wordBreak: "break-all" }}>{s.css}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── COMPONENTS ── */}
        <div id="section-components" style={{ marginTop: 28 }}>
          <SectionDivider title="Components" />

          {/* Buttons */}
          <SectionTitle label="Buttons" />
          <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", padding: "20px 16px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 14 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {/* Primary */}
              <div>
                <button style={{ width: "100%", background: "#4361EE", color: "#fff", borderRadius: 14, height: 50, fontWeight: 600, fontSize: 15, fontFamily: "'Montserrat',sans-serif", border: "none", cursor: "pointer", boxShadow: "0 4px 15px rgba(67,97,238,0.25)" }}>
                  Primary Button
                </button>
                <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600, marginTop: 5, letterSpacing: 0.5 }}>PRIMARY · #4361EE · radius:14px · h:50px · shadow:medium</div>
              </div>
              {/* Secondary */}
              <div>
                <button style={{ width: "100%", background: "#F9FAFB", color: "#121212", borderRadius: 14, height: 50, fontWeight: 600, fontSize: 15, fontFamily: "'Montserrat',sans-serif", border: "1.5px solid #EDEFFA", cursor: "pointer" }}>
                  Secondary Button
                </button>
                <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600, marginTop: 5, letterSpacing: 0.5 }}>SECONDARY · bg:#F9FAFB · border:1.5px #EDEFFA</div>
              </div>
              {/* Ghost */}
              <div>
                <button style={{ width: "100%", background: "transparent", color: "#4361EE", borderRadius: 14, height: 50, fontWeight: 600, fontSize: 15, fontFamily: "'Montserrat',sans-serif", border: "1.5px solid #4361EE", cursor: "pointer" }}>
                  Ghost Button
                </button>
                <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600, marginTop: 5, letterSpacing: 0.5 }}>GHOST · transparent · border:1.5px primary</div>
              </div>
              {/* Disabled */}
              <div>
                <button disabled style={{ width: "100%", background: "#A3B3FF", color: "#fff", borderRadius: 14, height: 50, fontWeight: 600, fontSize: 15, fontFamily: "'Montserrat',sans-serif", border: "none", cursor: "default" }}>
                  Disabled Button
                </button>
                <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600, marginTop: 5, letterSpacing: 0.5 }}>DISABLED · #A3B3FF · no shadow</div>
              </div>
              {/* Icon + Label row */}
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ flex: 1, height: 46, background: "#4361EE", color: "#fff", borderRadius: 14, border: "none", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  <div style={{ display: "flex" }}><ArrowUpRight size={18} color="#fff" strokeWidth={2.5} /></div>
                  Send
                </button>
                <button style={{ flex: 1, height: 46, background: "#F9FAFB", color: "#121212", borderRadius: 14, border: "1.5px solid #EDEFFA", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  <div style={{ display: "flex" }}><ArrowDownLeft size={18} color="#121212" strokeWidth={2.5} /></div>
                  Receive
                </button>
              </div>
              <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600, letterSpacing: 0.5 }}>ICON BUTTON PAIR · h:46px · icon in &lt;div&gt; wrapper</div>
            </div>
          </div>

          {/* Inputs */}
          <SectionTitle label="Inputs" />
          <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", padding: "20px 16px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 14, display: "flex", flexDirection: "column", gap: 12 }}>
            {/* Default */}
            <div>
              <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600, letterSpacing: 0.5, marginBottom: 6 }}>DEFAULT INPUT</div>
              <input readOnly placeholder="e.g. Account number" style={{ width: "100%", height: 48, borderRadius: 14, border: "1.5px solid #EDEFFA", background: "#F9FAFB", paddingLeft: 16, paddingRight: 16, fontSize: 14, fontFamily: "'Montserrat',sans-serif", fontWeight: 500, color: "#121212", outline: "none", boxSizing: "border-box" }} />
              <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500, marginTop: 4 }}>h:48px · radius:14px · bg:#F9FAFB · border:1.5px #EDEFFA</div>
            </div>
            {/* With icon */}
            <div>
              <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600, letterSpacing: 0.5, marginBottom: 6 }}>INPUT WITH ICON</div>
              <div style={{ border: "1px solid #E0E0E0", borderRadius: 12, padding: "12px 14px", display: "flex", alignItems: "center", gap: 8 }}>
                <Search size={24} color="#9EA7B1" strokeWidth={2} />
                <input readOnly placeholder="Search beneficiary…" style={{ flex: 1, border: "none", outline: "none", fontSize: 13, color: "#121212", fontFamily: "'Montserrat',sans-serif", fontWeight: 400, background: "transparent" }} />
              </div>
              <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500, marginTop: 4 }}>radius:12px · icon size:24 · no fill bg</div>
            </div>
            {/* Password */}
            <div>
              <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600, letterSpacing: 0.5, marginBottom: 6 }}>PASSWORD INPUT</div>
              <div style={{ position: "relative" }}>
                <input type={showPassword ? "text" : "password"} readOnly defaultValue="password123" style={{ width: "100%", height: 48, borderRadius: 14, border: "1.5px solid #EDEFFA", background: "#F9FAFB", paddingLeft: 16, paddingRight: 48, fontSize: 14, fontFamily: "'Montserrat',sans-serif", fontWeight: 500, color: "#121212", outline: "none", boxSizing: "border-box" }} />
                <button onClick={() => setShowPassword(p => !p)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", cursor: "pointer", display: "flex" }}>
                  {showPassword ? <EyeOff size={18} color="#9EA7B1" strokeWidth={2} /> : <Eye size={18} color="#9EA7B1" strokeWidth={2} />}
                </button>
              </div>
            </div>
          </div>

          {/* Badges & Tags */}
          <SectionTitle label="Badges & Tags" />
          <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", padding: "20px 16px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 14 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
              {[
                { label: "Popular",      color: "#4361EE" },
                { label: "Best Rate",    color: "#7C3AED" },
                { label: "Flexible",     color: "#F97316" },
                { label: "High Yield",   color: "#16a34a" },
                { label: "Gov't Backed", color: "#7C3AED" },
                { label: "High Potential",color:"#16a34a" },
              ].map(b => (
                <span key={b.label} style={{ fontSize: 8, fontWeight: 600, color: b.color, background: b.color + "18", padding: "3px 9px", borderRadius: 6 }}>{b.label}</span>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
              {[
                { label: "Active",    bg: "#F0FDF4", color: "#16a34a" },
                { label: "Pending",   bg: "#FFF8F0", color: "#F97316" },
                { label: "Inactive",  bg: "#F9FAFB", color: "#9EA7B1" },
                { label: "Locked",    bg: "#F3F0FF", color: "#7C3AED" },
              ].map(b => (
                <span key={b.label} style={{ fontSize: 10, fontWeight: 600, color: b.color, background: b.bg, padding: "4px 10px", borderRadius: 20 }}>{b.label}</span>
              ))}
            </div>
            <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500 }}>Product badge: fontSize:8 · radius:6px  |  Status pill: fontSize:10 · radius:20px</div>
          </div>

          {/* Tabs */}
          <SectionTitle label="Tab Selector" />
          <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", padding: "20px 16px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 14 }}>
            <TabDemo />
            <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500, marginTop: 10 }}>Pill container bg:#F4F6FF · radius:50px · p:2px · Active: bg:#fff shadow · h:28px</div>
          </div>

          {/* List item */}
          <SectionTitle label="List Item" />
          <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 14 }}>
            {[
              { Icon: PiggyBank,  color: "#4361EE", title: "Target Savings",  sub: "Set a goal and automate deposits",   right: "12% p.a.", badge: "Popular"  },
              { Icon: Lock,       color: "#7C3AED", title: "Fixed Deposit",   sub: "Lock funds for higher returns",       right: "18% p.a.", badge: "Best Rate"},
              { Icon: TrendingUp, color: "#16a34a", title: "Invest (Stocks)", sub: "Buy NGX listed equities",            right: "Variable",  badge: undefined  },
            ].map((item, i, a) => (
              <div key={item.title}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px" }}>
                  <div style={{ width: 46, height: 46, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <item.Icon size={24} color="#4361EE" strokeWidth={2} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 3 }}>
                      <span style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{item.title}</span>
                      {item.badge && <span style={{ fontSize: 8, fontWeight: 600, color: item.color, background: item.color + "18", padding: "2px 7px", borderRadius: 6 }}>{item.badge}</span>}
                    </div>
                    <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500 }}>{item.sub}</div>
                    <div style={{ fontSize: 11, color: item.color, fontWeight: 600, marginTop: 3 }}>{item.right}</div>
                  </div>
                  <ChevronRight size={24} color="#C4C9D4" strokeWidth={2} />
                </div>
                {i < a.length - 1 && <div style={{ height: 1, background: "#F5F7FA", marginLeft: 76 }} />}
              </div>
            ))}
          </div>

          {/* PIN dots */}
          <SectionTitle label="PIN Entry Dots" />
          <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", padding: "20px 16px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 14, display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
            {[
              { filled: 0, label: "Empty" },
              { filled: 2, label: "2 of 4" },
              { filled: 4, label: "Complete" },
            ].map(p => (
              <div key={p.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div style={{ display: "flex", gap: 16 }}>
                  {[0,1,2,3].map(i => (
                    <div key={i} style={{ width: 14, height: 14, borderRadius: "50%", background: i < p.filled ? "#4361EE" : "#E8EAF6", border: i < p.filled ? "none" : "2px solid #C4C9D4", transition: "all 0.15s" }} />
                  ))}
                </div>
                <span style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600 }}>{p.label}</span>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <SectionTitle label="Progress Bar" />
          <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", padding: "20px 16px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 14 }}>
            {[
              { pct: 69, color: "#4361EE", label: "Target Savings — 69%" },
              { pct: 32, color: "#F97316", label: "Flex Save — 32%" },
              { pct: 95, color: "#16a34a", label: "Fixed Deposit — 95%" },
            ].map(b => (
              <div key={b.label} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 11, color: "#121212", fontWeight: 500 }}>{b.label}</span>
                  <span style={{ fontSize: 11, color: b.color, fontWeight: 600 }}>{b.pct}%</span>
                </div>
                <div style={{ height: 6, background: "#F4F6FF", borderRadius: 6, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${b.pct}%`, background: b.color, borderRadius: 6 }} />
                </div>
              </div>
            ))}
            <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500 }}>Track h:6px · radius:6px · bg:#F4F6FF · Fill uses product color</div>
          </div>

          {/* Toggle */}
          <SectionTitle label="Toggle Switch" />
          <ToggleDemo />

          {/* Review Card */}
          <SectionTitle label="Review / Summary Card" />
          <div style={{ background: "#F9FAFB", borderRadius: 16, padding: "4px 16px", marginBottom: 6 }}>
            {[
              { label: "Plan Name",     value: "🎯 Holiday Trip" },
              { label: "Target",        value: "₦300,000"        },
              { label: "Interest Rate", value: "12% p.a."         },
              { label: "Status",        value: "✓ Active",  valueColor: "#16a34a" },
            ].map((r, i, a) => (
              <div key={r.label}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0" }}>
                  <span style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400 }}>{r.label}</span>
                  <span style={{ fontSize: 13, color: (r as { valueColor?: string }).valueColor || "#121212", fontWeight: 600 }}>{r.value}</span>
                </div>
                {i < a.length - 1 && <div style={{ height: 1, background: "#F0F0F0" }} />}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500, marginBottom: 14 }}>bg:#F9FAFB · radius:16px · p:4px 16px · dividers: 1px #F0F0F0</div>
        </div>

        {/* ── PATTERNS ── */}
        <div id="section-patterns" style={{ marginTop: 28 }}>
          <SectionDivider title="Screen Patterns" />

          {/* BgHeader + Frosted Glass */}
          <SectionTitle label="BgHeader + Frosted Glass Card" />
          <div style={{ borderRadius: 18, overflow: "hidden", marginBottom: 14, boxShadow: "0 4px 20px rgba(0,0,0,0.15)" }}>
            <div style={{ background: "linear-gradient(135deg, #4361EE 0%, #3A56D4 100%)", padding: "20px 16px 36px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ width: 30, height: 30, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <ArrowLeft size={18} color="#fff" strokeWidth={2} />
                </div>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>Screen Title</span>
                <div style={{ width: 30, height: 30, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Plus size={18} color="#fff" strokeWidth={2} />
                </div>
              </div>
              {/* Frosted card */}
              <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "14px 16px" }}>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 9, fontWeight: 600, letterSpacing: 0.5, marginBottom: 4 }}>TOTAL BALANCE</div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 22, letterSpacing: -0.5, marginBottom: 8 }}>₦482,300.00</div>
                <div style={{ display: "flex", gap: 8 }}>
                  {["INCOME +₦84K", "SPEND -₦32K"].map(l => (
                    <div key={l} style={{ flex: 1, background: "rgba(255,255,255,0.12)", borderRadius: 8, padding: "6px 8px" }}>
                      <span style={{ color: "#fff", fontWeight: 600, fontSize: 10 }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* White sheet */}
            <div style={{ background: "#fff", borderRadius: "20px 20px 0 0", marginTop: -20, padding: "16px", position: "relative", zIndex: 2 }}>
              <div style={{ width: 36, height: 4, background: "#E5E7EB", borderRadius: 2, margin: "0 auto 12px" }} />
              <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500, textAlign: "center" }}>White Sheet · borderRadius:"24px 24px 0 0" · marginTop:-24</div>
            </div>
          </div>

          <div style={{ background: "#F9FAFB", borderRadius: 14, padding: "12px 14px", marginBottom: 16, fontFamily: "monospace", fontSize: 10, color: "#7C3AED", lineHeight: 1.7 }}>
            {`backdropFilter: "blur(25px)"\nbackground: "rgba(0,0,0,0.15)"\nborder: "0.5px solid rgba(255,255,255,0.5)"\nborderRadius: 18–22px`}
          </div>

          {/* Icon container rule */}
          <SectionTitle label="Icon Container Rule" />
          <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", padding: "20px 16px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 14 }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 14 }}>
              {[
                { bg: "#4361EE18", border: "#4361EE30", Icon: PiggyBank,  color: "#4361EE" },
                { bg: "#7C3AED18", border: "#7C3AED30", Icon: Lock,       color: "#7C3AED" },
                { bg: "#F9731618", border: "#F9731630", Icon: Zap,        color: "#F97316" },
                { bg: "#16a34a18", border: "#16a34a30", Icon: TrendingUp, color: "#16a34a" },
              ].map(({ Icon: IC }) => (
                <div key={Math.random()} style={{ width: 46, height: 46, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <IC size={24} color="#4361EE" strokeWidth={2} />
                </div>
              ))}
            </div>
            <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500 }}>
              Icons MUST be wrapped in &lt;div&gt; containers. Never pass layout props directly to icon components.{"\n"}Container: w:46px h:46px · radius:14px · bg: color+"18" · border: 1.5px color+"30"
            </div>
          </div>

          {/* Payment method row */}
          <SectionTitle label="Payment Method Selector" />
          <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 14 }}>
            {[
              { Icon: Smartphone, label: "Moore Account Balance", sub: "Available: ₦482,300.00", selected: true  },
              { Icon: Building2,  label: "Bank Transfer",          sub: "GT Bank ··· 4521",       selected: false },
              { Icon: CreditCard, label: "Debit Card",             sub: "Mastercard ··· 8843",    selected: false },
            ].map((m, i, a) => (
              <div key={m.label}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: m.selected ? "#F4F6FF" : "#fff" }}>
                  <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <m.Icon size={20} color="#4361EE" strokeWidth={2} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{m.label}</div>
                    <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>{m.sub}</div>
                  </div>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: m.selected ? "#4361EE" : "transparent", border: m.selected ? "none" : "2px solid #D1D5DB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {m.selected && <Check size={12} color="#fff" strokeWidth={3} />}
                  </div>
                </div>
                {i < a.length - 1 && <div style={{ height: 1, background: "#F5F7FA", marginLeft: 70 }} />}
              </div>
            ))}
          </div>
        </div>

        {/* ── ICONS ── */}
        <div id="section-icons" style={{ marginTop: 28 }}>
          <SectionDivider title="Icon Library" />

          <div style={{ background: "#F9FAFB", borderRadius: 14, padding: "12px 14px", marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#7C3AED", marginBottom: 4 }}>Rule: lucide-react · size={24} · strokeWidth={2}</div>
            <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, lineHeight: 1.5 }}>Icons always live inside a &lt;div&gt; container. Never pass width, height, margin, or flex props directly to an icon component.</div>
          </div>

          {ICON_GROUPS.map(group => (
            <div key={group.label} style={{ marginBottom: 16 }}>
              <SectionTitle label={group.label} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
                {group.icons.map(({ Icon, name }) => (
                  <div key={name} style={{ background: "#fff", borderRadius: 14, border: "1px solid #F0F0F0", padding: "14px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, boxShadow: "0 1px 4px rgba(0,0,0,0.03)" }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={24} color="#4361EE" strokeWidth={2} />
                    </div>
                    <span style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600, textAlign: "center", lineHeight: 1.3 }}>{name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Sizing reference */}
          <SectionTitle label="Icon Sizing Reference" />
          <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", padding: "20px 16px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 20, justifyContent: "center" }}>
              {[
                { size: 16, label: "16 · inline"  },
                { size: 18, label: "18 · button"  },
                { size: 20, label: "20 · list"    },
                { size: 24, label: "24 · default" },
                { size: 28, label: "28 · large"   },
              ].map(({ size, label }) => (
                <div key={size} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <TrendingUp size={size} color="#4361EE" strokeWidth={2} />
                  </div>
                  <span style={{ fontSize: 8, color: "#9EA7B1", fontWeight: 600, whiteSpace: "nowrap" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Closing note */}
          <div style={{ background: "linear-gradient(135deg, #4361EE 0%, #7C3AED 100%)", borderRadius: 18, padding: "20px 18px", textAlign: "center" }}>
            <div style={{ fontSize: 28, marginBottom: 10 }}>🎨</div>
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 15, marginBottom: 6 }}>Moore Design System</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, lineHeight: 1.6 }}>
              All components follow this guide. When in doubt — Montserrat 600, #4361EE, 24px radius.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* ─── Internal demos ──────────────────────────────────── */
function TabDemo() {
  const [active, setActive] = useState(0);
  const tabs = ["Products", "My Savings", "History"];
  return (
    <div style={{ background: "#F4F6FF", borderRadius: 50, padding: 2, display: "flex", alignItems: "center" }}>
      {tabs.map((t, i) => (
        <button key={t} onClick={() => setActive(i)} style={{ flex: 1, height: 28, borderRadius: 25, fontSize: 11, fontWeight: 500, fontFamily: "'Montserrat',sans-serif", border: "none", cursor: "pointer", background: active === i ? "#fff" : "#F4F6FF", color: active === i ? "#3F46D6" : "#10315D", boxShadow: active === i ? "0px 1px 2px 0px rgba(0,0,0,0.16)" : "none", transition: "all 0.2s", whiteSpace: "nowrap" }}>
          {t}
        </button>
      ))}
    </div>
  );
}

function ToggleDemo() {
  const [on, setOn] = useState(true);
  return (
    <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #F0F0F0", padding: "16px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>Enable Auto-Save</div>
          <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>Automatically save on a schedule</div>
        </div>
        <button onClick={() => setOn(p => !p)} style={{ width: 48, height: 28, borderRadius: 14, background: on ? "#4361EE" : "#D1D5DB", border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0 }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: on ? 23 : 3, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
        </button>
      </div>
      <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500, marginTop: 10 }}>w:48px · h:28px · radius:14px · thumb:22px · On:#4361EE · Off:#D1D5DB</div>
    </div>
  );
}