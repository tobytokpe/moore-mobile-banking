import React, { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft, Send, RefreshCw, UserPlus, Trash2,
  Check, X, Calendar, CreditCard, Smartphone, Building2,
  Copy, QrCode, ChevronRight, Clock, ArrowDownLeft, ArrowUpRight,
  AlertTriangle, CheckCircle2, Users,
} from "lucide-react";
import { BgHeader } from "../BgHeader";
import {
  GROUPS_DATA, MEMBERS_BY_GROUP, TRANSACTIONS_BY_GROUP,
  AjoGroup, AjoMember, AjoTransaction,
} from "./chitFundData";

/* ─── Shared helpers ──────────────────────────────── */
function Avatar({ initials, size = 42 }: { initials: string; size?: number }) {
  const isOpen = initials === "--";
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: isOpen ? "#F4F6FF" : "#4361EE",
      border: isOpen ? "1.5px dashed #A3B3FF" : "none",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0,
    }}>
      <span style={{ color: isOpen ? "#A3B3FF" : "#fff", fontWeight: 600, fontSize: size * 0.3 }}>{isOpen ? "+" : initials}</span>
    </div>
  );
}

function BackBtn({ onBack, label }: { onBack: () => void; label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
      <button
        onClick={onBack}
        style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
      >
        <ArrowLeft size={24} color="#fff" strokeWidth={2} />
      </button>
      <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>{label}</span>
      <div style={{ width: 34 }} />
    </div>
  );
}

function PrimaryBtn({ label, onClick, disabled }: { label: string; onClick?: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "100%", background: disabled ? "#A3B3FF" : "#4361EE", color: "#fff",
        borderRadius: 14, height: 50, fontWeight: 600, fontSize: 15,
        fontFamily: "'Montserrat', sans-serif", border: "none", cursor: disabled ? "default" : "pointer",
        boxShadow: disabled ? "none" : "0 4px 15px rgba(67,97,238,0.25)",
      }}
    >
      {label}
    </button>
  );
}

/* ─── Pay Contribution Sub-view ───────────────────── */
function PayContributionView({ group, onBack }: { group: AjoGroup; onBack: () => void }) {
  const [payMethod, setPayMethod] = useState<"moore" | "bank" | "card">("moore");
  const [success, setSuccess] = useState(false);

  if (success) {
    return (
      <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 72, marginBottom: 16 }}>🎉</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: "#121212", marginBottom: 8 }}>Contribution Sent!</div>
        <div style={{ fontSize: 13, color: "#9EA7B1", fontWeight: 400, marginBottom: 6 }}>
          ₦{group.amount.toLocaleString()}.00 has been successfully sent to
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#4361EE", marginBottom: 32 }}>{group.name}</div>
        <div style={{ width: "100%", background: "#F9FAFB", borderRadius: 16, padding: "16px 20px", marginBottom: 32, textAlign: "left" }}>
          {[
            { label: "Amount", value: `₦${group.amount.toLocaleString()}.00` },
            { label: "Group", value: group.name },
            { label: "Method", value: payMethod === "moore" ? "Moore Balance" : payMethod === "bank" ? "Bank Transfer" : "Debit Card" },
            { label: "Date", value: "11 Mar 2026, 10:42 AM" },
            { label: "Status", value: "✓ Confirmed" },
          ].map((r, i, a) => (
            <div key={r.label}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0" }}>
                <span style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400 }}>{r.label}</span>
                <span style={{ fontSize: 13, color: r.label === "Status" ? "#16a34a" : "#121212", fontWeight: 600 }}>{r.value}</span>
              </div>
              {i < a.length - 1 && <div style={{ height: 1, background: "#F0F0F0" }} />}
            </div>
          ))}
        </div>
        <PrimaryBtn label="Done" onClick={onBack} />
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>
          <BackBtn onBack={onBack} label="Pay Contribution" />
          {/* Amount card */}
          <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 20, padding: "20px", textAlign: "center" }}>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, fontWeight: 600, letterSpacing: 0.3, marginBottom: 8 }}>CONTRIBUTION AMOUNT</div>
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 36, letterSpacing: -1, marginBottom: 4 }}>₦{group.amount.toLocaleString()}.00</div>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 400 }}>{group.name}</div>
          </div>
        </div>
      </BgHeader>

      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, flex: 1, padding: "24px 20px 40px", zIndex: 10, position: "relative" }}>
        <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 14 }}>Select Payment Method</div>

        {/* Methods */}
        {[
          { key: "moore", Icon: Smartphone, label: "Moore Account Balance", sub: "Available: ₦482,300.00" },
          { key: "bank",  Icon: Building2,  label: "Bank Transfer",          sub: "GT Bank ··· 4521" },
          { key: "card",  Icon: CreditCard, label: "Debit Card",             sub: "Mastercard ··· 8843" },
        ].map(({ key, Icon, label, sub }) => (
          <button
            key={key}
            onClick={() => setPayMethod(key as typeof payMethod)}
            style={{
              width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "14px 16px",
              background: payMethod === key ? "#F4F6FF" : "#FAFAFA",
              border: payMethod === key ? "1.5px solid #4361EE" : "1px solid #EDEFFA",
              borderRadius: 14, marginBottom: 10, cursor: "pointer",
              fontFamily: "'Montserrat', sans-serif", textAlign: "left",
            }}
          >
            <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon size={20} color="#4361EE" strokeWidth={2} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{label}</div>
              <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>{sub}</div>
            </div>
            <div style={{
              width: 20, height: 20, borderRadius: "50%",
              border: payMethod === key ? "none" : "2px solid #D1D5DB",
              background: payMethod === key ? "#4361EE" : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {payMethod === key && <Check size={12} color="#fff" strokeWidth={3} />}
            </div>
          </button>
        ))}

        <div style={{ marginTop: 24 }}>
          <PrimaryBtn label={`Pay ₦${group.amount.toLocaleString()}.00`} onClick={() => setSuccess(true)} />
        </div>
      </div>
    </div>
  );
}

