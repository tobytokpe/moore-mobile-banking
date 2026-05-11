# Moore Neobank — Design System Guidelines

> **Figma Make directive:** Every new screen, component, and flow built for the Moore app **must** follow every rule in this document without exception. When in doubt, refer back here before implementing.

---

## 1. App Overview

| Property | Value |
|---|---|
| App name | **Moore** |
| Category | Nigerian mobile banking Super-App |
| Aesthetic | Neobank — clean, modern, digital-first |
| Viewport | **390 × 844 px** iPhone shell (fixed, no web/desktop layout) |
| Shell component | `MobileShell` wraps all screens |
| Routing | `react-router` (not `react-router-dom`) — `RouterProvider` in `App.tsx`, routes defined in `routes.ts` |
| Entry point | `/src/app/App.tsx` |
| Font | **Montserrat exclusively** — import via `/src/styles/fonts.css` |
| Currency | Nigerian Naira — always use the **₦** symbol |
| All amounts | Format with `toLocaleString()`, e.g. `₦482,300.00` |

---

## 2. Color System

All colors are defined as inline style strings. Never use Tailwind color classes.

### Primary Palette

| Token | Hex | Usage |
|---|---|---|
| Primary | `#4361EE` | Buttons, links, active states, icon tints, BgHeader bg |
| Primary Hover | `#3A56D4` | Pressed/hover state of primary |
| Primary Light | `#F4F6FF` | Selected card backgrounds, tab container |
| Primary Tint | `#EEF0FF` | Icon container bg for selected payment method |
| Primary Mid | `#A3B3FF` | Disabled button background, banner borders |

### Neutral Palette

| Token | Hex | Usage |
|---|---|---|
| Text Primary | `#121212` | All primary body text, headings |
| Text Secondary | `#10315D` | Tab labels, secondary headings |
| Text Muted | `#9EA7B1` | Subtitles, hints, meta, placeholder |
| Border | `#EDEFFA` | Default card/input borders |
| Background | `#F7F8FC` | Page/screen background |
| Surface | `#F9FAFB` | Review card bg, secondary button bg |
| Divider | `#F0F0F0` | Horizontal divider lines inside cards |
| Divider Alt | `#F5F7FA` | Indented dividers inside list items |

### Semantic Colors

| Token | Hex | Usage |
|---|---|---|
| Success | `#16a34a` | Positive gain, active status, credit transactions |
| Success Light | `#F0FDF4` | Success InfoBox bg, credit icon container |
| Warning | `#F97316` | Warnings, Flex Save theme, debit transactions |
| Warning Light | `#FFF4ED` | Warning InfoBox bg, debit icon container |
| Error | `#ef4444` | Negative gain, error states |
| Error Alt | `#F87171` | Softer red for chart/display use |

### Extended Palette

| Token | Hex | Usage |
|---|---|---|
| Purple | `#7C3AED` | Fixed Deposit, T-Bills, Purple-themed products |
| Purple Light | `#F3F0FF` | Purple InfoBox bg, purple icon containers |
| Green Accent | `#4ADE80` | Positive figures on dark/header cards |
| Red Accent | `#F87171` | Negative figures on dark/header cards |
| WhatsApp Green | `#25D366` | WhatsApp service icon |

### Color Usage Rules

- **Tint formula:** Product/accent color + `"18"` for background tint (e.g. `#4361EE18`), + `"30"` for border tint (e.g. `#4361EE30`), + `"12"` for a very light icon bg in More menu.
- **Text on dark BgHeader** is always `#fff` or `rgba(255,255,255,0.6–0.7)`.
- Never use pure black (`#000`) for text. Always use `#121212`.

---

## 3. Typography

**One font only: Montserrat.** Apply it universally via `fontFamily: "'Montserrat', sans-serif"` on every container.

### Type Scale

| Name | Size | Weight | Usage |
|---|---|---|---|
| Display | 32px | 600 | Hero amounts, large balance figures |
| Heading 1 | 24px | 600 | Screen titles (rare) |
| Heading 2 | 20px | 600 | Section page titles |
| Heading 3 | 18px | 600 | Card headings, tab screen titles |
| Heading 4 | 17px | 600 | Back-button header labels |
| Heading 5 | 15px | 600 | Button labels, sub-headings |
| Body Large | 14px | 500/600 | Primary list titles, option labels |
| Body | 13px | 400/600 | Secondary body text, review row values |
| Caption | 11px | 400/500 | Descriptions, hints, subtitles |
| Label | 10px | 600 | UPPERCASE micro labels (letter-spacing: 0.3–0.5) |
| Micro | 9px | 600 | UPPERCASE stat headings inside frosted cards |

### Weight Rules

- `fontWeight: 600` — **All headings, button labels, amount figures, bold values, card titles.** This is the dominant weight.
- `fontWeight: 500` — Body text for list subtitles, option descriptions.
- `fontWeight: 400` — Secondary descriptions, review card left-side labels, captions.

> **Important:** Do NOT use Tailwind font-size classes (e.g. `text-2xl`) or font-weight classes (e.g. `font-bold`). Always use inline `fontSize` and `fontWeight`.

### Uppercase Labels Pattern

Stat labels inside frosted glass cards and section dividers always use:
```
fontSize: 9–11, fontWeight: 600, letterSpacing: 0.3–1.2, textTransform: "uppercase" (or just UPPERCASE string)
```

---

## 4. Spacing System

All spacing is defined as inline pixel values. Standard values used across the app:

`4 · 8 · 10 · 12 · 14 · 16 · 20 · 24 · 28 · 32 · 40 · 52`

### Key Spacing Rules

