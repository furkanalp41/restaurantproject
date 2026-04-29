"use client";

import { TextReveal } from "@/components/motion/TextReveal";
import { Parallax } from "@/components/motion/Parallax";
import { motion } from "motion/react";

export function Manifesto() {
  return (
    <section className="relative bg-ink py-32 sm:py-48">
      <div className="mx-auto grid w-full max-w-[var(--container-shell)] grid-cols-1 gap-16 px-[var(--shell)] lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">A philosophy</p>
          <TextReveal
            as="h2"
            className="mt-6 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.03em] text-bone"
            stagger={0.05}
          >
            Cooking, when it is honest, is an act of restraint.
          </TextReveal>
          <div className="mt-12 max-w-md space-y-6 text-bone/70">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-base leading-8"
            >
              We do not chase trends. We cook what is in season, what arrived
              this morning, and what tastes like it could only have been served
              tonight. The menu changes when the world does.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-base leading-8"
            >
              The counter sits twelve. There is no second seating. Service
              begins at half past seven, sharp, and lasts as long as it lasts.
            </motion.p>
          </div>
          <div className="rule-gold mt-12 w-32" />
        </div>

        <div className="lg:col-span-7">
          <Parallax speed={0.18} className="aspect-[4/5] w-full">
            <div className="relative h-full w-full">
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-br from-smoke via-ash to-ink"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 20%, rgba(201,168,106,0.18) 0%, rgba(0,0,0,0) 50%), linear-gradient(180deg, #1a1817 0%, #0a0908 100%)",
                }}
              />
              <div className="absolute inset-0 flex items-end p-10">
                <div>
                  <p className="font-italic text-2xl text-bone/70">
                    « We feed twelve people the same supper, twelve nights a
                    week, and never the same supper twice. »
                  </p>
                  <p className="mt-6 text-[11px] uppercase tracking-[0.32em] text-gold">
                    Camille Hadar — Chef
                  </p>
                </div>
              </div>
            </div>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
