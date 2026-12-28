"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { DEAL_STAGES } from "@/core/config/navigation";
import { claySpring } from "@/core/motion/springs";
import type { Deal, DealStage } from "@/core/types/crm";
import { useCrmStore } from "@/store/useCrmStore";

export function NewDealModal() {
  const isOpen = useCrmStore((s) => s.isNewDealModalOpen);
  const setOpen = useCrmStore((s) => s.setNewDealModalOpen);
  const addDeal = useCrmStore((s) => s.addDeal);

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [value, setValue] = useState("24000");
  const [stage, setStage] = useState<DealStage>("New");
  const [owner, setOwner] = useState<Deal["owner"]>("Mia");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !company.trim()) return;
    addDeal({
      title: title.trim(),
      company: company.trim(),
      value: Math.max(100, Number(value) || 0),
      stage,
      owner,
    });
    setTitle("");
    setCompany("");
    setValue("24000");
    setStage("New");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-950/35"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.86, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={claySpring}
            onClick={(e) => e.stopPropagation()}
            className="clay-panel shadow-clay-panel w-full max-w-md p-6 relative"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-purple-50 text-clay-deep flex items-center justify-center hover:bg-purple-100"
            >
              <X className="w-4 h-4" />
            </button>
            <h2 className="text-lg font-extrabold text-clay-ink">Create New Deal</h2>
            <p className="text-xs text-clay-muted mt-0.5">
              Add a deal directly into your Sales Pipeline.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#4a436e] mb-1">
                  Deal Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Cloud Analytics Suite"
                  className="clay-input w-full rounded-2xl px-3.5 py-2 sm:py-2.5 text-base sm:text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#4a436e] mb-1">
                    Company
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Orbit Logistics"
                    className="clay-input w-full rounded-2xl px-3.5 py-2 sm:py-2.5 text-base sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4a436e] mb-1">
                    Value (USD)
                  </label>
                  <input
                    type="number"
                    min={100}
                    step={100}
                    required
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="clay-input w-full rounded-2xl px-3.5 py-2 sm:py-2.5 text-base sm:text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#4a436e] mb-1">
                    Stage
                  </label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value as DealStage)}
                    className="clay-input w-full rounded-2xl px-3.5 py-2 sm:py-2.5 text-base sm:text-sm"
                  >
                    {DEAL_STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4a436e] mb-1">
                    Owner
                  </label>
                  <select
                    value={owner}
                    onChange={(e) => setOwner(e.target.value as Deal["owner"])}
                    className="clay-input w-full rounded-2xl px-3.5 py-2 sm:py-2.5 text-base sm:text-sm"
                  >
                    <option value="Mia">Mia (Me)</option>
                    <option value="Olivia">Olivia</option>
                    <option value="Henry">Henry</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="clay-btn-soft px-4 py-2.5 rounded-full text-sm font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="clay-btn-primary px-5 py-2.5 rounded-full text-sm font-bold"
                >
                  Add Deal
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