| Context | Value |
|---|---|
| Screen top padding (below status bar) | `paddingTop: 52` |
| Screen horizontal padding | `paddingLeft: 20, paddingRight: 20` |
| Screen bottom padding (above tab bar) | `paddingBottom: 100` |
| Card internal padding | `padding: "16px 18px"` or `"14px 16px"` |
| Gap between cards in a list | `gap: 12` |
| Gap between list items in a card | `gap: 0` with `1px` dividers |
| Gap between action buttons (Send/Receive pair) | `gap: 10` |
| BgHeader bottom padding | `paddingBottom: 24` |
| Flow header bottom padding (with amount card) | `paddingBottom: 28` |
| Flow header bottom padding (PIN step) | `paddingBottom: 20` |

---

## 5. Border Radius System

| Name | Value | Usage |
|---|---|---|
| xs | `6px` | Small product/status badge tags |
| sm | `10px` | Back-button circles, small icon containers, back chevrons |
| md | `12px` | Icon containers inside payment method list items |
| lg | `14px` | Buttons (all), text inputs, payment method rows, keypad keys |
| xl | `16px` | Review cards, inner content cards |
| 2xl | `18px` | Summary/header frosted glass cards, product list cards |
| brand | `24px` | **Primary white sheet panel** (`"24px 24px 0 0"`) — the signature radius |
| pill | `50px` | Tab selector container, avatar/badge pills |

---

## 6. Elevation & Shadows

| Name | Value | Usage |
|---|---|---|
| Soft | `0 2px 10px rgba(0,0,0,0.04)` | Default white product cards |
| Primary CTA | `0 4px 15px rgba(67,97,238,0.25)` | Primary blue buttons |
| Deep | `0 4px 20px rgba(0,0,0,0.15)` | Elevated modals, prominent cards |
| Avatar | `0 4px 14px rgba(0,0,0,0.15)` | Profile avatar circles |
| Icon bg | `0 2px 8px rgba(0,0,0,0.10)` | Colour swatch icons |

---

## 7. BgHeader Component

**Always** use the shared `BgHeader` component from `../BgHeader` for the coloured top section of every screen. Never replicate its gradient manually.

```tsx
import { BgHeader } from "../BgHeader";

<BgHeader>
  <div style={{ paddingTop: 52, paddingBottom: 24, paddingLeft: 20, paddingRight: 20 }}>
    {/* back button row + frosted summary card */}
  </div>
</BgHeader>
```

- BgHeader renders the brand blue (`#4361EE`) background with a full-bleed background image and a dark overlay.
- All text inside BgHeader is `#fff` or `rgba(255,255,255,0.6–0.7)`.
- The content inside uses `position: relative; zIndex: 1` automatically.

### Back Button Row (inside BgHeader)

Every inner screen header row follows this exact pattern:
```tsx
<div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
  <button onClick={handleBack} style={{
    background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 10,
    width: 36, height: 36, display: "flex", alignItems: "center",
    justifyContent: "center", cursor: "pointer", flexShrink: 0
  }}>
    <ArrowLeft size={24} color="#fff" strokeWidth={2} />
  </button>
  <span style={{ fontWeight: 600, fontSize: 18, color: "#fff", flex: 1 }}>Screen Title</span>
  {/* optional right action button — same style as back button */}
</div>
```

Multi-step flow back button (centered title):
```tsx
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
  <button onClick={onBack} style={{
    width: 34, height: 34, borderRadius: "50%",
    background: "rgba(255,255,255,0.15)",
    display: "flex", alignItems: "center", justifyContent: "center",
    border: "none", cursor: "pointer"
  }}>
    <ArrowLeft size={24} color="#fff" strokeWidth={2} />
  </button>
  <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>{stepTitle}</span>
  <div style={{ width: 34 }} /> {/* spacer to balance the layout */}
</div>
```

---

## 8. Frosted Glass Card

Used exclusively **inside BgHeader** for summary/overview cards.

```tsx
<div style={{
  backdropFilter: "blur(25px)",
  WebkitBackdropFilter: "blur(25px)",
  background: "rgba(0,0,0,0.15)",
  border: "0.5px solid rgba(255,255,255,0.5)",
  borderRadius: 18,   // or 20–22 for taller cards
  padding: "16px 18px"
}}>
  <div style={{ fontSize: 9, color: "rgba(255,255,255,0.65)", fontWeight: 600 }}>LABEL</div>
  <div style={{ fontSize: 26, color: "#fff", fontWeight: 600, marginBottom: 10 }}>₦482,300.00</div>
  {/* stat row */}
  <div style={{ display: "flex", gap: 10 }}>
    <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: "8px 10px" }}>
      <div style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", fontWeight: 600 }}>STAT LABEL</div>
      <div style={{ fontSize: 13, color: "#4ADE80", fontWeight: 600, marginTop: 2 }}>+₦87,420.00</div>
    </div>
  </div>
</div>
```

**Rules:**
- `backdropFilter: "blur(25px)"` AND `WebkitBackdropFilter: "blur(25px)"` — both required.
- `background: "rgba(0,0,0,0.15)"` — never opaque.
- `border: "0.5px solid rgba(255,255,255,0.5)"` — always 0.5px, never 1px.
- Positive figures: `#4ADE80`. Negative figures: `#F87171`.
- Stat mini-tiles: `background: "rgba(255,255,255,0.1)"`, `borderRadius: 10`.

---

## 9. White Sheet Panel

The content area that slides up over the BgHeader, creating the signature layered look.

```tsx
<div style={{
  background: "#fff",
  borderRadius: "24px 24px 0 0",   // brand radius — never change
  marginTop: -24,                   // overlaps BgHeader by 24px
  flex: 1,
  padding: "24px 20px 40px",
  zIndex: 10,
  position: "relative",
  overflowY: "auto"
}}>
  {children}
</div>
```

- **Always** `borderRadius: "24px 24px 0 0"` — the brand signature.
- **Always** `marginTop: -24` to create the overlap.
- Use `flex: 1` inside a flex column parent so it fills remaining space.

---

## 10. Screen Layout Template

Every inner screen follows this shell:

