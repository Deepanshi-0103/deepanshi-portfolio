"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getProjectStats } from "@/data/projects";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ProjectsHeader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stats = getProjectStats();
  const items = [
    { value: stats.projects, label: "Projects" },
    { value: stats.technologies, label: "Technologies" },
    { value: stats.industries, label: "Industries" },
  ];

  useGSAP(
    () => {
      gsap.from(".projects-header-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 80%",
          once: true,
        },
      });

      const nums = gsap.utils.toArray<HTMLElement>(".stat-num");
      nums.forEach((el) => {
        const raw = el.dataset.value ?? "0";
        const digits = parseInt(raw.replace(/\D/g, ""), 10) || 0;
        const suffix = raw.replace(/[\d]/g, "");
        const pad = raw.match(/^0+\d/) ? raw.replace(/\D/g, "").length : 0;
        const obj = { n: 0 };
        gsap.to(obj, {
          n: digits,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            const v = Math.round(obj.n);
            el.textContent =
              (pad > 0 ? String(v).padStart(pad, "0") : String(v)) + suffix;
          },
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className="mx-auto flex max-w-3xl flex-col items-center text-center"
    >
      <div className="projects-header-reveal mb-8 inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-black/40 px-4 py-2 text-[0.68rem] font-medium tracking-[0.22em] text-white uppercase">
        <span className="size-1.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
        Portfolio
      </div>

      <h2 className="projects-header-reveal font-sans text-[clamp(2.25rem,6vw,3.75rem)] leading-[1.05] font-bold tracking-tight text-white">
        Crafted Code
        <span className="block">Creations</span>
      </h2>

      <div className="projects-header-reveal mt-5 h-px w-16 origin-center bg-[linear-gradient(90deg,transparent,var(--accent),#ef4444,transparent)]" />

      <p className="projects-header-reveal mt-6 max-w-2xl text-sm leading-relaxed text-white/45 sm:text-base">
        A curated collection of full-stack applications showcasing modern web
        technologies, AI integrations, and native experiences.
      </p>

      <div className="projects-header-reveal mt-10 flex items-center gap-0">
        {items.map((stat, i) => (
          <div key={stat.label} className="flex items-center">
            {i > 0 && <div className="mx-5 h-8 w-px bg-white/15 sm:mx-10" />}
            <div className="px-1 text-center">
              <p
                className="stat-num font-sans text-3xl font-bold text-white sm:text-4xl"
                data-value={stat.value}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-[0.65rem] tracking-[0.18em] text-white/40 uppercase">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
