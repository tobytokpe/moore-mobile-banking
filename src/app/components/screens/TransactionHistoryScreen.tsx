import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, Search, SlidersHorizontal,
  ArrowDownLeft, ArrowUpRight, X,
} from "lucide-react";
import { BgHeader } from "../BgHeader";
import { useBackground } from "../../contexts/BackgroundContext";

type TxType = "credit" | "debit";
type FilterTab = "All" | "Credits" | "Debits";

interface Transaction {
  id: number;
  name: string;
  category: string;
  date: string;
  month: string;
  amount: string;
  rawAmount: number;
  type: TxType;
  initials: string;
  color: string;
}

const ALL_TRANSACTIONS: Transaction[] = [
  // September 2023
  { id: 1,  name: "Timothy Campbell",    category: "Transfer",     date: "12 Sep 2023", month: "September 2023", amount: "+₦150,000.00", rawAmount: 150000, type: "credit", initials: "TC", color: "#4361EE" },
  { id: 2,  name: "Airtime Purchase",    category: "Bills",        date: "11 Sep 2023", month: "September 2023", amount: "-₦2,000.00",   rawAmount:   2000, type: "debit",  initials: "AT", color: "#4361EE" },
  { id: 3,  name: "Electricity Bill",    category: "Bills",        date: "10 Sep 2023", month: "September 2023", amount: "-₦8,500.00",   rawAmount:   8500, type: "debit",  initials: "EB", color: "#4361EE" },
  { id: 4,  name: "Salary Credit",       category: "Income",       date: "09 Sep 2023", month: "September 2023", amount: "+₦320,000.00", rawAmount: 320000, type: "credit", initials: "SC", color: "#4361EE" },
  { id: 5,  name: "Shoprite Purchase",   category: "Shopping",     date: "08 Sep 2023", month: "September 2023", amount: "-₦14,300.00",  rawAmount:  14300, type: "debit",  initials: "SH", color: "#4361EE" },
  { id: 6,  name: "Netflix",             category: "Subscription", date: "07 Sep 2023", month: "September 2023", amount: "-₦4,600.00",   rawAmount:   4600, type: "debit",  initials: "NF", color: "#4361EE" },
  { id: 7,  name: "Moore Rewards",       category: "Rewards",      date: "05 Sep 2023", month: "September 2023", amount: "+₦1,250.00",   rawAmount:   1250, type: "credit", initials: "MR", color: "#4361EE" },
  { id: 8,  name: "Chidinma Okafor",     category: "Transfer",     date: "03 Sep 2023", month: "September 2023", amount: "-₦50,000.00",  rawAmount:  50000, type: "debit",  initials: "CO", color: "#4361EE" },
  // August 2023
  { id: 9,  name: "Emeka Nwosu",         category: "Transfer",     date: "28 Aug 2023", month: "August 2023",    amount: "+₦75,000.00",  rawAmount:  75000, type: "credit", initials: "EN", color: "#4361EE" },
  { id: 10, name: "DSTV Subscription",   category: "Bills",        date: "25 Aug 2023", month: "August 2023",    amount: "-₦21,000.00",  rawAmount:  21000, type: "debit",  initials: "DS", color: "#4361EE" },
  { id: 11, name: "Salary Credit",       category: "Income",       date: "09 Aug 2023", month: "August 2023",    amount: "+₦320,000.00", rawAmount: 320000, type: "credit", initials: "SC", color: "#4361EE" },
  { id: 12, name: "Data Bundle",         category: "Bills",        date: "08 Aug 2023", month: "August 2023",    amount: "-₦5,000.00",   rawAmount:   5000, type: "debit",  initials: "DB", color: "#4361EE" },
  { id: 13, name: "Ajo Group Payout",    category: "Savings",      date: "05 Aug 2023", month: "August 2023",    amount: "+₦200,000.00", rawAmount: 200000, type: "credit", initials: "AJ", color: "#4361EE" },
  { id: 14, name: "Fuel Purchase",       category: "Transport",    date: "02 Aug 2023", month: "August 2023",    amount: "-₦18,000.00",  rawAmount:  18000, type: "debit",  initials: "FP", color: "#4361EE" },
  // July 2023
  { id: 15, name: "Tunde Bakare",        category: "Transfer",     date: "29 Jul 2023", month: "July 2023",      amount: "+₦30,000.00",  rawAmount:  30000, type: "credit", initials: "TB", color: "#4361EE" },
  { id: 16, name: "Salary Credit",       category: "Income",       date: "09 Jul 2023", month: "July 2023",      amount: "+₦320,000.00", rawAmount: 320000, type: "credit", initials: "SC", color: "#4361EE" },
  { id: 17, name: "Restaurant",          category: "Food",         date: "14 Jul 2023", month: "July 2023",      amount: "-₦9,800.00",   rawAmount:   9800, type: "debit",  initials: "RT", color: "#4361EE" },
  { id: 18, name: "Konga Online",        category: "Shopping",     date: "10 Jul 2023", month: "July 2023",      amount: "-₦32,500.00",  rawAmount:  32500, type: "debit",  initials: "KO", color: "#4361EE" },
];

