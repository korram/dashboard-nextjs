"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCrmStore } from "@/store/useCrmStore";
import { claySpring } from "@/core/motion/springs";

export function ToastStack() {
  const toasts = useCrmStore((s) => s.toasts);

  return (
    <div className="fixed top-5 right-5 z-[60] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => {
          const dotColor =
            t.tone === "green"
              ? "bg-emerald-500"
              : t.tone === "pink"
              ? "bg-pink-500"
              : "bg-clay-primary";
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.92 }}
              transition={claySpring}
              className="pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-white/95 backdrop-blur-md border border-white shadow-xl text-sm font-semibold text-clay-ink"
            >
              <span className={`w-2.5 h-2.5 rounded-full ${dotColor} shrink-0`} />
              <span>{t.text}</span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