```tsx
<div style={{
  fontFamily: "'Montserrat', sans-serif",
  background: "#F7F8FC",
  minHeight: "100%",
  display: "flex",
  flexDirection: "column"
}}>
  <BgHeader>
    <div style={{ paddingTop: 52, paddingBottom: 24, paddingLeft: 20, paddingRight: 20 }}>
      {/* back button row */}
      {/* optional frosted glass summary card */}
    </div>
  </BgHeader>

  {/* optional tab selector bar */}
  <div style={{ background: "#fff", padding: "12px 20px", borderBottom: "1px solid #F0F0F0" }}>
    <TabSelector />
  </div>

  {/* scrollable content */}
  <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px 100px" }}>
    {/* content */}
  </div>
</div>
```

---

## 11. Tab Selector

```tsx
<div style={{ background: "#F4F6FF", borderRadius: 50, padding: 2, display: "flex", alignItems: "center" }}>
  {TABS.map(t => (
    <button key={t} onClick={() => setTab(t)} style={{
      flex: 1, height: 28, borderRadius: 25,
      fontSize: 12, fontWeight: 500,
      fontFamily: "'Montserrat', sans-serif",
      border: "none", cursor: "pointer",
      background: tab === t ? "#fff" : "#F4F6FF",
      color:      tab === t ? "#3F46D6" : "#10315D",
      boxShadow:  tab === t ? "0px 1px 2px 0px rgba(0,0,0,0.16)" : "none",
      transition: "all 0.2s"
    }}>
      {t}
    </button>
  ))}
</div>
```

---

## 12. Buttons

### Primary Button
```tsx
<button style={{
  width: "100%", background: "#4361EE", color: "#fff",
  borderRadius: 14, height: 50,
  fontWeight: 600, fontSize: 15,
  fontFamily: "'Montserrat', sans-serif",
  border: "none", cursor: "pointer",
  boxShadow: "0 4px 15px rgba(67,97,238,0.25)"
}}>
  Label
</button>
```

### Primary Button — Disabled State
```tsx
style={{ background: "#A3B3FF", cursor: "default", boxShadow: "none" }}
```

### Secondary Button
```tsx
style={{
  background: "#F9FAFB", color: "#121212",
  border: "1.5px solid #EDEFFA", borderRadius: 14, height: 50
}}
```

### Ghost Button (outlined)
```tsx
style={{
  background: "transparent", color: "#4361EE",
  border: "1.5px solid #4361EE", borderRadius: 14, height: 50
}}
```

### Icon + Label Button Pair (e.g. Send / Receive)
```tsx
<div style={{ display: "flex", gap: 10 }}>
  <button style={{ flex: 1, height: 46, background: "#4361EE", color: "#fff",
    borderRadius: 14, border: "none", cursor: "pointer",
    fontFamily: "'Montserrat',sans-serif", fontWeight: 600, fontSize: 13,
    display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
    <div style={{ display: "flex" }}><ArrowUpRight size={18} color="#fff" strokeWidth={2.5} /></div>
    Send
  </button>
  <button style={{ flex: 1, height: 46, background: "#F9FAFB", color: "#121212",
    borderRadius: 14, border: "1.5px solid #EDEFFA", cursor: "pointer",
    fontFamily: "'Montserrat',sans-serif", fontWeight: 600, fontSize: 13,
    display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
    <div style={{ display: "flex" }}><ArrowDownLeft size={18} color="#121212" strokeWidth={2.5} /></div>
    Receive
  </button>
</div>
```

---

## 13. Inputs

### Default Text Input
```tsx
<input style={{
  width: "100%", height: 48,
  borderRadius: 14,
  border: "1.5px solid #EDEFFA",
  background: "#F9FAFB",
  paddingLeft: 16, paddingRight: 16,
  fontSize: 14, fontFamily: "'Montserrat',sans-serif",
  fontWeight: 500, color: "#121212",
  outline: "none", boxSizing: "border-box"
}} />
```

### Search Input (with icon)
```tsx
<div style={{ border: "1px solid #E5E7EB", borderRadius: 14, display: "flex",
  alignItems: "center", gap: 8, padding: "11px 14px", background: "#FAFAFA" }}>
  <Search size={24} color="#9EA7B1" strokeWidth={2} />
  <input style={{ flex: 1, border: "none", outline: "none", fontSize: 14,
    color: "#121212", fontFamily: "'Montserrat',sans-serif",
    fontWeight: 500, background: "transparent" }} />
</div>
```

---

## 14. Icon Rules

**Critical rule: Icons from `lucide-react` must NEVER receive layout props (width, height, margin, padding, flex) directly.**

Always wrap icons in a `<div>` container that receives the layout styling:

```tsx
// ✅ CORRECT
<div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
  <ArrowLeft size={24} color="#fff" strokeWidth={2} />
</div>

// ❌ WRONG — never do this
<ArrowLeft size={24} color="#fff" strokeWidth={2} style={{ marginLeft: 8 }} />
```

### Standard Icon Sizes

| Size | Context |
|---|---|
| `16` | Inline within text |
| `18` | Inside small buttons (h:46px pair) |
| `20` | Inside list item icon containers |
| `24` | **Default — nav, back button, list chevrons, tab bar** |
| `28` | Service/feature icons in large icon containers |

### Standard Icon Styling
- Always `strokeWidth={2}` unless in a button pair where `strokeWidth={2.5}` is used.
- Color on dark/BgHeader backgrounds: `#fff`.
- Inactive/muted icons: `#9EA7B1`.

### Icon Container — Universal Rule (ALL screens)

> **Icon containers are always circles using `borderRadius: "50%"`. The icon color is always primary `#4361EE`. The container background is always light primary `#F4F6FF`. This is consistent and non-negotiable across every screen — transaction history, games list, product cards, services, More menu, everywhere.**

