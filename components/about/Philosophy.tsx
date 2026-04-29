"use client";

import { motion } from "motion/react";
import { TextReveal } from "@/components/motion/TextReveal";
import { Parallax } from "@/components/motion/Parallax";
import { pillars } from "@/lib/menu-data";

export function Philosophy() {
  return (
    <section className="relative bg-ash py-32 sm:py-48">
      <div className="mx-auto w-full max-w-[var(--container-shell)] px-[var(--shell)]">
        <p className="eyebrow">Three pillars</p>
        <TextReveal
          as="h2"
          className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.98] tracking-[-0.03em] text-bone"
          stagger={0.05}
        >
          What we believe, set down in three plain words.
        </TextReveal>

        <div className="mt-24 grid grid-cols-1 gap-16 lg:grid-cols-3 lg:gap-10">
          {pillars.map((pillar, i) => (
            <motion.article
              key={pillar.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.9,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative"
            >
              <Parallax speed={0.12} className="mb-8 aspect-[4/5] w-full">
                <div
                  aria-hidden
                  className="h-full w-full"
                  style={{
                    background: `radial-gradient(circle at ${
                      30 + i * 20
                    }% 30%, hsla(${30 + i * 4}, 30%, 25%, 1) 0%, hsla(${
                      30 + i * 4
                    }, 30%, 8%, 1) 70%)`,
                  }}
                />
              </Parallax>
              <div className="flex items-baseline gap-4">
                <span className="font-display text-2xl text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-3xl tracking-[-0.02em] text-bone sm:text-4xl">
                  {pillar.title}.
                </h3>
              </div>
              <p className="mt-5 max-w-sm text-base leading-7 text-bone/70">
                {pillar.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
