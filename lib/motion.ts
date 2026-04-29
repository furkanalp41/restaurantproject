import type { Variants, Transition } from "motion/react";

export const easeOutExpo = [0.22, 1, 0.36, 1] as const;
export const easeInOutQuart = [0.76, 0, 0.24, 1] as const;

export const baseTransition: Transition = {
  duration: 0.9,
  ease: easeOutExpo,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easeOutExpo },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.1, ease: easeOutExpo } },
};

export const stagger = (delayChildren = 0, staggerChildren = 0.08): Variants => ({
  hidden: {},
  show: {
    transition: { delayChildren, staggerChildren },
  },
});

export const wordReveal: Variants = {
  hidden: { y: "115%" },
  show: {
    y: "0%",
    transition: { duration: 1.0, ease: easeOutExpo },
  },
};