```tsx
// ✅ THE ONE CORRECT PATTERN — use this everywhere
<div style={{
  width: 42, height: 42,        // or 38×38 for compact lists, 46×46 for product cards
  borderRadius: "50%",          // ALWAYS circle — never borderRadius: 14 or any other value
  background: "#F4F6FF",        // ALWAYS light primary — never per-product tint
  display: "flex", alignItems: "center", justifyContent: "center",
  flexShrink: 0
}}>
  <SomeIcon size={20} color="#4361EE" strokeWidth={2} />
</div>

// ❌ WRONG — no per-product colours, no square/rounded-rect containers
<div style={{ borderRadius: 14, background: "#7C3AED18", border: "1.5px solid #7C3AED30" }}>
  <LockIcon size={24} color="#7C3AED" strokeWidth={1.8} />
</div>
```

### Sizing reference by context

| Context | Container size | Icon size |
|---|---|---|
| Product list cards (Save, Invest, etc.) | `46 × 46` | `24` |
| Transaction history rows | `38 × 38` | `18` |
| Games / services list | `44 × 44` | `22` |
| More menu items | `42 × 42` | `24` |
| Quick action buttons (Home) | `48 × 48` | `24` |

---

## 15. Product / List Item Card

Used in Products tab of Save, Invest, etc.

```tsx
<button style={{
  display: "flex", alignItems: "center", gap: 14,
  background: "#fff", border: "1px solid #F0F0F0",
  borderRadius: 18, padding: "14px 16px",
  cursor: "pointer", textAlign: "left", width: "100%",
  boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
  fontFamily: "'Montserrat',sans-serif"
}}>
  {/* icon container (46×46, r:14) */}
  <div style={{ flex: 1, minWidth: 0 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 3 }}>
      <span style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{title}</span>
      <span style={{ fontSize: 8, fontWeight: 600, color: badgeColor,
        background: badgeColor + "18", padding: "2px 7px", borderRadius: 6 }}>{badge}</span>
    </div>
    <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500 }}>{desc}</div>
    <div style={{ fontSize: 11, color: productColor, fontWeight: 600, marginTop: 3 }}>{rate}</div>
  </div>
  <ChevronRight size={24} color="#C4C9D4" strokeWidth={2} />
</button>
```

### Divider between list items (inside a shared container)
```tsx
<div style={{ height: 1, background: "#F5F7FA", marginLeft: 70 }} />
// marginLeft matches: icon container width (46) + gap (14) + left padding (16) = ~76
// or use 66–70 depending on container size
```

---

## 16. Review / Summary Card

Used in all multi-step flows before PIN confirmation.

```tsx
<div style={{ background: "#F9FAFB", borderRadius: 16, padding: "4px 16px", marginBottom: 24 }}>
  {rows.map((r, i, a) => (
    <div key={r.label}>
      <div style={{ display: "flex", justifyContent: "space-between",
        alignItems: "center", padding: "10px 0" }}>
        <span style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400 }}>{r.label}</span>
        <span style={{ fontSize: 13, color: r.valueColor || "#121212", fontWeight: 600 }}>{r.value}</span>
      </div>
      {i < a.length - 1 && <div style={{ height: 1, background: "#F0F0F0" }} />}
    </div>
  ))}
</div>
```

---

## 17. InfoBox (Contextual Notice)

```tsx
<div style={{
  background: bg,           // e.g. "#F0FDF4" for success, "#FFF4ED" for warning, "#F3F0FF" for purple
  borderRadius: 14, padding: "12px 16px",
  display: "flex", gap: 10, alignItems: "flex-start",
  marginBottom: 24
}}>
  <div style={{ fontSize: 18, flexShrink: 0 }}>{emoji}</div>
  <div style={{ fontSize: 11, color: textColor, fontWeight: 500, lineHeight: 1.5 }}>{text}</div>
</div>
```

---

## 18. Payment Method Selector

Used in every flow that requires a funding source selection.

```tsx
{[
  { key: "moore", Icon: Smartphone, label: "Moore Account Balance", sub: "Available: ₦482,300.00" },
  { key: "bank",  Icon: Building2,  label: "Bank Transfer",          sub: "GT Bank ··· 4521"       },
  { key: "card",  Icon: CreditCard, label: "Debit Card",             sub: "Mastercard ··· 8843"    },
].map(({ key, Icon, label, sub }) => (
  <button key={key} onClick={() => setPayMethod(key)} style={{
    width: "100%", display: "flex", alignItems: "center", gap: 14,
    padding: "14px 16px",
    background: selected === key ? "#F4F6FF" : "#FAFAFA",
    border:     selected === key ? "1.5px solid #4361EE" : "1px solid #EDEFFA",
    borderRadius: 14, marginBottom: 10, cursor: "pointer",
    fontFamily: "'Montserrat',sans-serif", textAlign: "left"
  }}>
    <div style={{ width: 42, height: 42, borderRadius: 12,
      background: selected === key ? "#EEF0FF" : "#F0F0F0",
      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <Icon size={20} color={selected === key ? "#4361EE" : "#9EA7B1"} strokeWidth={2} />
    </div>
    <div style={{ flex: 1 }}>
      <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{label}</div>
      <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>{sub}</div>
    </div>
    {/* radio dot */}
    <div style={{ width: 20, height: 20, borderRadius: "50%",
      border: selected === key ? "none" : "2px solid #D1D5DB",
      background: selected === key ? "#4361EE" : "transparent",
      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      {selected === key && <Check size={12} color="#fff" strokeWidth={3} />}
    </div>
  </button>
))}
```

---

## 19. Numeric Keypad

Used for amount entry in all financial flows.

