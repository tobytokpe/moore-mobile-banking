import React, { useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft, Copy, Share2, TrendingUp, TrendingDown,
  Percent, UserPlus, Zap, ArrowDownLeft, Trophy,
  CheckCircle, Users, DollarSign, Gift, Star,
  Repeat, CreditCard, Smartphone, ShoppingBag,
  Search, SlidersHorizontal, BarChart2, Percent as PercentIcon,
} from "lucide-react";
import { BgHeader } from "../BgHeader";
import { OFFERS } from "./RewardsScreen";

const P = "#4361EE"; // primary
const PL = "#4361EE18"; // primary light bg
const PB = "#4361EE30"; // primary border

/* ─── Shared pill tab bar ─── */
type Tab = "overview" | "offers" | "activity" | "referrals";

function TabBar({ tabs, active, onChange }: { tabs: Tab[]; active: Tab; onChange: (t: Tab) => void }) {
  const labels: Record<Tab, string> = { overview: "Overview", offers: "Offers", activity: "Activity", referrals: "Referrals" };
  return (
    <div style={{ background: "#F4F6FF", borderRadius: 50, padding: 2, display: "flex", alignItems: "center", marginBottom: 22 }}>
      {tabs.map((t) => (
        <button
          key={t}
          onClick={() => onChange(t)}
          style={{
            flex: 1, height: 30, borderRadius: 25, fontSize: 12, fontWeight: 500,
            fontFamily: "'Montserrat', sans-serif", border: "none", cursor: "pointer",
            background: active === t ? "#fff" : "#F4F6FF",
            color: active === t ? P : "#10315D",
            boxShadow: active === t ? "0px 1px 2px 0px rgba(0,0,0,0.16)" : "none",
            transition: "all 0.2s",
          }}
        >
          {labels[t]}
        </button>
      ))}
    </div>
  );
}

/* ─── "How it works" step ─── */
function HowStep({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 18 }}>
      <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#F0F3FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 2 }}>{title}</div>
        <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500, lineHeight: 1.5 }}>{desc}</div>
      </div>
    </div>
  );
}

/* ─── Rule item ─── */
function Rule({ text }: { text: string }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
      <div style={{ marginTop: 2, flexShrink: 0 }}>
        <CheckCircle size={13} color={P} strokeWidth={2} />
      </div>
      <span style={{ fontSize: 11, color: "#424242", fontWeight: 500, lineHeight: 1.5 }}>{text}</span>
    </div>
  );
}

/* ─── Activity row ─── */
function ActivityRow({ icon, name, sub, amount, positive }: { icon: React.ReactNode; name: string; sub: string; amount: string; positive: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 0" }}>
      <div style={{ width: 42, height: 42, borderRadius: "50%", background: positive ? "#DCFCE7" : "#FEE2E2", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</div>
        <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500, marginTop: 2 }}>{sub}</div>
      </div>
      <span style={{ fontWeight: 600, fontSize: 13, color: positive ? "#16a34a" : "#EF4444", flexShrink: 0 }}>{amount}</span>
    </div>
  );
}

/* ─── Divider ─── */
const Div = () => <div style={{ height: 1, background: "#F5F5F5" }} />;

