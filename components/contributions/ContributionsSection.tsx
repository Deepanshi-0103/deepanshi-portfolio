"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { IconGitHub } from "@/components/ui/social-icons";
import { SITE } from "@/lib/constants";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const GitHubCalendar = dynamic(
  () =>
    import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-40 items-center justify-center text-sm text-white/30">
        Loading contributions…
      </div>
    ),
  },
);

const theme = {
  dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
};

export function ContributionsSection() {
  const rootRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const calendarWrapRef = useRef<HTMLDivElement>(null);
  const [blockSize, setBlockSize] = useState(12);

  useEffect(() => {
    const el = calendarWrapRef.current;
    if (!el) return;

    const update = () => {
      // Fit ~53 weeks without horizontal scroll:
      // width ≈ dayLabel + weeks*block + (weeks-1)*margin
      const width = el.clientWidth;
      const dayLabel = 28;
      const weeks = 53;
      const marginRatio = 0.28;
      const next = Math.max(
        9,
        Math.min(
          16,
          Math.floor(
            (width - dayLabel) / (weeks + (weeks - 1) * marginRatio),
          ),
        ),
      );
      setBlockSize(next);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      gsap.from(".contrib-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 75%",
          once: true,
        },
      });

      const card = cardRef.current;
      const cta = rootRef.current?.querySelector<HTMLElement>(".github-cta");
      const cleanups: Array<() => void> = [];

      if (card) {
        const onEnter = () => {
          gsap.to(card, {
            y: -4,
            boxShadow: "0 0 40px rgba(57, 211, 83, 0.12)",
            borderColor: "rgba(57, 211, 83, 0.35)",
            duration: 0.35,
            ease: "power2.out",
          });
        };
        const onLeave = () => {
          gsap.to(card, {
            y: 0,
            boxShadow: "0 0 0 rgba(0,0,0,0)",
            borderColor: "rgba(255,255,255,0.1)",
            duration: 0.35,
            ease: "power2.out",
          });
        };
        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        });
      }

      if (cta) {
        const onEnter = () =>
          gsap.to(cta, {
            scale: 1.05,
            boxShadow: "0 0 28px rgba(57,211,83,0.4)",
            borderColor: "rgba(52,211,153,0.85)",
            duration: 0.3,
            ease: "power2.out",
          });
        const onLeave = () =>
          gsap.to(cta, {
            scale: 1,
            boxShadow: "0 0 20px rgba(57,211,83,0.15)",
            borderColor: "rgba(16,185,129,0.5)",
            duration: 0.3,
            ease: "power2.out",
          });
        cta.addEventListener("mouseenter", onEnter);
        cta.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          cta.removeEventListener("mouseenter", onEnter);
          cta.removeEventListener("mouseleave", onLeave);
        });
      }

      return () => cleanups.forEach((fn) => fn());
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-black px-4 pt-8 pb-24 sm:px-6 sm:pt-10 sm:pb-28 lg:pb-32"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <div className="contrib-reveal mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-[0.68rem] font-medium tracking-[0.22em] text-white uppercase">
          <IconGitHub className="size-3.5" strokeWidth={1.5} />
          Open Source
        </div>

        <h2 className="contrib-reveal font-sans text-[clamp(1.9rem,4.5vw,3rem)] font-bold tracking-tight text-white">
          My code contributions
        </h2>
        <p className="contrib-reveal mt-3 text-sm text-white/45 sm:text-base">
          Consistent contributions and continuous learning
        </p>
      </div>

      <div
        ref={cardRef}
        className="contrib-reveal mx-auto mt-8 w-full max-w-5xl rounded-[1.5rem] border border-white/10 bg-[#0c0c0c] p-5 sm:mt-10 sm:p-7 lg:max-w-6xl lg:p-8"
        style={{ borderColor: "rgba(255,255,255,0.1)" }}
      >
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <IconGitHub className="size-5 text-white" strokeWidth={1.5} />
            <div className="text-left">
              <p className="font-semibold text-white">{SITE.name}</p>
              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/40 transition-colors hover:text-emerald-400"
              >
                @{SITE.githubUsername} · live from GitHub
              </a>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[0.7rem] text-white/40">
            <span>Less</span>
            <span className="flex gap-1">
              {theme.dark.map((c) => (
                <span
                  key={c}
                  className="size-2.5 rounded-[3px]"
                  style={{ backgroundColor: c }}
                />
              ))}
            </span>
            <span>More</span>
          </div>
        </div>

        <div
          ref={calendarWrapRef}
          className="w-full overflow-x-hidden pb-2 text-white/70 [&_.react-activity-calendar]:mx-auto [&_.react-activity-calendar]:max-w-full"
        >
          <GitHubCalendar
            username={SITE.githubUsername}
            colorScheme="dark"
            theme={theme}
            blockSize={blockSize}
            blockMargin={Math.max(2, Math.round(blockSize * 0.28))}
            fontSize={12}
          />
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="github-cta group inline-flex items-center gap-2 rounded-full border border-emerald-500/50 bg-black/40 px-5 py-2.5 text-sm text-emerald-400 shadow-[0_0_20px_rgba(57,211,83,0.15)] transition-colors hover:border-emerald-400 hover:text-emerald-300"
          >
            <IconGitHub className="size-4" strokeWidth={1.5} />
            Visit GitHub Profile
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
