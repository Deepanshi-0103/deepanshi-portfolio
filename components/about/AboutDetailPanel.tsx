"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { ABOUT_COLLAGE, SITE } from "@/lib/constants";
import { CollageImage } from "@/components/about/CollageImage";
import { MacDots } from "@/components/ui/MacDots";
import { cn } from "@/lib/utils";

type AboutDetailPanelProps = {
  open: boolean;
  onClose: () => void;
};

/** Full-detail About view — 4 overlapping photos + personalized INFO */
export function AboutDetailPanel({ open, onClose }: AboutDetailPanelProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[90] transition-[opacity,visibility] duration-300",
        open
          ? "visible opacity-100"
          : "pointer-events-none invisible opacity-0",
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-detail-title"
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label="Close about details"
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className={cn(
          "absolute inset-x-3 top-[6%] bottom-5 mx-auto flex max-w-6xl flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0a0a0a] shadow-2xl transition-transform duration-500 sm:inset-x-6 sm:rounded-[2rem] md:top-[8%] md:bottom-8",
          open ? "translate-y-0" : "translate-y-8",
        )}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-4">
            <MacDots />
            <p className="font-mono text-[0.65rem] tracking-[0.22em] text-white/40 uppercase">
              {SITE.shortName.toLowerCase()}.info
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-cursor="hover"
            className="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-white/30 hover:text-white"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="grid flex-1 gap-8 overflow-y-auto p-5 sm:p-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:p-10">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:mx-0 lg:max-w-none">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[1.75rem] bg-[radial-gradient(circle_at_30%_20%,rgba(232,145,58,0.16),transparent_55%)]"
            />
            {ABOUT_COLLAGE.map((img) => (
              <CollageImage
                key={img.src + img.alt}
                src={img.src}
                fallback={img.fallback}
                alt={img.alt}
                className={img.className}
                objectPosition={img.objectPosition}
              />
            ))}
          </div>

          <div className="flex flex-col justify-center pb-4 lg:pb-0">
            <p
              id="about-detail-title"
              className="text-[0.7rem] font-semibold tracking-[0.28em] text-[var(--accent-soft)] uppercase"
            >
              Info
            </p>
            <h3 className="mt-3 font-sans text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold tracking-tight text-white">
              {SITE.name}
            </h3>
            <p className="mt-1 text-sm text-white/45">
              {SITE.role} · {SITE.location}
            </p>
            <p className="mt-6 text-sm leading-relaxed whitespace-pre-line text-white/60 sm:text-[0.95rem] sm:leading-7">
              {SITE.aboutDetail}
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <dt className="text-[0.6rem] tracking-[0.18em] text-white/35 uppercase">
                  Education
                </dt>
                <dd className="mt-1 text-sm text-white/80">
                  {SITE.education.degree}
                </dd>
                <dd className="text-xs text-white/40">
                  {SITE.education.school}
                </dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <dt className="text-[0.6rem] tracking-[0.18em] text-white/35 uppercase">
                  SGPA
                </dt>
                <dd className="mt-1 text-sm text-white/80">
                  {SITE.education.sgpa}
                </dd>
                <dd className="text-xs text-white/40">
                  {SITE.education.period}
                </dd>
              </div>
            </dl>
            <a
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/20"
            >
              View Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