/* ─── Generic activity list with search ─── */
function GenericActivityList({ items }: { items: { name: string; sub: string; amount: string; positive: boolean }[] }) {
  const [q, setQ] = useState("");
  const filtered = items.filter(it => it.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: "#F4F6FF", borderRadius: 12, padding: "0 12px", height: 40 }}>
          <Search size={14} color="#9EA7B1" strokeWidth={2} />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search transactions"
            style={{ flex: 1, border: "none", background: "transparent", fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "#121212", outline: "none" }}
          />
        </div>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: "#F4F6FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <SlidersHorizontal size={15} color="#9EA7B1" strokeWidth={2} />
        </div>
      </div>
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 0", color: "#9EA7B1", fontSize: 12, fontWeight: 500 }}>No transactions found</div>
      ) : (
        filtered.map((item, i) => (
          <div key={i}>
            <ActivityRow
              icon={item.positive
                ? <TrendingUp size={24} color="#16a34a" strokeWidth={2} />
                : <TrendingDown size={24} color="#EF4444" strokeWidth={2} />
              }
              name={item.name} sub={item.sub} amount={item.amount} positive={item.positive}
            />
            {i < filtered.length - 1 && <Div />}
          </div>
        ))
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   CASHBACK
══════════════════════════════════════════════════════════════ */
function CashbackOverview() {
  return (
    <div>
      <div style={{ background: "#F0F3FF", borderRadius: 16, padding: "16px 16px 12px", marginBottom: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: PL, border: `1.5px solid ${PB}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Percent size={18} color={P} strokeWidth={1.8} />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: "#121212" }}>Cashback Programme</div>
            <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500 }}>Earn on every eligible spend</div>
          </div>
        </div>
        <div style={{ display: "flex" }}>
          {[{ v: "2%", l: "Transfers" }, { v: "1.5%", l: "Bills" }, { v: "3%", l: "Shopping" }].map((s, i) => (
            <div key={s.l} style={{ flex: 1, textAlign: "center", borderRight: i < 2 ? "1px solid #DDE3FF" : "none" }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: P }}>{s.v}</div>
              <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 14 }}>How it works</div>
      <HowStep icon={<CreditCard size={16} color={P} strokeWidth={1.8} />} title="Spend with Moore" desc="Use your Moore account or debit card to make payments, transfers, and bill payments." />
      <HowStep icon={<Percent size={16} color={P} strokeWidth={1.8} />} title="Earn cashback automatically" desc="A percentage of every eligible transaction is credited back to your Rewards wallet." />
      <HowStep icon={<DollarSign size={16} color={P} strokeWidth={1.8} />} title="Withdraw anytime" desc="Accumulated cashback can be withdrawn to your main wallet whenever you like." />

      <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 10, marginTop: 6 }}>Rules & eligibility</div>
      <Rule text="Cashback is credited within 24 hours of a qualifying transaction." />
      <Rule text="Minimum transaction amount of ₦500 qualifies for cashback." />
      <Rule text="Cashback is not earned on peer-to-peer transfers to non-Moore users." />
      <Rule text="Moore reserves the right to reverse cashback on reversed transactions." />
    </div>
  );
}

function CashbackOffers() {
  const offers = [
    { id: 1, title: "Double Cashback Weekend", desc: "Earn 2× cashback on all bill payments this weekend", expiry: "Ends 12 Mar", icon: Zap },
    { id: 2, title: "Grocery Bonus", desc: "3% cashback on supermarket spends above ₦5,000", expiry: "Ends 31 Mar", icon: ShoppingBag },
    { id: 3, title: "Airtime Top-up Reward", desc: "Get ₦50 cashback on every airtime purchase above ₦500", expiry: "Ongoing", icon: Smartphone },
    { id: 4, title: "Transfer Boost", desc: "Earn 1.5% cashback on bank transfers during business hours", expiry: "Ends 20 Mar", icon: Repeat },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {offers.map((o, i) => {
        const Icon = o.icon;
        return (
          <div key={o.id}>
            <div style={{ display: "flex", gap: 12, padding: "14px 0", alignItems: "flex-start" }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: PL, border: `1.5px solid ${PB}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={20} color={P} strokeWidth={1.8} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>{o.title}</div>
                <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500, marginTop: 3, lineHeight: 1.5 }}>{o.desc}</div>
                <div style={{ marginTop: 6, display: "inline-block", background: PL, borderRadius: 6, padding: "2px 8px" }}>
                  <span style={{ fontSize: 9, fontWeight: 600, color: P }}>{o.expiry}</span>
                </div>
              </div>
            </div>
            {i < offers.length - 1 && <Div />}
          </div>
        );
      })}
    </div>
  );
}

function CashbackActivity() {
  return <GenericActivityList items={[
    { name: "Electricity Bill",   sub: "09 Mar 2026", amount: "+₦170", positive: true },
    { name: "Grocery Purchase",   sub: "08 Mar 2026", amount: "+₦450", positive: true },
    { name: "Cashback Withdrawn", sub: "05 Mar 2026", amount: "-₦500", positive: false },
    { name: "Airtime Top-up",     sub: "02 Mar 2026", amount: "+₦50",  positive: true },
    { name: "Bank Transfer",      sub: "28 Feb 2026", amount: "+₦120", positive: true },
    { name: "Cashback Withdrawn", sub: "20 Feb 2026", amount: "-₦300", positive: false },
  ]} />;
}

