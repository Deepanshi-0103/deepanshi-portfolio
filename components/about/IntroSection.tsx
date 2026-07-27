"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { FeatureArc } from "@/components/hero/FeatureArc";
import { SITE, SECTION_IDS } from "@/lib/constants";

/** Page 2 — cinematic intro with copper feature arc */
export function IntroSection() {
  return (
    <section
      id={SECTION_IDS.intro}
      className="relative flex items-center justify-center overflow-hidden bg-black px-6 pt-20 pb-8 sm:pt-24 sm:pb-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,145,58,0.1)_0%,transparent_55%)]" />

      <FeatureArc className="top-[14%] h-[38%] max-h-[300px]" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href={`#${SECTION_IDS.about}`}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/40 bg-black/40 px-4 py-2 text-[0.68rem] font-medium tracking-[0.22em] text-[var(--accent-soft)] uppercase backdrop-blur-md"
          >
            <span className="flex size-5 items-center justify-center rounded-full border border-[var(--accent)]/50">
              <Sparkles className="size-3" />
            </span>
            Get to know me
          </Link>
        </motion.div>

        <motion.h2
          className="font-sans text-[clamp(2.4rem,7vw,5.5rem)] leading-[1.05] font-bold tracking-tight text-white"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {SITE.introTitle}{" "}
          <span className="mt-1 block bg-[linear-gradient(180deg,#ffffff_25%,rgba(255,255,255,0.12)_100%)] bg-clip-text text-[1.15em] text-transparent">
            {SITE.introAccent}
          </span>
        </motion.h2>

        <motion.p
          className="mt-6 max-w-xl text-base text-white/55 italic sm:text-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {SITE.introSub}
        </motion.p>
      </div>
    </section>
  );
}
