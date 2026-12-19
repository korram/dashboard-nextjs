"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { ClayCard } from "@/components/ui/ClayCard";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { computePipelineMetrics } from "@/core/lib/formatters";
import { staggerContainer } from "@/core/motion/springs";
import { useCrmStore } from "@/store/useCrmStore";
import { KanbanBoard } from "./KanbanBoard";

export function DealsView() {
  const [filter, setFilter] = useState<"all" | "mine">("all");
  const deals = useCrmStore((s) => s.deals);
  const setNewDealModalOpen = useCrmStore((s) => s.setNewDealModalOpen);

  const metrics = computePipelineMetrics(deals);
  const filtered = filter === "mine" ? deals.filter((d) => d.owner === "Mia") : deals;

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-1.5 bg-white/80 p-1.5 rounded-full border border-white shadow-sm">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
              filter === "all" ? "bg-clay-primary text-white shadow" : "text-[#5e5880]"
            }`}
          >
            All deals ({deals.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("mine")}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
              filter === "mine" ? "bg-clay-primary text-white shadow" : "text-[#5e5880]"
            }`}
          >
            My deals ({deals.filter((d) => d.owner === "Mia").length})
          </button>
        </div>

        <button
          type="button"
          onClick={() => setNewDealModalOpen(true)}
          className="clay-btn-primary px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>New deal</span>
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-5">
        <ClayCard tone="lavender" interactive className="p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6d59b8]">
            Open pipeline
          </p>
          <p className="text-xl sm:text-2xl font-extrabold mt-1">
            <CountUpNumber value={metrics.openPipeline / 1000} prefix="$" suffix="K" decimals={1} />
          </p>
        </ClayCard>
        <ClayCard tone="pink" interactive className="p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#be4b82]">
            Weighted forecast
          </p>
          <p className="text-xl sm:text-2xl font-extrabold mt-1">
            <CountUpNumber value={metrics.weightedForecast / 1000} prefix="$" suffix="K" decimals={1} />
          </p>
        </ClayCard>
        <ClayCard tone="amber" interactive className="p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#b47412]">
            Won this month
          </p>
          <p className="text-xl sm:text-2xl font-extrabold mt-1">
            <CountUpNumber value={metrics.wonValue / 1000} prefix="$" suffix="K" decimals={0} />
          </p>
        </ClayCard>
        <ClayCard tone="blue" interactive className="p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#2f6fb8]">
            Avg deal size
          </p>
          <p className="text-xl sm:text-2xl font-extrabold mt-1">
            <CountUpNumber value={metrics.avgDealSize / 1000} prefix="$" suffix="K" decimals={1} />
          </p>
        </ClayCard>
      </div>

      <KanbanBoard deals={filtered} />
    </motion.div>
  );
}
