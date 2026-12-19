"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/ui/ClayCard";
import { staggerContainer } from "@/core/motion/springs";
import type { WorkspaceSettings } from "@/core/types/crm";
import { useCrmStore } from "@/store/useCrmStore";

const ITEMS: Array<[keyof WorkspaceSettings, string, string]> = [
  ["emailAlerts", "Email notifications", "Receive deal updates and replies by email"],
  ["dealPopups", "Floating toast alerts", "Show real-time clay notification bubbles"],
  ["weeklyDigest", "Weekly executive digest", "Every Monday morning summary report"],
];

export function SettingsView() {
  const settings = useCrmStore((s) => s.settings);
  const toggleSetting = useCrmStore((s) => s.toggleSetting);

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible">
      <ClayCard className="p-6 max-w-2xl space-y-5">
        <div className="flex items-center gap-4 pb-4 border-b border-purple-100">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8b6eff] to-[#ec4899] text-white text-xl font-extrabold flex items-center justify-center shadow-lg">
            MT
          </div>
          <div>
            <h3 className="text-lg font-extrabold">Mia Thompson</h3>
            <p className="text-xs text-clay-muted">
              Sales Director · mia@glassyclay.io
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {ITEMS.map(([key, title, desc]) => (
            <div key={key} className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold">{title}</p>
                <p className="text-xs text-clay-muted">{desc}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleSetting(key)}
                className={`w-12 h-7 rounded-full p-1 transition ${
                  settings[key] ? "bg-clay-primary" : "bg-purple-200"
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transform transition ${
                    settings[key] ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </ClayCard>
    </motion.div>
  );
}
