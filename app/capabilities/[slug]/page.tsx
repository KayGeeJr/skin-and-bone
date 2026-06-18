"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CAPABILITIES, CASE_STUDIES } from "@/lib/data";

export default function CapabilityPage() {
  const { slug } = useParams<{ slug: string }>();
  const cap = CAPABILITIES.find((c) => c.slug === slug);
  if (!cap) notFound();

  const related = CASE_STUDIES.filter((cs) =>
    cs.category.toLowerCase().includes(slug.replace(/-/g, " ").replace("digital", "digital"))
  ).slice(0, 2);

  return (
    <div className="pt-28 pb-28">
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <Link href="/capabilities" className="font-mono text-[10px] uppercase tracking-widest text-grey hover:text-acid transition-colors duration-300 mb-8 block">
            ← Capabilities
          </Link>
          <p className="acid-label mb-5">{cap.tagline}</p>
          <h1 className="font-display font-bold text-[clamp(3rem,8vw,6rem)] text-bone leading-tight mb-10">
            {cap.name}
          </h1>
          <p className="text-xl text-grey/80 leading-loose max-w-2xl">{cap.description}</p>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-[1fr_300px] gap-20 mb-24">
        <section>
          <p className="studio-label mb-6">Deliverables</p>
          <ul className="space-y-4">
            {cap.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-4 border-b border-bone/5 pb-4">
                <span className="text-acid">→</span>
                <span className="text-bone/80">{d}</span>
              </li>
            ))}
          </ul>
        </section>
        <aside>
          <p className="studio-label mb-6">Best for</p>
          <ul className="space-y-3">
            {cap.clients.map((c) => (
              <li key={c} className="text-sm text-grey">{c}</li>
            ))}
          </ul>
          <div className="mt-10">
            <Link href="/contact" className="btn-acid w-full justify-center">
              <span>Start a project</span>
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t border-bone/8 pt-16 max-w-7xl mx-auto px-6">
          <p className="studio-label mb-8">Related work</p>
          <div className="grid md:grid-cols-2 gap-8">
            {related.map((cs) => (
              <Link key={cs.id} href={`/work/${cs.slug}`} className="group border border-bone/8 p-8 hover:border-acid/30 transition-colors duration-300">
                <p className="font-mono text-[10px] text-grey uppercase tracking-widest mb-3">{cs.client} — {cs.year}</p>
                <h3 className="font-display font-bold text-xl text-bone mb-2 group-hover:text-acid transition-colors duration-300">{cs.title}</h3>
                <p className="text-sm text-grey">{cs.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
