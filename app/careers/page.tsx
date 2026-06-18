"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const VALUES = [
  { n: "01", title: "We go deep", body: "A small number of people working at their full capacity beats a large team operating at average." },
  { n: "02", title: "We disagree out loud", body: "If you think the brief is wrong, say so. If you think the design isn't done, say so. Silence is not professional." },
  { n: "03", title: "We own our decisions", body: "You're not executing someone else's vision. You're contributing your own — within a system, but with genuine authorship." },
  { n: "04", title: "We protect the work", body: "Client happiness is not the metric. Quality is. We will spend the political capital to get there." },
];

export default function CareersPage() {
  return (
    <div className="pt-28 pb-28">
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="studio-label mb-5">Careers</p>
          <h1 className="font-display font-bold text-[clamp(3rem,8vw,6rem)] text-bone leading-tight mb-8">
            Work with<br />
            <span className="text-acid">obsessives.</span>
          </h1>
          <p className="text-xl text-grey/80 max-w-xl leading-loose">
            We&apos;re a small studio by design. When we hire, we hire slowly and for the long term.
          </p>
        </motion.div>
      </section>

      <section className="border-y border-bone/8 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="studio-label mb-12">How we work</p>
          <div className="grid md:grid-cols-2 gap-px bg-bone/5">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-void p-10"
              >
                <span className="font-mono text-[9px] tracking-widest text-grey uppercase mb-4 block">{v.n}</span>
                <h3 className="font-display font-bold text-2xl text-bone mb-4">{v.title}</h3>
                <p className="text-grey/80 leading-loose">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6">
        <p className="studio-label mb-8">Open roles</p>
        <div className="border border-bone/8 p-16 text-center">
          <p className="font-display font-bold text-3xl text-bone mb-4">No open roles right now.</p>
          <p className="text-grey/70 mb-8 max-w-md mx-auto">
            We&apos;re not always hiring — but we&apos;re always interested in talking to exceptional people.
            If that&apos;s you, introduce yourself.
          </p>
          <Link href="mailto:hello@skinandbone.studio?subject=Hi from someone exceptional" className="btn-acid">
            <span>Introduce yourself</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
