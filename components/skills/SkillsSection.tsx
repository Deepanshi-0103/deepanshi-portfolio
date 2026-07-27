"use client";

import { motion } from "framer-motion";
import { Crosshair } from "lucide-react";
import { RotatingKeyword } from "@/components/skills/RotatingKeyword";
import { TechMarquee } from "@/components/skills/TechMarquee";
import { techRowPrimary, techRowSecondary } from "@/data/skills";
import { SECTION_IDS } from "@/lib/constants";

export function SkillsSection() {
  return (
    <section
      id={SECTION_IDS.skills}
      className="relative overflow-hidden bg-black px-4 pt-20 pb-10 sm:px-6 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/45 bg-black/50 px-4 py-2 text-[0.68rem] font-medium tracking-[0.2em] text-[var(--accent-soft)] uppercase"
        >
          <Crosshair className="size-3.5 text-[var(--accent-soft)]" />
          My Arsenal
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full flex-wrap items-baseline justify-center gap-x-3 pl-10 font-sans text-[clamp(2rem,6vw,3.75rem)] leading-[1.1] font-bold tracking-tight text-white sm:pl-16 md:pl-24 lg:translate-x-6"
        >
          <span>Technologies i</span>
          <RotatingKeyword />
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-xl text-sm text-white/45 sm:text-base"
        >
          Building modern web experiences with cutting-edge tools and frameworks
        </motion.p>
      </div>

      <div className="relative mt-10 flex w-full flex-col gap-6 sm:mt-12 sm:gap-8">
        <TechMarquee items={techRowPrimary} direction="left" durationSec={35} />
        <TechMarquee
          items={techRowSecondary}
          direction="right"
          durationSec={40}
        />
      </div>
    </section>
  );
}
