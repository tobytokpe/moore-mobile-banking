import React, { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Plus, X, Check, Users, ChevronDown } from "lucide-react";
import { BgHeader } from "../BgHeader";

/* ─── Types ─────────────────────────────────────────── */
interface FormData {
  name: string;
  amount: string;
  frequency: "Monthly" | "Weekly" | "Bi-weekly";
  duration: string;
  maxMembers: string;
  startDate: string;
  description: string;
}

interface InvitedMember {
  id: string;
  name: string;
  phone: string;
  avatar: string;
}

/* ─── Mock contacts to choose from ─────────────────── */
const CONTACTS = [
  { id: "c1", name: "Oluwabunmi Adeleke", phone: "08012345678", avatar: "OA" },
  { id: "c2", name: "Ngozi Ezenwachi",    phone: "08023456789", avatar: "NE" },
  { id: "c3", name: "Emeka Babatunde",    phone: "08034567890", avatar: "EB" },
  { id: "c4", name: "Adewale Salami",     phone: "08045678901", avatar: "AS" },
  { id: "c5", name: "Funke Olatunji",     phone: "08056789012", avatar: "FO" },
  { id: "c6", name: "Blessing Okafor",    phone: "08067890123", avatar: "BO" },
  { id: "c7", name: "Chidi Umeji",        phone: "08078901234", avatar: "CU" },
  { id: "c8", name: "Yemi Adeyemi",       phone: "08089012345", avatar: "YA" },
];

/* ─── Shared helpers ──────────────────────────────── */
function StepDot({ active, done, n }: { active: boolean; done: boolean; n: number }) {
  return (
    <div style={{
      width: 28, height: 28, borderRadius: "50%",
      background: done ? "#4361EE" : active ? "#fff" : "rgba(255,255,255,0.25)",
      border: active ? "2px solid #fff" : "none",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      {done
        ? <Check size={14} color="#fff" strokeWidth={3} />
        : <span style={{ fontSize: 12, fontWeight: 600, color: active ? "#4361EE" : "rgba(255,255,255,0.5)" }}>{n}</span>
      }
    </div>
  );
}

function FieldLabel({ label }: { label: string }) {
  return <div style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 500, marginBottom: 6 }}>{label}</div>;
}

function TextInput({
  placeholder, value, onChange, type = "text",
}: {
  placeholder: string; value: string; onChange: (v: string) => void; type?: string;
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        width: "100%", height: 46, borderRadius: 12, border: "1px solid #EDEFFA",
        padding: "0 14px", fontSize: 13, fontFamily: "'Montserrat', sans-serif",
        color: "#121212", outline: "none", background: "#FAFAFA", boxSizing: "border-box",
      }}
    />
  );
}

