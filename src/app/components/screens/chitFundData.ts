export interface AjoGroup {
  id: string;
  name: string;
  amount: number;
  frequency: "Monthly" | "Weekly" | "Bi-weekly";
  totalMembers: number;
  filledSlots: number;
  nextPayout: string;
  nextPayoutName: string;
  mySlot: number;
  status: "active" | "completed";
  totalBalance: number;
  admin: string;
  isAdmin: boolean;
  startDate: string;
  duration: string;
  description?: string;
}

export interface AjoMember {
  id: string;
  name: string;
  slot: number;
  paid: boolean;
  amount: string;
  avatar: string;
  isOpen?: boolean;
}

export interface AjoTransaction {
  id: string;
  type: "contribution" | "payout" | "request";
  amount: number;
  from: string;
  to?: string;
  date: string;
  status: "completed" | "pending" | "failed";
  note?: string;
}

export const GROUPS_DATA: AjoGroup[] = [
  {
    id: "ajo-001",
    name: "Moore Ajo Group #1",
    amount: 10000,
    frequency: "Monthly",
    totalMembers: 6,
    filledSlots: 6,
    nextPayout: "15 Mar 2026",
    nextPayoutName: "Timothy C.",
    mySlot: 1,
    status: "active",
    totalBalance: 50000,
    admin: "Oluwabunmi A.",
    isAdmin: false,
    startDate: "Jan 2026",
    duration: "6 months",
    description: "A trusted savings circle for friends and colleagues",
  },
  {
    id: "ajo-002",
    name: "Lagos Savings Circle",
    amount: 25000,
    frequency: "Monthly",
    totalMembers: 10,
    filledSlots: 7,
    nextPayout: "22 Mar 2026",
    nextPayoutName: "Adaeze N.",
    mySlot: 3,
    status: "active",
    totalBalance: 175000,
    admin: "Timothy C.",
    isAdmin: true,
    startDate: "Feb 2026",
    duration: "10 months",
    description: "Monthly savings for Lagos business network members",
  },
  {
    id: "ajo-003",
    name: "Family Ajo Pool",
    amount: 5000,
    frequency: "Weekly",
    totalMembers: 8,
    filledSlots: 5,
    nextPayout: "18 Mar 2026",
    nextPayoutName: "Funke O.",
    mySlot: 5,
    status: "active",
    totalBalance: 25000,
    admin: "Funke O.",
    isAdmin: false,
    startDate: "Mar 2026",
    duration: "8 weeks",
    description: "Weekly family savings pool",
  },
  {
    id: "ajo-004",
    name: "2025 Office Pool",
    amount: 15000,
    frequency: "Monthly",
    totalMembers: 5,
    filledSlots: 5,
    nextPayout: "—",
    nextPayoutName: "—",
    mySlot: 3,
    status: "completed",
    totalBalance: 75000,
    admin: "Timothy C.",
    isAdmin: false,
    startDate: "Jan 2025",
    duration: "5 months",
    description: "Completed office savings round from last year",
  },
  {
    id: "ajo-005",
    name: "Abuja Friends Circle",
    amount: 20000,
    frequency: "Monthly",
    totalMembers: 6,
    filledSlots: 6,
    nextPayout: "—",
    nextPayoutName: "—",
    mySlot: 2,
    status: "completed",
    totalBalance: 120000,
    admin: "Ngozi E.",
    isAdmin: false,
    startDate: "Jul 2025",
    duration: "6 months",
    description: "Friends savings group — all payouts completed",
  },
];

