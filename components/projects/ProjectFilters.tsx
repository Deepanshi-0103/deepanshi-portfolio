"use client";

import { motion } from "framer-motion";
import { PROJECT_FILTERS, type ProjectFilter } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectFiltersProps = {
  active: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
};

export function ProjectFilters({ active, onChange }: ProjectFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects"
      className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-0 rounded-full border border-white/12 bg-black/40 p-1.5 backdrop-blur-md"
    >
      {PROJECT_FILTERS.map((filter, i) => {
        const isActive = active === filter;
        return (
          <div key={filter} className="flex items-center">
            {i > 0 && <span className="mx-0.5 h-4 w-px bg-white/15" />}
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              data-cursor="hover"
              onClick={() => onChange(filter)}
              className={cn(
                "relative rounded-full px-4 py-2 text-xs tracking-wide transition-colors sm:px-5",
                isActive ? "text-black" : "text-white/50 hover:text-white",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{filter}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
