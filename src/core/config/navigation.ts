export interface NavItemConfig {
  href: string;
  label: string;
  icon:
    | "layout-dashboard"
    | "users"
    | "briefcase"
    | "message-square-text"
    | "receipt"
    | "check-square"
    | "calendar"
    | "bar-chart-3"
    | "settings";
  badgeKey?: "unreadInbox" | "openTasks";
  inDock?: boolean;
  subtitle: string;
}

export const NAV_ITEMS: NavItemConfig[] = [
  {
    href: "/",
    label: "Dashboard",
    icon: "layout-dashboard",
    inDock: true,
    subtitle: "Glassy Clay Workspace · Live CRM Overview",
  },
  {
    href: "/contacts",
    label: "Contacts",
    icon: "users",
    inDock: true,
    subtitle: "Directory of active accounts & new leads",
  },
  {
    href: "/deals",
    label: "Deals",
    icon: "briefcase",
    inDock: true,
    subtitle: "Drag cards across stages or add new opportunities",
  },
  {
    href: "/inbox",
    label: "Inbox",
    icon: "message-square-text",
    badgeKey: "unreadInbox",
    inDock: true,
    subtitle: "Customer conversations & quick replies",
  },
  {
    href: "/invoices",
    label: "Invoices",
    icon: "receipt",
    inDock: true,
    subtitle: "Billing status & recent collections",
  },
  {
    href: "/tasks",
    label: "Tasks",
    icon: "check-square",
    badgeKey: "openTasks",
    subtitle: "Follow-ups and deal milestones",
  },
  {
    href: "/calendar",
    label: "Calendar",
    icon: "calendar",
    subtitle: "Upcoming client meetings & reviews",
  },
  {
    href: "/reports",
    label: "Reports",
    icon: "bar-chart-3",
    inDock: true,
    subtitle: "Pipeline velocity & conversion insights",
  },
  {
    href: "/settings",
    label: "Settings",
    icon: "settings",
    subtitle: "Workspace preferences & notifications",
  },
];

export const DEAL_STAGES = [
  "New",
  "Contacted",
  "Proposal",
  "Negotiation",
  "Won",
] as const;

export const STAGE_WEIGHTS: Record<string, number> = {
  New: 0.15,
  Contacted: 0.3,
  Proposal: 0.55,
  Negotiation: 0.78,
  Won: 1.0,
};

export const STAGE_BADGE_CLASSES: Record<string, string> = {
  New: "bg-violet-100 text-violet-700",
  Contacted: "bg-sky-100 text-sky-700",
  Proposal: "bg-amber-100 text-amber-700",
  Negotiation: "bg-pink-100 text-pink-700",
  Won: "bg-emerald-100 text-emerald-700",
};