/* ─── Request Payment Sub-view ─────────────────────── */
function RequestPaymentView({ group, members, onBack }: { group: AjoGroup; members: AjoMember[]; onBack: () => void }) {
  const unpaid = members.filter(m => !m.paid && !m.isOpen);
  const [selected, setSelected] = useState<string | null>(unpaid[0]?.id || null);
  const [note, setNote] = useState("");
  const [success, setSuccess] = useState(false);

  const selectedMember = members.find(m => m.id === selected);

  if (success) {
    return (
      <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 72, marginBottom: 16 }}>📨</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: "#121212", marginBottom: 8 }}>Request Sent!</div>
        <div style={{ fontSize: 13, color: "#9EA7B1", fontWeight: 400, marginBottom: 6 }}>
          Payment request of <span style={{ color: "#121212", fontWeight: 600 }}>₦{group.amount.toLocaleString()}.00</span> has been sent to
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#4361EE", marginBottom: 32 }}>{selectedMember?.name}</div>
        <PrimaryBtn label="Done" onClick={onBack} />
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>
          <BackBtn onBack={onBack} label="Request Payment" />
          <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 20, padding: "16px 20px" }}>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 10, fontWeight: 600, letterSpacing: 0.3, marginBottom: 4 }}>REQUESTING FROM</div>
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>{group.name}</div>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 4 }}>
              {unpaid.length} member{unpaid.length !== 1 ? "s" : ""} with pending contributions
            </div>
          </div>
        </div>
      </BgHeader>

      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, flex: 1, padding: "24px 20px 40px", zIndex: 10, position: "relative" }}>
        {unpaid.length === 0 ? (
          <div style={{ textAlign: "center", paddingTop: 40 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
            <div style={{ fontWeight: 600, fontSize: 15, color: "#121212" }}>All members have paid!</div>
            <div style={{ fontSize: 12, color: "#9EA7B1", marginTop: 6 }}>No pending contributions for this cycle.</div>
          </div>
        ) : (
          <>
            <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 4 }}>Select Member to Request From</div>
            <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginBottom: 16 }}>Only showing members with pending contributions</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
              {unpaid.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelected(m.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
                    background: selected === m.id ? "#F4F6FF" : "#FAFAFA",
                    border: selected === m.id ? "1.5px solid #4361EE" : "1px solid #EDEFFA",
                    borderRadius: 14, cursor: "pointer", fontFamily: "'Montserrat', sans-serif",
                  }}
                >
                  <Avatar initials={m.avatar} size={42} />
                  <div style={{ flex: 1, textAlign: "left" }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{m.name}</div>
                    <div style={{ fontSize: 10, color: "#EF4444", fontWeight: 500, marginTop: 2 }}>Slot #{m.slot} · Pending {m.amount}</div>
                  </div>
                  <div style={{
                    width: 20, height: 20, borderRadius: "50%",
                    border: selected === m.id ? "none" : "2px solid #D1D5DB",
                    background: selected === m.id ? "#4361EE" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {selected === m.id && <Check size={12} color="#fff" strokeWidth={3} />}
                  </div>
                </button>
              ))}
            </div>

            {/* Note */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 8 }}>Note (optional)</div>
              <textarea
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="Add a message to the request..."
                rows={3}
                style={{
                  width: "100%", borderRadius: 12, border: "1px solid #EDEFFA",
                  padding: "12px 14px", fontSize: 13, fontFamily: "'Montserrat', sans-serif",
                  color: "#121212", resize: "none", outline: "none",
                  background: "#FAFAFA", boxSizing: "border-box",
                }}
              />
            </div>

            <PrimaryBtn label={`Send Request · ₦${group.amount.toLocaleString()}.00`} onClick={() => setSuccess(true)} disabled={!selected} />
          </>
        )}
      </div>
    </div>
  );
}

