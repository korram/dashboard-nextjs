"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ClayCard } from "@/components/ui/ClayCard";
import { DEAL_STAGES } from "@/core/config/navigation";
import { staggerContainer } from "@/core/motion/springs";
import { useCrmStore } from "@/store/useCrmStore";

const STAGE_COLORS = ["#a78bfa", "#60a5fa", "#fbbf24", "#f472b6", "#34d399"];

export function ReportsView() {
  const deals = useCrmStore((s) => s.deals);
  const addToast = useCrmStore((s) => s.addToast);

  const chartData = DEAL_STAGES.map((stage) => ({
    stage,
    value:
      deals
        .filter((d) => d.stage === stage)
        .reduce((sum, d) => sum + d.value, 0) / 1000,
  }));

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible">
      <ClayCard className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-lg font-extrabold">Pipeline Value by Stage</h3>
            <p className="text-xs text-clay-muted">
              Live distribution calculated from active Kanban deals
            </p>
          </div>
          <button
            type="button"
            onClick={() => addToast("Report summary exported", "green")}
            className="clay-btn-soft px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Export Summary
          </button>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="5 5" stroke="rgba(124,92,252,0.08)" vertical={false} />
              <XAxis dataKey="stage" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}K`} />
              <Tooltip formatter={(val) => [`$${val}K`, "Stage Value"]} />
              <Bar dataKey="value" radius={[14, 14, 0, 0]} animationDuration={900}>
                {chartData.map((entry, idx) => (
                  <Cell key={entry.stage} fill={STAGE_COLORS[idx % STAGE_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ClayCard>
    </motion.div>
  );
}
