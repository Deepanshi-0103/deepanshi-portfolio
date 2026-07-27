"use client";

import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";
import { useLoading } from "@/hooks/useLoading";

const Galaxy = dynamic(() => import("@/components/bits/Galaxy"), {
  ssr: false,
  loading: () => null,
});

type Props = {
  className?: string;
};

/**
 * Hero-only Galaxy starfield.
 * Always shows a CSS star fallback; mounts WebGL as soon as the loader finishes
 * (does not wait on reduced-motion — stars are ambient, not motion-heavy UI).
 */
export function GalaxyBackground({ className }: Props) {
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
      <div className="absolute inset-0 bg-[#030303]" />

      {/* CSS fallback stars — always visible even if WebGL fails */}
      <div
        className="absolute inset-0 opacity-90"
        style={{
          backgroundImage: `
            radial-gradient(1.5px 1.5px at 12% 18%, rgba(255,255,255,0.85), transparent),
            radial-gradient(1px 1px at 28% 42%, rgba(255,220,180,0.7), transparent),
            radial-gradient(1.5px 1.5px at 44% 12%, rgba(255,255,255,0.75), transparent),
            radial-gradient(1px 1px at 62% 36%, rgba(255,200,140,0.65), transparent),
            radial-gradient(2px 2px at 78% 22%, rgba(255,255,255,0.9), transparent),
            radial-gradient(1px 1px at 88% 58%, rgba(255,220,180,0.6), transparent),
            radial-gradient(1.5px 1.5px at 18% 68%, rgba(255,255,255,0.7), transparent),
            radial-gradient(1px 1px at 36% 78%, rgba(255,200,140,0.55), transparent),
            radial-gradient(1.5px 1.5px at 54% 62%, rgba(255,255,255,0.8), transparent),
            radial-gradient(1px 1px at 72% 84%, rgba(255,220,180,0.5), transparent),
            radial-gradient(2px 2px at 8% 88%, rgba(255,255,255,0.65), transparent),
            radial-gradient(1px 1px at 94% 8%, rgba(255,200,140,0.7), transparent)
          `,
          backgroundRepeat: "repeat",
          backgroundSize: "720px 720px",
        }}
      />

      {ready && (
        <div className="absolute inset-0 h-full w-full">
          <Galaxy
            mouseRepulsion
            mouseInteraction
            density={0.9}
            glowIntensity={0.4}
            saturation={0.4}
            hueShift={25}
            twinkleIntensity={0.18}
            rotationSpeed={0.03}
            repulsionStrength={1.6}
            autoCenterRepulsion={0}
            starSpeed={0.2}
            speed={0.35}
            transparent
            className="h-full w-full min-h-full"
            style={{ width: "100%", height: "100%", minHeight: "100%" }}
          />
        </div>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(232,145,58,0.16)_0%,transparent_52%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
}