```tsx
const KEYPAD = ["1","2","3","4","5","6","7","8","9",".","0","⌫"];

<div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
  {KEYPAD.map((k, i) => (
    <button key={i} onClick={() => onPress(k)} style={{
      height: 56, borderRadius: 14,
      background: k === "⌫" ? "transparent" : "#F4F6FF",
      border: "none", cursor: "pointer",
      fontFamily: "'Montserrat',sans-serif", fontWeight: 600, fontSize: 18,
      color: "#121212", display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      {k === "⌫" ? <BackspaceIcon /> : k}
    </button>
  ))}
</div>
```

Amount display above keypad:
```tsx
<div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 20 }}>
  <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 600, letterSpacing: 0.5, marginBottom: 6 }}>LABEL</div>
  <div style={{ fontSize: 38, fontWeight: 600, color: amount ? "#121212" : "#D1D5DB", letterSpacing: -1, marginBottom: 16 }}>
    {amount ? formatAmount(amount) : "₦0"}
  </div>
</div>
```

---

## 20. PIN Entry — Full-Screen Takeover (Transfer Screen Default)

> **This is the ONE PIN pattern for every financial flow in Moore.** The PIN step is a full-screen takeover that reuses the BgHeader background image with a dark overlay, transparent frosted-glass keypad buttons, and a "Forgot Payment PIN?" text link. No white sheet, no BgHeader component. It takes over the entire screen.

### Setup: container
The PIN step replaces the normal white-sheet container with an absolutely-positioned full-screen div:
```tsx
// In the outer container switch:
<div style={step === "pin" ? {
  position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
  zIndex: 25, overflow: "hidden"
} : {
  background: "#fff", borderRadius: "24px 24px 0 0",
  marginTop: -24, position: "relative", zIndex: 10, flex: 1
}}>
```

### Full PIN screen markup
```tsx
{step === "pin" && (
  <div style={{ position: "relative", width: "100%", height: "100%",
    display: "flex", flexDirection: "column" }}>

    {/* Same BgHeader background image — reuse the import already at top of file */}
    <img src={imgOnboarding} alt="" style={{
      position: "absolute", inset: 0, width: "100%", height: "100%",
      objectFit: "cover", pointerEvents: "none"
    }} />

    {/* Dark overlay */}
    <div style={{
      position: "absolute", inset: 0,
      background: "rgba(0,0,0,0.32)", pointerEvents: "none"
    }} />

    {/* Optional decorative circle blob */}
    <div style={{
      position: "absolute", top: -68, left: -66,
      width: 200, height: 200, borderRadius: "50%",
      background: "rgba(66,133,244,0.25)", pointerEvents: "none"
    }} />

    <div style={{ position: "relative", zIndex: 1, flex: 1,
      display: "flex", flexDirection: "column", paddingTop: 52 }}>

      {/* Top bar: transparent back arrow + Moore wordmark */}
      <div style={{ display: "flex", alignItems: "center",
        justifyContent: "space-between", padding: "0 20px", marginBottom: 16 }}>
        <button onClick={handleBack} style={{
          background: "transparent", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", padding: 4
        }}>
          {/* Inline SVG arrow — never use <ArrowLeft> here as it would receive the button's click */}
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <path d="M17 6H1M1 6L6 1M1 6L6 11"
              stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <div style={{ background: "#F4F6FF", borderRadius: 6, width: 24, height: 24,
            display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontWeight: 900, fontSize: 12, color: "#4361EE",
              fontFamily: "'Montserrat', sans-serif" }}>m</span>
          </div>
          <span style={{ color: "#fff", fontWeight: 600, fontSize: 16,
            fontFamily: "'Montserrat', sans-serif" }}>Moore</span>
        </div>
      </div>

      {/* Heading */}
      <div style={{ padding: "0 20px", marginBottom: 20 }}>
        <span style={{ color: "#fff", fontWeight: 600, fontSize: 20, lineHeight: "32px",
          fontFamily: "'Montserrat', sans-serif" }}>
          Enter Payment PIN
        </span>
      </div>

      {/* Keylock image (always shown) */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
        <img src={imgKeylock} alt="" style={{ width: 100, height: 100, objectFit: "contain" }} />
      </div>

      {/* PIN dots — 4 circles, filled = #5470F0 with glow, empty = #D9D9D9 */}
      <div style={{ display: "flex", justifyContent: "center", gap: 18, marginBottom: 40 }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{
            width: 15, height: 15, borderRadius: "50%",
            background: i < pin.length ? "#5470F0" : "#D9D9D9",
            transition: "background 0.15s",
            boxShadow: i < pin.length ? "0 0 0 3px rgba(84,112,240,0.30)" : "none"
          }} />
        ))}
      </div>

      {/* PIN keypad — frosted glass buttons, transparent bg */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, 67px)",
          columnGap: 16, rowGap: 16
        }}>
          {PIN_PAD.map((key, idx) => (
            <button key={idx} onClick={() => key && handlePinPress(key)} style={{
              width: 67, height: 67, borderRadius: 12,
              background:      key === "" ? "transparent" : "rgba(0,0,0,0.15)",
              backdropFilter:  key === "" ? "none"        : "blur(25px)",
              WebkitBackdropFilter: key === "" ? "none"  : "blur(25px)",
              border:          key === "" ? "none"        : "0.5px solid rgba(255,255,255,0.5)",
              cursor:          key ? "pointer" : "default",
              color: "#fff",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 29, fontWeight: 600,
              display: "flex", alignItems: "center", justifyContent: "center",
              outline: "none",
              WebkitTapHighlightColor: "transparent"
            }}>
              {key === "⌫" ? <BackspaceIcon color="#fff" /> : key}
            </button>
          ))}
        </div>
      </div>

      {/* Forgot PIN link */}
      <div style={{ display: "flex", justifyContent: "center", paddingTop: 20, paddingBottom: 44 }}>
        <button style={{ background: "transparent", border: "none", cursor: "pointer",
          fontFamily: "'Montserrat', sans-serif" }}>
          <span style={{ color: "#F4F6FF", fontSize: 16, fontWeight: 600 }}>
            Forgot Payment PIN?
          </span>
        </button>
      </div>

    </div>
  </div>
)}
```

