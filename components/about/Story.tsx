"use client";

import { motion } from "motion/react";

const PARAGRAPHS = [
  "Camille opened Æther in the spring of 2019, in a narrow stone-walled room on the quai, with a counter she built herself and twelve mismatched chairs salvaged from a closing brasserie in the eleventh.",
  "There was no concept, she will tell you, only a question — what would dinner be, if we removed everything that wasn't dinner? No bread basket, no amuses, no flourish. One menu. Twelve courses. A glass of wine, if you would like one. The bill arrives when you ask for it, and not a moment before.",
  "The first reservations were taken on a yellow legal pad. The book closed in the month it took to print menus. Three years later, the second star arrived on a Tuesday morning, by post. Last spring, the third — and Camille closed the kitchen for two days, called every supplier, and sent each of them a handwritten note.",
];

export function Story() {
  return (
    <section className="relative bg-ink py-32 sm:py-48">
      <div className="mx-auto grid w-full max-w-[var(--container-shell)] grid-cols-1 gap-16 px-[var(--shell)] lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="eyebrow sticky top-32">A short biography</p>
        </div>
        <div className="space-y-12 lg:col-span-8 lg:col-start-5">
          {PARAGRAPHS.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{
                duration: 0.9,
                delay: i * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={
                i === 0
                  ? "font-display text-3xl leading-[1.25] text-bone first-letter:mr-3 first-letter:float-left first-letter:font-display first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-gold sm:text-4xl"
                  : "max-w-3xl text-lg leading-9 text-bone/75"
              }
            >
              {p}
            </motion.p>
          ))}

          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="my-20 max-w-3xl border-l border-gold pl-8"
          >
            <blockquote className="font-italic text-3xl leading-snug text-bone sm:text-4xl">
              « We are not in the business of impressing people. We are in the
              business of feeding them well, and then letting them go home. »
            </blockquote>
            <figcaption className="mt-6 text-[11px] uppercase tracking-[0.32em] text-gold">
              — Camille Hadar
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