/* ─── Swap Slot Sub-view ────────────────────────────── */
function SwapSlotView({ group, members, onBack }: { group: AjoGroup; members: AjoMember[]; onBack: () => void }) {
  const myMember   = members.find(m => m.slot === group.mySlot);
  const othersReal = members.filter(m => m.slot !== group.mySlot && !m.isOpen);
  const [target, setTarget] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const targetMember = members.find(m => m.id === target);

  if (success) {
    return (
      <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 72, marginBottom: 16 }}>🔄</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: "#121212", marginBottom: 8 }}>Swap Requested!</div>
        <div style={{ fontSize: 13, color: "#9EA7B1", fontWeight: 400, marginBottom: 6 }}>
          A slot swap request has been sent to
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#4361EE", marginBottom: 6 }}>{targetMember?.name}</div>
        <div style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400, marginBottom: 32 }}>
          Slot #{group.mySlot} ↔ Slot #{targetMember?.slot}. Awaiting their confirmation.
        </div>
        <PrimaryBtn label="Done" onClick={onBack} />
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>
          <BackBtn onBack={onBack} label="Swap Slot" />
          <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 20, padding: "16px 20px" }}>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 10, fontWeight: 600, letterSpacing: 0.3, marginBottom: 6 }}>YOUR CURRENT SLOT</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {myMember && <Avatar initials={myMember.avatar} size={44} />}
              <div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>Slot #{group.mySlot}</div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 2 }}>{myMember?.name} · {group.nextPayout}</div>
              </div>
            </div>
          </div>
        </div>
      </BgHeader>

      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, flex: 1, padding: "24px 20px 40px", zIndex: 10, position: "relative" }}>
        <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 4 }}>Select Slot to Swap With</div>
        <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginBottom: 16 }}>The other member will receive a swap confirmation request</div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
          {othersReal.map((m) => (
            <button
              key={m.id}
              onClick={() => setTarget(m.id)}
              style={{
                display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
                background: target === m.id ? "#F4F6FF" : "#FAFAFA",
                border: target === m.id ? "1.5px solid #4361EE" : "1px solid #EDEFFA",
                borderRadius: 14, cursor: "pointer", fontFamily: "'Montserrat', sans-serif",
              }}
            >
              <Avatar initials={m.avatar} size={42} />
              <div style={{ flex: 1, textAlign: "left" }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{m.name}</div>
                <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>Slot #{m.slot} · {m.amount}</div>
              </div>
              <div style={{
                width: 20, height: 20, borderRadius: "50%",
                border: target === m.id ? "none" : "2px solid #D1D5DB",
                background: target === m.id ? "#4361EE" : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {target === m.id && <Check size={12} color="#fff" strokeWidth={3} />}
              </div>
            </button>
          ))}
        </div>

        {target && (
          <div style={{ background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: 12, padding: "12px 14px", marginBottom: 20, display: "flex", gap: 10 }}>
            <div style={{ flexShrink: 0, marginTop: 1 }}>
              <AlertTriangle size={16} color="#F97316" strokeWidth={2} />
            </div>
            <div style={{ fontSize: 11, color: "#92400E", fontWeight: 400, lineHeight: 1.5 }}>
              Swapping Slot #{group.mySlot} with Slot #{targetMember?.slot} will change your payout date. Both parties must confirm.
            </div>
          </div>
        )}

        <PrimaryBtn label="Send Swap Request" onClick={() => setSuccess(true)} disabled={!target} />
      </div>
    </div>
  );
}

/* ─── Invite Members Sub-view ───────────────────────── */
function InviteMembersView({ group, onBack }: { group: AjoGroup; onBack: () => void }) {
  const openSlots = group.totalMembers - group.filledSlots;
  const [phone, setPhone] = useState("");
  const [copied, setCopied] = useState(false);
  const inviteLink = `https://moore.app/ajo/${group.id}`;

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>
          <BackBtn onBack={onBack} label="Invite Members" />
          <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 20, padding: "16px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Users size={24} color="#fff" strokeWidth={2} />
              </div>
              <div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>{group.name}</div>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, marginTop: 3 }}>
                  <span style={{ color: "#FFD700", fontWeight: 600 }}>{openSlots}</span> open slot{openSlots !== 1 ? "s" : ""} remaining
                </div>
              </div>
            </div>
          </div>
        </div>
      </BgHeader>

      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, flex: 1, padding: "24px 20px 40px", zIndex: 10, position: "relative" }}>

        {/* Add by phone */}
        <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 12 }}>Add by Phone Number</div>
        <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
          <div style={{ flex: 1, border: "1px solid #EDEFFA", borderRadius: 12, display: "flex", alignItems: "center", padding: "0 14px", background: "#FAFAFA" }}>
            <span style={{ fontSize: 13, color: "#9EA7B1", marginRight: 6 }}>+234</span>
            <input
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="Enter phone number"
              type="tel"
              style={{ flex: 1, border: "none", outline: "none", height: 46, fontSize: 13, fontFamily: "'Montserrat', sans-serif", background: "transparent", color: "#121212" }}
            />
          </div>
          <button style={{ background: "#4361EE", borderRadius: 12, width: 46, height: 46, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Send size={18} color="#fff" strokeWidth={2} />
          </button>
        </div>

        {/* Share via */}
        <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 12 }}>Share Invitation Link</div>

        {/* Copy link */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#F9FAFB", border: "1px solid #EDEFFA", borderRadius: 12, padding: "12px 14px", marginBottom: 14 }}>
          <div style={{ flex: 1, fontSize: 11, color: "#9EA7B1", fontWeight: 400, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{inviteLink}</div>
          <button
            onClick={handleCopy}
            style={{ background: copied ? "#16a34a" : "#4361EE", borderRadius: 8, padding: "6px 12px", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, flexShrink: 0 }}
          >
            {copied ? <Check size={14} color="#fff" strokeWidth={2.5} /> : <Copy size={14} color="#fff" strokeWidth={2} />}
            <span style={{ color: "#fff", fontSize: 11, fontWeight: 600, fontFamily: "'Montserrat', sans-serif" }}>{copied ? "Copied!" : "Copy"}</span>
          </button>
        </div>

        {/* Share channels */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 24 }}>
          {[
            { label: "WhatsApp", color: "#25D366", emoji: "💬" },
            { label: "SMS",      color: "#4361EE", emoji: "📱" },
            { label: "Email",    color: "#EA4335", emoji: "📧" },
            { label: "More",     color: "#9EA7B1", emoji: "⋯" },
          ].map(({ label, color, emoji }) => (
            <button
              key={label}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "12px 4px", background: "#F9FAFB", borderRadius: 14, border: "1px solid #EDEFFA", cursor: "pointer" }}
            >
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{emoji}</div>
              <span style={{ fontSize: 10, color: "#6B7280", fontWeight: 500, fontFamily: "'Montserrat', sans-serif" }}>{label}</span>
            </button>
          ))}
        </div>

        {/* QR code block */}
        <div style={{ background: "#F4F6FF", border: "1px solid #EDEFFA", borderRadius: 16, padding: "18px", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 64, height: 64, background: "#fff", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #EDEFFA" }}>
            <QrCode size={36} color="#4361EE" strokeWidth={1.5} />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 4 }}>Scan QR Code</div>
            <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, lineHeight: 1.5 }}>Share the QR code for members to join instantly</div>
            <button style={{ marginTop: 8, background: "transparent", border: "none", cursor: "pointer", fontSize: 12, color: "#4361EE", fontWeight: 600, fontFamily: "'Montserrat', sans-serif", padding: 0 }}>
              View QR Code →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Group Screen ──────────────────────────────── */
