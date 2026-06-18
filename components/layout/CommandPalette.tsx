"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CMD_LINKS } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const filtered = CMD_LINKS.filter((l) =>
    l.label.toLowerCase().includes(query.toLowerCase())
  );

  const close = useCallback(() => { setOpen(false); setQuery(""); setActive(0); }, []);

  function navigate(href: string) {
    close();
    router.push(href);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "/" && !open && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setOpen(true);
      }
      if (!open) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowDown") setActive((a) => Math.min(a + 1, filtered.length - 1));
      if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
      if (e.key === "Enter" && filtered[active]) navigate(filtered[active].href);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, active, close]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="cmd-overlay"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="cmd-box"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-bone/10">
              <span className="font-mono text-grey text-body-sm">›</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActive(0); }}
                placeholder="Type a command or search..."
                className="cmd-input px-0 py-0 border-0 flex-1"
              />
              <kbd className="font-mono text-[10px] text-grey border border-grey/30 px-2 py-1">ESC</kbd>
            </div>
            <ul className="py-2 max-h-72 overflow-y-auto">
              {filtered.map((link, i) => (
                <li key={link.href}>
                  <button
                    onClick={() => navigate(link.href)}
                    className={cn("cmd-item w-full text-left", i === active && "active")}
                    onMouseEnter={() => setActive(i)}
                  >
                    <span className={cn("cmd-item-label font-sans text-body-sm transition-colors", i === active ? "text-acid" : "text-bone/70")}>
                      {link.label}
                    </span>
                    <kbd className="font-mono text-[10px] text-grey border border-grey/20 px-1.5 py-0.5">{link.key}</kbd>
                  </button>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="px-5 py-4 font-mono text-body-sm text-grey">No results for "{query}"</li>
              )}
            </ul>
            <div className="border-t border-bone/8 px-5 py-2.5 flex gap-4 text-[10px] font-mono text-grey">
              <span>↑↓ navigate</span>
              <span>↵ open</span>
              <span>esc close</span>
              <span className="ml-auto">/ to open</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