/* ══════════════════════════════════════════════════════════════
   REFER & EARN
══════════════════════════════════════════════════════════════ */
function ReferOverview() {
  return (
    <div>
      <div style={{ borderRadius: 16, marginBottom: 22, height: 150, background: `linear-gradient(135deg,${PL},#F0F3FF)`, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${PB}` }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 4 }}>🎉</div>
          <div style={{ fontWeight: 600, fontSize: 14, color: P }}>Earn ₦500 per friend</div>
          <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500 }}>Unlimited referrals, unlimited earnings</div>
        </div>
      </div>

      <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 14 }}>How it works</div>
      <HowStep icon={<Share2 size={16} color={P} strokeWidth={1.8} />} title="Share your link" desc="Share your unique referral link or code with friends, family, or followers." />
      <HowStep icon={<Users size={16} color={P} strokeWidth={1.8} />} title="They join & transact" desc="Your friend signs up and completes their first qualifying transaction on Moore." />
      <HowStep icon={<DollarSign size={16} color={P} strokeWidth={1.8} />} title="Earn ₦500 instantly" desc="₦500 is credited to your Rewards wallet as soon as your referral transacts." />

      <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 10, marginTop: 6 }}>Rules & eligibility</div>
      <Rule text="Referee must be a new Moore customer (never registered before)." />
      <Rule text="Reward is credited after referee completes first transaction of ₦1,000 or more." />
      <Rule text="There is no cap on the number of friends you can refer." />
      <Rule text="Self-referrals and duplicate accounts are not eligible." />

      <div style={{ marginTop: 20, fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 12 }}>Start Referring</div>
      <div style={{ display: "flex", gap: 10 }}>
        <button style={{ flex: 1, height: 44, borderRadius: 12, border: `1.5px solid ${P}`, background: "#fff", fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 13, color: P, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <Copy size={14} color={P} strokeWidth={2} /> Copy link
        </button>
        <button style={{ flex: 1, height: 44, borderRadius: 12, border: "none", background: P, fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 13, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <Share2 size={14} color="#fff" strokeWidth={2} /> Share
        </button>
      </div>
    </div>
  );
}

function ReferActivity() {
  const referrals = [
    { name: "Adaeze Okonkwo", sub: "Joined 05 Mar 2026 · 3 Transactions", amount: "+₦500", positive: true },
    { name: "Emeka Chukwu",   sub: "Joined 01 Mar 2026 · 7 Transactions", amount: "+₦500", positive: true },
    { name: "Funmi Lawal",    sub: "Joined 20 Feb 2026 · 12 Transactions", amount: "+₦500", positive: true },
    { name: "Bola Adeyemi",   sub: "Joined 14 Feb 2026 · 5 Transactions", amount: "+₦500", positive: true },
    { name: "Tunde Abiodun",  sub: "Joined 02 Feb 2026 · 22 Transactions", amount: "+₦500", positive: true },
  ];
  return (
    <div>
      <div style={{ background: PL, borderRadius: 12, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: 13, color: "#121212" }}>Total Referrals</div>
          <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500 }}>5 friends joined</div>
        </div>
        <div style={{ fontWeight: 600, fontSize: 18, color: P }}>₦2,500</div>
      </div>
      {referrals.map((r, i) => (
        <div key={i}>
          <ActivityRow icon={<Users size={17} color={P} strokeWidth={2} />} name={r.name} sub={r.sub} amount={r.amount} positive={r.positive} />
          {i < referrals.length - 1 && <Div />}
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   TRANSACT & EARN
══════════════════════════════════════════════════════════════ */
function TransactOverview() {
  return (
    <div>
      <div style={{ background: "#F0F3FF", borderRadius: 16, padding: "16px", marginBottom: 22, border: `1px solid ${PB}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: PL, border: `1.5px solid ${PB}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Zap size={18} color={P} strokeWidth={1.8} />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: "#121212" }}>Transact & Earn Points</div>
            <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500 }}>5 pts per ₦1,000 transferred</div>
          </div>
        </div>
        <div style={{ display: "flex" }}>
          {[{ v: "5 pts", l: "Transfers" }, { v: "3 pts", l: "Bill Pay" }, { v: "10 pts", l: "First tx" }].map((s, i) => (
            <div key={s.l} style={{ flex: 1, textAlign: "center", borderRight: i < 2 ? "1px solid #DDE3FF" : "none" }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: P }}>{s.v}</div>
              <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 14 }}>How it works</div>
      <HowStep icon={<Repeat size={16} color={P} strokeWidth={1.8} />} title="Make transactions" desc="Transfer money, pay bills, or buy airtime using your Moore account." />
      <HowStep icon={<Star size={16} color={P} strokeWidth={1.8} />} title="Accumulate points" desc="Points are automatically added to your rewards balance after each qualifying transaction." />
      <HowStep icon={<Gift size={16} color={P} strokeWidth={1.8} />} title="Redeem for rewards" desc="Convert your points to naira, airtime, or exclusive Moore vouchers." />

      <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 10, marginTop: 6 }}>Rules & eligibility</div>
      <Rule text="Points are awarded on transfers of ₦500 and above." />
      <Rule text="Points expire after 12 months of account inactivity." />
      <Rule text="100 points = ₦100 naira equivalent when redeemed." />
      <Rule text="Points cannot be earned on reversed or failed transactions." />
    </div>
  );
}

function TransactActivity() {
  return <GenericActivityList items={[
    { name: "Transfer to Chidi", sub: "09 Mar 2026 · +15 pts", amount: "+₦75",  positive: true },
    { name: "DSTV Subscription", sub: "07 Mar 2026 · +6 pts",  amount: "+₦30",  positive: true },
    { name: "Transfer to Amaka", sub: "05 Mar 2026 · +10 pts", amount: "+₦50",  positive: true },
    { name: "Points Redeemed",   sub: "01 Mar 2026",            amount: "-₦200", positive: false },
    { name: "Airtime Purchase",  sub: "25 Feb 2026 · +3 pts",  amount: "+₦15",  positive: true },
  ]} />;
}

/* ══════════════════════════════════════════════════════════════
   RECEIVE & EARN
══════════════════════════════════════════════════════════════ */
function ReceiveOverview() {
  return (
    <div>
      <div style={{ background: "#F0F3FF", borderRadius: 16, padding: "16px", marginBottom: 22, border: `1px solid ${PB}` }}>
        <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 4 }}>Earn as money arrives</div>
        <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500, lineHeight: 1.5 }}>Every inbound transfer above ₦1,000 earns you reward points automatically. No action needed — just receive!</div>
      </div>

      <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 14 }}>How it works</div>
      <HowStep icon={<ArrowDownLeft size={16} color={P} strokeWidth={1.8} />} title="Receive money" desc="Receive transfers from any bank directly into your Moore wallet or account." />
      <HowStep icon={<Star size={16} color={P} strokeWidth={1.8} />} title="Points credited instantly" desc="3 reward points are credited per ₦1,000 received, processed in real time." />
      <HowStep icon={<Gift size={16} color={P} strokeWidth={1.8} />} title="Convert to cash" desc="Redeem accumulated points as naira directly into your Moore wallet." />

      <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 10, marginTop: 6 }}>Rules & eligibility</div>
      <Rule text="Only inbound transfers above ₦1,000 qualify." />
      <Rule text="Points are awarded per unique sender transaction, not cumulative batches." />
      <Rule text="Moore-to-Moore transfers also qualify for points." />
      <Rule text="Maximum of 500 points can be earned per day from inbound transfers." />
    </div>
  );
}

function ReceiveActivity() {
  return <GenericActivityList items={[
    { name: "From Temi Adeyinka", sub: "10 Mar 2026 · +9 pts",   amount: "+₦45",  positive: true },
    { name: "From Chukwu Emeka",  sub: "08 Mar 2026 · +15 pts",  amount: "+₦75",  positive: true },
    { name: "From Salary - GTB",  sub: "05 Mar 2026 · +150 pts", amount: "+₦750", positive: true },
    { name: "Points Redeemed",    sub: "01 Mar 2026",             amount: "-₦400", positive: false },
    { name: "From Bola Adeyemi",  sub: "24 Feb 2026 · +6 pts",   amount: "+₦30",  positive: true },
  ]} />;
}

/* ══════════════════════════════════════════════════════════════
   EARN MOORE  —  Revenue share from referred users' transactions
══════════════════════════════════════════════════════════════ */
function EarnMooreOverview() {
  return (
    <div>
      {/* Hero rate card */}
      <div style={{ background: "#F0F3FF", borderRadius: 16, padding: "20px 16px", marginBottom: 22, border: `1px solid ${PB}`, textAlign: "center" }}>
        <div style={{ width: 52, height: 52, borderRadius: "50%", background: PL, border: `1.5px solid ${PB}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
          <Trophy size={22} color={P} strokeWidth={1.8} />
        </div>
        <div style={{ fontWeight: 600, fontSize: 15, color: "#121212", marginBottom: 6 }}>Revenue Share Programme</div>
        <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500, lineHeight: 1.6, marginBottom: 16 }}>
          Refer friends to Moore, and earn a percentage of every transaction they make — forever. The more active your referrals, the more you earn.
        </div>
        {/* Rate pills */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          {[{ v: "0.5%", l: "per transfer" }, { v: "0.3%", l: "per bill pay" }, { v: "No cap", l: "on earnings" }].map((r, i) => (
            <div key={i} style={{ background: "#fff", border: `1px solid ${PB}`, borderRadius: 10, padding: "6px 10px", textAlign: "center" }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: P }}>{r.v}</div>
              <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500 }}>{r.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 14 }}>How it works</div>
      <HowStep icon={<Share2 size={16} color={P} strokeWidth={1.8} />} title="Share your referral link" desc="Share your unique Earn Moore link with friends, family, and your network." />
      <HowStep icon={<Users size={16} color={P} strokeWidth={1.8} />} title="They join & upgrade" desc="Your referral signs up for Moore and completes their account upgrade (KYC)." />
      <HowStep icon={<Repeat size={16} color={P} strokeWidth={1.8} />} title="They transact" desc="Every time your referral makes a transfer or bill payment, it generates revenue." />
      <HowStep icon={<BarChart2 size={16} color={P} strokeWidth={1.8} />} title="You earn a revenue share" desc="0.5% of every qualifying transaction by your referrals is credited to your Rewards wallet automatically." />

      <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", marginBottom: 10, marginTop: 6 }}>Rules & eligibility</div>
      <Rule text="Referral must complete KYC upgrade before revenue share begins." />
      <Rule text="Revenue share is earned on every qualifying transaction — there is no expiry." />
      <Rule text="You can refer unlimited friends — your earning potential is uncapped." />
      <Rule text="Revenue share is suspended if a referral account is flagged for fraud or closed." />
      <Rule text="Self-referrals and duplicate accounts are strictly ineligible." />

      <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
        <button style={{ flex: 1, height: 44, borderRadius: 12, border: `1.5px solid ${P}`, background: "#fff", fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 13, color: P, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <Copy size={14} color={P} strokeWidth={2} /> Copy link
        </button>
        <button style={{ flex: 1, height: 44, borderRadius: 12, border: "none", background: P, fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 13, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <Share2 size={14} color="#fff" strokeWidth={2} /> Share link
        </button>
      </div>
    </div>
  );
}

const EARN_MOORE_REFERRALS = [
  { name: "Adaeze Okonkwo",  joined: "05 Mar 2026", txCount: 34,  txVolume: "₦680,000",  earned: "₦3,400" },
  { name: "Emeka Chukwu",    joined: "01 Mar 2026", txCount: 21,  txVolume: "₦420,000",  earned: "₦2,100" },
  { name: "Funmi Lawal",     joined: "20 Feb 2026", txCount: 58,  txVolume: "₦1,160,000", earned: "₦5,800" },
  { name: "Bola Adeyemi",    joined: "14 Feb 2026", txCount: 12,  txVolume: "₦240,000",  earned: "₦1,200" },
  { name: "Tunde Abiodun",   joined: "02 Feb 2026", txCount: 89,  txVolume: "₦1,780,000", earned: "₦8,900" },
  { name: "Ngozi Eze",       joined: "15 Jan 2026", txCount: 43,  txVolume: "₦860,000",  earned: "₦4,300" },
];

function EarnMooreReferrals() {
  const [q, setQ] = useState("");
  const filtered = EARN_MOORE_REFERRALS.filter(r =>
    r.name.toLowerCase().includes(q.toLowerCase())
  );
  const totalEarned = "₦25,700";
  const totalTx = EARN_MOORE_REFERRALS.reduce((s, r) => s + r.txCount, 0);

  return (
    <div>
      {/* Summary card */}
      <div style={{ background: "#F0F3FF", borderRadius: 14, padding: "14px 16px", marginBottom: 16, border: `1px solid ${PB}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500, marginBottom: 2 }}>Total Revenue Earned</div>
            <div style={{ fontWeight: 600, fontSize: 22, color: P }}>{totalEarned}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500, marginBottom: 2 }}>Active Referrals</div>
            <div style={{ fontWeight: 600, fontSize: 22, color: "#121212" }}>{EARN_MOORE_REFERRALS.length}</div>
          </div>
        </div>
        <div style={{ height: 1, background: "#DDE3FF", margin: "12px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 500 }}>Total Transactions</div>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#121212" }}>{totalTx} transactions</div>
        </div>
      </div>

      {/* Search */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: "#F4F6FF", borderRadius: 12, padding: "0 12px", height: 40 }}>
          <Search size={14} color="#9EA7B1" strokeWidth={2} />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search referrals"
            style={{ flex: 1, border: "none", background: "transparent", fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "#121212", outline: "none" }}
          />
        </div>
      </div>

      {/* Referral rows */}
      {filtered.map((r, i) => (
        <div key={i}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 0" }}>
            {/* Avatar */}
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: PL, border: `1.5px solid ${PB}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ color: P, fontWeight: 600, fontSize: 13 }}>
                {r.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
              </span>
            </div>
            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.name}</div>
              <div style={{ fontSize: 10, color: "#9EA7B1", fontWeight: 500, marginTop: 2 }}>
                Joined {r.joined} · {r.txCount} txns · {r.txVolume}
              </div>
            </div>
            {/* Earned */}
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: "#16a34a" }}>{r.earned}</div>
              <div style={{ fontSize: 9, color: "#9EA7B1", fontWeight: 500 }}>earned</div>
            </div>
          </div>
          {i < filtered.length - 1 && <Div />}
        </div>
      ))}
    </div>
  );
}

