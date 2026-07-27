"use client";

import {
  IconGitHub,
  IconInstagram,
  IconLinkedIn,
} from "@/components/ui/social-icons";
import { SOCIALS } from "@/lib/constants";

const iconMap = {
  github: IconGitHub,
  linkedin: IconLinkedIn,
  instagram: IconInstagram,
} as const;

const positions = [
  "absolute top-[38%] left-[6%] z-[5] sm:left-[10%] lg:left-[12%]",
  "absolute top-[20%] right-[8%] z-[5] sm:right-[14%] lg:right-[16%]",
  "absolute top-[52%] right-[5%] z-[5] sm:right-[9%] lg:right-[11%]",
] as const;

const sizes = [
  "size-[clamp(4.5rem,12vw,9rem)]",
  "size-[clamp(4rem,11vw,8rem)]",
  "size-[clamp(3.5rem,9vw,7rem)]",
] as const;

/** Large outline social marks — real clickable links */
export function FloatingSocialGhosts() {
  return (
    <div className="absolute inset-0 z-[5]">
      {SOCIALS.map((social, i) => {
        const Icon = iconMap[social.icon];
        return (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${social.label}`}
            data-cursor="hover"
            className={`${positions[i]} block text-white/15 transition-colors duration-300 hover:text-[var(--accent-soft)]/55 focus-visible:text-[var(--accent-soft)]/70 focus-visible:outline-none`}
          >
            <Icon strokeWidth={0.75} className={sizes[i]} />
          </a>
        );
      })}
    </div>
  );
}