type SubView = "main" | "pay" | "request" | "swap" | "invite";
type TabKey  = "overview" | "members" | "history";

export function ChitFundGroupScreen() {
  const navigate  = useNavigate();
  const { groupId } = useParams<{ groupId: string }>();

  const group   = GROUPS_DATA.find(g => g.id === groupId) ?? GROUPS_DATA[0];
  const members = MEMBERS_BY_GROUP[group.id] ?? [];
  const txns    = TRANSACTIONS_BY_GROUP[group.id] ?? [];

  const [subView,  setSubView]  = useState<SubView>("main");
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [showDelete, setShowDelete] = useState(false);

  const paidCount   = members.filter(m => m.paid && !m.isOpen).length;
  const realMembers = members.filter(m => !m.isOpen);
  const progress    = (paidCount / realMembers.length) * 100;
  const hasOpenSlots = group.filledSlots < group.totalMembers;

  /* Render sub-views */
  if (subView === "pay")     return <PayContributionView  group={group} onBack={() => setSubView("main")} />;
  if (subView === "request") return <RequestPaymentView   group={group} members={members} onBack={() => setSubView("main")} />;
  if (subView === "swap")    return <SwapSlotView          group={group} members={members} onBack={() => setSubView("main")} />;
  if (subView === "invite")  return <InviteMembersView     group={group} onBack={() => setSubView("main")} />;

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>
          {/* Nav */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <button
              onClick={() => navigate("/chit-fund")}
              style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
            >
              <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            </button>
            <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>{group.name}</span>
            <div style={{ width: 34 }} />
          </div>

          {/* Group balance card */}
          <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 22, padding: "18px 20px" }}>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 10, fontWeight: 600, letterSpacing: 0.5, marginBottom: 4 }}>TOTAL GROUP BALANCE</div>
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 32, marginBottom: 16, letterSpacing: -0.5 }}>₦{group.totalBalance.toLocaleString()}.00</div>

            {/* Progress */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 10, fontWeight: 500 }}>{paidCount}/{realMembers.length} members paid</span>
                <span style={{ color: "#FFD700", fontSize: 10, fontWeight: 600 }}>{Math.round(progress)}%</span>
              </div>
              <div style={{ height: 7, background: "rgba(255,255,255,0.2)", borderRadius: 4 }}>
                <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #FFD700, #FFA000)", borderRadius: 4 }} />
              </div>
            </div>

            {/* Next payout pill */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.3)", borderRadius: 12, padding: "10px 14px" }}>
              <Calendar size={16} color="#FFD700" strokeWidth={2} />
              <div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 9, fontWeight: 600, letterSpacing: 0.3 }}>NEXT PAYOUT</div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 12, marginTop: 1 }}>{group.nextPayout} — Slot #{group.mySlot === 2 ? group.mySlot : group.mySlot + 1 <= realMembers.length ? group.mySlot + 1 : 1} ({group.nextPayoutName})</div>
              </div>
            </div>
          </div>
        </div>
      </BgHeader>

      {/* White sheet */}
      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, flex: 1, paddingBottom: 100, zIndex: 10, position: "relative" }}>

        {/* Action tiles */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, padding: "20px 16px 0" }}>
          {[
            { icon: CreditCard,  label: "Pay",     view: "pay"     as SubView, show: true },
            { icon: Send,        label: "Request",  view: "request" as SubView, show: true },
            { icon: RefreshCw,   label: "Swap Slot", view: "swap"   as SubView, show: true },
            { icon: hasOpenSlots ? UserPlus : Trash2,
              label: hasOpenSlots ? "Invite" : "Delete",
              view: hasOpenSlots ? "invite" as SubView : null,
              show: true,
              isDanger: !hasOpenSlots && group.isAdmin,
              isDisabled: !hasOpenSlots && !group.isAdmin,
            },
          ].map(({ icon: Icon, label, view, isDanger, isDisabled }) => (
            <button
              key={label}
              onClick={() => {
                if (isDisabled) return;
                if (label === "Delete") { setShowDelete(true); return; }
                if (view) setSubView(view);
              }}
              style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: 7,
                padding: "14px 4px",
                background: isDanger ? "#FFF1F1" : "#F4F6FF",
                borderRadius: 16, border: "none", cursor: isDisabled ? "not-allowed" : "pointer",
                opacity: isDisabled ? 0.45 : 1,
                fontFamily: "'Montserrat', sans-serif",
              }}
            >
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={20} color="#4361EE" strokeWidth={2} />
              </div>
              <span style={{ fontSize: 10, fontWeight: 600, color: isDanger ? "#E71D36" : "#4361EE", textAlign: "center", lineHeight: 1.2 }}>{label}</span>
            </button>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ padding: "18px 16px 0" }}>
          <div style={{ background: "#F4F6FF", borderRadius: 50, padding: 2, display: "flex", alignItems: "center", marginBottom: 20 }}>
            {(["overview", "members", "history"] as TabKey[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  flex: 1, height: 28, borderRadius: 25, fontWeight: 500, fontSize: 11,
                  background: activeTab === tab ? "#fff" : "transparent",
                  color: activeTab === tab ? "#3F46D6" : "#10315D",
                  boxShadow: activeTab === tab ? "0 1px 2px rgba(0,0,0,0.16)" : "none",
                  textTransform: "capitalize", fontFamily: "'Montserrat', sans-serif",
                  border: "none", cursor: "pointer", transition: "all 0.2s",
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div style={{ paddingLeft: 16, paddingRight: 16 }}>

          {/* ── Overview tab ── */}
          {activeTab === "overview" && (
            <>
              <div style={{ background: "#FAFAFA", border: "1px solid #F0F0F0", borderRadius: 16, overflow: "hidden", marginBottom: 16 }}>
                {[
                  { label: "Contribution Per Member", value: `₦${group.amount.toLocaleString()}` },
                  { label: "Frequency",               value: group.frequency },
                  { label: "Cycle Duration",           value: group.duration },
                  { label: "Your Slot",                value: `#${group.mySlot}` },
                  { label: "Group Admin",              value: group.admin + (group.isAdmin ? " (You)" : "") },
                  { label: "Start Date",               value: group.startDate },
                  { label: "Total Members",            value: `${group.filledSlots}/${group.totalMembers}` },
                ].map((row, i, arr) => (
                  <div key={row.label}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px" }}>
                      <span style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400 }}>{row.label}</span>
                      <span style={{ fontSize: 13, color: "#121212", fontWeight: 600 }}>{row.value}</span>
                    </div>
                    {i < arr.length - 1 && <div style={{ height: 1, background: "#EBEBEB", marginLeft: 16 }} />}
                  </div>
                ))}
              </div>

              {/* Admin-only delete */}
              {group.isAdmin && (
                <button
                  onClick={() => setShowDelete(true)}
                  style={{ width: "100%", background: "#FFF1F1", border: "1px solid #FFD4D4", borderRadius: 14, padding: "14px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", fontFamily: "'Montserrat', sans-serif", marginBottom: 8 }}
                >
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: "#FFE4E4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Trash2 size={18} color="#E71D36" strokeWidth={2} />
                  </div>
                  <div style={{ flex: 1, textAlign: "left" }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "#E71D36" }}>Delete Group</div>
                    <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>Permanently remove this savings group</div>
                  </div>
                  <ChevronRight size={18} color="#E71D36" strokeWidth={2} />
                </button>
              )}
            </>
          )}

          {/* ── Members tab ── */}
          {activeTab === "members" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {members.map((member, i) => (
                <div key={member.id}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0" }}>
                    <Avatar initials={member.avatar} size={42} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13, color: member.isOpen ? "#9EA7B1" : "#121212" }}>{member.name}</div>
                      <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>
                        Slot #{member.slot} · {member.isOpen ? "Available" : member.amount}
                      </div>
                    </div>
                    {member.isOpen ? (
                      <button
                        onClick={() => setSubView("invite")}
                        style={{ background: "#EEF0FF", borderRadius: 8, padding: "5px 10px", border: "none", cursor: "pointer", fontSize: 10, color: "#4361EE", fontWeight: 600, fontFamily: "'Montserrat', sans-serif" }}
                      >
                        Invite
                      </button>
                    ) : (
                      <div style={{
                        display: "flex", alignItems: "center", gap: 4,
                        background: member.paid ? "#DCFCE7" : "#FEF2F2",
                        color: member.paid ? "#16a34a" : "#EF4444",
                        padding: "5px 10px", borderRadius: 8, fontSize: 10, fontWeight: 600,
                      }}>
                        {member.paid && <Check size={11} color="#16a34a" strokeWidth={2.5} />}
                        {member.paid ? "Paid" : "Pending"}
                      </div>
                    )}
                  </div>
                  {i < members.length - 1 && <div style={{ height: 1, background: "#F5F5F5" }} />}
                </div>
              ))}
            </div>
          )}

          {/* ── History tab ── */}
          {activeTab === "history" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {txns.map((tx, i) => {
                const isCredit  = tx.type === "payout";
                const isPending = tx.status === "pending";
                const iconBg    = isCredit ? "#DCFCE7" : isPending ? "#FFF7ED" : "#F4F6FF";
                const iconColor = isCredit ? "#16a34a"  : isPending ? "#F97316" : "#4361EE";
                const Icon      = isCredit ? ArrowDownLeft : isPending ? Clock : ArrowUpRight;
                const label     = tx.type === "contribution" ? "Contribution" : tx.type === "payout" ? "Payout" : "Request";
                const subtext   = tx.to ? `${tx.from} → ${tx.to}` : tx.from;
                const sign      = isCredit ? "+" : isPending ? "" : "-";
                const amtColor  = isCredit ? "#16a34a" : isPending ? "#F97316" : "#121212";

                return (
                  <div key={tx.id}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 0" }}>
                      <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Icon size={20} color="#4361EE" strokeWidth={2} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{label}</div>
                        <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>{subtext}</div>
                        <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 400, marginTop: 1 }}>{tx.date}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontWeight: 600, fontSize: 13, color: amtColor }}>{sign}₦{tx.amount.toLocaleString()}</div>
                        <div style={{ fontSize: 10, color: isPending ? "#F97316" : "#9EA7B1", fontWeight: isPending ? 600 : 400, marginTop: 2, textTransform: "capitalize" }}>
                          {tx.status}
                        </div>
                      </div>
                    </div>
                    {i < txns.length - 1 && <div style={{ height: 1, background: "#F5F5F5" }} />}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Contribute CTA (only on non-history tabs) */}
        {activeTab !== "history" && (
          <div style={{ paddingLeft: 16, paddingRight: 16, marginTop: 20 }}>
            <button
              onClick={() => setSubView("pay")}
              style={{ width: "100%", background: "#4361EE", color: "#fff", borderRadius: 14, height: 50, fontWeight: 600, fontSize: 15, fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer", boxShadow: "0 4px 15px rgba(67,97,238,0.25)" }}
            >
              Make Contribution — ₦{group.amount.toLocaleString()}
            </button>
          </div>
        )}
      </div>

      {/* Delete confirmation overlay */}
      {showDelete && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
          <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", width: "100%", padding: "28px 20px 40px" }}>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#FFF1F1", border: "1px solid #FFD4D4", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                <Trash2 size={24} color="#E71D36" strokeWidth={2} />
              </div>
              <div style={{ fontWeight: 600, fontSize: 17, color: "#121212", marginBottom: 8 }}>Delete Group?</div>
              <div style={{ fontSize: 13, color: "#9EA7B1", fontWeight: 400, lineHeight: 1.6 }}>
                This will permanently delete <span style={{ color: "#121212", fontWeight: 600 }}>{group.name}</span> and all its data. This action cannot be undone.
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => setShowDelete(false)}
                style={{ flex: 1, height: 48, borderRadius: 12, background: "#F4F6FF", border: "none", cursor: "pointer", fontWeight: 600, fontSize: 14, color: "#4361EE", fontFamily: "'Montserrat', sans-serif" }}
              >
                Cancel
              </button>
              <button
                onClick={() => navigate("/chit-fund")}
                style={{ flex: 1, height: 48, borderRadius: 12, background: "#E71D36", border: "none", cursor: "pointer", fontWeight: 600, fontSize: 14, color: "#fff", fontFamily: "'Montserrat', sans-serif" }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}