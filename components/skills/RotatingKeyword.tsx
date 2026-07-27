"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TECH_KEYWORDS } from "@/data/skills";

/** Cycles scale / deploy / orchestrate / … every 1 second */
export function RotatingKeyword() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TECH_KEYWORDS.length);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const word = TECH_KEYWORDS[index];

  return (
    <span
      className="relative inline-grid min-w-[12ch] justify-items-start text-left"
      aria-live="polite"
    >
      <span className="invisible col-start-1 row-start-1 font-bold" aria-hidden>
        orchestrate
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          className="col-start-1 row-start-1 text-white/45"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
