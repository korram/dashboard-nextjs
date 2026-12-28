"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Menu, Search } from "lucide-react";
import { NAV_ITEMS } from "@/core/config/navigation";
import { formatCurrencyK } from "@/core/lib/formatters";
import { useCrmStore } from "@/store/useCrmStore";

export function TopBar() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);

  const deals = useCrmStore((s) => s.deals);
  const contacts = useCrmStore((s) => s.contacts);
  const notifications = useCrmStore((s) => s.notifications);
  const markNotificationRead = useCrmStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useCrmStore((s) => s.markAllNotificationsRead);
  const setMobileSidebarOpen = useCrmStore((s) => s.setMobileSidebarOpen);

  const currentNav = NAV_ITEMS.find((n) => n.href === pathname) ?? NAV_ITEMS[0];
  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const q = query.trim().toLowerCase();
  const dealHits = q
    ? deals.filter(
        (d) =>
          d.title.toLowerCase().includes(q) || d.company.toLowerCase().includes(q)
      ).slice(0, 4)
    : [];
  const contactHits = q
    ? contacts.filter(
        (c) =>
          c.name.toLowerCase().includes(q) || c.company.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];

  return (
    <header className="app-topbar flex items-center justify-between gap-3 px-1 sm:px-2 pb-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          aria-label="Open menu"
          className="lg:hidden w-10 h-10 rounded-2xl clay-btn-soft flex items-center justify-center shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-clay-ink truncate">
            {currentNav.label}
          </h1>
          <p className="text-xs text-clay-muted hidden sm:block truncate">
            {currentNav.subtitle}
          </p>
        </div>
      </div>

      {/* Capsule Search */}
      <div className="relative flex-1 max-w-md hidden md:block">
        <Search className="w-4 h-4 text-[#8c84b3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search contacts, deals..."
          className="clay-input w-full rounded-full pl-11 pr-4 py-2.5 text-base lg:text-sm text-clay-ink placeholder-[#8c84b3]"
        />
        {q && (
          <div className="absolute top-full left-0 right-0 mt-2 clay-panel shadow-clay-panel p-2 z-40 max-h-72 overflow-y-auto">
            {dealHits.length === 0 && contactHits.length === 0 ? (
              <p className="text-xs text-[#8c84b3] p-3 text-center">
                No matches for &ldquo;{query}&rdquo;
              </p>
            ) : (
              <>
                {dealHits.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      setQuery("");
                      router.push("/deals");
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-purple-50 flex items-center justify-between text-xs"
                  >
                    <span className="font-bold">
                      {d.title}{" "}
                      <span className="font-normal text-[#8c84b3]">· {d.company}</span>
                    </span>
                    <span className="font-extrabold text-clay-deep">
                      {formatCurrencyK(d.value)}
                    </span>
                  </button>
                ))}
                {contactHits.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setQuery("");
                      router.push("/contacts");
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-purple-50 flex items-center justify-between text-xs"
                  >
                    <span className="font-bold">
                      {c.name}{" "}
                      <span className="font-normal text-[#8c84b3]">· Contact</span>
                    </span>
                    <span className="text-clay-muted">{c.status}</span>
                  </button>
                ))}
              </>
            )}
          </div>
        )}
      </div>

      {/* Notifications & Profile */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="Notifications"
            className="w-10 h-10 rounded-2xl clay-btn-soft flex items-center justify-center relative"
          >
            <Bell className="w-4 h-4 text-clay-deep" />
            {unreadNotifs > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 text-white text-[10px] font-bold flex items-center justify-center shadow-md">
                {unreadNotifs}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-72 clay-panel shadow-clay-panel p-3 z-40">
              <div className="flex items-center justify-between px-1 pb-2 border-b border-purple-100">
                <span className="text-sm font-bold">Notifications</span>
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="text-xs font-semibold text-[#6845eb] hover:underline"
                >
                  Mark all read
                </button>
              </div>
              <div className="mt-2 space-y-1.5 max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      markNotificationRead(n.id);
                      setNotifOpen(false);
                      router.push(n.href);
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-purple-50 flex items-start gap-2.5 transition"
                  >
                    <span
                      className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        n.read ? "bg-gray-300" : "bg-clay-primary"
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-clay-ink truncate">
                        {n.title}
                      </p>
                      <p className="text-[10px] text-[#8c84b3]">{n.time}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <Link
          href="/settings"
          className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full clay-btn-soft"
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#8b6eff] to-[#ec4899] text-white text-xs font-bold flex items-center justify-center shadow-sm">
            MT
          </span>
          <span className="text-xs font-bold text-clay-ink hidden sm:inline">
            Mia
          </span>
        </Link>
      </div>
    </header>
  );
}
