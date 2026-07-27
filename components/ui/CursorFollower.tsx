"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { lerp } from "@/lib/utils";
import { cn } from "@/lib/utils";

/**
 * Copper cursor ring. Only hides the system cursor after the custom
 * cursor is actually tracking — so you never end up with zero cursors.
 */
export function CursorFollower() {
  const reduced = useReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.innerWidth < 768) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    let armed = false;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!armed) {
        armed = true;
        current.x = e.clientX;
        current.y = e.clientY;
        setActive(true);
        document.documentElement.classList.add("has-custom-cursor");
      }
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      setHovering(Boolean(el?.closest("a, button, [data-cursor='hover']")));
    };

    const tick = () => {
      current.x = lerp(current.x, target.x, 0.2);
      current.y = lerp(current.y, target.y, 0.2);
      const x = current.x;
      const y = current.y;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[120] hidden md:block"
    >
      <div
        ref={ringRef}
        className={cn(
          "absolute top-0 left-0 rounded-full border transition-[width,height,background-color,border-color,opacity,box-shadow] duration-200",
          hovering
            ? "h-14 w-14 border-[var(--accent-soft)] bg-[var(--accent)]/20"
            : "h-9 w-9 border-[var(--accent-soft)]/70 bg-[var(--accent)]/10",
          active ? "opacity-100" : "opacity-0",
        )}
        style={{
          boxShadow: "0 0 18px var(--accent-glow)",
          willChange: "transform",
        }}
      />
      <div
        ref={dotRef}
        className={cn(
          "absolute top-0 left-0 size-2 rounded-full bg-[var(--accent-soft)] transition-opacity duration-200",
          active ? "opacity-100" : "opacity-0",
        )}
        style={{
          boxShadow: "0 0 10px var(--accent-glow)",
          willChange: "transform",
        }}
      />
    </div>
  );
}
