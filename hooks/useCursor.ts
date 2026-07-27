"use client";

import { useEffect, useRef, useState } from "react";
import { lerp } from "@/lib/utils";

export type CursorState = {
  x: number;
  y: number;
  isHovering: boolean;
};

/**
 * Smooth cursor follower position via rAF lerp.
 * Pair with a fixed pointer-events-none element.
 */
export function useCursor() {
  const [cursor, setCursor] = useState<CursorState>({
    x: 0,
    y: 0,
    isHovering: false,
  });

  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) return;

    let frame = 0;

    const onMove = (event: MouseEvent) => {
      target.current.x = event.clientX;
      target.current.y = event.clientY;
    };

    const onOver = (event: MouseEvent) => {
      const el = event.target as HTMLElement | null;
      const interactive = Boolean(
        el?.closest("a, button, [data-cursor='hover']"),
      );
      setCursor((prev) =>
        prev.isHovering === interactive
          ? prev
          : { ...prev, isHovering: interactive },
      );
    };

    const tick = () => {
      current.current.x = lerp(current.current.x, target.current.x, 0.18);
      current.current.y = lerp(current.current.y, target.current.y, 0.18);

      setCursor((prev) => ({
        ...prev,
        x: current.current.x,
        y: current.current.y,
      }));

      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return cursor;
}
