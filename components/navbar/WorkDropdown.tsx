"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  ChevronDown,
  FolderKanban,
  Timeline,
} from "lucide-react";
import { DissolveText } from "@/components/navbar/DissolveText";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type WorkDropdownProps = {
  isActive: boolean;
};

const WORK_ITEMS = [
  {
    label: "Projects",
    href: `#${SECTION_IDS.projects}`,
    description: "Selected builds & case studies",
    icon: FolderKanban,
  },
  {
    label: "Experience",
    href: `#${SECTION_IDS.experience}`,
    description: "Internships & roles",
    icon: Timeline,
  },
] as const;

export function WorkDropdown({ isActive }: WorkDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        data-cursor="hover"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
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
          <Briefcase
            className={cn(
              "size-3.5 transition-colors duration-300",
              isActive
                ? "text-black"
                : "text-white/55 group-hover:text-[var(--accent-soft)]",
            )}
          />
          <span className="hidden md:inline">
            <DissolveText text="Work" active={isActive} />
          </span>
          <ChevronDown
            className={cn(
              "hidden size-3 transition-transform md:block",
              open && "rotate-180",
              isActive ? "text-black/60" : "text-white/40",
            )}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[calc(100%+10px)] left-1/2 z-50 w-56 -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0c]/95 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            {WORK_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  data-cursor="hover"
                  onClick={() => setOpen(false)}
                  className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
                >
                  <span className="mt-0.5 flex size-8 items-center justify-center rounded-lg border border-white/10 text-[var(--accent-soft)]">
                    <Icon className="size-3.5" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-white">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[0.65rem] text-white/40">
                      {item.description}
                    </span>
                  </span>
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
