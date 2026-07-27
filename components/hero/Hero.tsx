"use client";

import { ColorBendsBackground } from "@/components/hero/ColorBendsBackground";
import { FloatingSocialGhosts } from "@/components/hero/FloatingSocialGhosts";
import { HeroHeadline } from "@/components/hero/HeroHeadline";
import { HeroActions } from "@/components/hero/HeroActions";
import { HeroCornerActions } from "@/components/hero/HeroCornerActions";
import { SECTION_IDS } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id={SECTION_IDS.hero}
      className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-black"
    >
      <ColorBendsBackground />

      {/* Horizon glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[38vh]"
      >
        <div className="absolute inset-x-[-15%] bottom-[-32%] h-[75%] rounded-[100%] bg-[radial-gradient(ellipse_at_bottom,rgba(232,145,58,0.45)_0%,rgba(196,106,26,0.14)_40%,transparent_70%)] blur-2xl" />
        <div className="absolute inset-x-[8%] bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgba(240,168,90,0.75),transparent)]" />
      </div>

      {/* Ghost socials above bg, below text — clickable */}
      <FloatingSocialGhosts />

      {/* pointer-events-none so social SVGs underneath remain clickable */}
      <div className="pointer-events-none relative z-10 flex w-full flex-col items-center pt-20 pb-24">
        <HeroHeadline />
        <div className="pointer-events-auto">
          <HeroActions />
        </div>
      </div>

      <HeroCornerActions />
    </section>
  );
}
