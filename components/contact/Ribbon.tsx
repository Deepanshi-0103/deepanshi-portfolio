"use client";

import { motion } from "framer-motion";

function Ribbon({
  items,
  reverse,
}: {
  items: readonly string[];
  reverse?: boolean;
}) {
  const track = [...items, ...items, ...items, ...items];

  return (
    <div className="overflow-hidden border-y border-white/10 bg-[#141414]/90 py-5 backdrop-blur-sm sm:py-6">
      <motion.div
        className="flex w-max gap-8 whitespace-nowrap will-change-transform"
        animate={reverse ? { x: ["-50%", "0%"] } : { x: ["0%", "-50%"] }}
        transition={{
          duration: reverse ? 42 : 38,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {track.map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="flex items-center gap-8 font-serif text-lg leading-none text-white/90 italic sm:text-xl"
          >
            {label}
            <span className="text-sm text-white/40 not-italic">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export { Ribbon };
