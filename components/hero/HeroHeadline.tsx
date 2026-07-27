"use client";

import { motion } from "framer-motion";
import { SITE } from "@/lib/constants";
import { useLoading } from "@/hooks/useLoading";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroHeadline() {
  const reduced = useReducedMotion();
  const { isLoading } = useLoading();
  const ready = reduced || !isLoading;

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4">
      <motion.p
        className="absolute top-[8%] left-0 hidden max-w-[220px] font-mono text-[0.62rem] leading-relaxed tracking-[0.14em] text-white/45 uppercase md:block lg:left-4 lg:max-w-[260px]"
        initial={false}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        {SITE.name} — {SITE.tagline}
      </motion.p>

      <h1 className="font-sans text-center text-[clamp(2.8rem,10vw,7.25rem)] leading-[0.9] font-black tracking-[-0.04em] text-white uppercase">
        {SITE.headline.map((line, i) => (
          <span key={line} className="block overflow-hidden py-[0.05em]">
            <motion.span
              className="inline-block"
              initial={false}
              animate={
                ready ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }
              }
              transition={{
                duration: 0.85,
                delay: 0.1 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.p
        className="absolute right-0 bottom-[-12%] hidden max-w-[240px] text-right font-mono text-[0.62rem] leading-relaxed tracking-[0.14em] text-white/45 uppercase md:block lg:right-4 lg:max-w-[280px]"
        initial={false}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {SITE.subline}
      </motion.p>
    </div>
  );
}
