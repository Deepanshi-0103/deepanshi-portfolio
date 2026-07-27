"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { ProjectsHeader } from "@/components/projects/ProjectsHeader";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects, type ProjectFilter } from "@/data/projects";
import { SECTION_IDS } from "@/lib/constants";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const INITIAL_COUNT = 3;

export function ProjectsSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  const visible = expanded ? filtered : filtered.slice(0, INITIAL_COUNT);
  const canExpand = filtered.length > INITIAL_COUNT;

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".project-card-wrap");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 56, rotateX: 8, transformPerspective: 900 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.85,
            delay: i * 0.08,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          },
        );

        const inner = card.querySelector(".project-card");
        if (!inner) return;

        const onMove = (e: Event) => {
          const ev = e as MouseEvent;
          const rect = card.getBoundingClientRect();
          const x = (ev.clientX - rect.left) / rect.width - 0.5;
          const y = (ev.clientY - rect.top) / rect.height - 0.5;
          gsap.to(inner, {
            rotateY: x * 8,
            rotateX: -y * 8,
            y: -6,
            duration: 0.35,
            ease: "power2.out",
            transformPerspective: 900,
          });
          const glare = card.querySelector<HTMLElement>(".project-glare");
          if (glare) {
            gsap.to(glare, {
              opacity: 0.35,
              x: x * 40,
              y: y * 40,
              duration: 0.35,
            });
          }
        };
        const onLeave = () => {
          gsap.to(inner, {
            rotateY: 0,
            rotateX: 0,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
          });
          const glare = card.querySelector<HTMLElement>(".project-glare");
          if (glare) gsap.to(glare, { opacity: 0, duration: 0.4 });
        };

        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
      });
    },
    { scope: rootRef, dependencies: [visible.map((p) => p.id).join(",")] },
  );

  return (
    <section
      ref={rootRef}
      id={SECTION_IDS.projects}
      className="relative overflow-hidden bg-black px-3 pt-10 pb-20 sm:px-5 sm:pt-12 sm:pb-24 lg:px-8 lg:pt-14 lg:pb-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,145,58,0.12),transparent_70%)] blur-2xl"
      />

      <ProjectsHeader />

      <div className="relative mx-auto mt-12 w-full max-w-[1400px]">
        <ProjectFilters
          active={filter}
          onChange={(f) => {
            setFilter(f);
            setExpanded(false);
          }}
        />

        <div
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7"
          style={{ perspective: "1200px" }}
        >
          {visible.map((project) => (
            <div key={project.id} className="project-card-wrap relative min-w-0">
              <div
                aria-hidden
                className="project-glare pointer-events-none absolute -inset-px z-20 rounded-[1.5rem] opacity-0"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(255,179,107,0.35), transparent 55%)",
                }}
              />
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {canExpand && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              data-cursor="hover"
              onClick={() => setExpanded((v) => !v)}
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm text-white/80 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent-soft)]"
            >
              {expanded ? "Show less" : "Explore more projects"}
              <ChevronDown
                className={`size-4 transition-transform ${expanded ? "rotate-180" : "group-hover:translate-y-0.5"}`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
