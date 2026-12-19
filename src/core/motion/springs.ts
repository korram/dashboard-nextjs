import type { Transition, Variants } from "framer-motion";

export const claySpring: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 24,
  mass: 0.8,
};

export const softSpring: Transition = {
  type: "spring",
  stiffness: 280,
  damping: 22,
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const clayPopItem: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: claySpring,
  },
};
