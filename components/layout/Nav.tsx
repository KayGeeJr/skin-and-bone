"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import StudioClock from "./StudioClock";

const NAV = [
  { href: "/#work",       label: "Work" },
  { href: "/studio",      label: "Studio" },
  { href: "/capabilities",label: "Capabilities" },
  { href: "/field-notes", label: "Field Notes" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "bg-void/90 backdrop-blur-md border-b border-bone/5 py-4" : "bg-transparent py-6"
      )}>
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="font-display font-bold text-xl text-bone tracking-tight">
            S&B<span className="text-acid">.</span>
          </Link>

          {/* Desktop */}
          <ul className="hidden md:flex items-center gap-8">
            {NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={cn(
                  "font-mono text-[11px] uppercase tracking-widest transition-colors duration-300",
                  pathname.startsWith(l.href.replace("/#work","")) && l.href !== "/#work"
                    ? "text-acid" : "text-grey hover:text-bone"
                )}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-6">
            <StudioClock />
            <Link href="/contact" className="btn-acid py-2.5 px-5 text-xs">
              <span>Start a project</span>
            </Link>
            <button
              onClick={() => {
                const e = new KeyboardEvent("keydown", { key: "/" });
                window.dispatchEvent(e);
              }}
              className="font-mono text-[10px] text-grey border border-bone/10 px-2 py-1 hover:border-acid hover:text-acid transition-colors duration-300"
            >
              /
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden font-mono text-[10px] text-grey uppercase tracking-widest"
          >
            {open ? "CLOSE" : "MENU"}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-void flex flex-col items-start justify-center px-8 gap-8"
          >
            {NAV.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link href={l.href} className="font-display text-5xl font-bold text-bone hover:text-acid transition-colors duration-300">
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <Link href="/contact" className="btn-acid mt-4"><span>Start a project</span></Link>
            </motion.div>
            <div className="mt-4">
              <StudioClock />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
