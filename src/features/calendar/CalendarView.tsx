"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/ui/ClayCard";
import { staggerContainer } from "@/core/motion/springs";
import { useCrmStore } from "@/store/useCrmStore";

export function CalendarView() {
  const events = useCrmStore((s) => s.events);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {events.map((ev) => (
        <ClayCard key={ev.id} interactive className={`p-5 border-l-4 ${ev.colorClass}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-clay-muted">
              {ev.day}
            </span>
            <span className="text-xs font-bold bg-white/85 px-2.5 py-1 rounded-full">
              {ev.time}
            </span>
          </div>
          <h4 className="text-base font-extrabold mt-2.5 text-clay-ink">
            {ev.title}
          </h4>
          <p className="text-xs text-clay-muted mt-1">Attendees: {ev.people}</p>
        </ClayCard>
      ))}
    </motion.div>
  );
}
