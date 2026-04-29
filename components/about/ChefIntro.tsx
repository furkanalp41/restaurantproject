"use client";

import { motion } from "motion/react";
import { TextReveal } from "@/components/motion/TextReveal";
import { Parallax } from "@/components/motion/Parallax";

export function ChefIntro() {
  return (
    <section className="relative overflow-hidden bg-ink pt-40 sm:pt-56">
      <div className="mx-auto grid w-full max-w-[var(--container-shell)] grid-cols-1 gap-16 px-[var(--shell)] lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="eyebrow">The Chef</p>
          <TextReveal
            as="h1"
            className="mt-6 font-display text-[clamp(3.25rem,9vw,9rem)] leading-[0.95] tracking-[-0.04em] text-bone"
            stagger={0.07}
          >
            Camille
          </TextReveal>
          <TextReveal
            as="h1"
            delay={0.2}
            className="font-display text-[clamp(3.25rem,9vw,9rem)] leading-[0.95] tracking-[-0.04em] italic text-gold-soft"
          >
            Hadar.
          </TextReveal>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 max-w-xl font-italic text-2xl leading-snug text-bone/80"
          >
            Born in Strasbourg, trained in Kyoto, returned to Paris to open a
            counter that seats twelve. She has cooked the same menu — and never
            the same menu — every night since.
          </motion.p>
        </div>

        <div className="lg:col-span-5">
          <Parallax speed={0.2} className="aspect-[3/4] w-full">
            <div
              aria-hidden
              className="h-full w-full"
              style={{
                background:
                  "radial-gradient(ellipse at 30% 25%, rgba(201,168,106,0.25) 0%, rgba(58,15,15,0.35) 35%, #0a0908 75%), linear-gradient(180deg, #1a1817 0%, #0a0908 100%)",
              }}
            />
          </Parallax>
          <p className="mt-6 text-[11px] uppercase tracking-[0.32em] text-bone/50">
            Photographed at the counter, before the second seating
          </p>
        </div>
      </div>
    </section>
  );
}
