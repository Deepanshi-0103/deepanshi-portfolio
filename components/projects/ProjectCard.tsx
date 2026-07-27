"use client";

import { useState } from "react";
import {
  ExternalLink,
  GitBranch,
  Info,
  ImageIcon,
  Play,
  X,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
};

const tagSlug: Record<string, string> = {
  "Next.js": "nextdotjs",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
  Firebase: "firebase",
  "Gemini API": "googlegemini",
  Docker: "docker",
  MongoDB: "mongodb",
  React: "react",
  GSAP: "greensock",
  HTML5: "html5",
  JavaScript: "javascript",
  "Chrome Extension": "googlechrome",
};

export function ProjectCard({ project }: ProjectCardProps) {
  const [showInfo, setShowInfo] = useState(false);
  const isPlaceholder = Boolean(project.placeholder);

  return (
    <article
      className={cn(
        "project-card group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0c0c0c] p-3 transition-colors hover:border-white/20",
        isPlaceholder && "border-dashed border-white/15",
      )}
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-[1.1rem] border border-white/5 bg-[#111]">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-white/25">
            <ImageIcon className="size-8" />
            <span className="text-[0.7rem] tracking-wide uppercase">
              {isPlaceholder ? "Reserved slot" : "Screenshot coming soon"}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
        <p className="text-[0.65rem] tracking-[0.16em] text-[var(--accent-soft)] uppercase">
          {project.subtitle}
        </p>

        <div className="mt-2 flex items-start justify-between gap-2">
          <h3 className="font-sans text-xl font-bold text-white sm:text-2xl">
            {project.title}
          </h3>
          <button
            type="button"
            aria-label={`About ${project.title}`}
            data-cursor="hover"
            onClick={() => setShowInfo((v) => !v)}
            className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/45 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent-soft)]"
          >
            {showInfo ? <X className="size-3.5" /> : <Info className="size-3.5" />}
          </button>
        </div>

        <p
          className={cn(
            "mt-2 text-sm leading-relaxed text-white/45",
            !showInfo && "line-clamp-2",
          )}
        >
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => {
            const slug = tagSlug[tag];
            return (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[0.7rem] text-white/65"
              >
                {slug && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`https://cdn.simpleicons.org/${slug}/ffffff`}
                    alt=""
                    width={12}
                    height={12}
                    className="size-3 opacity-80"
                  />
                )}
                {tag}
              </span>
            );
          })}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {!isPlaceholder && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="inline-flex items-center gap-1.5 rounded-full bg-[linear-gradient(90deg,var(--accent-deep),#ef4444)] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(232,145,58,0.25)]"
            >
              Live App
              <ExternalLink className="size-3.5" />
            </a>
          )}

          {!isPlaceholder && project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/75 transition-colors hover:border-white/25 hover:text-white"
            >
              <GitBranch className="size-3.5" />
              Source
            </a>
          )}

          {!isPlaceholder && (
            project.demoVideoUrl ? (
              <a
                href={project.demoVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs text-white/75 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent-soft)]"
              >
                <Play className="size-3.5" />
                Demo Video
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-white/8 px-4 py-2 text-xs text-white/30"
                title="Add demoVideoUrl in data/projects.ts"
              >
                <Play className="size-3.5" />
                Demo Video
              </span>
            )
          )}

          {isPlaceholder && (
            <span className="inline-flex rounded-full border border-dashed border-white/15 px-4 py-2 text-xs text-white/35">
              Details coming soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
