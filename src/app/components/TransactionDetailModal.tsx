import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  X, CheckCircle2, ArrowDownLeft, ArrowUpRight,
  Share2, Download, RefreshCw, Copy, Check,
} from "lucide-react";
import { useBackground, TransactionDetailData } from "../contexts/BackgroundContext";

/* ── helpers ──────────────────────────────────────────────────── */

function genReference(id: number | string): string {
  const seed = typeof id === "number" ? id : parseInt(String(id), 36) || 99;
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "TXN";
  let n = seed * 314159 + 271828;
  for (let i = 0; i < 8; i++) {
    ref += chars[Math.abs(n * (i + 7)) % chars.length];
    n = n * 1664525 + 1013904223;
  }
  return ref;
}

function repeatPath(category: string): string | null {
  switch (category) {
    case "Transfer":     return "/transfers";
    case "Bills":        return "/bills";
    case "Airtime":      return "/airtime";
    case "Data":         return "/data";
    case "Subscription": return "/bills";
    case "Shopping":     return null;
    case "Transport":    return null;
    case "Food":         return null;
    case "Income":       return null;
    case "Rewards":      return null;
    case "Savings":      return null;
    default:             return null;
  }
}

function categoryLabel(category: string, type: "credit" | "debit"): string {
  if (category === "Transfer") return type === "credit" ? "Transfer Received" : "Transfer Sent";
  if (category === "Income")   return "Income Credit";
  if (category === "Rewards")  return "Rewards Earned";
  if (category === "Savings")  return "Savings Payout";
  return category;
}

/* ── Dotted divider with branding ─────────────────────────────── */
function ReceiptDivider() {
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 0, margin: "20px 0" }}>
      {/* left notch */}
      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#F4F6FF", flexShrink: 0, marginLeft: -20 }} />
      {/* dashed line */}
      <div style={{ flex: 1, borderTop: "1.5px dashed #E5E9F0" }} />
      {/* Moore brand chip */}
      <div style={{ flexShrink: 0, padding: "2px 10px", background: "#F4F6FF", borderRadius: 20, border: "1px solid #E5E9F0" }}>
        <span style={{ fontWeight: 600, fontSize: 9, color: "#4361EE", letterSpacing: 1 }}>MOORE</span>
      </div>
      <div style={{ flex: 1, borderTop: "1.5px dashed #E5E9F0" }} />
      {/* right notch */}
      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#F4F6FF", flexShrink: 0, marginRight: -20 }} />
    </div>
  );
}

/* ── Detail row ────────────────────────────────────────────────── */
function DetailRow({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 11, paddingBottom: 11, borderBottom: "1px solid #F5F7FA" }}>
      <span style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 500 }}>{label}</span>
      <span style={{ fontSize: 12, fontWeight: 600, color: valueColor ?? "#121212", maxWidth: "58%", textAlign: "right" }}>{value}</span>
    </div>
  );
}

/* ── Action button ─────────────────────────────────────────────── */
function ActionBtn({
  icon,
  label,
  onClick,
  active,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        background: active ? "#EEF1FD" : "#F4F6FF",
        border: `1px solid ${active ? "#4361EE40" : "#EAECF0"}`,
        borderRadius: 14,
        padding: "12px 8px",
        cursor: "pointer",
        fontFamily: "'Montserrat', sans-serif",
        transition: "all 0.15s",
      }}
    >
      <div style={{ color: active ? "#4361EE" : "#121212" }}>{icon}</div>
      <span style={{ fontSize: 10, fontWeight: 600, color: active ? "#4361EE" : "#121212" }}>{label}</span>
    </button>
  );
}

