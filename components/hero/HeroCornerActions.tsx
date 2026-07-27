"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

function openTalk() {
  window.dispatchEvent(new Event("portfolio:open-talk"));
}

export function HeroCornerActions() {
  return (
    <motion.button
      type="button"
      onClick={openTalk}
      aria-label="Open contact form"
      data-cursor="hover"
      className="fixed bottom-6 right-6 z-40 flex size-11 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white/70 backdrop-blur-md transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent-soft)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5 }}
    >
      <MessageCircle className="size-4" />
    </motion.button>
  );
}
