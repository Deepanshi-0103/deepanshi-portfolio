"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_SCROLL_IMAGES, SITE } from "@/lib/constants";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * About me first: informal heading, professional builder story,
 * 3 photos with GSAP horizontal scrub (SPACE APPS in the middle).
 */
export function AboutMeScrollSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { aboutMeIntro } = SITE;

  useGSAP(
    () => {
      const section = sectionRef.current;
      const pin = pinRef.current;
      const track = trackRef.current;
      if (!section || !pin || !track) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const getDistance = () =>
          Math.max(0, track.scrollWidth - pin.clientWidth + 24);

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.max(getDistance() * 1.35, 700)}`,
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      mm.add("(max-width: 767px)", () => {
        const getDistance = () =>
          Math.max(0, track.scrollWidth - pin.clientWidth + 32);

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top 70%",
            end: () => `+=${Math.max(getDistance() * 1.2, 420)}`,
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <div
      ref={sectionRef}
      className="mt-16 border-t border-white/10 pt-16 sm:mt-20 sm:pt-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
        <div className="max-w-xl">
          <p className="font-mono text-[0.7rem] font-medium tracking-[0.28em] text-[var(--accent-soft)] uppercase">
            {aboutMeIntro.eyebrow}
          </p>
          <h3 className="mt-3 font-sans text-[clamp(1.85rem,4vw,2.85rem)] font-bold tracking-tight text-white">
            {aboutMeIntro.heading}
          </h3>
          <p className="mt-5 font-serif text-[clamp(1.15rem,2.4vw,1.45rem)] leading-relaxed text-white/80 italic sm:leading-8">
            {aboutMeIntro.lead}
          </p>
          <div
            className="about-me-body mt-5 space-y-4 text-sm leading-relaxed text-white/50 sm:text-base sm:leading-7 [&_em]:italic [&_em]:text-white/65 [&_strong]:font-semibold [&_strong]:tracking-tight [&_strong]:text-white/85"
            dangerouslySetInnerHTML={{
              __html: aboutMeIntro.body
                .split("\n\n")
                .map((p) => `<p>${p}</p>`)
                .join(""),
            }}
          />
        </div>

        <div ref={pinRef} className="relative min-w-0 overflow-hidden py-2">
          <div
            ref={trackRef}
            className="flex w-max gap-4 will-change-transform sm:gap-5"
          >
            {ABOUT_SCROLL_IMAGES.map((img, i) => (
              <figure
                key={img.src}
                className={`relative w-[min(70vw,260px)] shrink-0 sm:w-[280px] md:w-[300px] ${
                  i === 1 ? "md:w-[320px]" : ""
                }`}
              >
                <div
                  className={`overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#141414] shadow-[0_20px_50px_rgba(0,0,0,0.45)] ${
                    i === 1 ? "ring-1 ring-[var(--accent)]/35" : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="aspect-[3/4] h-auto w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-1">
                  <span className="font-mono text-[0.65rem] tracking-[0.16em] text-white/35 uppercase">
                    {img.caption}
                  </span>
                  <span className="text-[0.65rem] text-white/25">
                    0{i + 1}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
