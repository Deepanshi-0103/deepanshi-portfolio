"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Terminal } from "lucide-react";
import { CLI_COMMANDS } from "@/lib/cli-data";
import { cn } from "@/lib/utils";

type HistoryEntry =
  | { kind: "input"; text: string }
  | { kind: "output"; cmd: string; lines: ReturnType<typeof CLI_COMMANDS[string]["run"]> }
  | { kind: "error"; text: string }
  | { kind: "clear" };

const BOOT = [
  "deepanshi.info  v1.0.0",
  'Type "help" to see available commands.',
];

export function PersonalCLI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdIdx, setCmdIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "`" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
      if (history.length === 0) {
        setHistory([{ kind: "output", cmd: "__boot__", lines: [] }]);
      }
    }
  }, [open, history.length]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const run = useCallback((raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const cmd = trimmed.toLowerCase();
    setCmdHistory((h) => [trimmed, ...h].slice(0, 40));
    setCmdIdx(-1);

    setHistory((h) => [...h, { kind: "input", text: trimmed }]);

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    const found = CLI_COMMANDS[cmd];
    if (!found) {
      setHistory((h) => [
        ...h,
        { kind: "error", text: `Command not found: "${cmd}". Type "help" for a list.` },
      ]);
      return;
    }

    const lines = found.run();
    setHistory((h) => [...h, { kind: "output", cmd, lines }]);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(cmdIdx + 1, cmdHistory.length - 1);
      setCmdIdx(next);
      setInput(cmdHistory[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(cmdIdx - 1, -1);
      setCmdIdx(next);
      setInput(next === -1 ? "" : cmdHistory[next] ?? "");
    }
  };

  return (
    <>
      {/* Toggle button */}
      <button
        aria-label="Open terminal"
        onClick={() => setOpen((v) => !v)}
        data-cursor="hover"
        className={cn(
          "fixed bottom-6 left-6 z-[80] flex size-11 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white/70 backdrop-blur-md transition-all duration-300 hover:border-[var(--accent)]/40 hover:text-[var(--accent-soft)]",
          open && "border-[var(--accent)]/60 text-[var(--accent-soft)] shadow-[0_0_18px_var(--accent-glow)]",
        )}
      >
        <Terminal className="size-4" />
        <span className="sr-only">Ctrl + ` to toggle</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="cli-modal"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-20 left-6 z-[85] flex w-[min(92vw,560px)] flex-col overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#080808] shadow-[0_32px_80px_rgba(0,0,0,0.7)] backdrop-blur-sm"
            style={{ maxHeight: "min(72vh, 480px)" }}
          >
            {/* Title bar */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#0c0c0c] px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <div className="flex gap-1.5">
                  <button onClick={() => setOpen(false)} className="size-3 rounded-full bg-[#ff5f57] hover:brightness-110" />
                  <span className="size-3 rounded-full bg-[#febc2e]" />
                  <span className="size-3 rounded-full bg-[#28c840]" />
                </div>
                <span className="font-mono text-[0.62rem] tracking-[0.2em] text-white/35 uppercase">
                  deepanshi.cli
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-white/30 hover:text-white/70 transition-colors"
              >
                <X className="size-3.5" />
              </button>
            </div>

            {/* Output area */}
            <div className="flex-1 overflow-y-auto px-4 py-3 font-mono text-[0.78rem] leading-relaxed">
              {/* Boot lines */}
              <div className="mb-3 text-[var(--accent-soft)]">
                {BOOT.map((l) => <div key={l}>{l}</div>)}
              </div>

              {history.map((entry, i) => {
                if (entry.kind === "clear") return null;

                if (entry.kind === "input") {
                  return (
                    <div key={i} className="flex items-start gap-2 text-white/90">
                      <span className="text-[var(--accent)] shrink-0">›</span>
                      <span>{entry.text}</span>
                    </div>
                  );
                }

                if (entry.kind === "error") {
                  return (
                    <div key={i} className="mt-0.5 mb-2 text-red-400/80">{entry.text}</div>
                  );
                }

                if (entry.kind === "output" && entry.cmd !== "__boot__") {
                  return (
                    <div key={i} className="mt-0.5 mb-3 ml-4 space-y-0.5 text-white/60">
                      {entry.lines.map((line, j) => {
                        if (!line) return null;

                        if (Array.isArray(line)) {
                          return (
                            <div key={j} className="flex flex-wrap gap-2 pt-1">
                              {line.map((lnk) => (
                                <a
                                  key={lnk.href}
                                  href={lnk.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[var(--accent-soft)] underline hover:text-[var(--accent)]"
                                >
                                  {lnk.label}
                                </a>
                              ))}
                            </div>
                          );
                        }

                        if (line.type === "table") {
                          return (
                            <table key={j} className="mt-1 w-full border-collapse">
                              <tbody>
                                {line.rows.map((row) => (
                                  <tr key={row.label}>
                                    <td className="pr-4 py-0.5 text-[var(--accent-soft)] align-top w-28 shrink-0">{row.label}</td>
                                    <td className="text-white/70">{row.value}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          );
                        }

                        if (line.type === "list") {
                          return (
                            <ul key={j} className="mt-1 space-y-0.5">
                              {line.items.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          );
                        }

                        if (line.type === "text") {
                          return <div key={j}>{line.value}</div>;
                        }

                        return null;
                      })}
                    </div>
                  );
                }

                return null;
              })}
              <div ref={bottomRef} />
            </div>

            {/* Input row */}
            <div className="flex shrink-0 items-center gap-2 border-t border-white/8 bg-[#0c0c0c] px-4 py-2.5">
              <span className="font-mono text-[var(--accent)] text-sm select-none">›</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder='type a command…'
                className="flex-1 bg-transparent font-mono text-[0.78rem] text-white/90 placeholder:text-white/20 outline-none caret-[var(--accent)]"
                spellCheck={false}
                autoComplete="off"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
