"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, MapPin, Mail, Phone } from "lucide-react";
import {
  IconGitHub,
  IconInstagram,
  IconLinkedIn,
} from "@/components/ui/social-icons";
import { SOCIALS, SITE } from "@/lib/constants";
import { GridPattern } from "@/components/ui/GridPattern";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const FOOTER_LINKS = [
  {
    label: "GITHUB",
    href: SITE.githubUrl,
    Icon: IconGitHub,
  },
  {
    label: "LINKEDIN",
    href: "https://linkedin.com/in/deesinghal",
    Icon: IconLinkedIn,
  },
  {
    label: "INSTAGRAM",
    href: SOCIALS.find((s) => s.icon === "instagram")?.href ?? "#",
    Icon: IconInstagram,
  },
  {
    label: "EMAIL",
    href: `mailto:${SITE.email}`,
    Icon: Mail,
  },
  {
    label: "PHONE",
    href: `tel:${SITE.phone.replace(/\s/g, "")}`,
    Icon: Phone,
  },
] as const;

function scrollTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function SiteFooter() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".footer-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: rootRef },
  );

  return (
    <footer
      ref={rootRef}
      className="relative overflow-hidden bg-black px-4 pb-10 pt-6 sm:px-6 sm:pb-12"
    >
      <GridPattern
        width={48}
        height={48}
        className="stroke-white/[0.05] opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_80%,transparent)]"
      />

      {/* Large social row */}
      <nav
        aria-label="Social links"
        className="footer-reveal relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-3 px-2 py-10 sm:gap-x-5 sm:py-14"
      >
        {FOOTER_LINKS.map((link, i) => (
          <span key={link.label} className="contents">
            {i > 0 && (
              <span className="hidden text-white/15 sm:inline" aria-hidden>
                ·
              </span>
            )}
            <a
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              data-cursor="hover"
              className="group inline-flex items-center gap-2 text-[0.7rem] font-semibold tracking-[0.18em] text-white/35 uppercase transition-colors hover:text-white sm:text-xs md:text-sm"
            >
              <link.Icon className="size-3.5 opacity-70 group-hover:opacity-100 sm:size-4" />
              {link.label}
            </a>
          </span>
        ))}
      </nav>

      {/* Capsule */}
      <div className="footer-reveal relative z-10 mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-[#0c0c0c]/90 px-5 py-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-md sm:rounded-[2.5rem] sm:px-8 sm:py-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-serif text-xl text-white italic sm:text-2xl">
                {SITE.name}
              </p>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[0.65rem] tracking-wide text-white/55">
                <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                Active Status
              </span>
            </div>

            <p className="mt-3 text-[0.7rem] tracking-[0.14em] text-white/45 uppercase">
              © {new Date().getFullYear()} • Handcrafted with{" "}
              <span aria-hidden className="text-[#A855F7]">
                💜
              </span>{" "}
              in India
            </p>
            <p className="mt-1.5 font-mono text-[0.65rem] text-white/25">
              Engineered for Performance &amp; Scalability
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <div className="flex flex-wrap items-center gap-2">
              {SOCIALS.map((s) => {
                const Icon =
                  s.icon === "github"
                    ? IconGitHub
                    : s.icon === "linkedin"
                      ? IconLinkedIn
                      : IconInstagram;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    data-cursor="hover"
                    className="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-white/35 hover:text-white"
                  >
                    <Icon className="size-3.5" strokeWidth={1.5} />
                  </a>
                );
              })}
              <a
                href={`mailto:${SITE.email}`}
                aria-label="Email"
                data-cursor="hover"
                className="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-white/35 hover:text-white"
              >
                <Mail className="size-3.5" />
              </a>
              <button
                type="button"
                onClick={scrollTop}
                data-cursor="hover"
                className="ml-1 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs text-white/70 transition-colors hover:border-white/30 hover:text-white"
              >
                Back to Top
                <ArrowUp className="size-3.5" />
              </button>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3.5 py-1.5 font-mono text-[0.65rem] text-white/50">
              <MapPin className="size-3.5 text-[#A855F7]" />
              {SITE.location}, India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
