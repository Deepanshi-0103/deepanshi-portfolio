"use client";

import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";
import { COLOR_BENDS_COPPER } from "@/lib/fx-theme";
import { useLoading } from "@/hooks/useLoading";

const ColorBends = dynamic(() => import("@/components/bits/ColorBends"), {
  ssr: false,
  loading: () => null,
});

type Props = {
  className?: string;
};

/** Hero ColorBends — muted copper, centered coverage, soft intensity */
export function ColorBendsBackground({ className }: Props) {
  const { hasLoaded, isLoading } = useLoading();
  const ready = hasLoaded || !isLoading;

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,90,43,0.14)_0%,transparent_55%),#050505]" />

      {ready && (
        <div
          className="absolute inset-0 h-full w-full"
          style={{ width: "100%", height: "100%" }}
        >
          <ColorBends
            rotation={0}
            speed={0.22}
            colors={[...COLOR_BENDS_COPPER]}
            transparent
            autoRotate={0.06}
            scale={1.05}
            frequency={2.4}
            warpStrength={1.1}
            mouseInfluence={0}
            parallax={0}
            noise={0.04}
            iterations={3}
            intensity={0.75}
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

      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  );
}
