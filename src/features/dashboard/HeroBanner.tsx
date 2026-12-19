"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { clayPopItem, claySpring } from "@/core/motion/springs";
import { computePipelineMetrics } from "@/core/lib/formatters";
import { useCrmStore } from "@/store/useCrmStore";

export function HeroBanner() {
  const deals = useCrmStore((s) => s.deals);
  const showHeroToast = useCrmStore((s) => s.showHeroToast);
  const dismissHeroToast = useCrmStore((s) => s.dismissHeroToast);
  const setNewDealModalOpen = useCrmStore((s) => s.setNewDealModalOpen);
  const { closingSoon } = computePipelineMetrics(deals);

  return (
    <motion.section
      variants={clayPopItem}
      className="clay-hero p-5 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center relative"
    >
      {showHeroToast && (
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/95 border border-white shadow-lg absolute -top-3 right-4 sm:right-6 z-10"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 live-dot" />
          <Link href="/deals" className="text-xs font-bold text-clay-ink">
            New lead — Orbit Logistics
          </Link>
          <button
            type="button"
            onClick={dismissHeroToast}
            aria-label="Dismiss"
            className="text-[#8c84b3] hover:text-clay-ink ml-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}

      <div className="lg:col-span-5 flex justify-center">
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          className="rounded-[24px] overflow-hidden shadow-lg border-2 border-white/85 w-full max-w-md bg-[#f3efff]"
        >
          <img
            src="/assets/clay/hero-workspace.jpg"
            alt="3D Clay Analytics Workspace"
            className="w-full h-auto object-cover block"
          />
        </motion.div>
      </div>

      <div className="lg:col-span-7 text-center lg:text-left space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-white text-xs font-bold text-[#6845eb] shadow-sm">
          <span className="w-2 h-2 rounded-full bg-clay-primary" />
          Clay Style Edition · V20
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-clay-ink leading-tight">
          Good Afternoon, Mia!
        </h2>
        <p className="text-sm sm:text-base text-[#5e5880] max-w-xl mx-auto lg:mx-0">
          You have{" "}
          <strong className="text-clay-deep">{closingSoon} deals closing soon</strong>{" "}
          and <strong className="text-clay-deep">3 meetings today</strong>. Your monthly
          revenue is tracking ahead of forecast.
        </p>
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
          <motion.div whileHover={{ y: -3, scale: 1.03 }} whileTap={{ scale: 0.95 }} transition={claySpring}>
            <Link
              href="/deals"
              className="clay-btn-primary px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2"
            >
              <span>Explore Pipeline</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <motion.button
            type="button"
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={claySpring}
            onClick={() => setNewDealModalOpen(true)}
            className="clay-btn-soft px-5 py-3 rounded-full text-sm font-bold flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>New Deal</span>
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}