/* ─── Step 1: Group Setup ────────────────────────────── */
function Step1({
  form, setForm, onNext,
}: {
  form: FormData; setForm: (f: FormData) => void; onNext: () => void;
}) {
  const valid = form.name.trim() && form.amount && form.maxMembers && form.duration;

  return (
    <div style={{ padding: "24px 20px 40px" }}>
      <div style={{ fontWeight: 600, fontSize: 15, color: "#121212", marginBottom: 4 }}>Group Details</div>
      <div style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400, marginBottom: 20 }}>Set up your Ajo savings group</div>

      {/* Group name */}
      <div style={{ marginBottom: 14 }}>
        <FieldLabel label="Group Name" />
        <TextInput placeholder="e.g. Office Ajo Group" value={form.name} onChange={v => setForm({ ...form, name: v })} />
      </div>

      {/* Contribution amount */}
      <div style={{ marginBottom: 14 }}>
        <FieldLabel label="Contribution Amount (₦)" />
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 15, color: "#9EA7B1", fontWeight: 600 }}>₦</span>
          <input
            type="number"
            placeholder="0.00"
            value={form.amount}
            onChange={e => setForm({ ...form, amount: e.target.value })}
            style={{
              width: "100%", height: 46, borderRadius: 12, border: "1px solid #EDEFFA",
              paddingLeft: 32, paddingRight: 14, fontSize: 13, fontFamily: "'Montserrat', sans-serif",
              color: "#121212", outline: "none", background: "#FAFAFA", boxSizing: "border-box",
            }}
          />
        </div>
      </div>

      {/* Frequency */}
      <div style={{ marginBottom: 14 }}>
        <FieldLabel label="Contribution Frequency" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          {(["Monthly", "Weekly", "Bi-weekly"] as const).map(freq => (
            <button
              key={freq}
              onClick={() => setForm({ ...form, frequency: freq })}
              style={{
                height: 40, borderRadius: 12, border: form.frequency === freq ? "1.5px solid #4361EE" : "1px solid #EDEFFA",
                background: form.frequency === freq ? "#EEF0FF" : "#FAFAFA",
                color: form.frequency === freq ? "#4361EE" : "#9EA7B1",
                fontWeight: form.frequency === freq ? 600 : 400,
                fontSize: 12, cursor: "pointer", fontFamily: "'Montserrat', sans-serif",
              }}
            >
              {freq}
            </button>
          ))}
        </div>
      </div>

      {/* Duration + Members grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
        <div>
          <FieldLabel label="Cycle Duration" />
          <div style={{ position: "relative" }}>
            <select
              value={form.duration}
              onChange={e => setForm({ ...form, duration: e.target.value })}
              style={{
                width: "100%", height: 46, borderRadius: 12, border: "1px solid #EDEFFA",
                padding: "0 32px 0 14px", fontSize: 12, fontFamily: "'Montserrat', sans-serif",
                color: form.duration ? "#121212" : "#9EA7B1",
                outline: "none", background: "#FAFAFA",
                appearance: "none", cursor: "pointer",
              }}
            >
              <option value="">Select</option>
              {["3 months", "6 months", "9 months", "12 months", "4 weeks", "8 weeks", "12 weeks"].map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <ChevronDown size={14} color="#9EA7B1" strokeWidth={2} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
          </div>
        </div>
        <div>
          <FieldLabel label="No. of Members" />
          <div style={{ position: "relative" }}>
            <select
              value={form.maxMembers}
              onChange={e => setForm({ ...form, maxMembers: e.target.value })}
              style={{
                width: "100%", height: 46, borderRadius: 12, border: "1px solid #EDEFFA",
                padding: "0 32px 0 14px", fontSize: 12, fontFamily: "'Montserrat', sans-serif",
                color: form.maxMembers ? "#121212" : "#9EA7B1",
                outline: "none", background: "#FAFAFA",
                appearance: "none", cursor: "pointer",
              }}
            >
              <option value="">Select</option>
              {[3, 4, 5, 6, 8, 10, 12, 15, 20].map(n => (
                <option key={n} value={n}>{n} members</option>
              ))}
            </select>
            <ChevronDown size={14} color="#9EA7B1" strokeWidth={2} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
          </div>
        </div>
      </div>

      {/* Start Date */}
      <div style={{ marginBottom: 14 }}>
        <FieldLabel label="Start Date" />
        <TextInput placeholder="Select start date" value={form.startDate} onChange={v => setForm({ ...form, startDate: v })} type="date" />
      </div>

      {/* Description */}
      <div style={{ marginBottom: 28 }}>
        <FieldLabel label="Description (optional)" />
        <textarea
          placeholder="Briefly describe this savings group..."
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          rows={3}
          style={{
            width: "100%", borderRadius: 12, border: "1px solid #EDEFFA",
            padding: "12px 14px", fontSize: 13, fontFamily: "'Montserrat', sans-serif",
            color: "#121212", resize: "none", outline: "none",
            background: "#FAFAFA", boxSizing: "border-box",
          }}
        />
      </div>

      <button
        onClick={onNext}
        disabled={!valid}
        style={{
          width: "100%", background: valid ? "#4361EE" : "#A3B3FF", color: "#fff",
          borderRadius: 14, height: 50, fontWeight: 600, fontSize: 15,
          fontFamily: "'Montserrat', sans-serif", border: "none",
          cursor: valid ? "pointer" : "default",
          boxShadow: valid ? "0 4px 15px rgba(67,97,238,0.25)" : "none",
        }}
      >
        Continue — Invite Members
      </button>
    </div>
  );
}

