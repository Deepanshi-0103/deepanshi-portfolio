"use client";

import { FormEvent, useId, useState } from "react";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

type FieldProps = {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
  as?: "input" | "textarea";
  value: string;
  onChange: (v: string) => void;
};

function UnderlineField({
  id,
  label,
  placeholder,
  type = "text",
  required,
  as = "input",
  value,
  onChange,
}: FieldProps) {
  const shared =
    "w-full bg-transparent py-3 text-sm text-white placeholder:text-white/25 outline-none";

  return (
    <label htmlFor={id} className="block">
      <span className="text-[0.65rem] font-medium tracking-[0.22em] text-white/40 uppercase">
        {label}
      </span>
      {as === "textarea" ? (
        <textarea
          id={id}
          rows={3}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(shared, "mt-1 min-h-[5rem] resize-none border-b border-white/15 focus:border-[var(--accent)]/60")}
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(shared, "mt-1 border-b border-white/15 focus:border-[var(--accent)]/60")}
        />
      )}
    </label>
  );
}

function IdBadge() {
  return (
    <div className="relative mx-auto w-full max-w-[280px] overflow-hidden rounded-[1.35rem] bg-white p-5 text-black shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:max-w-[300px]">
      {/* Corner waves */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -top-1 -right-1 size-16 text-emerald-500"
        viewBox="0 0 64 64"
        fill="none"
      >
        <path
          d="M8 56c12-4 20-16 24-28 4 12 12 24 24 28"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M14 56c10-3 16-12 20-24 4 12 10 21 20 24"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
      <svg
        aria-hidden
        className="pointer-events-none absolute -bottom-1 -left-1 size-16 rotate-180 text-emerald-500"
        viewBox="0 0 64 64"
        fill="none"
      >
        <path
          d="M8 56c12-4 20-16 24-28 4 12 12 24 24 28"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative flex items-start justify-between">
        <p className="text-[0.65rem] font-semibold tracking-[0.12em] text-black/80">
          D SINGHAL
        </p>
        <span className="inline-flex items-center gap-1.5 text-[0.6rem] font-semibold tracking-wider text-emerald-600 uppercase">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Online
        </span>
      </div>

      <div className="relative mt-6 flex flex-col items-center">
        <div className="flex size-24 items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(145deg,#1a1a1a,#3a3a3a)] text-2xl font-bold tracking-tight text-white ring-4 ring-black/5 sm:size-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SITE.profileImage}
            alt={SITE.name}
            className="h-full w-full object-cover object-top"
          />
        </div>
        <h3 className="mt-4 text-center text-lg font-bold tracking-tight text-black">
          {SITE.name}
        </h3>
        <p className="mt-1 text-center text-[0.7rem] font-semibold tracking-[0.14em] text-emerald-600 uppercase">
          Full Stack &amp; AI Developer
        </p>
      </div>

      <div className="relative mt-5 space-y-2.5 rounded-xl bg-[#f0f0f0] px-3.5 py-3 text-[0.68rem]">
        <div>
          <p className="font-semibold tracking-wider text-black/40 uppercase">
            Email
          </p>
          <p className="mt-0.5 break-all font-medium text-black/80">{SITE.email}</p>
        </div>
        <div>
          <p className="font-semibold tracking-wider text-black/40 uppercase">
            Phone
          </p>
          <p className="mt-0.5 font-medium text-black/80">{SITE.phone}</p>
        </div>
        <div>
          <p className="font-semibold tracking-wider text-black/40 uppercase">
            Loc
          </p>
          <p className="mt-0.5 font-medium text-black/80">Noida, India</p>
        </div>
      </div>

      <div className="relative mt-5 flex flex-col items-center gap-1.5">
        <svg
          aria-hidden
          className="h-10 w-full text-black"
          viewBox="0 0 200 40"
          preserveAspectRatio="none"
        >
          {Array.from({ length: 42 }, (_, i) => {
            const x = 4 + i * 4.6;
            const h = i % 5 === 0 ? 32 : i % 3 === 0 ? 22 : 28;
            const w = i % 7 === 0 ? 2.2 : 1.2;
            return (
              <rect
                key={i}
                x={x}
                y={(40 - h) / 2}
                width={w}
                height={h}
                fill="currentColor"
              />
            );
          })}
        </svg>
        <p className="font-mono text-[0.55rem] tracking-[0.35em] text-black/45">
          0103 · {SITE.githubUsername}
        </p>
      </div>
    </div>
  );
}

type LetsTalkPanelProps = {
  open: boolean;
};

export function LetsTalkPanel({ open }: LetsTalkPanelProps) {
  const uid = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n");
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject || "Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSent(true);
  }

  return (
    <div
      id="lets-talk"
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        open
          ? "grid-rows-[1fr] opacity-100"
          : "pointer-events-none grid-rows-[0fr] opacity-0",
      )}
      aria-hidden={!open}
    >
      <div className="overflow-hidden">
        <div className="relative px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
          <div className="relative z-10 mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-16">
            <IdBadge />

            <div>
              <h2 className="font-sans text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-tight text-white uppercase">
                Let&apos;s talk
              </h2>
              <p className="mt-3 max-w-md text-sm text-white/45 sm:text-base">
                Have an idea? Let&apos;s build something extraordinary together.
              </p>

              <form onSubmit={onSubmit} className="mt-10 space-y-7">
                <UnderlineField
                  id={`${uid}-name`}
                  label="Your name"
                  placeholder="ENTER NAME"
                  required
                  value={name}
                  onChange={setName}
                />
                <UnderlineField
                  id={`${uid}-email`}
                  label="Your email"
                  placeholder="ENTER EMAIL ADDRESS"
                  type="email"
                  required
                  value={email}
                  onChange={setEmail}
                />
                <UnderlineField
                  id={`${uid}-subject`}
                  label="Subject"
                  placeholder="ENTER TOPIC OR PROJECT TYPE"
                  required
                  value={subject}
                  onChange={setSubject}
                />
                <UnderlineField
                  id={`${uid}-message`}
                  label="Tell me about your project..."
                  placeholder="WRITE YOUR ENQUIRY HERE..."
                  as="textarea"
                  required
                  value={message}
                  onChange={setMessage}
                />

                <button
                  type="submit"
                  data-cursor="hover"
                  className="mt-2 inline-flex items-center gap-2 rounded-full border border-emerald-500/50 bg-emerald-500/10 px-6 py-3 text-sm font-medium tracking-wide text-emerald-400 uppercase transition-colors hover:border-emerald-400 hover:bg-emerald-500/15"
                >
                  {sent ? "Opening mail…" : "Send message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
