"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileUp, KeyRound, Lock, Unlock, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = "closed" | "keyword" | "upload";

export function ResumeUpdater() {
  const [step, setStep] = useState<Step>("closed");
  const [keyword, setKeyword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "r" && e.altKey && e.shiftKey) {
        e.preventDefault();
        setStep((s) => (s === "closed" ? "keyword" : "closed"));
        setError(null);
        setStatus(null);
      }
      if (e.key === "Escape") setStep("closed");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const unlock = async () => {
    setBusy(true);
    setError(null);
    setStatus(null);
    try {
      const res = await fetch("/api/resume/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setError(data.error ?? "Unlock failed");
        return;
      }
      setToken(data.token);
      setStep("upload");
      setStatus("Unlocked. Drop a new PDF resume.");
    } catch {
      setError("Network error while unlocking.");
    } finally {
      setBusy(false);
    }
  };

  const upload = async (file: File) => {
    if (!token) return;
    setBusy(true);
    setError(null);
    setStatus(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/resume/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setError(data.error ?? "Upload failed");
        return;
      }
      setStatus(data.message ?? "Resume updated.");
      setKeyword("");
    } catch {
      setError("Network error while uploading.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label="Update resume"
        title="Alt+Shift+R"
        onClick={() => {
          setStep((s) => (s === "closed" ? "keyword" : "closed"));
          setError(null);
          setStatus(null);
        }}
        className={cn(
          "fixed bottom-24 right-5 z-[78] flex size-9 items-center justify-center rounded-full border border-white/10 bg-black/45 text-white/35 backdrop-blur-md transition-colors hover:border-[var(--accent)]/35 hover:text-[var(--accent-soft)]",
          step !== "closed" && "border-[var(--accent)]/50 text-[var(--accent-soft)]",
        )}
      >
        {step === "upload" ? <Unlock className="size-3.5" /> : <Lock className="size-3.5" />}
      </button>

      <AnimatePresence>
        {step !== "closed" && (
          <motion.div
            key="resume-panel"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-5 bottom-36 z-[86] w-[min(92vw,340px)] overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0a0a0a] shadow-[0_28px_70px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <KeyRound className="size-3.5 text-[var(--accent-soft)]" />
                <p className="font-mono text-[0.62rem] tracking-[0.18em] text-white/45 uppercase">
                  resume.lock
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep("closed")}
                className="text-white/30 transition-colors hover:text-white/70"
              >
                <X className="size-3.5" />
              </button>
            </div>

            <div className="space-y-3 px-4 py-4">
              {step === "keyword" && (
                <>
                  <p className="text-sm text-white/65">
                    Enter your unlock keyword to swap the live resume on the main page.
                  </p>
                  <input
                    type="password"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") void unlock();
                    }}
                    placeholder="This is a secret"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 font-mono text-sm text-white/90 outline-none placeholder:text-white/25 focus:border-[var(--accent)]/45"
                  />
                  <button
                    type="button"
                    disabled={busy || !keyword.trim()}
                    onClick={() => void unlock()}
                    className="w-full rounded-xl bg-[var(--accent)]/85 px-3 py-2.5 text-sm font-semibold text-black transition hover:bg-[var(--accent)] disabled:opacity-40"
                  >
                    {busy ? "Checking…" : "Unlock path"}
                  </button>
                </>
              )}

              {step === "upload" && (
                <>
                  <p className="text-sm text-white/65">
                    Path unlocked. Upload a PDF — it becomes the file behind{" "}
                    <span className="text-[var(--accent-soft)]">View Resume</span>.
                  </p>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="application/pdf,.pdf"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void upload(file);
                    }}
                  />
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => fileRef.current?.click()}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.03] px-3 py-6 text-sm text-white/70 transition hover:border-[var(--accent)]/40 hover:text-[var(--accent-soft)] disabled:opacity-40"
                  >
                    <FileUp className="size-4" />
                    {busy ? "Uploading…" : "Choose PDF"}
                  </button>
                </>
              )}

              {error && <p className="text-xs text-red-400/90">{error}</p>}
              {status && !error && (
                <p className="text-xs text-emerald-400/90">{status}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