### Required imports at top of any flow file using PIN
```tsx
import imgOnboarding from "figma:asset/17dc7f79d8b13388492474727215ac30daf4b22f.png";
import imgKeylock    from "figma:asset/1793825f41b414890b3ddd50353bed477df3e6ad.png";

const PIN_PAD = ["1","2","3","4","5","6","7","8","9","","0","⌫"];

const BackspaceIcon = ({ color }: { color: string }) => (
  <svg width="20" height="14" viewBox="0 0 22 16" fill="none">
    <path d="M8 1L1 8L8 15M1 8H21"
      stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 5L19 10M19 5L14 10"
      stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);
```

### Auto-advance on 4th digit
```tsx
const handlePinPress = (key: string) => {
  if (key === "⌫") { setPin(p => p.slice(0, -1)); return; }
  if (pin.length >= 4) return;
  const next = pin + key;
  setPin(next);
  if (next.length === 4) setTimeout(() => setStep("success"), 350);
};
```

---

## 21. Multi-Step Flow Pattern

Every financial transaction flow (Transfer, Save, Invest, etc.) follows this exact architecture:

### Step progression
```
amount → [picker/options] → [method] → review → pin → success
```

### State variables template
```tsx
const [step, setStep]           = useState<FlowStep>("amount");
const [amount, setAmount]       = useState("");
const [payMethod, setPayMethod] = useState<"moore"|"bank"|"card">("moore");
const [pin, setPin]             = useState("");
```

### Back navigation per step
```tsx
const handleBack = () => {
  if      (step === "amount")  onBack();         // exits the flow
  else if (step === "options") setStep("amount");
  else if (step === "method")  setStep("options");
  else if (step === "review")  setStep("method");
  else if (step === "pin")     setStep("review");
  else                         onDone();          // success → done
};
```

### Amount input guard
```tsx
disabled={!amount || parseFloat(amount) < MINIMUM}
```

### Flow routing from parent screen
```tsx
if (mainView === "product-flow") {
  const props = { onBack: goHome, onDone: goHome };
  if (activeProduct === "target") return <TargetFlow {...props} />;
  // ...
}
```

### BgHeader inside a flow (with amount card)
```tsx
<BgHeader>
  <div style={{ paddingTop: 52, paddingBottom: step === "pin" ? 20 : 28,
    paddingLeft: 20, paddingRight: 20 }}>
    <BackBtn onBack={handleBack} label={stepTitle[step]} />
    {step !== "pin" && (
      <AmountHeaderCard amount={amount} label="LABEL" sublabel="context" />
    )}
  </div>
</BgHeader>
```

Note: The frosted amount card is **hidden** on the PIN step.

---

## 22. Success Screen — Bottom Sheet (Transfer Screen Default)

