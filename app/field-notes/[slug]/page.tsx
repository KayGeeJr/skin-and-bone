"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { NOTES } from "@/lib/data";

const BODY: Record<string, string[]> = {
  "against-mood-boards": [
    "The mood board arrived in a creative brief sometime in the mid-nineties and has not left. Every agency uses them. Every client expects them. They have become the grammar of creative conversation — a shared language for describing what something should feel like before you try to make it.",
    "We don't use them. This isn't a style choice. It's a philosophical objection.",
    "Mood boards are, at their core, other people's solutions to other people's problems. The act of pinning a Jil Sander campaign next to a Swiss train schedule next to a Naomi Campbell photograph does not help you understand your client. It helps you imagine that you do.",
    "What we do instead: we write. A single page. No images. What is the project trying to do? Who is it trying to reach? What does success look like in three years — not three months? What are we explicitly not doing?",
    "This brief forces precision. It forces the client to make decisions. It reveals, very quickly, whether there is a real brief underneath the stated one. And it gives us something to return to when the work starts to drift.",
    "There is a reason that the best designers in the world — the ones whose work you recognise across decades — have never needed a mood board. They start from the problem, not from the reference.",
  ],
  "motion-without-budget": [
    "The most common misconception in motion design is that good motion requires either a big budget or a 3D renderer. Neither is true.",
    "The most effective motion systems we have built have been about restraint. A single well-timed typeface animation that reveals meaning rather than decoration. A logo that moves in a way that says something about the brand rather than just demonstrating that it can move.",
    "Budget forces quality. When you cannot afford sixteen different animations, you are forced to find the one that works. This is not a consolation — it is an advantage.",
    "Three principles we return to: First, motion should carry information. If it doesn't tell the viewer something they couldn't get from a still, cut it. Second, timing is everything. An animation at the wrong speed undoes the work it's trying to do. Third, consistency over complexity. A brand that has five consistent, considered motion moments is stronger than one with thirty inconsistent ones.",
    "The brands that use motion best are almost always the ones that were least tempted to use it everywhere.",
  ],
  "cape-town-design-scene": [
    "Cape Town has been about to become a world-class design city for as long as I can remember. Every few years the conversation restarts. New studios open. A local campaign wins a Cannes Lion. Someone writes a piece about 'the creative scene in Cape Town' for a publication based in London or New York.",
    "And then nothing changes.",
    "I want to give you an honest account of what has actually shifted, because there has been real change — and also a real failure to build on it.",
    "What's changed: there is now a generation of designers here who grew up consuming the same internet, the same design culture, the same references as anyone in London or Amsterdam. The quality ceiling has lifted considerably. The Forma project, the Vessel launch, the Meridian identity — these are internationally competitive. Ten years ago, that sentence would have required more qualification.",
    "What hasn't changed: the pipeline. Clients are still defaulting to safe, familiar agencies for anything above a certain budget. The city still loses its best designers to Europe or the US at the exact moment they hit their stride. And there is still very little honest conversation about what this place is actually good at, as distinct from what it aspires to be.",
    "What it means: Cape Town is interesting because of its contradictions. It is simultaneously connected and isolated, ambitious and under-resourced, globally aware and deeply local. If you stop trying to be a facsimile of a northern hemisphere design city and lean into that tension, you make more interesting work. The studios that are winning here are the ones that have figured that out.",
  ],
};

export default function NoteDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const note = NOTES.find((n) => n.slug === slug);
  if (!note) notFound();

  const paragraphs = BODY[slug] || [note.excerpt];

  return (
    <article className="pt-28 pb-28">
      <header className="max-w-3xl mx-auto px-6 mb-16">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <Link href="/field-notes" className="font-mono text-[10px] uppercase tracking-widest text-grey hover:text-acid transition-colors duration-300 mb-8 block">
            ← Field Notes
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <span className="acid-label">{note.tag}</span>
            <span className="font-mono text-[10px] text-grey">{note.publishedAt}</span>
            <span className="font-mono text-[10px] text-grey">{note.readingMinutes} min read</span>
          </div>
          <h1 className="font-display font-bold text-[clamp(2rem,5vw,4rem)] text-bone leading-tight mb-6">
            {note.title}
          </h1>
          <p className="font-mono text-[11px] uppercase tracking-widest text-grey">By {note.author}</p>
        </motion.div>
      </header>

      <div className="max-w-3xl mx-auto px-6">
        <div className="border-t border-bone/8 pt-12 space-y-8">
          {paragraphs.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.08 }}
              className={`leading-loose ${i === 0 ? "text-xl text-bone font-medium drop-cap" : "text-grey/90"}`}
            >
              {para}
            </motion.p>
          ))}
        </div>
      </div>
    </article>
  );
}
