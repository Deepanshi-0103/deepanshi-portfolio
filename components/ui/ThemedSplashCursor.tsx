"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const SplashCursor = dynamic(() => import("@/components/bits/SplashCursor"), {
  ssr: false,
});

/** Full-viewport copper fluid cursor (React Bits SplashCursor, themed). */
export function ThemedSplashCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.innerWidth < 768) return;
    setEnabled(true);
  }, [reduced]);

  if (!enabled) return null;

  return (
    <SplashCursor
      SIM_RESOLUTION={128}
      DYE_RESOLUTION={1440}
      DENSITY_DISSIPATION={3.5}
      VELOCITY_DISSIPATION={2}
      PRESSURE={0.1}
      CURL={3}
      SPLAT_RADIUS={0.2}
      SPLAT_FORCE={6000}
      COLOR_UPDATE_SPEED={10}
      BACK_COLOR={{ r: 0, g: 0, b: 0 }}
      TRANSPARENT
      RAINBOW_MODE
      COLOR="#E8913A"
    />
  );
}
