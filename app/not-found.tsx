"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { scramble } from "@/lib/utils";

const MESSAGES = [
  "Even our 404 has high standards.",
  "You found the one page we didn't design.",
  "This URL does not exist. Neither does mediocre work.",
  "Nothing here. Unlike everywhere else.",
];

export default function NotFound() {
  const msgRef = useRef<HTMLParagraphElement>(null);
  const msg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];

  useEffect(() => {
    if (msgRef.current) {
      setTimeout(() => {
        scramble(msgRef.current!, msg, 900);
      }, 600);
    }
  }, [msg]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-xl"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-mono text-[10px] uppercase tracking-[0.3em] text-grey mb-8"
        >
          Error 404
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold text-[clamp(6rem,20vw,16rem)] text-acid leading-none mb-8"
        >
          404
        </motion.h1>

        <p
          ref={msgRef}
          className="font-mono text-sm text-grey mb-12 min-h-[1.5em]"
        >
          {msg}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="btn-acid">
            <span>Back to home</span>
          </Link>
          <Link href="/#work" className="font-mono text-xs uppercase tracking-widest text-grey hover:text-bone transition-colors duration-300">
            View work →
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 font-mono text-[9px] text-grey/30 uppercase tracking-widest"
        >
          Press <kbd className="border border-grey/20 px-1.5 py-0.5 text-grey/30">/</kbd> to navigate anywhere
        </motion.div>
      </motion.div>
    </div>
  );
}
