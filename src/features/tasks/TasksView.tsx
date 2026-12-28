"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ClayCard } from "@/components/ui/ClayCard";
import { staggerContainer } from "@/core/motion/springs";
import { useCrmStore } from "@/store/useCrmStore";

export function TasksView() {
  const [title, setTitle] = useState("");
  const tasks = useCrmStore((s) => s.tasks);
  const toggleTask = useCrmStore((s) => s.toggleTask);
  const addTask = useCrmStore((s) => s.addTask);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title.trim());
    setTitle("");
  };

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible">
      <ClayCard className="p-5 sm:p-6">
        <form onSubmit={handleSubmit} className="flex items-center gap-2.5 mb-5">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new follow-up task..."
            className="clay-input flex-1 rounded-full px-4 py-2 sm:py-2.5 text-base sm:text-sm"
            required
          />
          <button
            type="submit"
            className="clay-btn-primary px-5 py-2.5 rounded-full text-sm font-bold shrink-0"
          >
            Add
          </button>
        </form>

        <div className="space-y-2.5">
          {tasks.map((t) => (
            <div
              key={t.id}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/85 border border-purple-50 hover:border-purple-200 transition"
            >
              <button
                type="button"
                onClick={() => toggleTask(t.id)}
                className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 transition shrink-0 ${
                  t.done
                    ? "bg-clay-primary border-clay-primary text-white"
                    : "border-purple-300 bg-white"
                }`}
              >
                {t.done && <Check className="w-4 h-4" />}
              </button>
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-bold ${
                    t.done ? "line-through text-[#8c84b3]" : "text-clay-ink"
                  }`}
                >
                  {t.title}
                </p>
                <p className="text-xs text-clay-muted">{t.due}</p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-100 text-clay-deep">
                {t.tag}
              </span>
            </div>
          ))}
        </div>
      </ClayCard>
    </motion.div>
  );
}
