"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type FeatureArcProps = {
  className?: string;
};

/** Glowing copper feature arc — always visible, flare pulses */
export function FeatureArc({ className }: FeatureArcProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const flare = rootRef.current?.querySelector(".arc-flare");
      if (!flare || reduced) return;

      gsap.fromTo(
        flare,
        { opacity: 0.45, scale: 0.85 },
        {
          opacity: 1,
          scale: 1,
          duration: 2.2,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        },
      );
    },
    { scope: rootRef, dependencies: [reduced] },
  );

  return (
    <div
      ref={rootRef}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 top-[8%] z-0 mx-auto h-[42%] max-h-[320px] w-[min(920px,94%)]",
        className,
      )}
    >
      <svg
        viewBox="0 0 900 220"
        fill="none"
        className="h-full w-full overflow-visible"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="arcGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="rgba(232,145,58,0)" />
            <stop offset="22%" stopColor="rgba(232,145,58,0.45)" />
            <stop offset="50%" stopColor="rgba(255,200,140,1)" />
            <stop offset="78%" stopColor="rgba(232,145,58,0.45)" />
            <stop offset="100%" stopColor="rgba(232,145,58,0)" />
          </linearGradient>
          <filter id="arcGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d="M40 190 C 220 20, 680 20, 860 190"
          stroke="url(#arcGrad)"
          strokeWidth="2.25"
          strokeLinecap="round"
          filter="url(#arcGlow)"
        />

        <g
          className="arc-flare origin-center"
          style={{ transformOrigin: "450px 55px" }}
        >
          <circle cx="450" cy="52" r="3.5" fill="#fff" />
          <circle
            cx="450"
            cy="52"
            r="12"
            fill="rgba(255,200,140,0.4)"
            filter="url(#arcGlow)"
          />
          <line
            x1="436"
            y1="52"
            x2="464"
            y2="52"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="1.1"
          />
          <line
            x1="450"
            y1="38"
            x2="450"
            y2="66"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="1.1"
          />
        </g>
      </svg>
    </div>
  );
}
