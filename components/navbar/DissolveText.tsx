"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type DissolveTextProps = {
  text: string;
  className?: string;
  active?: boolean;
};

/**
 * Letter dissolve on hover — color shifts to copper then solid white.
 */
export function DissolveText({ text, className, active }: DissolveTextProps) {
  const [hovered, setHovered] = useState(false);
  const chars = text.split("");

  return (
    <span
      className={cn("inline-flex", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {chars.map((char, i) => {
        const dissolving = hovered && !active;
        return (
          <span
            key={`${char}-${i}`}
            className={cn(
              "inline-block transition-[color,opacity,filter,transform] duration-300 ease-out",
              active && "text-black",
            )}
            style={{
              transitionDelay: dissolving ? `${i * 28}ms` : `${(chars.length - i) * 16}ms`,
              color: active
                ? undefined
                : dissolving
                  ? i % 2 === 0
                    ? "var(--accent-soft)"
                    : "#ffffff"
                  : "rgba(255,255,255,0.55)",
              opacity: dissolving ? (i % 3 === 0 ? 0.55 : 1) : 1,
              filter: dissolving && i % 4 === 0 ? "blur(1.5px)" : "blur(0px)",
              transform: dissolving
                ? `translateY(${i % 2 === 0 ? -1.5 : 1.5}px)`
                : "translateY(0)",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </span>
  );
}
