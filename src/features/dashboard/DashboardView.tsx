"use client";

import { motion } from "framer-motion";
import { staggerContainer } from "@/core/motion/springs";
import { HeroBanner } from "./HeroBanner";
import { KpiGrid } from "./KpiGrid";
import { DashboardCharts } from "./DashboardCharts";

export function DashboardView() {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible">
      <HeroBanner />
      <KpiGrid />
      <DashboardCharts />
    </motion.div>
  );
}