function EarnMooreActivity() {
  return <GenericActivityList items={[
    { name: "Tunde Abiodun — Transfer",   sub: "10 Mar 2026 · 0.5% rev share", amount: "+₦250",  positive: true },
    { name: "Funmi Lawal — Bill Payment", sub: "10 Mar 2026 · 0.3% rev share", amount: "+₦90",   positive: true },
    { name: "Adaeze Okonkwo — Transfer",  sub: "09 Mar 2026 · 0.5% rev share", amount: "+₦175",  positive: true },
    { name: "Emeka Chukwu — Transfer",    sub: "08 Mar 2026 · 0.5% rev share", amount: "+₦300",  positive: true },
    { name: "Ngozi Eze — Bill Payment",   sub: "08 Mar 2026 · 0.3% rev share", amount: "+₦60",   positive: true },
    { name: "Bola Adeyemi — Transfer",    sub: "07 Mar 2026 · 0.5% rev share", amount: "+₦125",  positive: true },
    { name: "Revenue Withdrawn",          sub: "05 Mar 2026",                   amount: "-₦2,000", positive: false },
    { name: "Funmi Lawal — Transfer",     sub: "04 Mar 2026 · 0.5% rev share", amount: "+₦400",  positive: true },
    { name: "Tunde Abiodun — Transfer",   sub: "02 Mar 2026 · 0.5% rev share", amount: "+₦350",  positive: true },
  ]} />;
}

