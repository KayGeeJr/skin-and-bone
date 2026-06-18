"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { NOTES } from "@/lib/data";

export default function FieldNotesPage() {
  return (
    <div className="pt-28 pb-28">
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="studio-label mb-5">Field Notes</p>
          <h1 className="font-display font-bold text-[clamp(3rem,8vw,6rem)] text-bone leading-tight">
            How we think<br />
            <span className="text-acid">in public.</span>
          </h1>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-6 divide-y divide-bone/8">
        {NOTES.map((note, i) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
          >
            <Link
              href={`/field-notes/${note.slug}`}
              className="group py-10 flex items-start justify-between gap-8"
            >
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <span className="acid-label">{note.tag}</span>
                  <span className="font-mono text-[10px] text-grey">{note.publishedAt}</span>
                </div>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-bone mb-3 group-hover:text-acid transition-colors duration-300">
                  {note.title}
                </h2>
                <p className="text-grey/80 leading-relaxed max-w-2xl">{note.excerpt}</p>
              </div>
              <div className="flex flex-col items-end gap-3 flex-shrink-0">
                <span className="font-mono text-[10px] text-grey">{note.readingMinutes} min</span>
                <span className="text-grey group-hover:text-acid transition-colors duration-300">→</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
