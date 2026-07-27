"use client";

import { useEffect, useState } from "react";

export type ScrollState = {
  y: number;
  progress: number;
  direction: "up" | "down" | null;
};

/** Lightweight scroll position + direction tracker */
export function useScroll() {
  const [scroll, setScroll] = useState<ScrollState>({
    y: 0,
    progress: 0,
    direction: null,
  });

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? y / max : 0;
      const direction = y > lastY ? "down" : y < lastY ? "up" : null;

      lastY = y;
      setScroll({ y, progress, direction });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return scroll;
}
