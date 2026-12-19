import type {
  CalendarEvent,
  Contact,
  Conversation,
  Deal,
  Invoice,
  NotificationItem,
  TaskItem,
} from "@/core/types/crm";

export const INITIAL_DEALS: Deal[] = [
  { id: "d1", title: "Brand refresh retainer", company: "Bloom Studio", value: 12000, stage: "New", owner: "Mia", prob: "20%", tag: "Design" },
  { id: "d2", title: "Q3 campaign suite", company: "Pixel & Co", value: 18500, stage: "New", owner: "Olivia", prob: "25%", tag: "Marketing" },
  { id: "d3", title: "Fleet tracking module", company: "Orbit Logistics", value: 8000, stage: "New", owner: "Mia", prob: "30%", tag: "Logistics" },
  { id: "d4", title: "CRM onboarding", company: "Northstar", value: 32000, stage: "Contacted", owner: "Mia", prob: "40%", tag: "SaaS" },
  { id: "d5", title: "Media analytics pilot", company: "Starlight Media", value: 9000, stage: "Contacted", owner: "Henry", prob: "35%", tag: "Analytics" },
  { id: "d6", title: "Annual license renewal", company: "Acme Corp", value: 48000, stage: "Proposal", owner: "Mia", prob: "65%", tag: "Enterprise" },
  { id: "d7", title: "Data warehouse", company: "Cloudnine", value: 22000, stage: "Proposal", owner: "Olivia", prob: "60%", tag: "Cloud" },
  { id: "d8", title: "Enterprise expansion", company: "Zenith Labs", value: 75000, stage: "Negotiation", owner: "Mia", prob: "80%", tag: "Enterprise" },
  { id: "d9", title: "Research seats (50)", company: "Lumin Labs", value: 34000, stage: "Negotiation", owner: "Mia", prob: "85%", tag: "Seats" },
  { id: "d10", title: "Core banking dashboard", company: "Summit Bank", value: 60000, stage: "Won", owner: "Mia", prob: "100%", tag: "FinTech" },
  { id: "d11", title: "Store POS integration", company: "Greenleaf", value: 26000, stage: "Won", owner: "Henry", prob: "100%", tag: "Retail" },
  { id: "d12", title: "Mobile SDK rollout", company: "Nova Health", value: 15000, stage: "Won", owner: "Mia", prob: "100%", tag: "Mobile" },
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: "c1",
    name: "Olivia Martin",
    initials: "OM",
    role: "Head of Operations · Acme Corp",
    avatarColor: "from-violet-400 to-purple-500",
    unread: true,
    time: "10:42 AM",
    preview: "Our team meets on Thu to finalize...",
    messages: [
      { id: "m1", from: "them", text: "Hi Mia! Thanks for sending the updated annual license proposal yesterday.", time: "10:28 AM" },
      { id: "m2", from: "me", text: "Happy to help, Olivia! Let me know if the 50-seat tier covers your regional teams.", time: "10:34 AM" },
      { id: "m3", from: "them", text: "Our team meets on Thu to finalize the budget. Could you include the SSO add-on note?", time: "10:42 AM" },
    ],
  },
  {
    id: "c2",
    name: "Henry Walker",
    initials: "HW",
    role: "VP Engineering · Zenith Labs",
    avatarColor: "from-pink-400 to-rose-500",
    unread: true,
    time: "9:15 AM",
    preview: "Can you share the security SOC2...",
    messages: [
      { id: "m4", from: "them", text: "Can you share the security SOC2 summary before our procurement review?", time: "9:15 AM" },
    ],
  },
  {
    id: "c3",
    name: "Maya Patel",
    initials: "MP",
    role: "Founder · Bloom Studio",
    avatarColor: "from-amber-400 to-orange-400",
    unread: true,
    time: "Yesterday",
    preview: "Loving the claymorphic mockups!",
    messages: [
      { id: "m5", from: "them", text: "Loving the claymorphic mockups! We want to kick off next Monday.", time: "Yesterday" },
    ],
  },
  {
    id: "c4",
    name: "Lucas Chen",
    initials: "LC",
    role: "Director · Orbit Logistics",
    avatarColor: "from-sky-400 to-blue-500",
    unread: false,
    time: "Mon",
    preview: "Interested in the fleet module.",
    messages: [
      { id: "m6", from: "them", text: "Interested in the fleet tracking module for 120 vehicles.", time: "Mon" },
      { id: "m7", from: "me", text: "Great timing, Lucas! I added your deal to our pipeline and sent a demo slot.", time: "Mon" },
    ],
  },
];

