"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CAPABILITIES } from "@/lib/data";

export default function CapabilitiesPage() {
  return (
    <div className="pt-28 pb-28">
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="studio-label mb-5">Capabilities</p>
          <h1 className="font-display font-bold text-[clamp(3rem,8vw,6rem)] text-bone leading-tight">
            Three ways<br />we&apos;re useful.
          </h1>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-6 divide-y divide-bone/8">
        {CAPABILITIES.map((cap, i) => (
          <motion.div
            key={cap.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="py-16 grid md:grid-cols-[1fr_1fr] gap-16 items-start"
          >
            <div>
              <span className="font-mono text-[9px] tracking-widest text-grey uppercase mb-4 block">0{i + 1}</span>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-bone mb-4">{cap.name}</h2>
              <p className="font-display text-xl text-grey/70 mb-8">{cap.tagline}</p>
              <Link
                href={`/capabilities/${cap.slug}`}
                className="btn-acid"
              >
                <span>See more →</span>
              </Link>
            </div>
            <div>
              <p className="text-grey/80 leading-loose mb-8">{cap.description}</p>
              <p className="studio-label mb-4">Deliverables</p>
              <ul className="grid grid-cols-2 gap-2">
                {cap.deliverables.map((d) => (
                  <li key={d} className="text-sm text-grey flex items-start gap-2">
                    <span className="text-acid flex-shrink-0">·</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
