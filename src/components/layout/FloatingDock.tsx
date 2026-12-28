"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { NAV_ITEMS } from "@/core/config/navigation";
import { claySpring } from "@/core/motion/springs";
import { useCrmStore } from "@/store/useCrmStore";
import { NavIcon } from "./NavIcon";

export function FloatingDock() {
  const pathname = usePathname();
  const setNewDealModalOpen = useCrmStore((s) => s.setNewDealModalOpen);
  const dockItems = NAV_ITEMS.filter((item) => item.inDock);

  return (
    <div className="floating-dock-wrap fixed bottom-4 left-1/2 -translate-x-1/2 z-30 px-2 max-w-[96vw]">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={claySpring}
        className="flex items-center gap-2.5"
      >
        <nav className="clay-dock shadow-clay-dock rounded-full px-2.5 py-2 flex items-center gap-1 sm:gap-1.5 overflow-x-auto">
          {dockItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                className={`relative px-3 py-2 rounded-full flex items-center gap-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  active ? "text-white" : "text-[#5a527e] hover:text-clay-deep"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dockActivePill"
                    transition={claySpring}
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-[#8b6eff] to-[#6441e8] shadow-md"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <NavIcon name={item.icon} className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </span>
              </Link>
            );
          })}
        </nav>

        <motion.button
          type="button"
          whileHover={{ scale: 1.08, y: -3 }}
          whileTap={{ scale: 0.92 }}
          transition={claySpring}
          onClick={() => setNewDealModalOpen(true)}
          title="New Deal"
          aria-label="Create new deal"
          className="clay-btn-primary w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shrink-0"
        >
          <Plus className="w-6 h-6" />
        </motion.button>
      </motion.div>
    </div>
  );
}