export const INITIAL_CONTACTS: Contact[] = [
  { id: "ct1", name: "Olivia Martin", company: "Acme Corp", role: "Head of Operations", email: "olivia@acmecorp.io", value: "$48,000", status: "VIP", initials: "OM", color: "from-violet-400 to-purple-500" },
  { id: "ct2", name: "Henry Walker", company: "Zenith Labs", role: "VP Engineering", email: "henry@zenithlabs.ai", value: "$75,000", status: "VIP", initials: "HW", color: "from-pink-400 to-rose-500" },
  { id: "ct3", name: "Maya Patel", company: "Bloom Studio", role: "Founder", email: "maya@bloom.studio", value: "$12,000", status: "Lead", initials: "MP", color: "from-amber-400 to-orange-400" },
  { id: "ct4", name: "Lucas Chen", company: "Orbit Logistics", role: "Director", email: "lucas@orbitlog.co", value: "$19,000", status: "Lead", initials: "LC", color: "from-sky-400 to-blue-500" },
  { id: "ct5", name: "Clara Gomez", company: "Summit Bank", role: "Product Lead", email: "clara@summitbank.com", value: "$60,000", status: "Active", initials: "CG", color: "from-emerald-400 to-teal-500" },
  { id: "ct6", name: "Daniel Kim", company: "Greenleaf", role: "IT Manager", email: "daniel@greenleaf.shop", value: "$26,000", status: "Active", initials: "DK", color: "from-indigo-400 to-violet-500" },
];

export const INITIAL_INVOICES: Invoice[] = [
  { id: "INV-2041", client: "Summit Bank", date: "Dec 15, 2026", amount: 60000, status: "Paid" },
  { id: "INV-2042", client: "Greenleaf", date: "Dec 17, 2026", amount: 26000, status: "Paid" },
  { id: "INV-2043", client: "Acme Corp", date: "Dec 18, 2026", amount: 48000, status: "Pending" },
  { id: "INV-2044", client: "Cloudnine", date: "Dec 10, 2026", amount: 22000, status: "Overdue" },
  { id: "INV-2045", client: "Northstar", date: "Dec 19, 2026", amount: 32000, status: "Pending" },
];

export const INITIAL_TASKS: TaskItem[] = [
  { id: "t1", title: "Send SOC2 security summary to Henry Walker", due: "Today, 2:00 PM", done: false, tag: "High" },
  { id: "t2", title: "Prepare Thursday renewal deck for Acme Corp", due: "Tomorrow", done: false, tag: "Proposal" },
  { id: "t3", title: "Schedule Orbit Logistics fleet tracking demo", due: "Dec 21", done: false, tag: "Lead" },
  { id: "t4", title: "Follow up with Lumin Labs legal team", due: "Dec 22", done: false, tag: "Contract" },
  { id: "t5", title: "Celebrate Summit Bank dashboard go-live", due: "Done", done: true, tag: "Won" },
];

export const INITIAL_EVENTS: CalendarEvent[] = [
  { id: "e1", title: "Zenith Labs Procurement Sync", time: "10:30 AM – 11:15 AM", day: "Today", people: "Henry Walker, Mia", colorClass: "border-l-purple-400 bg-purple-50/60" },
  { id: "e2", title: "Acme Corp Renewal Dry-Run", time: "1:30 PM – 2:15 PM", day: "Today", people: "Olivia Martin, Mia", colorClass: "border-l-pink-400 bg-pink-50/60" },
  { id: "e3", title: "Weekly Pipeline Standup", time: "4:00 PM – 4:30 PM", day: "Today", people: "Sales Team (6)", colorClass: "border-l-amber-400 bg-amber-50/60" },
  { id: "e4", title: "Orbit Logistics Discovery Call", time: "11:00 AM – 11:45 AM", day: "Tomorrow", people: "Lucas Chen, Mia", colorClass: "border-l-sky-400 bg-sky-50/60" },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: "n1", title: "New lead — Orbit Logistics", time: "2m ago", read: false, href: "/deals" },
  { id: "n2", title: "Olivia Martin sent a message", time: "14m ago", read: false, href: "/inbox" },
  { id: "n3", title: "Invoice #INV-2041 marked paid", time: "1h ago", read: false, href: "/invoices" },
  { id: "n4", title: "Meeting: Zenith Labs in 30m", time: "2h ago", read: false, href: "/calendar" },
];

export const REVENUE_SERIES_6M = [
  { month: "Jul", revenue: 88 },
  { month: "Aug", revenue: 102 },
  { month: "Sep", revenue: 98 },
  { month: "Oct", revenue: 112 },
  { month: "Nov", revenue: 118 },
  { month: "Dec", revenue: 124.6 },
];

export const REVENUE_SERIES_1Y = [
  { month: "Jan", revenue: 68 },
  { month: "Feb", revenue: 74 },
  { month: "Mar", revenue: 81 },
  { month: "Apr", revenue: 78 },
  { month: "May", revenue: 92 },
  { month: "Jun", revenue: 96 },
  ...REVENUE_SERIES_6M,
];

export const LEAD_SOURCES = [
  { name: "Organic", value: 92, pct: "38%", color: "#7c5cfc", bg: "bg-purple-50/80" },
  { name: "Referral", value: 58, pct: "24%", color: "#f472b6", bg: "bg-pink-50/80" },
  { name: "Social", value: 50, pct: "21%", color: "#fbbf24", bg: "bg-amber-50/80" },
  { name: "Direct", value: 41, pct: "17%", color: "#60a5fa", bg: "bg-sky-50/80" },
];
