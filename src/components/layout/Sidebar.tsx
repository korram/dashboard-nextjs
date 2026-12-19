"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { NAV_ITEMS } from "@/core/config/navigation";
import { computePipelineMetrics, formatCurrencyK } from "@/core/lib/formatters";
import { claySpring } from "@/core/motion/springs";
import { useCrmStore } from "@/store/useCrmStore";
import { NavIcon } from "./NavIcon";

export function Sidebar() {
  const pathname = usePathname();
  const deals = useCrmStore((s) => s.deals);
  const conversations = useCrmStore((s) => s.conversations);
  const tasks = useCrmStore((s) => s.tasks);
  const isOpen = useCrmStore((s) => s.isMobileSidebarOpen);
  const setOpen = useCrmStore((s) => s.setMobileSidebarOpen);

  const metrics = computePipelineMetrics(deals);
  const goalPct = Math.min(100, Math.round((metrics.totalRevenue / 150000) * 100));
  const badges = {
    unreadInbox: conversations.filter((c) => c.unread).length,
    openTasks: tasks.filter((t) => !t.done).length,
  };

  const sidebarContent = (
    <div className="clay-sidebar shadow-clay-sidebar text-white rounded-clay w-[264px] h-full flex flex-col p-4 relative">
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close navigation"
        className="lg:hidden absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25"
      >
        <X className="w-4 h-4" />
      </button>

      {/* Profile Header */}
      <div className="flex items-center gap-3 px-2 pt-2 pb-5 border-b border-white/15">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-200 via-white to-purple-100 text-clay-deep font-extrabold text-base flex items-center justify-center shadow-lg shrink-0">
          MT
        </div>
        <div className="min-w-0">
          <div className="font-bold text-base leading-tight truncate">Hi, Mia! 👋</div>
          <div className="text-xs text-purple-100/90 mt-0.5 truncate">Sales Director · CRM</div>
        </div>
      </div>

      {/* Nav Items with Framer Motion layoutId active pill */}
      <nav className="flex-1 flex flex-col gap-1 mt-4 overflow-y-auto pr-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          const badgeVal = item.badgeKey ? badges[item.badgeKey] : 0;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-colors ${
                active ? "text-clay-deep" : "text-purple-50/95 hover:bg-white/15"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="sidebarActivePill"
                  transition={claySpring}
                  className="absolute inset-0 bg-white rounded-2xl shadow-md"
                />
              )}
              <span className="relative z-10 flex items-center gap-3 w-full">
                <NavIcon name={item.icon} />
                <span className="truncate">{item.label}</span>
                {badgeVal > 0 && (
                  <span
                    className={`ml-auto px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      active ? "bg-clay-primary text-white" : "bg-white/20 text-white"
                    }`}
                  >
                    {badgeVal}
                  </span>
                )}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Monthly Goal Footer */}
      <div className="mt-4 p-3.5 rounded-2xl bg-white/15 border border-white/15">
        <div className="flex items-center justify-between text-xs font-medium text-purple-100">
          <span>Monthly Goal</span>
          <span className="font-bold text-white">{goalPct}%</span>
        </div>
        <div className="w-full h-2 bg-black/20 rounded-full mt-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${goalPct}%` }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-amber-300 via-pink-300 to-white rounded-full"
          />
        </div>
        <p className="text-[11px] text-purple-100/85 mt-2">
          {formatCurrencyK(metrics.totalRevenue)} / $150K target
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Static Sidebar */}
      <aside className="hidden lg:block shrink-0">{sidebarContent}</aside>

      {/* Mobile Spring Drawer (crisp above dimmed backdrop) */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-indigo-950/35 z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-115%" }}
              animate={{ x: 0 }}
              exit={{ x: "-115%" }}
              transition={claySpring}
              className="fixed top-3 bottom-3 left-3 z-50 lg:hidden"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
