"use client";

import { useParams, notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CASE_STUDIES } from "@/lib/data";

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) notFound();

  const next = CASE_STUDIES[(CASE_STUDIES.indexOf(cs) + 1) % CASE_STUDIES.length];

  return (
    <div className="pt-28">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <p className="studio-label mb-4">{cs.category} — {cs.year}</p>
          <h1 className="font-display font-bold text-[clamp(2.5rem,7vw,6rem)] text-bone leading-tight mb-8 max-w-4xl">
            {cs.title}
          </h1>
          <p className="font-display text-2xl text-grey max-w-xl">{cs.tagline}</p>
        </motion.div>
      </section>

      {/* Full bleed image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-[60vh] md:h-[80vh] mb-24"
      >
        <Image src={cs.image} alt={cs.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-void/20 to-void/60" />
      </motion.div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-[1fr_300px] gap-20 mb-28">
        <div>
          <section className="mb-16">
            <p className="studio-label mb-5">The brief</p>
            <p className="text-lg text-grey/90 leading-loose">{cs.brief}</p>
          </section>
          <section className="mb-16">
            <p className="studio-label mb-5">Approach</p>
            <p className="text-lg text-grey/90 leading-loose">{cs.approach}</p>
          </section>
          <section>
            <p className="studio-label mb-5">Results</p>
            <ul className="space-y-4">
              {cs.results.map((r) => (
                <li key={r} className="flex items-start gap-4">
                  <span className="text-acid mt-1 flex-shrink-0">→</span>
                  <span className="text-bone/80 leading-relaxed">{r}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-10">
          <div>
            <p className="studio-label mb-4">Roles</p>
            <ul className="space-y-2">
              {cs.role.map((r) => (
                <li key={r} className="text-sm text-grey">{r}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="studio-label mb-4">Team</p>
            <ul className="space-y-2">
              {cs.team.map((t) => (
                <li key={t} className="text-sm text-grey">{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="studio-label mb-4">Year</p>
            <p className="text-sm text-grey">{cs.year}</p>
          </div>
        </aside>
      </div>

      {/* Next project */}
      <div className="border-t border-bone/8">
        <Link
          href={`/work/${next.slug}`}
          className="group max-w-7xl mx-auto px-6 py-16 flex items-center justify-between"
          data-cursor="work"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-grey mb-2">Next project</p>
            <h3 className="font-display font-bold text-3xl text-bone group-hover:text-acid transition-colors duration-300">
              {next.client}
            </h3>
          </div>
          <span className="text-3xl text-grey group-hover:text-acid transition-colors duration-300">→</span>
        </Link>
      </div>
    </div>
  );
}
