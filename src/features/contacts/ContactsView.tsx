"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ClayCard } from "@/components/ui/ClayCard";
import { staggerContainer } from "@/core/motion/springs";
import { useCrmStore } from "@/store/useCrmStore";

const FILTERS = ["All", "VIP", "Active", "Lead"] as const;

export function ContactsView() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const contacts = useCrmStore((s) => s.contacts);
  const list =
    filter === "All" ? contacts : contacts.filter((c) => c.status === filter);

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-1.5 bg-white/80 p-1.5 rounded-full border border-white shadow-sm">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                filter === f ? "bg-clay-primary text-white shadow" : "text-[#5e5880]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <span className="text-xs font-bold text-clay-muted">
          {list.length} contacts shown
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {list.map((ct) => (
          <ClayCard key={ct.id} interactive className="p-5 flex flex-col gap-3">
            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${ct.color} text-white font-bold text-sm flex items-center justify-center shadow-md`}
              >
                {ct.initials}
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-extrabold truncate">{ct.name}</h4>
                <p className="text-xs text-clay-muted truncate">
                  {ct.role} · {ct.company}
                </p>
              </div>
              <span
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                  ct.status === "VIP"
                    ? "bg-amber-100 text-amber-800"
                    : ct.status === "Active"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-purple-100 text-purple-800"
                }`}
              >
                {ct.status}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-purple-50 text-xs">
              <span className="text-clay-muted truncate">{ct.email}</span>
              <span className="font-extrabold text-clay-ink">{ct.value}</span>
            </div>
          </ClayCard>
        ))}
      </div>
    </motion.div>
  );
}
