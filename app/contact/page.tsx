"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DO = [
  "Brand identity for businesses with a clear point of view",
  "Motion systems for launches and campaigns",
  "Digital — sites and apps that actually convert",
  "Work that benefits from an opinionated studio",
];

const DONT = [
  "Campaign microsites for products we wouldn't use",
  "Logo-only briefs with no strategic foundation",
  "Rush jobs engineered to miss our process",
  "Work that punches down on any group",
  "Crypto projects unless the problem is genuinely interesting",
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", brief: "", budget: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="pt-28 pb-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20">
          <p className="studio-label mb-5">Contact</p>
          <h1 className="font-display font-bold text-[clamp(3rem,9vw,7rem)] text-bone leading-[0.9]">
            Tell us what<br />
            you&apos;re<br />
            <span className="text-acid">building.</span>
          </h1>
        </motion.div>

        <div className="grid md:grid-cols-[1fr_420px] gap-20">
          {/* Form */}
          <div>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-24 text-center border border-acid/30 px-12"
                >
                  <p className="text-acid text-5xl mb-6 font-display font-bold">Got it.</p>
                  <p className="text-bone/70 leading-relaxed mb-2">We read every brief personally.</p>
                  <p className="text-grey text-sm">You'll hear from us within two working days.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="studio-label mb-2 block">Name *</label>
                      <input
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        className="w-full bg-transparent border border-bone/15 px-5 py-4 text-bone placeholder:text-grey/40 focus:outline-none focus:border-acid transition-colors duration-300 font-mono text-sm"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="studio-label mb-2 block">Company</label>
                      <input
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        className="w-full bg-transparent border border-bone/15 px-5 py-4 text-bone placeholder:text-grey/40 focus:outline-none focus:border-acid transition-colors duration-300 font-mono text-sm"
                        placeholder="Company or brand"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="studio-label mb-2 block">Email *</label>
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full bg-transparent border border-bone/15 px-5 py-4 text-bone placeholder:text-grey/40 focus:outline-none focus:border-acid transition-colors duration-300 font-mono text-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="studio-label mb-2 block">Budget range</label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className="w-full bg-void border border-bone/15 px-5 py-4 text-bone focus:outline-none focus:border-acid transition-colors duration-300 font-mono text-sm"
                    >
                      <option value="">Select a range</option>
                      <option value="under-50">Under R50k</option>
                      <option value="50-150">R50k – R150k</option>
                      <option value="150-400">R150k – R400k</option>
                      <option value="400+">R400k+</option>
                    </select>
                  </div>
                  <div>
                    <label className="studio-label mb-2 block">The brief *</label>
                    <textarea
                      name="brief"
                      required
                      value={form.brief}
                      onChange={handleChange}
                      rows={6}
                      className="w-full bg-transparent border border-bone/15 px-5 py-4 text-bone placeholder:text-grey/40 focus:outline-none focus:border-acid transition-colors duration-300 font-mono text-sm resize-none"
                      placeholder="What are you trying to do? What's the problem? Who's it for? What's the deadline?"
                    />
                  </div>
                  <button type="submit" className="btn-acid" data-cursor="cta">
                    <span>Send brief</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <aside className="space-y-12">
            <div>
              <p className="studio-label mb-5">Direct contact</p>
              <div className="space-y-3">
                <a href="mailto:hello@skinandbone.studio" className="block font-mono text-sm text-bone hover:text-acid transition-colors duration-300">
                  hello@skinandbone.studio
                </a>
                <a href="https://wa.me/27000000000" className="block font-mono text-sm text-grey hover:text-acid transition-colors duration-300">
                  WhatsApp →
                </a>
              </div>
            </div>

            <div>
              <p className="studio-label mb-5">We do</p>
              <ul className="space-y-3">
                {DO.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-grey/80">
                    <span className="text-acid flex-shrink-0 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="studio-label mb-5">We don&apos;t do</p>
              <ul className="space-y-3">
                {DONT.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-grey/40 line-through">
                    <span className="flex-shrink-0 mt-0.5 no-underline" style={{ textDecoration: "none" }}>×</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-bone/8 pt-8">
              <p className="studio-label mb-3">Availability</p>
              <p className="text-sm text-grey/80 leading-relaxed">
                We take on a maximum of four projects per quarter to maintain quality.<br /><br />
                <span className="text-acid">Q3 2026:</span> <span className="text-bone">One spot available.</span>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
