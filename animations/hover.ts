import type { Variants } from "framer-motion";

export const cardHover: Variants = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -6,
    scale: 1.01,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

export const imageZoom: Variants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.08,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export const glowPulse: Variants = {
  rest: { opacity: 0.45 },
  hover: {
    opacity: 0.85,
    transition: { duration: 0.4 },
  },
};
