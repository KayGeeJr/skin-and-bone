"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import StudioClock from "./StudioClock";
import { scramble } from "@/lib/utils";
import { useRef } from "react";

const LINKS = {
  Work: [
    { label: "Selected Work", href: "/#work" },
    { label: "Case Studies", href: "/work" },
  ],
  Studio: [
    { label: "About", href: "/studio" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Field Notes", href: "/field-notes" },
    { label: "Careers", href: "/careers" },
  ],
  Contact: [
    { label: "Start a project", href: "/contact" },
    { label: "hello@skinandbone.studio", href: "mailto:hello@skinandbone.studio" },
  ],
};

const DONT_DO = [
  "Campaign microsites",
  "Logo-only briefs",
  "Rush jobs without context",
  "Work that punches down",
  "Crypto for crypto's sake",
];

export default function Footer() {
  const emailRef = useRef<HTMLAnchorElement>(null);

  return (
    <footer className="bg-void border-t border-bone/8 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* CTA strip */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-bone/8 pb-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-grey mb-4">Got something interesting?</p>
            <h2 className="font-display font-bold text-5xl md:text-7xl text-bone">
              Let&apos;s talk<span className="text-acid">.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-3 items-start md:items-end">
            <Link
              ref={emailRef}
              href="mailto:hello@skinandbone.studio"
              data-cursor="cta"
              onMouseEnter={() => emailRef.current && scramble(emailRef.current, "hello@skinandbone.studio", 500)}
              className="font-mono text-bone text-lg hover:text-acid transition-colors duration-300"
            >
              hello@skinandbone.studio
            </Link>
            <Link href="/contact" className="btn-acid">
              <span>Start a project</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          {/* Nav groups */}
          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group}>
              <p className="studio-label mb-5">{group}</p>
              <ul className="space-y-3">
                {items.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-grey hover:text-bone text-sm transition-colors duration-300">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Won't do */}
          <div>
            <p className="studio-label mb-5">We won&apos;t do</p>
            <ul className="space-y-3">
              {DONT_DO.map((item) => (
                <li key={item} className="text-grey/50 text-sm line-through">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-bone/8">
          <div className="flex items-center gap-4">
            <span className="font-display font-bold text-bone text-lg">S&B<span className="text-acid">.</span></span>
            <span className="text-grey text-xs font-mono">© {new Date().getFullYear()} Skin & Bone Studio</span>
          </div>
          <StudioClock />
          <div className="flex items-center gap-1 font-mono text-[10px] text-grey">
            <span>Press</span>
            <kbd className="border border-grey/30 px-1.5 py-0.5 text-bone">/</kbd>
            <span>to navigate</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