/* ─── Step 2: Invite Members ─────────────────────────── */
function Step2({
  form, invited, setInvited, onNext, onBack,
}: {
  form: FormData;
  invited: InvitedMember[];
  setInvited: (m: InvitedMember[]) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const [search, setSearch] = useState("");
  const maxM = parseInt(form.maxMembers) || 0;

  const filtered = CONTACTS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const toggle = (c: typeof CONTACTS[0]) => {
    const already = invited.find(m => m.id === c.id);
    if (already) {
      setInvited(invited.filter(m => m.id !== c.id));
    } else if (invited.length < maxM - 1) {
      setInvited([...invited, { id: c.id, name: c.name, phone: c.phone, avatar: c.avatar }]);
    }
  };

  const remaining = maxM - 1 - invited.length;

  return (
    <div style={{ padding: "24px 20px 40px" }}>
      <div style={{ fontWeight: 600, fontSize: 15, color: "#121212", marginBottom: 4 }}>Invite Members</div>
      <div style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400, marginBottom: 16 }}>
        Add up to <span style={{ color: "#4361EE", fontWeight: 600 }}>{maxM - 1}</span> more members ({remaining} remaining)
      </div>

      {/* Invited chips */}
      {invited.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          {invited.map(m => (
            <div
              key={m.id}
              style={{ display: "flex", alignItems: "center", gap: 6, background: "#EEF0FF", borderRadius: 20, padding: "5px 10px 5px 6px" }}
            >
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#4361EE", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 9, color: "#fff", fontWeight: 600 }}>{m.avatar}</span>
              </div>
              <span style={{ fontSize: 11, color: "#4361EE", fontWeight: 600 }}>{m.name.split(" ")[0]}</span>
              <button
                onClick={() => setInvited(invited.filter(x => x.id !== m.id))}
                style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center" }}
              >
                <X size={12} color="#4361EE" strokeWidth={2.5} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Search */}
      <div style={{ border: "1px solid #EDEFFA", borderRadius: 12, display: "flex", alignItems: "center", gap: 8, padding: "0 14px", background: "#FAFAFA", marginBottom: 16, height: 46 }}>
        <Users size={16} color="#9EA7B1" strokeWidth={2} />
        <input
          placeholder="Search contacts by name or number..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, border: "none", outline: "none", fontSize: 13, fontFamily: "'Montserrat', sans-serif", color: "#121212", background: "transparent" }}
        />
        {search && (
          <button onClick={() => setSearch("")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex" }}>
            <X size={14} color="#9EA7B1" strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Contacts list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 0, marginBottom: 24 }}>
        {filtered.map((c, i) => {
          const isSelected = !!invited.find(m => m.id === c.id);
          const isFull     = invited.length >= maxM - 1 && !isSelected;
          return (
            <div key={c.id}>
              <button
                onClick={() => toggle(c)}
                disabled={isFull}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "12px 0",
                  background: "transparent", border: "none", cursor: isFull ? "not-allowed" : "pointer",
                  opacity: isFull ? 0.45 : 1, fontFamily: "'Montserrat', sans-serif",
                }}
              >
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#4361EE", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>{c.avatar}</span>
                </div>
                <div style={{ flex: 1, textAlign: "left" }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400, marginTop: 2 }}>{c.phone}</div>
                </div>
                <div style={{
                  width: 24, height: 24, borderRadius: "50%",
                  background: isSelected ? "#4361EE" : "transparent",
                  border: isSelected ? "none" : "2px solid #D1D5DB",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {isSelected && <Check size={13} color="#fff" strokeWidth={3} />}
                </div>
              </button>
              {i < filtered.length - 1 && <div style={{ height: 1, background: "#F5F5F5" }} />}
            </div>
          );
        })}
      </div>

      <button
        onClick={onNext}
        style={{
          width: "100%", background: "#4361EE", color: "#fff", borderRadius: 14, height: 50,
          fontWeight: 600, fontSize: 15, fontFamily: "'Montserrat', sans-serif",
          border: "none", cursor: "pointer", boxShadow: "0 4px 15px rgba(67,97,238,0.25)",
        }}
      >
        {invited.length === 0 ? "Skip — Create Group" : `Invite ${invited.length} Member${invited.length !== 1 ? "s" : ""}`}
      </button>
    </div>
  );
}

/* ─── Step 3: Success ────────────────────────────────── */
function Step3({ form, invited, onDone }: { form: FormData; invited: InvitedMember[]; onDone: () => void }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", textAlign: "center" }}>
      <div style={{ fontSize: 80, marginBottom: 8, lineHeight: 1 }}>🎈</div>
      <div style={{ fontSize: 24, marginBottom: 20, lineHeight: 1 }}>🎉</div>
      <div style={{ fontSize: 18, fontWeight: 600, color: "#121212", marginBottom: 8 }}>Group Created!</div>
      <div style={{ fontSize: 13, color: "#9EA7B1", fontWeight: 400, lineHeight: 1.6, marginBottom: 6 }}>
        <span style={{ color: "#121212", fontWeight: 600 }}>{form.name}</span> has been created successfully.
      </div>
      {invited.length > 0 && (
        <div style={{ fontSize: 13, color: "#9EA7B1", fontWeight: 400, marginBottom: 32 }}>
          Invitations sent to <span style={{ color: "#4361EE", fontWeight: 600 }}>{invited.length} member{invited.length !== 1 ? "s" : ""}</span>.
        </div>
      )}

      {/* Summary card */}
      <div style={{ width: "100%", background: "#F9FAFB", borderRadius: 16, padding: "16px 20px", marginBottom: 32, textAlign: "left" }}>
        {[
          { label: "Group Name",   value: form.name },
          { label: "Contribution", value: `₦${Number(form.amount).toLocaleString()} / ${form.frequency.toLowerCase()}` },
          { label: "Duration",     value: form.duration || "—" },
          { label: "Members",      value: `${form.maxMembers} slots` },
          { label: "Invited",      value: invited.length > 0 ? `${invited.length} sent` : "None yet" },
        ].map((r, i, a) => (
          <div key={r.label}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0" }}>
              <span style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 400 }}>{r.label}</span>
              <span style={{ fontSize: 13, color: "#121212", fontWeight: 600 }}>{r.value}</span>
            </div>
            {i < a.length - 1 && <div style={{ height: 1, background: "#F0F0F0" }} />}
          </div>
        ))}
      </div>

      <button
        onClick={onDone}
        style={{
          width: "100%", background: "#4361EE", color: "#fff", borderRadius: 14, height: 50,
          fontWeight: 600, fontSize: 15, fontFamily: "'Montserrat', sans-serif",
          border: "none", cursor: "pointer", boxShadow: "0 4px 15px rgba(67,97,238,0.25)",
        }}
      >
        View My Groups
      </button>
    </div>
  );
}

