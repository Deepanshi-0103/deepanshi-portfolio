"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Magnetic } from "@/components/ui/Magnetic";
import { useLoading } from "@/hooks/useLoading";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroActions() {
  const { isLoading } = useLoading();
  const reduced = useReducedMotion();
  const ready = reduced || !isLoading;

  return (
    <motion.div
      className="relative z-10 mt-[clamp(2.5rem,8vh,5rem)]"
      initial={false}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <Magnetic strength={0.25}>
        <a
          href={SITE.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="hover"
          className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/45 px-6 py-3 text-sm text-white backdrop-blur-md transition-all duration-300 hover:border-[var(--accent)]/55 hover:bg-[var(--accent)]/25 hover:text-white hover:shadow-[0_0_32px_var(--accent-glow)]"
        >
          View Resume
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </Magnetic>
    </motion.div>
  );
}