/* ══════════════════════════════════════════════════════════════
   MAIN DETAIL SCREEN
══════════════════════════════════════════════════════════════ */
const REWARD_META: Record<string, {
  tabs: Tab[];
  earned: string;
  badge: string;
  stats: { label: string; value: string }[];
}> = {
  "cashback":      { tabs: ["overview", "offers", "activity"], earned: "₦1,240.00", badge: "Up to 3% back", stats: [{ label: "This Month", value: "₦320" }, { label: "Lifetime", value: "₦1,240" }, { label: "Rate", value: "3%" }] },
  "refer-earn":    { tabs: ["overview", "activity"],           earned: "₦2,500.00", badge: "5 Friends",     stats: [{ label: "Referred", value: "5" }, { label: "Earned", value: "₦2,500" }, { label: "Pending", value: "2" }] },
  "transact-earn": { tabs: ["overview", "activity"],           earned: "₦240.00",   badge: "480 pts",       stats: [{ label: "Points", value: "480" }, { label: "Redeemed", value: "200" }, { label: "Value", value: "₦240" }] },
  "receive-earn":  { tabs: ["overview", "activity"],           earned: "₦900.00",   badge: "180 pts",       stats: [{ label: "Points", value: "180" }, { label: "Transfers", value: "12" }, { label: "Value", value: "₦900" }] },
  "earn-moore":    { tabs: ["overview", "referrals", "activity"], earned: "₦25,700.00", badge: "6 Referrals", stats: [{ label: "Referrals", value: "6" }, { label: "Tx Volume", value: "₦5.1M" }, { label: "Rev Share", value: "0.5%" }] },
};