> **Every flow success state is a bottom sheet, never a full-page screen.** It overlays the PIN background (or the flow's last screen) as a modal bottom sheet that slides up from the bottom. This is the only permitted success pattern.

### Full success bottom sheet markup
```tsx
{step === "success" && (
  // Outer: absolute inset, flex column, justify end — sits on top of PIN background
  <div style={{
    position: "absolute", inset: 0, zIndex: 30,
    display: "flex", flexDirection: "column", justifyContent: "flex-end"
  }}>

    {/* Scrim — tapping it dismisses / resets the flow. top: -500 ensures it covers above the sheet */}
    <div onClick={resetFlow} style={{
      position: "absolute", top: -500, left: 0, right: 0, bottom: 0,
      background: "rgba(4,7,56,0.55)"
    }} />

    {/* Bottom sheet */}
    <div style={{
      position: "relative", zIndex: 1,
      background: "#fff",
      borderRadius: "24px 24px 0 0",   // brand radius
      padding: "0 20px 36px",
      boxShadow: "0 -8px 40px rgba(0,0,0,0.18)"
    }}>

      {/* Drag handle */}
      <div style={{ display: "flex", justifyContent: "center", paddingTop: 10, marginBottom: 14 }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E5E7EB" }} />
      </div>

      {/* Emoji, title, subtitle */}
      <div style={{ fontSize: 58, marginBottom: 8, textAlign: "center", lineHeight: 1 }}>🎊</div>
      <div style={{ fontWeight: 600, fontSize: 20, color: "#121212",
        marginBottom: 4, textAlign: "center" }}>
        [Action] Successful!
      </div>
      <div style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400,
        marginBottom: 18, textAlign: "center" }}>
        Your [action] has been processed successfully
      </div>

      {/* Summary card — #F4F6FF background */}
      <div style={{ background: "#F4F6FF", borderRadius: 18, padding: "16px",
        marginBottom: 14, border: "1px solid #ECF0FF" }}>
        {/* Centred primary amount at the top of the card */}
        <div style={{ textAlign: "center", marginBottom: 12, paddingBottom: 12,
          borderBottom: "1px solid #E5E7EB" }}>
          <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500, marginBottom: 3 }}>
            Amount
          </div>
          <div style={{ fontWeight: 600, fontSize: 26, color: "#3F46D6", letterSpacing: -0.5 }}>
            ₦{amount.toLocaleString()}
          </div>
        </div>
        {/* Summary rows */}
        {summaryRows.map((row, i, arr) => (
          <div key={row.label}>
            <div style={{ display: "flex", justifyContent: "space-between",
              alignItems: "center", padding: "8px 0" }}>
              <span style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 500 }}>{row.label}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#121212" }}>{row.value}</span>
            </div>
            {i < arr.length - 1 && <div style={{ height: 1, background: "#EBEBEB" }} />}
          </div>
        ))}
      </div>

      {/* Secondary action pair (optional) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
        <button style={{ height: 44, borderRadius: 12, background: "#F4F6FF",
          border: "1.5px solid #ECF0FF", color: "#3F46D6", fontSize: 12, fontWeight: 600,
          fontFamily: "'Montserrat', sans-serif", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <div style={{ display: "flex" }}><Download size={16} color="#4361EE" strokeWidth={2} /></div>
          Download
        </button>
        <button style={{ height: 44, borderRadius: 12, background: "#F4F6FF",
          border: "1.5px solid #ECF0FF", color: "#3F46D6", fontSize: 12, fontWeight: 600,
          fontFamily: "'Montserrat', sans-serif", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <div style={{ display: "flex" }}><Share2 size={16} color="#4361EE" strokeWidth={2} /></div>
          Share
        </button>
      </div>

      {/* Primary CTA */}
      <button style={{ width: "100%", background: "#4361EE", color: "#fff",
        borderRadius: 12, height: 48, fontWeight: 600, fontSize: 15, marginBottom: 10,
        boxShadow: "0px 4px 15px 0px rgba(0,0,0,0.10)",
        fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer" }}>
        Share Receipt
      </button>

      {/* Close / Done button */}
      <button onClick={resetFlow} style={{
        width: "100%", background: "#F4F6FF", color: "#3F46D6",
        borderRadius: 12, height: 48, fontWeight: 600, fontSize: 15,
        fontFamily: "'Montserrat', sans-serif",
        border: "1.5px solid #ECF0FF", cursor: "pointer"
      }}>
        Close
      </button>

    </div>
  </div>
)}
```

### Key rules for success bottom sheet
- `position: "absolute"`, `inset: 0`, `zIndex: 30` — always floats over everything.
- Scrim: `background: "rgba(4,7,56,0.55)"`, `top: -500` (covers the area above the sheet too).
- Sheet: `borderRadius: "24px 24px 0 0"` — always brand radius.
- Sheet shadow: `"0 -8px 40px rgba(0,0,0,0.18)"` — upward shadow from bottom.
- Drag handle at very top: `width:36 height:4 borderRadius:2 background:#E5E7EB`.
- Summary card uses `#F4F6FF` bg, `border: "1px solid #ECF0FF"`, `borderRadius: 18`.
- Amount headline: `fontSize:26, color:"#3F46D6", fontWeight:600`.
- Close/Done is **always** a secondary `#F4F6FF` button, not a primary.

---

## 23. Toggle Switch

```tsx
<button onClick={() => setOn(p => !p)} style={{
  width: 48, height: 28, borderRadius: 14,
  background: on ? "#4361EE" : "#D1D5DB",
  border: "none", cursor: "pointer",
  position: "relative", transition: "background 0.2s", flexShrink: 0
}}>
  <div style={{
    width: 22, height: 22, borderRadius: "50%", background: "#fff",
    position: "absolute", top: 3,
    left: on ? 23 : 3,
    transition: "left 0.2s",
    boxShadow: "0 1px 3px rgba(0,0,0,0.2)"
  }} />
</button>
```

---

## 24. Progress Bar

```tsx
<div style={{ height: 6, background: "#F4F6FF", borderRadius: 6, overflow: "hidden" }}>
  <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 6 }} />
</div>
```

---

## 25. Badge / Tag Variants

### Product badge (inline, tiny)
```tsx
<span style={{
  fontSize: 8, fontWeight: 600,
  color: badgeColor, background: badgeColor + "18",
  padding: "2px 7px", borderRadius: 6
}}>
  Label
</span>
```

### Status pill (rounded)
```tsx
<span style={{
  fontSize: 10, fontWeight: 600,
  color: color, background: bg,
  padding: "4px 10px", borderRadius: 20
}}>
  Active
</span>
```

---

## 26. Transaction History Row

```tsx
<div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px" }}>
  <div style={{ width: 38, height: 38, borderRadius: 12,
    background: type === "credit" ? "#F0FDF4" : "#FFF4ED",
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    {type === "credit"
      ? <ArrowDownLeft size={18} color="#16a34a" strokeWidth={2} />
      : <ArrowUpRight  size={18} color="#F97316" strokeWidth={2} />}
  </div>
  <div style={{ flex: 1 }}>
    <div style={{ fontWeight: 600, fontSize: 12, color: "#121212" }}>{description}</div>
    <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>{date}</div>
  </div>
  <div style={{ fontWeight: 600, fontSize: 13, color: type === "credit" ? "#16a34a" : "#F97316" }}>
    {type === "credit" ? "+" : "-"}₦{amount.toLocaleString()}
  </div>
</div>
```

---

## 27. Navigation & Routing

- Use `react-router` (never `react-router-dom`).
- All routes are children of the `MobileShell` root route in `/src/app/routes.ts`.
- Navigate between screens using `useNavigate()` from `react-router`.
- All inner screens navigate back with `navigate("/more")` or `navigate(-1)`.
- Sub-screens within a module (e.g. Save, Invest, ChitFund) are managed with local `mainView` state — **not** with new routes — unless the sub-screen needs a direct URL (e.g. `/chit-fund/:groupId`).

### Registered Routes

| Path | Screen |
|---|---|
| `/` | HomeScreen |
| `/transfers` | TransferScreen |
| `/rewards` | RewardsScreen |
| `/rewards/:slug` | RewardDetailScreen |
| `/games` | GamesScreen |
| `/more` | MoreScreen |
| `/cards` | CardsScreen |
| `/chit-fund` | ChitFundScreen |
| `/chit-fund/new` | CreateGroupScreen |
| `/chit-fund/:groupId` | ChitFundGroupScreen |
| `/support` | SupportScreen |
| `/profile` | ProfileScreen |
| `/history` | TransactionHistoryScreen |
| `/save` | SaveInvestScreen |
| `/invest` | InvestScreen |
| `/whatsapp` | WhatsAppBankingScreen |
| `/airtime` | AirtimeDataScreen |
| `/bills` | BillsScreen |
| `/guidelines` | GuidelinesScreen |

---

## 28. Module Architecture

Each module screen (Save, Invest, ChitFund, etc.) follows this internal architecture:

```
MainView state: "home" | "product-flow" | "detail-view"
↓
Home → shows BgHeader + summary card + tabs (Products / My Items)
  Products tab   → list of product cards → clicking sets activeProduct + sets mainView "product-flow"
  My Items tab   → list of active items → clicking sets activeItem + sets mainView "detail-view"
  
product-flow → renders the specific flow component (TargetFlow, StocksFlow, etc.)
detail-view  → renders the detail component (SavingDetailView, InvestDetailView, etc.)
```

---

## 29. Module Product Color Convention

Each product type has a consistent color used across its icon, badge, badge bg, selected state, and detail screen accents:

| Product | Color |
|---|---|
| Target Savings | `#4361EE` (Primary) |
| Fixed Deposit | `#7C3AED` (Purple) |
| Flex Save | `#F97316` (Warning/Orange) |
| Mutual Funds | `#4361EE` (Primary) |
| Stocks | `#16a34a` (Success/Green) |
| Treasury Bills | `#7C3AED` (Purple) |
| FGN Bonds | `#F97316` (Orange) |
| Chit Fund / Ajo | `#4361EE` (Primary) |

---

## 30. Amount Formatting

All amounts follow these rules:

```tsx
// Display format helper
function formatAmount(raw: string): string {
  if (!raw || raw === ".") return "₦0";
  if (raw.includes(".")) {
    const [whole, dec] = raw.split(".");
    return `₦${parseInt(whole || "0", 10).toLocaleString()}.${dec}`;
  }
  return `₦${parseInt(raw, 10).toLocaleString()}`;
}

// Static display
`₦${value.toLocaleString()}.00`   // always show .00 for whole numbers in summaries
`₦${value.toLocaleString()}`      // without .00 in compact/list contexts
```

- Always prefix with **₦** (not NGN, not N).
- Always `toLocaleString()` for thousands separator.
- Positive gain: prefix `+`, color `#16a34a` (light bg) or `#4ADE80` (dark bg).
- Negative gain: no prefix or `-`, color `#ef4444` (light bg) or `#F87171` (dark bg).

---

## 31. Date Formatting

```tsx
// Standard date display
date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
// Output: "11 Mar 2026"
```

---

## 32. Status Bar

The app renders inside an iPhone shell with a white status bar at the top. All screen content must start at `paddingTop: 52` to clear it. Never render content under the status bar.

---

## 33. Bottom Tab Bar

The 5-tab bottom navigation (Home, Transfers, Rewards, Games, More) is rendered by `MobileShell` and is always visible. All screen scroll content must use `paddingBottom: 100` to avoid content being hidden behind the tab bar.

---

## 34. General Do's and Don'ts

### ✅ DO
- Use `fontFamily: "'Montserrat', sans-serif"` on every root container of every component.
- Wrap every lucide icon in a `<div>` before applying layout styles.
- Use the `BgHeader` component for every coloured header — never DIY the gradient.
- Use `borderRadius: "24px 24px 0 0"` and `marginTop: -24` for every white content sheet.
- Use `backdropFilter: "blur(25px)"` AND `WebkitBackdropFilter: "blur(25px)"` together.
- Use `fontWeight: 600` as the primary weight — it is dominant across the entire UI.
- Format all currency with `₦` + `toLocaleString()`.
- Use `setTimeout(() => setStep("success"), 350)` after PIN completion for a natural delay.
- Add a spacer `<div style={{ width: 34 }} />` on the right of centred back-button headers.
- Keep each screen component self-contained with its own shared sub-components.
- **Icon containers are always `borderRadius: "50%"` circles, always `background: "#F4F6FF"`, always icon `color: "#4361EE"` — across every single screen without exception.**
- **PIN entry is always the full-screen takeover pattern from TransferScreen** — BgHeader background image, `rgba(0,0,0,0.32)` overlay, `67×67px` frosted glass buttons, keylock image, glow dots, transparent back arrow, Moore wordmark, "Forgot Payment PIN?" link.
- **Success screens are always a bottom sheet** — `position: "absolute"`, `inset: 0`, `zIndex: 30`, justify-end, dark scrim `rgba(4,7,56,0.55)`, white sheet `borderRadius: "24px 24px 0 0"`, `boxShadow: "0 -8px 40px rgba(0,0,0,0.18)"`, drag handle, `#F4F6FF` summary card, secondary Close button.

### ❌ DON'T
- Never use Tailwind classes for `fontSize`, `fontWeight`, or `lineHeight`.
- Never pass margin, padding, width, height, or flex props directly to lucide icon components.
- Never use `react-router-dom` — always use `react-router`.
- Never use `borderRadius: 24` on a full card — only the white sheet gets the brand 24px bottom-open radius.
- Never use pure `#000` for text — use `#121212`.
- Never set `backdropFilter` without also setting `WebkitBackdropFilter`.
- Never show the frosted amount card during the PIN step of a flow.
- Never use an opaque background for the frosted glass card — it must be `rgba(0,0,0,0.15)`.
- Never use `border: "1px solid rgba(255,255,255,0.5)"` — the frosted glass border is always `0.5px`.
- Never create new routes for flow sub-steps — manage them with local `step` state.
- Never hard-code amounts without `toLocaleString()`.
- **Never use a non-circle icon container** — `borderRadius: 14`, `borderRadius: 12`, or any square/rounded-rect icon container is wrong everywhere in the app.
- **Never use a per-product color for an icon container** — no `#7C3AED18`, no `#F9731618`, no `color + "18"` tinting for icon backgrounds.
- **Never use a full-page layout for a success screen** — no `display: "flex", alignItems: "center", justifyContent: "center"` full-page success. Always a bottom sheet.
- **Never use a white or solid background for the PIN screen** — it is always a full-screen image takeover with dark overlay.