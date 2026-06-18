"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { CASE_STUDIES, CAPABILITIES, NOTES } from "@/lib/data";
import { scramble } from "@/lib/utils";

const ShaderHero = dynamic(() => import("@/components/home/ShaderHero"), { ssr: false });

function ScrambleText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });

  useEffect(() => {
    if (inView && ref.current) scramble(ref.current, text, 700);
  }, [inView, text]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Home() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
        <ShaderHero />
        <div className="scanlines absolute inset-0 pointer-events-none opacity-20" />
        <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="acid-label mb-8 tracking-[0.3em]"
          >
            Cape Town Creative Studio
          </motion.p>

          <h1 ref={headlineRef} className="font-display font-bold text-[clamp(3rem,10vw,8rem)] leading-[0.9] text-bone mb-10">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              Skin
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="block text-stroke"
            >
              &amp; Bone
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="font-mono text-[11px] uppercase tracking-[0.25em] text-grey max-w-sm mx-auto mb-12"
          >
            Brand identity · Motion design · Digital
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/contact" className="btn-acid" data-cursor="cta">
              <span>Start a project</span>
            </Link>
            <Link href="/#work" className="btn-ghost font-mono text-xs uppercase tracking-widest text-grey hover:text-bone transition-colors duration-300">
              View work ↓
            </Link>
          </motion.div>
        </div>

        {/* scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[9px] tracking-[0.3em] text-grey uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-grey to-transparent"
          />
        </motion.div>
      </section>

      {/* ── WORK ── */}
      <section id="work" className="py-28 px-6 max-w-7xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          className="flex items-end justify-between mb-16"
        >
          <motion.div variants={fadeUp}>
            <p className="studio-label mb-3">Selected Work</p>
            <h2 className="font-display font-bold text-5xl md:text-6xl text-bone">
              <ScrambleText text="What we've made" />
            </h2>
          </motion.div>
          <motion.div variants={fadeUp}>
            <Link href="/work" className="font-mono text-[10px] uppercase tracking-widest text-grey hover:text-acid transition-colors duration-300">
              All work →
            </Link>
          </motion.div>
        </motion.div>

        <div className="divide-y divide-bone/8">
          {CASE_STUDIES.map((cs, i) => (
            <motion.div
              key={cs.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={`/work/${cs.slug}`}
                className="work-row group flex items-center justify-between py-8 gap-6"
                data-cursor="work"
              >
                <div className="flex items-center gap-6 min-w-0">
                  <span className="font-mono text-[10px] text-grey w-6 flex-shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="w-16 h-10 bg-bone/5 overflow-hidden rounded-sm flex-shrink-0 relative">
                    <Image
                      src={cs.image}
                      alt={cs.client}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      sizes="64px"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-grey mb-1">{cs.client} — {cs.category}</p>
                    <h3 className="font-display font-bold text-xl md:text-2xl text-bone truncate">{cs.title}</h3>
                  </div>
                </div>
                <div className="flex items-center gap-6 flex-shrink-0">
                  <span className="hidden md:block font-mono text-[10px] text-grey">{cs.year}</span>
                  <span className="text-grey group-hover:text-acid transition-colors duration-300 text-lg">→</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CAPABILITIES TEASER ── */}
      <section className="py-28 px-6 bg-[#0f0f0f] border-y border-bone/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-16 max-w-2xl"
          >
            <p className="studio-label mb-4">What we do</p>
            <h2 className="font-display font-bold text-5xl md:text-6xl text-bone leading-tight">
              Three disciplines.<br />
              <span className="text-stroke-acid">One studio.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-px bg-bone/5">
            {CAPABILITIES.map((cap, i) => (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={`/capabilities/${cap.slug}`}
                  className="group bg-void p-10 h-full flex flex-col gap-6 hover:bg-[#111] transition-colors duration-300 block"
                >
                  <span className="font-mono text-[9px] tracking-widest text-grey uppercase">0{i + 1}</span>
                  <h3 className="font-display font-bold text-2xl text-bone group-hover:text-acid transition-colors duration-300">
                    {cap.name}
                  </h3>
                  <p className="text-grey text-sm leading-relaxed flex-1">{cap.tagline}</p>
                  <span className="font-mono text-[10px] text-grey group-hover:text-acid transition-colors duration-300 uppercase tracking-widest">
                    Learn more →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MANIFESTO SNIPPET ── */}
      <section className="py-36 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="studio-label mb-10">Why we exist</p>
            <blockquote className="font-display font-bold text-[clamp(1.8rem,4vw,3rem)] text-bone leading-tight mb-10">
              &ldquo;Most studios make things look good.<br />
              We make them&nbsp;
              <span className="text-acid">mean something</span>.&rdquo;
            </blockquote>
            <Link href="/studio" className="font-mono text-xs uppercase tracking-widest text-grey hover:text-acid transition-colors duration-300">
              Read the manifesto →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── FIELD NOTES ── */}
      <section className="py-28 px-6 border-t border-bone/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="studio-label mb-3">Field Notes</p>
              <h2 className="font-display font-bold text-4xl text-bone">How we think</h2>
            </div>
            <Link href="/field-notes" className="font-mono text-[10px] uppercase tracking-widest text-grey hover:text-acid transition-colors duration-300">
              All notes →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {NOTES.map((note, i) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Link href={`/field-notes/${note.slug}`} className="group block border border-bone/8 p-8 hover:border-acid/30 transition-colors duration-300">
                  <span className="acid-label mb-4 inline-block">{note.tag}</span>
                  <h3 className="font-display font-bold text-xl text-bone mb-3 group-hover:text-acid transition-colors duration-300">
                    {note.title}
                  </h3>
                  <p className="text-grey text-sm leading-relaxed mb-6">{note.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-grey">{note.author}</span>
                    <span className="font-mono text-[10px] text-grey">{note.readingMinutes} min read</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section className="py-36 px-6 bg-[#0f0f0f] border-t border-bone/5">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="studio-label mb-6">Ready?</p>
            <h2 className="font-display font-bold text-[clamp(3rem,8vw,6rem)] text-bone leading-tight mb-12">
              Got something<br />
              <span className="text-acid">notable</span>?
            </h2>
            <p className="text-grey mb-12 max-w-md mx-auto leading-relaxed">
              We take on a maximum of four projects per quarter.<br />
              Tell us what you&apos;re building.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-acid" data-cursor="cta">
                <span>Start a project</span>
              </Link>
              <a
                href="mailto:hello@skinandbone.studio"
                className="font-mono text-xs text-grey hover:text-acid transition-colors duration-300"
              >
                hello@skinandbone.studio
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