const FILTER_TABS: FilterTab[] = ["All", "Credits", "Debits"];

const CATEGORY_COLORS: Record<string, string> = {
  Transfer:     "#4361EE",
  Bills:        "#4361EE",
  Income:       "#4361EE",
  Shopping:     "#4361EE",
  Subscription: "#4361EE",
  Rewards:      "#4361EE",
  Savings:      "#4361EE",
  Transport:    "#4361EE",
  Food:         "#4361EE",
};

export function TransactionHistoryScreen() {
  const navigate = useNavigate();
  const { setSelectedTx } = useBackground();
  const [activeTab, setActiveTab]           = useState<FilterTab>("All");
  const [search, setSearch]                 = useState("");
  const [showFilter, setShowFilter]         = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(ALL_TRANSACTIONS.map(t => t.category)))],
    []
  );

  const filtered = useMemo(() => {
    return ALL_TRANSACTIONS.filter(tx => {
      const matchTab =
        activeTab === "All" ||
        (activeTab === "Credits" && tx.type === "credit") ||
        (activeTab === "Debits"  && tx.type === "debit");
      const q = search.toLowerCase();
      const matchSearch =
        tx.name.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q);
      const matchCategory =
        selectedCategory === "All" || tx.category === selectedCategory;
      return matchTab && matchSearch && matchCategory;
    });
  }, [activeTab, search, selectedCategory]);

  const grouped = useMemo(() => {
    const map: Record<string, Transaction[]> = {};
    filtered.forEach(tx => {
      if (!map[tx.month]) map[tx.month] = [];
      map[tx.month].push(tx);
    });
    return Object.entries(map);
  }, [filtered]);

  const totalCredit = filtered
    .filter(t => t.type === "credit")
    .reduce((s, t) => s + t.rawAmount, 0);
  const totalDebit = filtered
    .filter(t => t.type === "debit")
    .reduce((s, t) => s + t.rawAmount, 0);

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif", background: "#F7F8FC", minHeight: "100%", display: "flex", flexDirection: "column" }}>

      {/* ── Header ── */}
      <BgHeader>
        <div style={{ paddingTop: 52, paddingBottom: 48, paddingLeft: 20, paddingRight: 20 }}>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <button
              onClick={() => navigate("/more")}
              style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}
            >
              <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            </button>
            <span style={{ fontWeight: 600, fontSize: 18, color: "#fff", flex: 1 }}>Transaction History</span>
            <button
              onClick={() => setShowFilter(v => !v)}
              style={{ background: showFilter ? "#fff" : "rgba(255,255,255,0.15)", border: "none", borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}
            >
              <SlidersHorizontal size={24} color={showFilter ? "#3F46D6" : "#fff"} strokeWidth={2} />
            </button>
          </div>

          {/* Summary pills */}
          <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
            <div style={{ flex: 1, backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "10px 14px" }}>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.65)", fontWeight: 600, marginBottom: 3 }}>TOTAL CREDITS</div>
              <div style={{ fontSize: 13, color: "#4ADE80", fontWeight: 600 }}>+₦{totalCredit.toLocaleString()}</div>
            </div>
            <div style={{ flex: 1, backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, padding: "10px 14px" }}>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.65)", fontWeight: 600, marginBottom: 3 }}>TOTAL DEBITS</div>
              <div style={{ fontSize: 13, color: "#F87171", fontWeight: 600 }}>-₦{totalDebit.toLocaleString()}</div>
            </div>
          </div>

          {/* Search */}
          <div style={{ backdropFilter: "blur(25px)", WebkitBackdropFilter: "blur(25px)", background: "rgba(0,0,0,0.15)", border: "0.5px solid rgba(255,255,255,0.5)", borderRadius: 18, display: "flex", alignItems: "center", gap: 8, padding: "11px 14px" }}>
            <Search size={24} color="rgba(255,255,255,0.6)" strokeWidth={2} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search transactions..."
              style={{ flex: 1, border: "none", outline: "none", background: "transparent", color: "#fff", fontSize: 13, fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
            />
            {search.length > 0 && (
              <button onClick={() => setSearch("")} style={{ background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center" }}>
                <X size={24} color="rgba(255,255,255,0.7)" strokeWidth={2} />
              </button>
            )}
          </div>
        </div>
      </BgHeader>

      {/* ── Category filter drawer ── */}
      {showFilter && (
        <div style={{ background: "#fff", padding: "14px 20px", borderBottom: "1px solid #F0F0F0" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#9EA7B1", marginBottom: 10, letterSpacing: 0.5 }}>FILTER BY CATEGORY</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "6px 14px",
                  borderRadius: 20,
                  border: selectedCategory === cat ? "none" : "1px solid #E5E7EB",
                  background: selectedCategory === cat ? "#3F46D6" : "#F9FAFB",
                  color: selectedCategory === cat ? "#fff" : "#6B7280",
                  fontSize: 11,
                  fontWeight: 700,
                  fontFamily: "'Montserrat', sans-serif",
                  cursor: "pointer",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Type tabs ── */}
      <div style={{ background: "#fff", padding: "12px 20px", borderBottom: "1px solid #F0F0F0" }}>
        <div style={{ background: "#F4F6FF", borderRadius: 50, padding: 2, display: "flex", alignItems: "center" }}>
          {FILTER_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                flex: 1,
                height: 28,
                borderRadius: 25,
                fontSize: 12,
                fontWeight: 500,
                fontFamily: "'Montserrat', sans-serif",
                border: "none",
                cursor: "pointer",
                background: activeTab === tab ? "#fff" : "#F4F6FF",
                color: activeTab === tab ? "#3F46D6" : "#10315D",
                boxShadow: activeTab === tab ? "0px 1px 2px 0px rgba(0,0,0,0.16)" : "none",
                transition: "all 0.2s",
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ── Transaction list ── */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px 100px" }}>
        {grouped.length === 0 ? (
          <div style={{ textAlign: "center", marginTop: 60 }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>🔍</div>
            <div style={{ fontWeight: 600, fontSize: 14, color: "#121212", marginBottom: 6 }}>No transactions found</div>
            <div style={{ fontSize: 12, color: "#9EA7B1", fontWeight: 500 }}>Try adjusting your search or filters</div>
          </div>
        ) : (
          grouped.map(([month, txs]) => (
            <div key={month} style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#9EA7B1", marginBottom: 10, letterSpacing: 0.5 }}>
                {month.toUpperCase()}
              </div>

              <div style={{ background: "#fff", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.05)", border: "1px solid #F0F0F0" }}>
                {txs.map((tx, i) => {
                  const catColor = CATEGORY_COLORS[tx.category] ?? "#9EA7B1";
                  return (
                    <div key={tx.id}>
                      <div
                        onClick={() => setSelectedTx({
                          id: tx.id,
                          name: tx.name,
                          amount: tx.amount,
                          type: tx.type,
                          category: tx.category,
                          date: tx.date,
                          initials: tx.initials,
                          color: tx.color,
                        })}
                        style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 14px", cursor: "pointer" }}
                      >

                        {/* Avatar + direction badge */}
                        <div style={{ position: "relative", flexShrink: 0 }}>
                          <div style={{ width: 44, height: 44, borderRadius: "50%", background: tx.color + "18", border: `1.5px solid ${tx.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <span style={{ color: tx.color, fontWeight: 600, fontSize: 13 }}>{tx.initials}</span>
                          </div>
                          <div style={{ position: "absolute", bottom: -1, right: -1, width: 16, height: 16, borderRadius: "50%", background: tx.type === "credit" ? "#DCFCE7" : "#FEE2E2", display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid #fff" }}>
                            {tx.type === "credit"
                              ? <ArrowDownLeft size={9} color="#16a34a" strokeWidth={2.5} />
                              : <ArrowUpRight  size={9} color="#EF4444" strokeWidth={2.5} />
                            }
                          </div>
                        </div>

                        {/* Name + category + date */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 600, fontSize: 13, color: "#121212", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {tx.name}
                          </div>
                          <div style={{ marginTop: 3 }}>
                            <span style={{ fontSize: 10, color: "#C4C9D4", fontWeight: 500 }}>{tx.date}</span>
                          </div>
                        </div>

                        {/* Amount */}
                        <span style={{ fontWeight: 600, fontSize: 13, color: tx.type === "credit" ? "#16a34a" : "#EF4444", flexShrink: 0 }}>
                          {tx.amount}
                        </span>
                      </div>

                      {i < txs.length - 1 && (
                        <div style={{ height: 1, background: "#F5F7FA", marginLeft: 70 }} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}