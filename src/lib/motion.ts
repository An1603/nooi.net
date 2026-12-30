import type { Transition, Variants } from "motion/react";

export const springSoft: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 34,
  mass: 0.9,
};

export const springSnap: Transition = {
  type: "spring",
  stiffness: 600,
  damping: 32,
  mass: 0.6,
};

export const easeOut: Transition = {
  duration: 0.22,
  ease: [0.22, 1, 0.36, 1],
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: easeOut },
  exit: { opacity: 0, y: 4, transition: { duration: 0.15 } },
};

export const cardIn: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  show: { opacity: 1, scale: 1, transition: easeOut },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.12 } },
};
