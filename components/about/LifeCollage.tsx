"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { LIFE_COLLAGE } from "@/lib/constants";
import { CollageImage } from "@/components/about/CollageImage";
import { MacDots } from "@/components/ui/MacDots";
import { cn } from "@/lib/utils";

/**
 * Mac-window collage with lazy-loaded GSAP hover:
 * hovered frame lifts to the front; others ease back.
 */
export function LifeCollage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;

      const frames = Array.from(
        stage.querySelectorAll<HTMLElement>("[data-life-frame]"),
      );

      frames.forEach((frame) => {
        frame.style.zIndex = String(Number(frame.dataset.zDefault ?? 1));
      });

      let disposed = false;
      let gsapApi: typeof import("gsap").default | null = null;
      const removeListeners: Array<() => void> = [];

      void import("gsap").then(({ default: gsap }) => {
        if (disposed || !stageRef.current) return;
        gsapApi = gsap;

        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        frames.forEach((frame) => {
          const baseZ = Number(frame.dataset.zDefault ?? 1);

          const onEnter = () => {
            frames.forEach((other) => {
              if (other === frame) return;
              gsap.to(other, {
                scale: reduceMotion ? 1 : 0.97,
                filter: reduceMotion ? "none" : "brightness(0.72)",
                duration: 0.35,
                ease: "power2.out",
                overwrite: "auto",
              });
            });

            gsap.set(frame, { zIndex: 40 });
            gsap.to(frame, {
              scale: reduceMotion ? 1 : 1.07,
              y: reduceMotion ? 0 : -10,
              filter: "brightness(1)",
              duration: 0.42,
              ease: "power3.out",
              overwrite: "auto",
            });
          };

          const onLeave = () => {
            gsap.set(frame, { zIndex: baseZ });
            frames.forEach((el) => {
              gsap.to(el, {
                scale: 1,
                y: 0,
                filter: "brightness(1)",
                duration: 0.4,
                ease: "power3.out",
                overwrite: "auto",
              });
            });
          };

          frame.addEventListener("pointerenter", onEnter);
          frame.addEventListener("pointerleave", onLeave);
          removeListeners.push(() => {
            frame.removeEventListener("pointerenter", onEnter);
            frame.removeEventListener("pointerleave", onLeave);
          });
        });
      });

      return () => {
        disposed = true;
        removeListeners.forEach((fn) => fn());
        if (gsapApi) gsapApi.killTweensOf(frames);
      };
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="relative">
      <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0c0c0c] shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:rounded-[1.75rem]">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <MacDots />
          <p className="font-mono text-[0.6rem] tracking-[0.2em] text-white/35 uppercase">
            beyond.code
          </p>
        </div>

        <div
          ref={stageRef}
          className="relative min-h-[22rem] w-full p-6 sm:min-h-[30rem] sm:p-8 lg:min-h-[34rem] lg:p-9"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-6 -left-4 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(232,145,58,0.28),transparent_70%)] blur-2xl"
          />

          {LIFE_COLLAGE.map((img) => (
            <CollageImage
              key={img.src}
              src={img.src}
              fallback={img.fallback}
              alt={img.alt}
              objectPosition={img.objectPosition}
              data-life-frame
              data-z-default={img.z}
              className={cn(
                "cursor-pointer will-change-transform [transform-origin:center]",
                img.className,
              )}
              style={{ zIndex: img.z }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
