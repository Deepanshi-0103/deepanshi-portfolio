"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { TechIcon } from "@/data/skills";
import { cn } from "@/lib/utils";

type TechMarqueeProps = {
  items: TechIcon[];
  direction?: "left" | "right";
  durationSec?: number;
  className?: string;
};

function TechItem({ tech }: { tech: TechIcon }) {
  const [failed, setFailed] = useState(false);
  const src =
    tech.src ?? `https://cdn.simpleicons.org/${tech.slug}/${tech.color}`;

  return (
    <div className="flex w-[7.5rem] shrink-0 flex-col items-center gap-3 px-3">
      <div className="flex size-14 items-center justify-center sm:size-16">
        {failed ? (
          <span
            aria-hidden
            className="flex size-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 font-mono text-[0.65rem] font-semibold text-white/70 sm:size-12 sm:text-xs"
            style={{ color: `#${tech.color}` }}
          >
            {tech.name.slice(0, 3).toUpperCase()}
          </span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt=""
            aria-hidden
            width={48}
            height={48}
            className="size-10 object-contain sm:size-12"
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <span className="text-center text-[0.7rem] tracking-wide text-white/45 sm:text-xs">
        {tech.name}
      </span>
    </div>
  );
}

/** Endless horizontal conveyor — Framer Motion (not blocked by OS reduce-motion CSS) */
export function TechMarquee({
  items,
  direction = "left",
  durationSec = 40,
  className,
}: TechMarqueeProps) {
  const [paused, setPaused] = useState(false);
  const track = [...items, ...items];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden py-3 sm:py-4",
        "[mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]",
        className,
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        className="flex w-max will-change-transform"
        animate={
          paused
            ? undefined
            : direction === "left"
              ? { x: ["0%", "-50%"] }
              : { x: ["-50%", "0%"] }
        }
        transition={
          paused
            ? { duration: 0 }
            : {
                duration: durationSec,
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop",
              }
        }
      >
        {track.map((tech, i) => (
          <TechItem key={`${tech.slug}-${i}`} tech={tech} />
        ))}
      </motion.div>
    </div>
  );
}
