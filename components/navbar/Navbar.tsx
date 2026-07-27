"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Code2, Home, Mail, UserRound } from "lucide-react";
import { DissolveText } from "@/components/navbar/DissolveText";
import { WorkDropdown } from "@/components/navbar/WorkDropdown";
import { NAV_LINKS, SECTION_IDS } from "@/lib/constants";
import { useScroll } from "@/hooks/useScroll";
import { cn } from "@/lib/utils";

const icons = {
  home: Home,
  user: UserRound,
  code: Code2,
  mail: Mail,
} as const;

export function Navbar() {
  const { y, direction } = useScroll();
  const [active, setActive] = useState("#hero");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setHidden(y > 140 && direction === "down");
  }, [y, direction]);

  useEffect(() => {
    const sections = [
      SECTION_IDS.hero,
      SECTION_IDS.intro,
      SECTION_IDS.about,
      SECTION_IDS.skills,
      SECTION_IDS.projects,
      SECTION_IDS.experience,
      SECTION_IDS.contact,
    ];
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          if (id === SECTION_IDS.intro) setActive("#about");
          else if (id === SECTION_IDS.experience) setActive("#projects");
          else setActive(`#${id}`);
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const workActive =
    active === `#${SECTION_IDS.projects}` ||
    active === `#${SECTION_IDS.experience}`;

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-5"
      animate={{ y: hidden ? -110 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        aria-label="Primary"
        className="flex items-center gap-0.5 rounded-full border border-white/10 bg-black/50 p-1.5 shadow-[0_8px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
      >
        {NAV_LINKS.map((link) => {
          if (link.label === "Work") {
            return <WorkDropdown key="work" isActive={workActive} />;
          }

          const Icon = icons[link.icon as keyof typeof icons];
          if (!Icon) return null;

          const isActive = active === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              data-cursor="hover"
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "group relative flex items-center gap-2 rounded-full px-3.5 py-2.5 text-xs tracking-wide",
                isActive && "text-black",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Icon
                  className={cn(
                    "size-3.5 transition-colors duration-300",
                    isActive
                      ? "text-black"
                      : "text-white/55 group-hover:text-[var(--accent-soft)]",
                  )}
                />
                <span className="hidden md:inline">
                  <DissolveText text={link.label} active={isActive} />
                </span>
              </span>
            </Link>
          );
        })}
      </nav>
    </motion.header>
  );
}