export function RewardDetailScreen() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const offer = OFFERS.find(o => o.slug === slug);
  const meta  = slug ? REWARD_META[slug] : undefined;

  const [activeTab, setActiveTab] = useState<Tab>("overview");

  if (!offer || !meta) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: "'Montserrat', sans-serif" }}>
        <div style={{ textAlign: "center", color: "#9EA7B1" }}>Reward not found</div>
      </div>
    );
  }

  const Icon = offer.icon;

  function renderContent() {
    if (activeTab === "overview") {
      if (slug === "cashback")      return <CashbackOverview />;
      if (slug === "refer-earn")    return <ReferOverview />;
      if (slug === "transact-earn") return <TransactOverview />;
      if (slug === "receive-earn")  return <ReceiveOverview />;
      if (slug === "earn-moore")    return <EarnMooreOverview />;
    }
    if (activeTab === "offers")    return <CashbackOffers />;
    if (activeTab === "referrals") return <EarnMooreReferrals />;
    if (activeTab === "activity") {
      if (slug === "cashback")      return <CashbackActivity />;
      if (slug === "refer-earn")    return <ReferActivity />;
      if (slug === "transact-earn") return <TransactActivity />;
      if (slug === "receive-earn")  return <ReceiveActivity />;
      if (slug === "earn-moore")    return <EarnMooreActivity />;
    }
    return null;
  }

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 56, paddingLeft: 20, paddingRight: 20 }}>

          {/* Back + title */}
          <div style={{ display: "flex", alignItems: "center", marginBottom: 24 }}>
            <button
              onClick={() => navigate("/rewards")}
              style={{ background: "rgba(255,255,255,0.15)", border: "0.5px solid rgba(255,255,255,0.3)", borderRadius: 10, width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}
            >
              <ArrowLeft size={18} color="#fff" strokeWidth={2} />
            </button>
            <div style={{ flex: 1, textAlign: "center", fontWeight: 600, fontSize: 16, color: "#fff" }}>{offer.title}</div>
            <div style={{ width: 34 }} />
          </div>

          {/* Balance */}
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, fontWeight: 500, marginBottom: 4 }}>Total Earned</div>
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 30, marginBottom: 10, letterSpacing: -0.5 }}>{meta.earned}</div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "5px 14px" }}>
              <Star size={12} color="#FFD700" fill="#FFD700" />
              <span style={{ color: "#fff", fontSize: 11, fontWeight: 600 }}>{meta.badge}</span>
            </div>
          </div>

          {/* Stats frosted card */}
          <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "14px 8px", display: "flex" }}>
            {meta.stats.map((s, i) => (
              <div key={s.label} style={{ flex: 1, textAlign: "center", borderRight: i < meta.stats.length - 1 ? "1px solid rgba(255,255,255,0.15)" : "none" }}>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{s.value}</div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 10, fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </BgHeader>

      {/* White sheet */}
      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: -24, position: "relative", zIndex: 10, flex: 1, padding: "20px 20px 100px" }}>
        <TabBar tabs={meta.tabs} active={activeTab} onChange={t => setActiveTab(t)} />
        {renderContent()}
      </div>
    </div>
  );
}