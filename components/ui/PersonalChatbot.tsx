"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, Send, Bot } from "lucide-react";
import { CHAT_PRESETS, CHAT_FALLBACK } from "@/lib/cli-data";
import { cn } from "@/lib/utils";

type Msg = {
  role: "user" | "bot";
  text: string;
  links?: { label: string; href: string }[];
};

const GREETING: Msg = {
  role: "bot",
  text: "Hey! I'm Deepanshi's portfolio bot. Ask me anything about her — skills, projects, hackathons, or how to reach her.",
};

export function PersonalChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const addBotReply = (text: string, links?: { label: string; href: string }[]) => {
    setTyping(true);
    setTimeout(
      () => {
        setTyping(false);
        setMessages((m) => [...m, { role: "bot", text, links }]);
        if (!open) setUnread((u) => u + 1);
      },
      650 + Math.min(text.length * 9, 800),
    );
  };

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text: trimmed }]);

    const lower = trimmed.toLowerCase();
    const match = CHAT_PRESETS.find((p) =>
      lower.includes(p.question.toLowerCase().split(" ").slice(0, 3).join(" ").toLowerCase()) ||
      p.question.toLowerCase().includes(lower) ||
      lower.includes(p.question.toLowerCase()),
    );

    if (match) {
      addBotReply(match.answer.text, match.answer.links);
    } else {
      addBotReply(CHAT_FALLBACK);
    }
  };

  const onPreset = (q: string, text: string, links?: { label: string; href: string }[]) => {
    setMessages((m) => [...m, { role: "user", text: q }]);
    setTyping(true);
    setTimeout(
      () => {
        setTyping(false);
        setMessages((m) => [...m, { role: "bot", text, links }]);
      },
      650,
    );
  };

  return (
    <>
      {/* Floating toggle */}
      <button
        aria-label="Open chat"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "fixed bottom-5 right-5 z-[80] flex size-13 items-center justify-center rounded-full border border-white/15 bg-[#0c0c0c] text-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-[var(--accent)]/50 hover:text-[var(--accent-soft)]",
          open && "border-[var(--accent)]/60 text-[var(--accent-soft)] shadow-[0_0_24px_var(--accent-glow)]",
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ scale: 0.7, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.7 }} transition={{ duration: 0.2 }}>
              <X className="size-5" />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ scale: 0.7 }} animate={{ scale: 1 }} exit={{ scale: 0.7 }} transition={{ duration: 0.2 }}>
              <MessageCircle className="size-5" />
            </motion.span>
          )}
        </AnimatePresence>
        {!open && unread > 0 && (
          <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-[var(--accent)] text-[0.6rem] font-bold text-black">
            {unread}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-20 right-5 z-[85] flex w-[min(92vw,380px)] flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0a0a0a] shadow-[0_32px_80px_rgba(0,0,0,0.7)]"
            style={{ maxHeight: "min(75vh, 560px)" }}
          >
            {/* Header */}
            <div className="flex shrink-0 items-center gap-3 border-b border-white/10 bg-[#0c0c0c] px-4 py-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent-soft)]">
                <Bot className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[0.78rem] font-semibold text-white">Deepanshi&apos;s Bot</p>
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  <p className="text-[0.62rem] text-white/40">Always online</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/30 hover:text-white/70 transition-colors">
                <X className="size-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex",
                    msg.role === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                      msg.role === "user"
                        ? "rounded-br-sm bg-[var(--accent)]/20 text-white/90"
                        : "rounded-bl-sm bg-white/5 text-white/75",
                    )}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                    {msg.links && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.links.map((lnk) => (
                          <a
                            key={lnk.href}
                            href={lnk.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block rounded-full border border-[var(--accent)]/40 px-2.5 py-1 text-[0.68rem] text-[var(--accent-soft)] transition-colors hover:bg-[var(--accent)]/15"
                          >
                            {lnk.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-white/5 px-4 py-3">
                    {[0, 0.18, 0.36].map((d) => (
                      <motion.span
                        key={d}
                        className="size-1.5 rounded-full bg-white/40"
                        animate={{ scale: [1, 1.4, 1] }}
                        transition={{ repeat: Infinity, duration: 0.9, delay: d }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick questions */}
            <div className="shrink-0 border-t border-white/8 px-3 py-2">
              <p className="mb-1.5 px-1 text-[0.6rem] tracking-[0.15em] text-white/25 uppercase">Quick questions</p>
              <div className="flex flex-wrap gap-1.5">
                {CHAT_PRESETS.slice(0, 4).map((p) => (
                  <button
                    key={p.question}
                    onClick={() => onPreset(p.question, p.answer.text, p.answer.links)}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[0.68rem] text-white/60 transition-colors hover:border-[var(--accent)]/35 hover:text-[var(--accent-soft)]"
                  >
                    {p.question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="flex shrink-0 items-center gap-2 border-t border-white/8 bg-[#0c0c0c] px-4 py-3">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") send(input);
                }}
                placeholder="Ask me anything…"
                className="flex-1 bg-transparent text-sm text-white/90 placeholder:text-white/25 outline-none"
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim()}
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full transition-all",
                  input.trim()
                    ? "bg-[var(--accent)]/80 text-white hover:bg-[var(--accent)]"
                    : "bg-white/5 text-white/25",
                )}
              >
                <Send className="size-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