export const MEMBERS_BY_GROUP: Record<string, AjoMember[]> = {
  "ajo-001": [
    { id: "m1", name: "Oluwabunmi A.", slot: 1, paid: true,  amount: "₦10,000", avatar: "OA" },
    { id: "m2", name: "Timothy C.",    slot: 2, paid: true,  amount: "₦10,000", avatar: "TC" },
    { id: "m3", name: "Ngozi E.",      slot: 3, paid: true,  amount: "₦10,000", avatar: "NE" },
    { id: "m4", name: "Emeka B.",      slot: 4, paid: false, amount: "₦10,000", avatar: "EB" },
    { id: "m5", name: "Adewale S.",    slot: 5, paid: true,  amount: "₦10,000", avatar: "AS" },
    { id: "m6", name: "Funke O.",      slot: 6, paid: false, amount: "₦10,000", avatar: "FO" },
  ],
  "ajo-002": [
    { id: "m1",  name: "Timothy C.",    slot: 1,  paid: true,  amount: "₦25,000", avatar: "TC" },
    { id: "m2",  name: "Blessing O.",   slot: 2,  paid: true,  amount: "₦25,000", avatar: "BO" },
    { id: "m3",  name: "Adaeze N.",     slot: 3,  paid: false, amount: "₦25,000", avatar: "AN" },
    { id: "m4",  name: "Chidi U.",      slot: 4,  paid: true,  amount: "₦25,000", avatar: "CU" },
    { id: "m5",  name: "Yemi A.",       slot: 5,  paid: false, amount: "₦25,000", avatar: "YA" },
    { id: "m6",  name: "Sade K.",       slot: 6,  paid: true,  amount: "₦25,000", avatar: "SK" },
    { id: "m7",  name: "Emeka I.",      slot: 7,  paid: true,  amount: "₦25,000", avatar: "EI" },
    { id: "m8",  name: "(Open Slot)",   slot: 8,  paid: false, amount: "₦25,000", avatar: "--", isOpen: true },
    { id: "m9",  name: "(Open Slot)",   slot: 9,  paid: false, amount: "₦25,000", avatar: "--", isOpen: true },
    { id: "m10", name: "(Open Slot)",   slot: 10, paid: false, amount: "₦25,000", avatar: "--", isOpen: true },
  ],
  "ajo-003": [
    { id: "m1", name: "Funke O.",     slot: 1, paid: true,  amount: "₦5,000", avatar: "FO" },
    { id: "m2", name: "Tunde A.",     slot: 2, paid: true,  amount: "₦5,000", avatar: "TA" },
    { id: "m3", name: "Ngozi E.",     slot: 3, paid: false, amount: "₦5,000", avatar: "NE" },
    { id: "m4", name: "Musa B.",      slot: 4, paid: true,  amount: "₦5,000", avatar: "MB" },
    { id: "m5", name: "Timothy C.",   slot: 5, paid: true,  amount: "₦5,000", avatar: "TC" },
    { id: "m6", name: "(Open Slot)",  slot: 6, paid: false, amount: "₦5,000", avatar: "--", isOpen: true },
    { id: "m7", name: "(Open Slot)",  slot: 7, paid: false, amount: "₦5,000", avatar: "--", isOpen: true },
    { id: "m8", name: "(Open Slot)",  slot: 8, paid: false, amount: "₦5,000", avatar: "--", isOpen: true },
  ],
};

export const TRANSACTIONS_BY_GROUP: Record<string, AjoTransaction[]> = {
  "ajo-001": [
    { id: "t1", type: "contribution", amount: 10000, from: "Timothy C.",    date: "11 Mar 2026", status: "completed" },
    { id: "t2", type: "payout",       amount: 60000, from: "Group Pool",    to: "Oluwabunmi A.", date: "1 Mar 2026",  status: "completed" },
    { id: "t3", type: "contribution", amount: 10000, from: "Adewale S.",    date: "28 Feb 2026", status: "completed" },
    { id: "t4", type: "contribution", amount: 10000, from: "Ngozi E.",      date: "28 Feb 2026", status: "completed" },
    { id: "t5", type: "request",      amount: 10000, from: "Timothy C.",    to:   "Emeka B.",    date: "10 Mar 2026", status: "pending",   note: "Monthly contribution reminder" },
    { id: "t6", type: "contribution", amount: 10000, from: "Oluwabunmi A.", date: "27 Feb 2026", status: "completed" },
  ],
  "ajo-002": [
    { id: "t1", type: "contribution", amount: 25000,  from: "Timothy C.",   date: "10 Mar 2026", status: "completed" },
    { id: "t2", type: "contribution", amount: 25000,  from: "Blessing O.",  date: "10 Mar 2026", status: "completed" },
    { id: "t3", type: "contribution", amount: 25000,  from: "Chidi U.",     date: "10 Mar 2026", status: "completed" },
    { id: "t4", type: "payout",       amount: 175000, from: "Group Pool",   to:   "Emeka I.",    date: "1 Mar 2026",  status: "completed" },
    { id: "t5", type: "contribution", amount: 25000,  from: "Sade K.",      date: "9 Mar 2026",  status: "completed" },
  ],
  "ajo-003": [
    { id: "t1", type: "contribution", amount: 5000,  from: "Timothy C.", date: "10 Mar 2026", status: "completed" },
    { id: "t2", type: "contribution", amount: 5000,  from: "Funke O.",   date: "9 Mar 2026",  status: "completed" },
    { id: "t3", type: "contribution", amount: 5000,  from: "Tunde A.",   date: "9 Mar 2026",  status: "completed" },
    { id: "t4", type: "payout",       amount: 25000, from: "Group Pool", to:   "Musa B.",     date: "5 Mar 2026",  status: "completed" },
  ],
};