"use client";

import { motion } from "motion/react";
import { TextReveal } from "@/components/motion/TextReveal";

export function MenuHeader() {
  return (
    <section className="relative overflow-hidden bg-ink pt-40 sm:pt-56">
      <div className="mx-auto w-full max-w-[var(--container-shell)] px-[var(--shell)]">
        <p className="eyebrow">The Tasting</p>
        <TextReveal
          as="h1"
          className="mt-6 font-display text-[clamp(3rem,9vw,9rem)] leading-[0.95] tracking-[-0.04em] text-bone"
          stagger={0.06}
        >
          Twelve Movements,
        </TextReveal>
        <TextReveal
          as="h1"
          delay={0.18}
          className="font-display text-[clamp(3rem,9vw,9rem)] leading-[0.95] tracking-[-0.04em] italic text-gold-soft"
          stagger={0.06}
        >
          One Evening.
        </TextReveal>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          <p className="max-w-2xl font-italic text-2xl leading-snug text-bone/80 lg:col-span-7">
            The menu changes with the season, the catch, and the morning. What
            you read below is a portrait of last evening&rsquo;s table — yours will
            be its sister, never its twin.
          </p>
          <div className="text-sm leading-7 text-bone/70 lg:col-span-4 lg:col-start-9">
            <p>
              <span className="text-bone">€385</span> per guest
            </p>
            <p>
              <span className="text-bone">€220</span> wine pairing (six glasses)
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.32em] text-bone/40">
              Service compris · Cash & card
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
