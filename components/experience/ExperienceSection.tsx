"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Code2, Palette } from "lucide-react";
import { experience, type ExperienceItem } from "@/data/experience";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const iconMap = {
  palette: Palette,
  code: Code2,
  briefcase: Briefcase,
  sparkles: Code2,
} as const;

function TimelineCard({
  item,
  side,
}: {
  item: ExperienceItem;
  side: "left" | "right";
}) {
  const Icon = iconMap[item.icon];
  const isLeft = side === "left";

  return (
    <div
      className={cn(
        "timeline-item relative grid w-full grid-cols-1 gap-4 md:grid-cols-2 md:gap-10",
      )}
    >
      {/* Spacer for alternating layout */}
      <div className={cn("hidden md:block", isLeft ? "order-2" : "order-1")} />

      <div
        className={cn(
          "timeline-card relative z-10",
          isLeft ? "md:order-1 md:text-right" : "md:order-2 md:text-left",
        )}
      >
        <p className="text-sm font-medium text-[var(--timeline)]">{item.year}</p>

        <div
          className={cn(
            "mt-2 flex items-center gap-3",
            isLeft ? "md:flex-row-reverse" : "md:flex-row",
          )}
        >
          <h3 className="font-sans text-xl font-bold text-white sm:text-2xl">
            {item.role}
          </h3>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--timeline)]/20 text-[var(--timeline)] ring-1 ring-[var(--timeline)]/30">
            <Icon className="size-4" />
          </span>
        </div>

        <p
          className={cn(
            "mt-1 text-sm font-medium text-white/70",
            isLeft && "md:text-right",
          )}
        >
          {item.company}
          <span className="text-white/35"> · {item.period}</span>
        </p>

        <p
          className={cn(
            "mt-3 max-w-md text-sm leading-relaxed text-white/45",
            isLeft ? "md:ml-auto md:text-right" : "md:mr-auto md:text-left",
          )}
        >
          {item.description}
        </p>
      </div>

      {/* Dot on the center line */}
      <span
        className="timeline-dot absolute top-3 left-1/2 z-20 hidden size-3.5 -translate-x-1/2 rounded-full bg-[var(--timeline)] md:block"
        aria-hidden
      />
    </div>
  );
}

export function ExperienceSection() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".timeline-item");
      const dots = gsap.utils.toArray<HTMLElement>(".timeline-dot");
      const line = rootRef.current?.querySelector(".timeline-progress");

      items.forEach((item, i) => {
        const card = item.querySelector(".timeline-card");
        const fromLeft = i % 2 === 0;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: fromLeft ? -64 : 64,
            y: 24,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none none",
              once: true,
            },
          },
        );

        if (dots[i]) {
          ScrollTrigger.create({
            trigger: item,
            start: "top 55%",
            end: "bottom 55%",
            onEnter: () => {
              dots.forEach((d) => d.classList.remove("timeline-dot-active"));
              dots[i].classList.add("timeline-dot-active");
            },
            onEnterBack: () => {
              dots.forEach((d) => d.classList.remove("timeline-dot-active"));
              dots[i].classList.add("timeline-dot-active");
            },
          });
        }
      });

      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current?.querySelector(".timeline-track"),
              start: "top 70%",
              end: "bottom 30%",
              scrub: true,
            },
          },
        );
      }
      const continued = rootRef.current?.querySelector(".timeline-continued");
      const label = continued?.querySelector<HTMLElement>(".continued-label");
      const lines = continued
        ? gsap.utils.toArray<HTMLElement>(".continued-line", continued)
        : [];

      if (continued && label) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: continued,
            start: "top 85%",
            once: true,
          },
        });

        tl.fromTo(
          lines,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.06,
            immediateRender: false,
          },
        ).fromTo(
          label,
          { opacity: 0, scale: 0.85, y: 12 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.55,
            ease: "back.out(1.6)",
            immediateRender: false,
          },
          "-=0.45",
        );

        const onEnter = () => {
          gsap.to(label, {
            scale: 1.06,
            boxShadow: "0 0 32px rgba(168,85,247,0.45)",
            borderColor: "rgba(168,85,247,0.85)",
            color: "#E9D5FF",
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(lines, {
            filter: "brightness(1.35)",
            duration: 0.3,
          });
        };
        const onLeave = () => {
          gsap.to(label, {
            scale: 1,
            boxShadow: "0 0 24px rgba(168,85,247,0.25)",
            borderColor: "rgba(168,85,247,0.5)",
            color: "#A855F7",
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(lines, {
            filter: "brightness(1)",
            duration: 0.3,
          });
        };

        label.addEventListener("mouseenter", onEnter);
        label.addEventListener("mouseleave", onLeave);
        return () => {
          label.removeEventListener("mouseenter", onEnter);
          label.removeEventListener("mouseleave", onLeave);
        };
      }
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      id={SECTION_IDS.experience}
      className="relative overflow-hidden bg-black px-4 pt-16 pb-8 sm:px-6 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-12"
      style={
        {
          ["--timeline" as string]: "#A855F7",
        } as React.CSSProperties
      }
    >
      <div className="mx-auto mb-16 flex max-w-3xl flex-col items-center text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--timeline)]/45 bg-black/40 px-4 py-2 text-[0.68rem] font-medium tracking-[0.2em] text-[var(--timeline)] uppercase">
          <span className="size-1.5 rounded-full bg-[var(--timeline)] shadow-[0_0_10px_var(--timeline)]" />
          The Story So Far
        </div>
        <h2 className="font-sans text-[clamp(2rem,5vw,3.25rem)] font-bold tracking-tight text-white">
          Tracing my path
        </h2>
      </div>

      <div className="timeline-track relative mx-auto max-w-5xl">
        {/* Center line */}
        <div
          aria-hidden
          className="absolute top-0 bottom-0 left-4 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2"
        />
        <div
          aria-hidden
          className="timeline-progress absolute top-0 left-4 h-full w-px origin-top bg-[var(--timeline)] md:left-1/2 md:-translate-x-1/2"
          style={{ transform: "scaleY(0)" }}
        />

        <div className="flex flex-col gap-16 md:gap-24">
          {experience.map((item, i) => (
            <div key={item.id} className="relative pl-10 md:pl-0">
              <span
                className="absolute top-3 left-4 z-20 size-3 -translate-x-1/2 rounded-full bg-[var(--timeline)] md:hidden"
                aria-hidden
              />
              <TimelineCard
                item={item}
                side={i % 2 === 0 ? "left" : "right"}
              />
            </div>
          ))}
        </div>

        {/* Purple line end-cap — pill sits in the middle of the line */}
        <div className="timeline-continued relative mt-12 flex flex-col items-center pt-6 pb-2 sm:mt-14">
          <div
            aria-hidden
            className="absolute top-0 left-4 h-8 w-px bg-[var(--timeline)] md:left-1/2 md:-translate-x-1/2"
          />
          <div className="relative z-10 flex w-full max-w-lg items-center gap-0">
            <span className="continued-line h-px flex-1 origin-right bg-[linear-gradient(90deg,transparent,var(--timeline))] shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
            <span
              className="continued-label relative z-10 -mx-px shrink-0 cursor-default rounded-full border border-[var(--timeline)]/50 bg-black px-6 py-2.5 text-[0.7rem] font-medium tracking-[0.22em] text-[var(--timeline)] uppercase shadow-[0_0_24px_rgba(168,85,247,0.25)]"
              style={{ borderColor: "rgba(168,85,247,0.5)" }}
            >
              To be continued
            </span>
            <span className="continued-line h-px flex-1 origin-left bg-[linear-gradient(90deg,var(--timeline),transparent)] shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
