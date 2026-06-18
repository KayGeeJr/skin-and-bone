"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TEAM } from "@/lib/data";

const MANTRAS = [
  "We do fewer things better.",
  "Form follows meaning, not fashion.",
  "If it needs explaining, it isn't finished.",
  "Speed is not a brief. Longevity is.",
  "Discomfort is where the interesting work lives.",
];

const MANIFESTO = [
  "Skin & Bone was started because most creative work is too careful. Committees smooth the edges. Clients default to what they've seen before. Everyone ends up with something technically correct and completely forgettable.",
  "We are a small studio in Cape Town. We take on work that has a real problem to solve — not a brief shaped like a solution. We have three disciplines and use all of them: brand identity, motion design, digital. We don't outsource the thinking.",
  "The name comes from a principle: strip everything to its minimum and make that minimum extraordinary. Bone structure before clothing. Skin before texture. Precision before decoration.",
  "We will tell you when your brief is wrong. We will push back on the obvious choice. We will not make you a mood board. We will make you something that works.",
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function StudioPage() {
  return (
    <div className="pt-28">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <p className="studio-label mb-5">The Studio</p>
          <h1 className="font-display font-bold text-[clamp(3rem,9vw,7rem)] text-bone leading-[0.9] mb-10">
            We make work<br />
            <span className="text-acid">that lasts.</span>
          </h1>
        </motion.div>
      </section>

      {/* Manifesto */}
      <section className="border-y border-bone/8 py-28">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-[240px_1fr] gap-20">
          <div>
            <p className="studio-label mb-4 sticky top-32">Manifesto</p>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-8 max-w-2xl"
          >
            {MANIFESTO.map((para, i) => (
              <motion.p key={i} variants={fadeUp} className={`leading-loose ${i === 0 ? "text-xl text-bone font-medium" : "text-grey"}`}>
                {para}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mantras */}
      <section className="py-28 bg-[#0f0f0f] border-b border-bone/5">
        <div className="max-w-7xl mx-auto px-6">
          <p className="studio-label mb-12">Mantras</p>
          <div className="divide-y divide-bone/8">
            {MANTRAS.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="py-6 flex items-center gap-6 group"
              >
                <span className="font-mono text-[10px] text-grey w-6">0{i + 1}</span>
                <p className="font-display font-bold text-xl md:text-3xl text-bone group-hover:text-acid transition-colors duration-300">
                  {m}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="studio-label mb-12">The team</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group"
              >
                <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-bone/5">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    sizes="(max-width: 768px) 50vw, 16vw"
                  />
                </div>
                <p className="font-display font-semibold text-bone text-sm">{member.name}</p>
                <p className="font-mono text-[10px] text-grey uppercase tracking-widest mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
