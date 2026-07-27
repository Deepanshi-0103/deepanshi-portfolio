"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  BENTO_EXPERTISE,
  SITE,
  SOCIALS,
  SPECIALIZATIONS,
} from "@/lib/constants";
import { projects, getProjectStats } from "@/data/projects";
import {
  IconGitHub,
  IconInstagram,
  IconLinkedIn,
} from "@/components/ui/social-icons";
import { AboutDetailPanel } from "@/components/about/AboutDetailPanel";
import { cn } from "@/lib/utils";

function CardShell({
  children,
  className,
  href,
  onArrowClick,
  hideArrow,
  external,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onArrowClick?: () => void;
  hideArrow?: boolean;
  external?: boolean;
}) {
  const isExternal = external || Boolean(href?.startsWith("http"));
  const sharedClass = cn(
    "group relative flex h-full min-w-0 w-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0c0c0c] p-5 transition-colors hover:border-white/20",
    className,
  );

  const arrow = !hideArrow ? (
    onArrowClick ? (
      <button
        type="button"
        aria-label="Open details"
        data-cursor="hover"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onArrowClick();
        }}
        className="absolute top-4 right-4 z-10 flex size-8 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white/40 backdrop-blur-sm transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/15 hover:text-[var(--accent-soft)]"
      >
        <ArrowUpRight className="size-3.5" />
      </button>
    ) : (
      <span className="absolute top-4 right-4 z-10 flex size-8 items-center justify-center rounded-full border border-white/10 text-white/40 transition-colors group-hover:border-[var(--accent)]/40 group-hover:text-[var(--accent-soft)]">
        <ArrowUpRight className="size-3.5" />
      </span>
    )
  ) : null;

  if (href && isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClass}
      >
        {children}
        {arrow}
      </a>
    );
  }

  const Comp = href ? Link : "div";
  return (
    <Comp href={href as string} className={sharedClass}>
      {children}
      {arrow}
    </Comp>
  );
}

const socialIcon = {
  github: IconGitHub,
  linkedin: IconLinkedIn,
  instagram: IconInstagram,
} as const;

export function BentoGrid() {
  const [detailOpen, setDetailOpen] = useState(false);
  const featured = projects.find((p) => p.featured) ?? projects[0];

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
        {/* Row 1 — 3 + 1 + 2 */}
        <CardShell
          className="md:col-span-3"
          onArrowClick={() => setDetailOpen(true)}
        >
          <div className="flex h-full flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[140px] shrink-0 overflow-hidden rounded-[1.15rem] border border-white/10 sm:mx-0 sm:max-w-[150px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SITE.profileImage}
                alt={SITE.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="min-w-0 flex-1 pr-8">
              <p className="text-[0.65rem] tracking-[0.22em] text-white/40 uppercase">
                A Full Stack Developer
              </p>
              <h3 className="mt-2 font-sans text-2xl font-bold text-white sm:text-3xl">
                {SITE.name}.
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/50">
                {SITE.bio}
              </p>
            </div>
          </div>
        </CardShell>

        <CardShell
          href={SITE.leetcodeUrl}
          external
          className="md:col-span-1"
        >
          <div className="flex h-full flex-col justify-center pr-6">
            <div className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                <span className="relative size-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-[0.65rem] tracking-[0.18em] text-white/45 uppercase">
                Live now
              </span>
            </div>
            <p className="mt-5 font-sans text-4xl font-bold text-white">
              {SITE.stats.leetcode}
            </p>
            <p className="mt-1 text-xs text-white/40">LeetCode solved</p>
          </div>
        </CardShell>

        <CardShell href="#projects" className="md:col-span-2">
          <p className="pr-8 text-[0.65rem] tracking-[0.2em] text-white/40 uppercase">
            Showcase
          </p>
          <p className="mt-1 text-xs text-white/35 uppercase">
            {SITE.headline[0]}
          </p>
          <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-[#111]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/intervai.png?v=3"
              alt={`${featured.title} preview`}
              className="h-24 w-full object-cover object-[center_10%] sm:h-28"
            />
          </div>
          <h3 className="mt-3 font-sans text-2xl font-bold text-white">
            {featured.title}
          </h3>
          <p className="mt-1 line-clamp-2 pr-2 text-sm text-white/45">
            {featured.description}
          </p>
        </CardShell>

        {/* Row 2 — 2 + 2 + 2 */}
        <CardShell className="md:col-span-2">
          <p className="mb-4 pr-8 text-[0.65rem] tracking-[0.2em] text-white/40 uppercase">
            Core Expertise
          </p>
          <div className="flex flex-wrap gap-2">
            {BENTO_EXPERTISE.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70"
              >
                {skill}
              </span>
            ))}
          </div>
        </CardShell>

        <CardShell className="md:col-span-2">
          <p className="pr-8 text-[0.65rem] tracking-[0.2em] text-white/40 uppercase">
            Specialization
          </p>
          <p className="mt-1 text-sm text-white/35">Services offering</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {SPECIALIZATIONS.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/75"
              >
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.label}
              </span>
            ))}
          </div>
        </CardShell>

        <CardShell className="md:col-span-2">
          <p className="pr-8 text-[0.65rem] tracking-[0.2em] text-white/40 uppercase">
            Stay Connected
          </p>
          <p className="mt-1 text-sm text-white/35">Profiles</p>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map((social) => {
              const Icon = socialIcon[social.icon];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-12 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent-soft)]"
                >
                  <Icon className="size-5" strokeWidth={1.5} />
                </a>
              );
            })}
          </div>
        </CardShell>

        {/* Row 3 — 3 + 3 */}
        <CardShell className="md:col-span-3">
          <div className="grid grid-cols-3 gap-4 pr-8">
            {[
              { value: SITE.stats.years, label: "Years Experience" },
              { value: SITE.stats.skills, label: "Tech Stack Skills" },
              {
                value: `${getProjectStats(projects).projects}+`,
                label: "Total Projects",
              },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-sans text-3xl font-bold text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-[0.65rem] tracking-[0.14em] text-white/40 uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </CardShell>

        <CardShell href="#contact" className="md:col-span-3">
          <h3 className="pr-8 font-sans text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s work{" "}
            <span className="font-serif text-[1.05em] font-normal italic text-white/80">
              together.
            </span>
          </h3>
          <p className="mt-3 max-w-sm text-sm text-white/45">
            Have a project in mind? Reach out and let&apos;s craft something
            exceptional.
          </p>
        </CardShell>
      </div>

      <AboutDetailPanel
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
      />
    </>
  );
}
