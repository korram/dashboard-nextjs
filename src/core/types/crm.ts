export type DealStage = "New" | "Contacted" | "Proposal" | "Negotiation" | "Won";

export interface Deal {
  id: string;
  title: string;
  company: string;
  value: number;
  stage: DealStage;
  owner: "Mia" | "Olivia" | "Henry";
  prob: string;
  tag: string;
}

export interface ChatMessage {
  id: string;
  from: "me" | "them";
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  name: string;
  initials: string;
  role: string;
  avatarColor: string;
  unread: boolean;
  time: string;
  preview: string;
  messages: ChatMessage[];
}

export interface Contact {
  id: string;
  name: string;
  company: string;
  role: string;
  email: string;
  value: string;
  status: "VIP" | "Active" | "Lead";
  initials: string;
  color: string;
}

export interface Invoice {
  id: string;
  client: string;
  date: string;
  amount: number;
  status: "Paid" | "Pending" | "Overdue";
}

export interface TaskItem {
  id: string;
  title: string;
  due: string;
  done: boolean;
  tag: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  day: string;
  people: string;
  colorClass: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  read: boolean;
  href: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: "purple" | "green" | "pink";
}

export interface WorkspaceSettings {
  emailAlerts: boolean;
  dealPopups: boolean;
  weeklyDigest: boolean;
}
