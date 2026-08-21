"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/lib/constants";
import { copperHyperspeedOptions } from "@/lib/fx-theme";
import { useLoading } from "@/hooks/useLoading";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const Hyperspeed = dynamic(() => import("@/components/bits/Hyperspeed"), {
  ssr: false,
  loading: () => null,
});

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

type LoadingScreenProps = {
  minDurationMs?: number;
};

export function LoadingScreen({ minDurationMs = 1600 }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [showFx, setShowFx] = useState(false);
  const [fxFailed, setFxFailed] = useState(false);
  const reduced = useReducedMotion();
  const { finishLoading } = useLoading();

  useEffect(() => {
    // Prefetch hero ColorBends while splash shows — avoids blank gap after exit
    void import("@/components/bits/ColorBends");

    const boot = window.setTimeout(() => setShowFx(true), 80);
    const timer = window.setTimeout(() => {
      setVisible(false);
      window.setTimeout(() => finishLoading(), reduced ? 180 : 450);
    }, minDurationMs);

    return () => {
      window.clearTimeout(boot);
      window.clearTimeout(timer);
    };
  }, [minDurationMs, finishLoading, reduced]);

  return (
    <AnimatePresence onExitComplete={finishLoading}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] overflow-hidden bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduced ? 0.2 : 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          aria-live="polite"
          aria-label="Loading"
        >
          {!reduced && showFx && !fxFailed && (
            <div
              className="absolute inset-0"
              style={{ width: "100vw", height: "100dvh" }}
            >
              <WebGLErrorBoundary onError={() => setFxFailed(true)}>
                <Hyperspeed effectOptions={copperHyperspeedOptions} />
              </WebGLErrorBoundary>
            </div>
          )}

          {(reduced || fxFailed || !showFx) && (
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,145,58,0.28)_0%,transparent_55%)]" />
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50" />

          <div className="relative z-10 flex h-full flex-col items-center justify-center gap-5 px-6">
            <motion.p
              className="font-mono text-[0.65rem] tracking-[0.4em] text-[var(--accent-soft)] uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
              Initializing
            </motion.p>

            <motion.h1
              className="text-center font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {SITE.name}
            </motion.h1>

            <motion.div
              className="h-px w-44 overflow-hidden bg-white/15"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
            >
              <motion.div
                className="h-full w-1/2 bg-[linear-gradient(90deg,transparent,var(--accent-soft),transparent)]"
                animate={{ x: ["-100%", "200%"] }}
                transition={{
                  duration: 1.15,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
