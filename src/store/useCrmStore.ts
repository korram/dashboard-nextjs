"use client";

import { create } from "zustand";
import {
  INITIAL_CONTACTS,
  INITIAL_CONVERSATIONS,
  INITIAL_DEALS,
  INITIAL_EVENTS,
  INITIAL_INVOICES,
  INITIAL_NOTIFICATIONS,
  INITIAL_TASKS,
} from "@/data/mockCrmData";
import type {
  CalendarEvent,
  Contact,
  Conversation,
  Deal,
  DealStage,
  Invoice,
  NotificationItem,
  TaskItem,
  ToastMessage,
  WorkspaceSettings,
} from "@/core/types/crm";

interface CrmState {
  deals: Deal[];
  conversations: Conversation[];
  contacts: Contact[];
  invoices: Invoice[];
  tasks: TaskItem[];
  events: CalendarEvent[];
  notifications: NotificationItem[];
  toasts: ToastMessage[];
  settings: WorkspaceSettings;
  showHeroToast: boolean;
  isNewDealModalOpen: boolean;
  isMobileSidebarOpen: boolean;

  // Actions
  addToast: (text: string, tone?: ToastMessage["tone"]) => void;
  dismissHeroToast: () => void;
  setNewDealModalOpen: (open: boolean) => void;
  setMobileSidebarOpen: (open: boolean) => void;
  addDeal: (input: Omit<Deal, "id" | "prob" | "tag">) => void;
  moveDealStage: (id: string, targetStage: DealStage) => void;
  markConversationRead: (id: string) => void;
  sendMessage: (convId: string, text: string) => void;
  receiveAutoReply: (convId: string, text: string) => void;
  markInvoicePaid: (id: string) => void;
  toggleTask: (id: string) => void;
  addTask: (title: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  toggleSetting: (key: keyof WorkspaceSettings) => void;
}

export const useCrmStore = create<CrmState>((set, get) => ({
  deals: INITIAL_DEALS,
  conversations: INITIAL_CONVERSATIONS,
  contacts: INITIAL_CONTACTS,
  invoices: INITIAL_INVOICES,
  tasks: INITIAL_TASKS,
  events: INITIAL_EVENTS,
  notifications: INITIAL_NOTIFICATIONS,
  toasts: [],
  settings: {
    emailAlerts: true,
    dealPopups: true,
    weeklyDigest: true,
  },
  showHeroToast: true,
  isNewDealModalOpen: false,
  isMobileSidebarOpen: false,

  addToast: (text, tone = "purple") => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    set((s) => ({ toasts: [...s.toasts, { id, text, tone }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 2800);
  },

  dismissHeroToast: () => set({ showHeroToast: false }),
  setNewDealModalOpen: (open) => set({ isNewDealModalOpen: open }),
  setMobileSidebarOpen: (open) => set({ isMobileSidebarOpen: open }),

  addDeal: (input) => {
    const newDeal: Deal = {
      ...input,
      id: `d-${Date.now()}`,
      prob: input.stage === "Won" ? "100%" : "30%",
      tag: "New",
    };
    set((s) => ({ deals: [newDeal, ...s.deals], isNewDealModalOpen: false }));
    get().addToast(`Added "${input.title}" to ${input.stage}`, "green");
  },

  moveDealStage: (id, targetStage) => {
    const deal = get().deals.find((d) => d.id === id);
    if (!deal || deal.stage === targetStage) return;
    set((s) => ({
      deals: s.deals.map((d) => (d.id === id ? { ...d, stage: targetStage } : d)),
    }));
    get().addToast(
      `Moved "${deal.title}" to ${targetStage}`,
      targetStage === "Won" ? "green" : "purple"
    );
  },

  markConversationRead: (id) =>
    set((s) => ({
      conversations: s.conversations.map((c) =>
        c.id === id ? { ...c, unread: false } : c
      ),
    })),

  sendMessage: (convId, text) => {
    set((s) => ({
      conversations: s.conversations.map((c) =>
        c.id === convId
          ? {
              ...c,
              unread: false,
              preview: text,
              time: "Now",
              messages: [
                ...c.messages,
                { id: `m-${Date.now()}`, from: "me", text, time: "Just now" },
              ],
            }
          : c
      ),
    }));
    get().addToast("Reply sent", "purple");
  },

  receiveAutoReply: (convId, text) =>
    set((s) => ({
      conversations: s.conversations.map((c) =>
        c.id === convId
          ? {
              ...c,
              preview: text,
              time: "Now",
              messages: [
                ...c.messages,
                { id: `m-${Date.now()}`, from: "them", text, time: "Just now" },
              ],
            }
          : c
      ),
    })),

  markInvoicePaid: (id) => {
    set((s) => ({
      invoices: s.invoices.map((inv) =>
        inv.id === id ? { ...inv, status: "Paid" } : inv
      ),
    }));
    get().addToast(`${id} marked as paid`, "green");
  },

  toggleTask: (id) =>
    set((s) => ({
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    })),

  addTask: (title) => {
    set((s) => ({
      tasks: [
        { id: `t-${Date.now()}`, title, due: "This week", done: false, tag: "New" },
        ...s.tasks,
      ],
    }));
    get().addToast("Task added", "purple");
  },

  markNotificationRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),

  markAllNotificationsRead: () => {
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    }));
    get().addToast("All notifications read", "purple");
  },

  toggleSetting: (key) => {
    set((s) => ({
      settings: { ...s.settings, [key]: !s.settings[key] },
    }));
    get().addToast("Preference updated", "purple");
  },
}));
