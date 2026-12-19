"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { clayPopItem, claySpring } from "@/core/motion/springs";
import { clsx } from "clsx";

type Tone = "panel" | "lavender" | "pink" | "amber" | "blue";

interface ClayCardProps extends HTMLMotionProps<"div"> {
  tone?: Tone;
  interactive?: boolean;
}

const TONE_MAP: Record<Tone, string> = {
  panel: "clay-panel shadow-clay-panel",
  lavender: "kpi-lavender rounded-clay border-[1.5px] border-white/90",
  pink: "kpi-pink rounded-clay border-[1.5px] border-white/90",
  amber: "kpi-amber rounded-clay border-[1.5px] border-white/90",
  blue: "kpi-blue rounded-clay border-[1.5px] border-white/90",
};

export function ClayCard({
  tone = "panel",
  interactive = false,
  className,
  children,
  ...rest
}: ClayCardProps) {
  return (
    <motion.div
      variants={clayPopItem}
      whileHover={interactive ? { y: -6, scale: 1.02 } : undefined}
      whileTap={interactive ? { scale: 0.97 } : undefined}
      transition={claySpring}
      className={clsx(
        TONE_MAP[tone],
        interactive && "cursor-pointer",
        className
      )}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