/* ─── Main Create Screen ─────────────────────────────── */
export function CreateGroupScreen() {
  const navigate = useNavigate();
  const [step, setStep]       = useState<1 | 2 | 3>(1);
  const [invited, setInvited] = useState<InvitedMember[]>([]);
  const [form, setForm]       = useState<FormData>({
    name: "", amount: "", frequency: "Monthly",
    duration: "", maxMembers: "", startDate: "", description: "",
  });

  const STEP_LABELS = ["Group Setup", "Invite Members", "Done"];

  if (step === 3) {
    return (
      <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>
        <BgHeader>
          <div style={{ paddingTop: 52, paddingBottom: 48, paddingLeft: 20, paddingRight: 20 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
              <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>Create Group</span>
            </div>
            {/* Step indicators */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0 }}>
              {STEP_LABELS.map((label, i) => (
                <div key={label} style={{ display: "flex", alignItems: "center" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                    <StepDot n={i + 1} active={step === i + 1} done={step > i + 1} />
                    <span style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{label}</span>
                  </div>
                  {i < STEP_LABELS.length - 1 && (
                    <div style={{ width: 40, height: 1, background: "rgba(255,255,255,0.3)", marginBottom: 14 }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </BgHeader>
        <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, flex: 1, zIndex: 10, display: "flex", flexDirection: "column" }}>
          <Step3 form={form} invited={invited} onDone={() => navigate("/chit-fund")} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 48, paddingLeft: 20, paddingRight: 20 }}>
          {/* Nav */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <button
              onClick={() => step === 1 ? navigate("/chit-fund") : setStep(1)}
              style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
            >
              <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            </button>
            <span style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>Create Group</span>
            <div style={{ width: 34 }} />
          </div>

          {/* Step indicators */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0 }}>
            {STEP_LABELS.map((label, i) => (
              <div key={label} style={{ display: "flex", alignItems: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                  <StepDot n={i + 1} active={step === i + 1} done={step > i + 1} />
                  <span style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{label}</span>
                </div>
                {i < STEP_LABELS.length - 1 && (
                  <div style={{ width: 40, height: 1, background: "rgba(255,255,255,0.3)", marginBottom: 14 }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </BgHeader>

      {/* White sheet */}
      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, flex: 1, overflowY: "auto", zIndex: 10, position: "relative", paddingBottom: 20 }}>
        {step === 1 && (
          <Step1 form={form} setForm={setForm} onNext={() => setStep(2)} />
        )}
        {step === 2 && (
          <Step2
            form={form}
            invited={invited}
            setInvited={setInvited}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
      </div>
    </div>
  );
}