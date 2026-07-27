"use client";

import { motion } from "framer-motion";
import { SITE } from "@/lib/constants";
import { LifeCollage } from "@/components/about/LifeCollage";

/**
 * Life outside the terminal — Mac collage (left) + informal copy (right).
 */
export function CommunityPresenceSection() {
  const { presenceCopy } = SITE;

  return (
    <div className="mt-20 border-t border-white/10 pt-16 sm:mt-24 sm:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <LifeCollage />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[0.7rem] font-semibold tracking-[0.28em] text-[var(--accent-soft)] uppercase">
            {presenceCopy.heading}
          </p>
          <h3 className="mt-3 font-sans text-[clamp(1.75rem,3.8vw,2.75rem)] font-bold tracking-tight text-white">
            {presenceCopy.title}
          </h3>
          <p className="mt-5 text-sm leading-relaxed whitespace-pre-line text-white/55 sm:text-base sm:leading-7">
            {presenceCopy.story}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
