"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { RIBBON_BOTTOM, RIBBON_TOP } from "@/data/contact";
import { SECTION_IDS } from "@/lib/constants";
import { Ribbon } from "@/components/contact/Ribbon";
import { LetsTalkPanel } from "@/components/contact/LetsTalkPanel";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { GridPattern } from "@/components/ui/GridPattern";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ContactSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [talkOpen, setTalkOpen] = useState(false);

  const openTalk = useCallback(() => {
    setTalkOpen(true);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "#lets-talk");
    }
    window.setTimeout(() => {
      document.getElementById("lets-talk")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 120);
  }, []);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#lets-talk" || window.location.hash === "#contact") {
        // only auto-open form for #lets-talk
        if (window.location.hash === "#lets-talk") setTalkOpen(true);
      }
    };
    syncHash();

    const onOpen = () => openTalk();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("portfolio:open-talk", onOpen);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("portfolio:open-talk", onOpen);
    };
  }, [openTalk]);

  useGSAP(
    () => {
      gsap.fromTo(
        ".contact-ribbons",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".contact-ribbons",
            start: "top 80%",
            once: true,
          },
        },
      );

      gsap.from(".contact-reveal", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".contact-panel",
          start: "top 70%",
          once: true,
        },
      });

      const btns = gsap.utils.toArray<HTMLElement>(".contact-cta");
      const cleanups: Array<() => void> = [];

      btns.forEach((btn) => {
        const enter = () =>
          gsap.to(btn, {
            scale: 1.05,
            boxShadow: "0 0 28px var(--accent-glow)",
            borderColor: "rgba(232,145,58,0.75)",
            duration: 0.3,
            ease: "power2.out",
          });
        const leave = () =>
          gsap.to(btn, {
            scale: 1,
            boxShadow: "0 0 18px rgba(232,145,58,0.2)",
            borderColor: "rgba(255,255,255,0.2)",
            duration: 0.3,
            ease: "power2.out",
          });
        btn.addEventListener("mouseenter", enter);
        btn.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          btn.removeEventListener("mouseenter", enter);
          btn.removeEventListener("mouseleave", leave);
        });
      });

      return () => cleanups.forEach((fn) => fn());
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id={SECTION_IDS.contact} className="relative bg-black">
      {/* Full-bleed crossing ribbons */}
      <div className="contact-ribbons relative flex h-72 w-screen max-w-[100vw] items-center overflow-hidden sm:h-80 md:h-[22rem]">
        <div className="absolute top-1/2 left-1/2 w-[150vw] -translate-x-1/2 -translate-y-1/2 -rotate-[7deg]">
          <Ribbon items={RIBBON_TOP} />
        </div>
        <div className="absolute top-1/2 left-1/2 z-10 w-[150vw] -translate-x-1/2 -translate-y-1/2 rotate-[7deg]">
          <Ribbon items={RIBBON_BOTTOM} reverse />
        </div>
      </div>

      {/* Contact CTA — grid wallpaper */}
      <div className="contact-panel relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <GridPattern
          width={48}
          height={48}
          className="stroke-white/[0.07] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
          squares={[
            [4, 2],
            [8, 5],
            [12, 3],
            [16, 7],
            [20, 4],
            [7, 9],
            [14, 10],
            [19, 8],
          ]}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.75)_100%)]" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          <button
            type="button"
            onClick={openTalk}
            data-cursor="hover"
            className="contact-reveal mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/55 bg-black/60 px-4 py-2 text-[0.68rem] font-medium tracking-[0.2em] text-emerald-400 uppercase backdrop-blur-sm"
            style={{ boxShadow: "0 0 16px rgba(57,211,83,0.15)" }}
          >
            <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            Get in touch
          </button>

          <h2 className="contact-reveal font-sans text-[clamp(2rem,6.5vw,4.25rem)] leading-[1.08] font-bold tracking-tight text-white">
            Let&apos;s build something
            <br className="hidden sm:block" /> extraordinary
          </h2>

          <p className="contact-reveal mt-6 max-w-2xl font-serif text-base leading-relaxed text-white/55 italic sm:text-lg">
            Whether you&apos;re launching a{" "}
            <span className="text-[var(--accent-soft)] not-italic">startup</span>{" "}
            or scaling an{" "}
            <span className="text-[var(--accent-soft)] not-italic">
              enterprise
            </span>
            , I&apos;m here to turn your{" "}
            <span className="text-sky-300 not-italic">vision</span> into
            reality.
          </p>

          <button
            type="button"
            onClick={openTalk}
            data-cursor="hover"
            className="contact-cta contact-reveal mt-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm"
            style={{ boxShadow: "0 0 18px rgba(232,145,58,0.2)" }}
          >
            Get in Touch
            <ArrowRight className="size-4 text-[var(--accent)]" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <GridPattern
          width={48}
          height={48}
          className="stroke-white/[0.06] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        />
        <LetsTalkPanel open={talkOpen} />
      </div>

      <SiteFooter />
    </section>
  );
}
