"use client";

import { useEffect, useState } from "react";

export type MousePosition = {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
};

const initial: MousePosition = {
  x: 0,
  y: 0,
  normalizedX: 0,
  normalizedY: 0,
};

/** Tracks pointer position in pixels and -1..1 normalized viewport coords */
export function useMouse() {
  const [mouse, setMouse] = useState<MousePosition>(initial);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      const { innerWidth, innerHeight } = window;

      setMouse({
        x: clientX,
        y: clientY,
        normalizedX: (clientX / innerWidth) * 2 - 1,
        normalizedY: (clientY / innerHeight) * 2 - 1,
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return mouse;
}
