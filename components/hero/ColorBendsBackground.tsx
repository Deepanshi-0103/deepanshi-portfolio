"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";
import { COLOR_BENDS_COPPER } from "@/lib/fx-theme";

const ColorBends = dynamic(() => import("@/components/bits/ColorBends"), {
  ssr: false,
  loading: () => null,
});

type Props = {
  className?: string;
};

/** Hero ColorBends — soft copper, warmed during splash so landing isn’t blank */
export function ColorBendsBackground({ className }: Props) {
  const [mounted, setMounted] = useState(false);
  const [fxReady, setFxReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const id = window.requestAnimationFrame(() => {
      if (!cancelled) setMounted(true);
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(id);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const t = window.setTimeout(() => setFxReady(true), 200);
    return () => window.clearTimeout(t);
  }, [mounted]);

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden",
        className,
      )}
    >
      {/* Instant static stand-in so landing never flashes empty */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,90,43,0.1)_0%,transparent_55%),#050505]" />

      {mounted && (
        <div
          className={cn(
            "absolute inset-0 h-full w-full transition-opacity duration-700 ease-out",
            fxReady ? "opacity-100" : "opacity-0",
          )}
          style={{ width: "100%", height: "100%" }}
        >
          <ColorBends
            rotation={0}
            speed={0.18}
            colors={[...COLOR_BENDS_COPPER]}
            transparent
            autoRotate={0.05}
            scale={1.05}
            frequency={2.05}
            warpStrength={1.0}
            mouseInfluence={0}
            parallax={0}
            noise={0.035}
            iterations={3}
            intensity={0.55}
            bandWidth={4.8}
            className="h-full w-full"
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
            }}
          />
        </div>
      )}

      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,0,0,0.58)_100%)]" />
    </div>
  );
}