/* ── Main Modal ────────────────────────────────────────────────── */
export function TransactionDetailModal() {
  const { selectedTx, setSelectedTx } = useBackground();
  const navigate = useNavigate();

  const [copied,     setCopied]     = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  if (!selectedTx) return null;

  const tx     = selectedTx;
  const ref    = tx.reference ?? genReference(tx.id);
  const isCredit = tx.type === "credit";
  const path   = repeatPath(tx.category);
  const statusColor = isCredit ? "#16a34a" : "#4361EE";

  const handleClose = () => setSelectedTx(null);

  const handleShare = async () => {
    const text = `Moore Transaction Receipt\n\n${categoryLabel(tx.category, tx.type)}\nAmount: ${tx.amount}\nTo/From: ${tx.name}\nDate: ${tx.date}\nRef: ${ref}\nChannel: Moore App\nStatus: Successful`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Moore Receipt", text });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {}
  };

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2200);
  };

  const handleRepeat = () => {
    setSelectedTx(null);
    if (path) navigate(path);
  };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 450,
        display: "flex",
        flexDirection: "column",
        background: "#F4F6FF",
        fontFamily: "'Montserrat', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* ── Sticky header ── */}
      <div
        style={{
          paddingTop: 52,
          paddingLeft: 20,
          paddingRight: 20,
          paddingBottom: 14,
          background: "#fff",
          borderBottom: "1px solid #F0F0F0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <span style={{ fontWeight: 600, fontSize: 17, color: "#121212" }}>Transaction Receipt</span>
        <button
          onClick={handleClose}
          style={{ width: 34, height: 34, borderRadius: "50%", background: "#F4F6FF", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <X size={24} color="#121212" strokeWidth={2} />
        </button>
      </div>

      {/* ── Scrollable body ── */}
      <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden", scrollbarWidth: "none" }}>

        {/* Status hero */}
        <div style={{ background: "#fff", padding: "28px 24px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          {/* Circle icon */}
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: isCredit ? "#DCFCE7" : "#EEF1FD",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 4,
              border: `3px solid ${isCredit ? "#86efac" : "#A5B4FC"}`,
            }}
          >
            {isCredit
              ? <CheckCircle2 size={32} color="#16a34a" strokeWidth={2} />
              : <ArrowUpRight  size={32} color="#4361EE" strokeWidth={2} />
            }
          </div>
          <div style={{ fontWeight: 600, fontSize: 12, color: isCredit ? "#16a34a" : "#4361EE" }}>
            {isCredit ? "Credit Received" : "Debit Processed"}
          </div>
          {/* Amount */}
          <div style={{ fontWeight: 600, fontSize: 30, color: "#121212", letterSpacing: -1, marginTop: 2 }}>
            {tx.amount}
          </div>
          {/* Subtitle */}
          <div style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 500, marginBottom: 4 }}>
            {categoryLabel(tx.category, tx.type)}
          </div>

          {/* Avatar chip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "#F4F6FF",
              border: "1px solid #E5E9F0",
              borderRadius: 20,
              padding: "6px 12px 6px 6px",
              marginTop: 4,
              marginBottom: 8,
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: tx.color + "20",
                border: `1.5px solid ${tx.color}40`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span style={{ color: tx.color, fontWeight: 600, fontSize: 9 }}>{tx.initials}</span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#121212" }}>{tx.name}</span>
          </div>
        </div>

        {/* Receipt card */}
        <div style={{ margin: "12px 16px", background: "#fff", borderRadius: 20, padding: "0 20px", border: "1px solid #F0F0F0", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
          <ReceiptDivider />

          <DetailRow label="Transaction Type" value={tx.category} />
          <DetailRow
            label={isCredit ? "From" : "To"}
            value={tx.name}
          />
          <DetailRow label="Date" value={tx.date} />
          <DetailRow label="Reference" value={ref} />
          <DetailRow label="Channel" value="Moore App" />
          <DetailRow
            label="Status"
            value="✓  Successful"
            valueColor="#16a34a"
          />

          {/* bottom padding */}
          <div style={{ height: 16 }} />
        </div>

        {/* Action buttons row */}
        <div style={{ display: "flex", gap: 10, padding: "0 16px 16px" }}>
          <ActionBtn
            icon={copied ? <Check size={24} color="#4361EE" strokeWidth={2} /> : <Share2 size={24} color="#121212" strokeWidth={2} />}
            label={copied ? "Copied!" : "Share"}
            onClick={handleShare}
            active={copied}
          />
          <ActionBtn
            icon={downloaded ? <Check size={24} color="#4361EE" strokeWidth={2} /> : <Download size={24} color="#121212" strokeWidth={2} />}
            label={downloaded ? "Saved!" : "Download"}
            onClick={handleDownload}
            active={downloaded}
          />
          <ActionBtn
            icon={<Copy size={24} color="#121212" strokeWidth={2} />}
            label="Copy Ref"
            onClick={() => {
              navigator.clipboard.writeText(ref).catch(() => {});
              setCopied(true);
              setTimeout(() => setCopied(false), 2200);
            }}
          />
        </div>

        {/* Repeat button */}
        {path && (
          <div style={{ padding: "0 16px 32px" }}>
            <button
              onClick={handleRepeat}
              style={{
                width: "100%",
                height: 52,
                background: "#4361EE",
                color: "#fff",
                borderRadius: 16,
                border: "none",
                cursor: "pointer",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: 15,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                boxShadow: "0 4px 16px rgba(67,97,238,0.3)",
              }}
            >
              <RefreshCw size={18} color="#fff" strokeWidth={2} />
              Repeat Transaction
            </button>
          </div>
        )}

        {/* No-repeat spacer */}
        {!path && <div style={{ height: 32 }} />}
      </div>
    </div>
  );
}