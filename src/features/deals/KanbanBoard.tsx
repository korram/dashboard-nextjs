"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { DEAL_STAGES, STAGE_BADGE_CLASSES } from "@/core/config/navigation";
import { formatCurrencyK } from "@/core/lib/formatters";
import { clayPopItem, claySpring } from "@/core/motion/springs";
import type { Deal, DealStage } from "@/core/types/crm";
import { useCrmStore } from "@/store/useCrmStore";

export function KanbanBoard({ deals }: { deals: Deal[] }) {
  const moveDealStage = useCrmStore((s) => s.moveDealStage);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [overStage, setOverStage] = useState<DealStage | null>(null);

  const handleAdvance = (id: string, target: DealStage) => {
    moveDealStage(id, target);
    if (target === "Won") {
      confetti({
        particleCount: 70,
        spread: 68,
        origin: { y: 0.65 },
        colors: ["#7c5cfc", "#f472b6", "#fbbf24", "#60a5fa", "#34d399"],
      });
    }
  };

  return (
    <div className="overflow-x-auto pb-3">
      <div className="grid grid-cols-5 gap-3.5 min-w-[960px]">
        {DEAL_STAGES.map((stage) => {
          const items = deals.filter((d) => d.stage === stage);
          const total = items.reduce((s, d) => s + d.value, 0);
          const isOver = overStage === stage;

          return (
            <motion.div
              key={stage}
              variants={clayPopItem}
              onDragOver={(e) => {
                e.preventDefault();
                setOverStage(stage);
              }}
              onDragLeave={() => setOverStage(null)}
              onDrop={(e) => {
                e.preventDefault();
                setOverStage(null);
                if (draggedId) {
                  handleAdvance(draggedId, stage);
                  setDraggedId(null);
                }
              }}
              className={`kanban-col p-3 flex flex-col min-h-[380px] transition-colors ${
                isOver ? "bg-purple-200/70 border-clay-primary/60" : ""
              }`}
            >
              <div className="flex items-center justify-between px-1 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-clay-ink">{stage}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${STAGE_BADGE_CLASSES[stage]}`}
                  >
                    {items.length}
                  </span>
                </div>
                <span className="text-xs font-bold text-clay-muted">
                  {formatCurrencyK(total)}
                </span>
              </div>

              <div className="space-y-2.5 flex-1">
                {items.map((d) => {
                  const nextIdx = DEAL_STAGES.indexOf(d.stage) + 1;
                  const nextStage =
                    nextIdx < DEAL_STAGES.length ? DEAL_STAGES[nextIdx] : null;
                  return (
                    <motion.div
                      key={d.id}
                      layout
                      whileHover={{ y: -3 }}
                      transition={claySpring}
                      draggable
                      onDragStart={() => setDraggedId(d.id)}
                      onDragEnd={() => {
                        setDraggedId(null);
                        setOverStage(null);
                      }}
                      className="bg-white/95 border border-white rounded-[20px] p-3.5 shadow-sm cursor-grab active:cursor-grabbing"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-clay-deep">
                          {d.tag}
                        </span>
                        <span className="text-xs font-extrabold text-clay-ink">
                          {formatCurrencyK(d.value)}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-clay-ink mt-2 leading-snug">
                        {d.title}
                      </h4>
                      <p className="text-xs text-clay-muted mt-0.5">{d.company}</p>
                      <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-purple-50">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#5e5880]">
                          <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#8b6eff] to-[#ec4899] text-white text-[9px] font-bold flex items-center justify-center">
                            {d.owner[0]}
                          </span>
                          {d.owner}
                        </span>
                        {nextStage ? (
                          <button
                            type="button"
                            onClick={() => handleAdvance(d.id, nextStage)}
                            className="text-[10px] font-bold text-[#6845eb] bg-purple-50 hover:bg-purple-100 px-2 py-1 rounded-full transition"
                          >
                            → {nextStage}
                          </button>
                        ) : (
                          <span className="text-[10px] font-bold text-emerald-600">
                            ✓ Closed
                          </span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
                {items.length === 0 && (
                  <div className="text-center text-xs text-[#8c84b3] py-8 border-2 border-dashed border-purple-200/70 rounded-2xl">
                    Drop deal here
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
