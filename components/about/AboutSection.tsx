"use client";

import { BentoGrid } from "@/components/about/BentoGrid";
import { AboutMeScrollSection } from "@/components/about/AboutMeScrollSection";
import { CommunityPresenceSection } from "@/components/about/CommunityPresenceSection";
import { SECTION_IDS } from "@/lib/constants";

export function AboutSection() {
  return (
    <section
      id={SECTION_IDS.about}
      className="relative bg-black px-4 pt-6 pb-16 sm:px-6 sm:pt-8 sm:pb-20 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <BentoGrid />
        {/* 1) About me + horizontal photo scroll */}
        <AboutMeScrollSection />
        {/* 2) Personality / life outside code */}
        <CommunityPresenceSection />
      </div>
    </section>
  );
}
